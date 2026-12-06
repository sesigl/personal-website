import { buildSignalGraph, type SignalGraph } from "./heroSignalGraph";

interface Pulse {
    from: number;
    to: number;
    /** 0 at `from`, 1 at `to`. */
    progress: number;
    speed: number;
}

interface Palette {
    accent: string;
    line: string;
    node: string;
}

const PULSE_COUNT = 4;
const INTRO_IN_MS = 1600;
const POINTER_REACH = 150;
/** One node per this many square pixels, so the network looks alike on every screen. */
const AREA_PER_NODE = 6200;

/**
 * The animation in the hero of the home page: a small network of nodes with
 * signals that travel from node to node. It stands for the topics of the site
 * (systems, search, agents) and reacts to the pointer.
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
    let graph: SignalGraph = { nodes: [], edges: [], neighbors: [] };
    let positions: { x: number; y: number }[] = [];
    let glow: number[] = [];
    let pulses: Pulse[] = [];
    let palette = readPalette();
    let pointer: { x: number; y: number } | null = null;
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
            line: value("--text-faint", "#8a8a85"),
            node: value("--text-strong", "#111111"),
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

        const count = Math.max(12, Math.min(40, Math.round((width * height) / AREA_PER_NODE)));
        graph = buildSignalGraph(width, height, count, Math.random);
        positions = graph.nodes.map((node) => ({ x: node.x, y: node.y }));
        glow = graph.nodes.map(() => 0);
        pulses = Array.from({ length: Math.min(PULSE_COUNT, graph.edges.length) }, (_, index) => newPulse(index / PULSE_COUNT));
    }

    function newPulse(progress = 0): Pulse {
        const [from, to] = graph.edges[Math.floor(Math.random() * graph.edges.length)];

        return { from, to, progress, speed: 0.00035 + Math.random() * 0.00035 };
    }

    /** At a node the pulse picks the next connection, and avoids going straight back. */
    function advance(pulse: Pulse) {
        const options = graph.neighbors[pulse.to].filter((next) => next !== pulse.from);
        const next = options.length > 0 ? options[Math.floor(Math.random() * options.length)] : pulse.from;

        glow[pulse.to] = 1;
        pulse.from = pulse.to;
        pulse.to = next;
        pulse.progress = 0;
    }

    function render(now: number, moving: boolean) {
        const elapsed = moving ? Math.min(now - lastFrameAt, 64) : 0;
        const intro = moving ? easeOut(Math.min((now - startedAt) / INTRO_IN_MS, 1)) : 1;
        lastFrameAt = now;

        pointerStrength += ((pointer ? 1 : 0) - pointerStrength) * Math.min(elapsed / 180, 1);

        graph.nodes.forEach((node, index) => {
            // A slow drift, and a slight shift against the pointer: close nodes move more than far ones.
            const drift = moving ? now * 0.00035 : 0;
            const shiftX = pointer ? ((pointer.x - width / 2) / width) * -14 * node.depth * pointerStrength : 0;
            const shiftY = pointer ? ((pointer.y - height / 2) / height) * -10 * node.depth * pointerStrength : 0;

            positions[index].x = node.x + Math.sin(drift + node.phase) * 7 * node.depth + shiftX;
            positions[index].y = node.y + Math.cos(drift * 0.8 + node.phase) * 7 * node.depth + shiftY;
            glow[index] = Math.max(0, glow[index] - elapsed / 900);
        });

        draw.clearRect(0, 0, width, height);
        draw.lineCap = "round";

        const nearPointer = (point: { x: number; y: number }) =>
            pointer ? Math.max(0, 1 - Math.hypot(point.x - pointer.x, point.y - pointer.y) / POINTER_REACH) * pointerStrength : 0;

        graph.edges.forEach(([from, to], index) => {
            const a = positions[from];
            const b = positions[to];
            // The connections draw themselves one after the other when the page opens.
            const drawn = Math.max(0, Math.min(1, intro * 1.6 - (index / graph.edges.length) * 0.6));
            const lit = Math.max(glow[from], glow[to]) * 0.35 + Math.max(nearPointer(a), nearPointer(b)) * 0.4;

            draw.globalAlpha = 0.16 + lit;
            draw.strokeStyle = lit > 0.2 ? palette.accent : palette.line;
            draw.lineWidth = 1;
            draw.beginPath();
            draw.moveTo(a.x, a.y);
            draw.lineTo(a.x + (b.x - a.x) * drawn, a.y + (b.y - a.y) * drawn);
            draw.stroke();
        });

        // The pointer joins the network: nodes in reach link to it.
        if (pointer && pointerStrength > 0.01) {
            positions.forEach((position) => {
                const reach = nearPointer(position);

                if (reach > 0) {
                    draw.globalAlpha = reach * 0.5;
                    draw.strokeStyle = palette.accent;
                    draw.beginPath();
                    draw.moveTo(position.x, position.y);
                    draw.lineTo(pointer!.x, pointer!.y);
                    draw.stroke();
                }
            });
        }

        if (moving && intro >= 1) {
            pulses.forEach((pulse) => {
                pulse.progress += pulse.speed * elapsed;

                if (pulse.progress >= 1) {
                    advance(pulse);
                }

                const a = positions[pulse.from];
                const b = positions[pulse.to];
                const eased = easeInOut(pulse.progress);
                const headX = a.x + (b.x - a.x) * eased;
                const headY = a.y + (b.y - a.y) * eased;
                const tail = Math.max(0, eased - 0.28);
                const trail = draw.createLinearGradient(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail, headX, headY);

                trail.addColorStop(0, "transparent");
                trail.addColorStop(1, palette.accent);

                draw.globalAlpha = 0.9;
                draw.strokeStyle = trail;
                draw.lineWidth = 1.6;
                draw.beginPath();
                draw.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
                draw.lineTo(headX, headY);
                draw.stroke();

                draw.shadowColor = palette.accent;
                draw.shadowBlur = 12;
                draw.fillStyle = palette.accent;
                draw.beginPath();
                draw.arc(headX, headY, 2.4, 0, Math.PI * 2);
                draw.fill();
                draw.shadowBlur = 0;
            });
        }

        graph.nodes.forEach((node, index) => {
            const { x, y } = positions[index];
            const appear = Math.max(0, Math.min(1, intro * 1.8 - (index / graph.nodes.length) * 0.8));
            const lit = Math.max(glow[index], nearPointer(positions[index]));
            const radius = (1.2 + node.depth * 2) * appear;

            if (glow[index] > 0) {
                // A ring that widens and fades after a signal arrived.
                draw.globalAlpha = glow[index] * 0.5;
                draw.strokeStyle = palette.accent;
                draw.lineWidth = 1;
                draw.beginPath();
                draw.arc(x, y, radius + (1 - glow[index]) * 16, 0, Math.PI * 2);
                draw.stroke();
            }

            draw.globalAlpha = (0.25 + node.depth * 0.45) * appear + lit * 0.3;
            draw.fillStyle = lit > 0.25 ? palette.accent : palette.node;
            draw.beginPath();
            draw.arc(x, y, radius + lit * 1.2, 0, Math.PI * 2);
            draw.fill();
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

const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);
const easeInOut = (value: number) => (value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2);
