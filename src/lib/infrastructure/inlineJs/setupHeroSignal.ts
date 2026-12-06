import { blend, buildDotField, embeddingAt, similarity, wanderingQuery, type Embedding, type FieldDot } from "./heroSimilarityField";

interface Palette {
    accent: string;
    dot: string;
}

const SPACING = 19;
const INTRO_MS = 1800;
/** How fast the query follows the pointer: time in ms to cover most of the way. */
const FOLLOW_MS = 260;

/**
 * The animation in the hero of the home page: a field of dots that shows a
 * vector search. Every dot has an embedding. A query moves slowly through the
 * space, and each dot grows with its cosine similarity to the query. The best
 * matches take the accent colour. When the visitor points at a place, that
 * place becomes the query, so all places similar to it light up.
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

    let width = 0;
    let height = 0;
    let dots: FieldDot[] = [];
    let palette = readPalette();
    let pointer: { x: number; y: number } | null = null;
    let pointerQuery: Embedding | null = null;
    let pointerStrength = 0;
    let startedAt = 0;
    let lastFrameAt = 0;
    let frame = 0;
    let visible = false;

    function readPalette(): Palette {
        const styles = getComputedStyle(canvas);
        const value = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;

        return {
            accent: value("--accent", "#c2410c"),
            dot: value("--text-strong", "#111111"),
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
        dots = buildDotField(width, height, SPACING);
    }

    function render(now: number, moving: boolean) {
        const elapsed = moving ? Math.min(now - lastFrameAt, 64) : 0;
        const intro = moving ? Math.min((now - startedAt) / INTRO_MS, 1) : 1;
        lastFrameAt = now;

        // The query wanders on its own. The pointer takes it over, softly.
        let query = wanderingQuery(moving ? now / 1000 : 20);

        if (pointer) {
            const target = embeddingAt(pointer.x, pointer.y);
            pointerQuery = pointerQuery ? blend(pointerQuery, target, Math.min(elapsed / FOLLOW_MS, 1)) : target;
        }

        pointerStrength += ((pointer ? 1 : 0) - pointerStrength) * Math.min(elapsed / 420, 1);

        if (pointerQuery && pointerStrength > 0.002) {
            query = blend(query, pointerQuery, pointerStrength);
        } else if (!pointer) {
            pointerQuery = null;
        }

        draw.clearRect(0, 0, width, height);

        // Two passes, so the canvas changes colour only once.
        const sizes = dots.map((dot) => {
            // The field appears as a wave that runs in from the right edge.
            const appear = smoothstep(0, 1, intro * 1.7 - ((width - dot.x) / width) * 0.7);
            const match = smoothstep(0.5, 1, similarity(query, dot.embedding));

            return { appear, match, radius: (0.7 + match * match * 2.9) * appear };
        });

        draw.fillStyle = palette.dot;
        dots.forEach((dot, index) => {
            const { appear, match, radius } = sizes[index];

            if (radius > 0.05) {
                draw.globalAlpha = (0.14 + match * 0.34) * appear;
                draw.beginPath();
                draw.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
                draw.fill();
            }
        });

        draw.fillStyle = palette.accent;
        dots.forEach((dot, index) => {
            const { appear, match, radius } = sizes[index];
            const best = smoothstep(0.8, 0.98, match);

            if (best > 0.01) {
                draw.globalAlpha = best * appear;
                draw.beginPath();
                draw.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
                draw.fill();
            }
        });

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
        if (event.pointerType === "touch") {
            return;
        }

        const bounds = canvas.getBoundingClientRect();
        pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    });
    hero.addEventListener("pointerleave", () => {
        pointer = null;
    });
}

function smoothstep(from: number, to: number, value: number) {
    const position = Math.max(0, Math.min(1, (value - from) / (to - from)));

    return position * position * (3 - 2 * position);
}
