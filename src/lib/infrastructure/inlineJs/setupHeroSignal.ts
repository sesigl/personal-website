import { blend, buildEmbeddings, nearestNeighbors, rotate, similarity, tangents, wanderingQuery, type Vector } from "./heroEmbeddingSphere";

interface Palette {
    accent: string;
    ink: string;
}

const POINT_COUNT = 620;
const NEIGHBOR_COUNT = 7;
const INTRO_MS = 2200;
/** One turn of the sphere takes this long. */
const TURN_MS = 140_000;
const TILT = 0.32;
/** Distance of the viewer in sphere radii. Smaller means stronger perspective. */
const VIEW_DISTANCE = 3.4;
/** Half the opening angle of the cone around the query, in radians. */
const CONE = 0.42;
const CONE_COS = Math.cos(CONE);
const RING_STEPS = 96;

/**
 * The animation in the hero of the home page: a vector search in a small
 * embedding space. The points are embeddings on a sphere that turns slowly. A
 * query moves over the sphere, and thin lines connect it to its nearest
 * neighbours. Points inside the cone around the query get larger and darker, the more
 * similar they are. The visitor moves the query with the
 * pointer.
 *
 * It is decoration only: hidden from screen readers, paused when it is not
 * visible, and a still image for visitors who prefer reduced motion.
 */
export function setupHeroSignal(canvas: HTMLCanvasElement) {
    const context = canvas.getContext("2d");
    const hero = canvas.closest<HTMLElement>(".ss-hero");

    if (!context || !hero) {
        return;
    }

    const draw: CanvasRenderingContext2D = context;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const embeddings = buildEmbeddings(POINT_COUNT, Math.random);
    const linked = embeddings.map(() => 0);
    const meridians: Vector[][] = [0, 1, 2].map((ring) =>
        Array.from({ length: RING_STEPS + 1 }, (_, step): Vector => {
            const angle = (step / RING_STEPS) * Math.PI * 2;

            if (ring === 0) {
                return [Math.cos(angle), 0, Math.sin(angle)];
            }

            return ring === 1 ? [Math.cos(angle), Math.sin(angle), 0] : [0, Math.sin(angle), Math.cos(angle)];
        }),
    );

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let radius = 0;
    let palette = readPalette();
    let pointer: Vector | null = null;
    let query: Vector | null = null;
    let startedAt = 0;
    let lastFrameAt = 0;
    let frame = 0;
    let visible = false;

    function readPalette(): Palette {
        const styles = getComputedStyle(canvas);
        const value = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;

        return {
            accent: value("--accent", "#c2410c"),
            ink: value("--text-strong", "#111111"),
        };
    }

    function layout() {
        const bounds = canvas.getBoundingClientRect();
        const scale = Math.min(window.devicePixelRatio || 1, 2);

        width = bounds.width;
        height = bounds.height;

        if (width === 0 || height === 0) {
            return;
        }

        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        draw.setTransform(scale, 0, 0, scale, 0, 0);

        radius = Math.min(width * 0.42, height * 0.4);
        centerX = width - radius * 1.22;
        centerY = height * 0.5;
    }

    /** Where a point of the unit sphere is on the canvas, and how large things are there. */
    function project(point: Vector) {
        const scale = VIEW_DISTANCE / (VIEW_DISTANCE - point[2]);

        return { x: centerX + point[0] * radius * scale, y: centerY + point[1] * radius * scale, scale };
    }

    function strokePath(points: Vector[], alphaFront: number, alphaBack: number) {
        for (let index = 1; index < points.length; index++) {
            const from = project(points[index - 1]);
            const to = project(points[index]);
            const depth = (points[index][2] + points[index - 1][2]) / 2;

            draw.globalAlpha = depth > 0 ? alphaBack + (alphaFront - alphaBack) * Math.min(depth * 3, 1) : alphaBack;
            draw.beginPath();
            draw.moveTo(from.x, from.y);
            draw.lineTo(to.x, to.y);
            draw.stroke();
        }
    }

    function render(now: number, moving: boolean) {
        const elapsed = moving ? Math.min(now - lastFrameAt, 64) : 0;
        const intro = moving ? Math.min((now - startedAt) / INTRO_MS, 1) : 1;
        const yaw = moving ? (now / TURN_MS) * Math.PI * 2 : 0.6;
        lastFrameAt = now;

        // The query follows the pointer, or wanders on its own. It never jumps.
        const target = pointer ?? wanderingQuery(moving ? now / 1000 : 12);
        query = query ? blend(query, target, Math.min(elapsed / (pointer ? 220 : 900), 1)) : target;

        const activeQuery = query;
        const points = embeddings.map((embedding) => rotate(embedding, yaw, TILT));
        const neighbors = new Set(intro > 0.6 ? nearestNeighbors(points, activeQuery, NEIGHBOR_COUNT) : []);

        draw.clearRect(0, 0, width, height);
        draw.lineCap = "round";
        draw.lineWidth = 0.75;

        // Three great circles give the sphere a body.
        draw.strokeStyle = palette.ink;
        meridians.forEach((ring) => {
            strokePath(ring.map((point) => rotate(point, yaw, TILT)), 0.13 * intro, 0.04 * intro);
        });

        const drawPoints = (front: boolean) => {
            points.forEach((point, index) => {
                if (point[2] >= 0 !== front) {
                    return;
                }

                const appear = smoothstep(0, 1, intro * 1.8 - (index / points.length) * 0.8);
                const { x, y, scale } = project(point);
                const depth = (point[2] + 1) / 2;
                const match = front ? smoothstep(CONE_COS, 0.995, similarity(point, activeQuery)) : 0;
                const size = (0.45 + depth * 0.75 + match * 1.5) * scale * appear;

                if (size < 0.05) {
                    return;
                }

                // Similar points get larger and darker. The accent colour stays with the lines.
                draw.globalAlpha = Math.min(1, 0.1 + depth * depth * 0.5 + match * 0.5) * appear;
                draw.fillStyle = palette.ink;
                draw.beginPath();
                draw.arc(x, y, size, 0, Math.PI * 2);
                draw.fill();

                if (match > 0.01) {
                    draw.fillStyle = palette.accent;
                    draw.globalAlpha = match * 0.07 * appear;
                    draw.beginPath();
                    draw.arc(x, y, size * 3, 0, Math.PI * 2);
                    draw.fill();
                }
            });
        };

        drawPoints(false);
        drawPoints(true);

        // The cone of similarity around the query, as a circle on the sphere.
        const [first, second] = tangents(activeQuery);
        const cone = Array.from({ length: RING_STEPS + 1 }, (_, step): Vector => {
            const angle = (step / RING_STEPS) * Math.PI * 2;
            const side = Math.sin(CONE);

            return [0, 1, 2].map(
                (axis) => activeQuery[axis] * CONE_COS + (first[axis] * Math.cos(angle) + second[axis] * Math.sin(angle)) * side,
            ) as Vector;
        });
        const linksIn = smoothstep(0.6, 1, intro);

        draw.strokeStyle = palette.accent;
        strokePath(cone, 0.38 * linksIn, 0);

        // Thin lines to the nearest neighbours. They fade in and out, so a change of neighbours is soft.
        const origin = project(activeQuery);

        points.forEach((point, index) => {
            const wanted = neighbors.has(index) && point[2] > 0 ? 1 : 0;
            linked[index] = moving ? linked[index] + (wanted - linked[index]) * Math.min(elapsed / 240, 1) : wanted;

            if (linked[index] > 0.01) {
                const to = project(point);

                draw.globalAlpha = linked[index] * 0.7 * linksIn;
                draw.beginPath();
                draw.moveTo(origin.x, origin.y);
                draw.lineTo(to.x, to.y);
                draw.stroke();
                draw.beginPath();
                draw.arc(to.x, to.y, 4.2 * to.scale, 0, Math.PI * 2);
                draw.stroke();
            }
        });

        // The query itself.
        draw.fillStyle = palette.accent;
        draw.globalAlpha = 0.16 * linksIn;
        draw.beginPath();
        draw.arc(origin.x, origin.y, 11, 0, Math.PI * 2);
        draw.fill();
        draw.globalAlpha = linksIn;
        draw.beginPath();
        draw.arc(origin.x, origin.y, 2.6, 0, Math.PI * 2);
        draw.fill();

        draw.globalAlpha = 1;
    }

    function loop(now: number) {
        render(now, true);
        frame = requestAnimationFrame(loop);
    }

    function start() {
        cancelAnimationFrame(frame);

        if (!visible || document.hidden || width === 0) {
            return;
        }

        if (reducedMotion.matches) {
            render(performance.now(), false);
            return;
        }

        lastFrameAt = performance.now();
        startedAt ||= lastFrameAt;
        frame = requestAnimationFrame(loop);
    }

    new ResizeObserver(() => {
        layout();
        start();
    }).observe(canvas);

    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        start();
    }).observe(canvas);

    // The theme switch changes the colours.
    new MutationObserver(() => {
        palette = readPalette();
        start();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

    document.addEventListener("visibilitychange", start);
    reducedMotion.addEventListener("change", start);

    hero.addEventListener("pointermove", (event) => {
        const bounds = canvas.getBoundingClientRect();
        const x = (event.clientX - bounds.left - centerX) / radius;
        const y = (event.clientY - bounds.top - centerY) / radius;
        const distance = Math.hypot(x, y);

        // Only a pointer near the sphere moves the query.
        if (event.pointerType === "touch" || radius === 0 || distance > 1.5) {
            pointer = null;
            return;
        }

        const reach = Math.min(distance, 0.86) / (distance || 1);

        pointer = [x * reach, y * reach, Math.sqrt(1 - Math.min(distance, 0.86) ** 2)];
    });
    hero.addEventListener("pointerleave", () => {
        pointer = null;
    });
}

function smoothstep(from: number, to: number, value: number) {
    const position = Math.max(0, Math.min(1, (value - from) / (to - from)));

    return position * position * (3 - 2 * position);
}
