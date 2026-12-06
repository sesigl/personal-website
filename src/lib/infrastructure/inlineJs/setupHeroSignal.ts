import { buildBrain, rotate } from "./heroNeuralBrain";

interface Palette {
    accent: string;
    ink: string;
}

/** A signal on its way from one neuron to the next. */
interface Signal {
    from: number;
    to: number;
    /** 0 at `from`, 1 at `to`. */
    progress: number;
    speed: number;
    /** Gets weaker with every neuron it passes. */
    energy: number;
}

const NEURON_COUNT = 440;
const MAX_SIGNALS = 110;
const INTRO_MS = 2400;
/** The brain sways from side to side. One sway takes this long. */
const SWAY_MS = 70_000;
const TILT = 0.2;
/** Distance of the viewer in brain lengths. Smaller means stronger perspective. */
const VIEW_DISTANCE = 4.2;
/** Time between two neurons that fire on their own, in ms. */
const IDLE_FIRE_MS = 420;
/** The same near the pointer. */
const POINTER_FIRE_MS = 70;
const POINTER_REACH = 120;
/** After it fired, a neuron rests for this long. This stops signals from running in circles. */
const REST_MS = 900;

/**
 * The animation in the hero of the home page: an abstract brain made of
 * neurons and their connections, in 3D. A neuron that fires sends signals to
 * its neighbours, which can fire too, so activity spreads and fades. Near the
 * pointer the neurons fire much more often.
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
    const brain = buildBrain(NEURON_COUNT, Math.random);
    const charge = brain.nodes.map(() => 0);
    const restUntil = brain.nodes.map(() => 0);
    const excite = brain.nodes.map(() => 0);
    const screen = brain.nodes.map(() => ({ x: 0, y: 0, scale: 1, depth: 0 }));

    let signals: Signal[] = [];
    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let size = 0;
    let palette = readPalette();
    let pointer: { x: number; y: number } | null = null;
    let pointerStrength = 0;
    let idleTimer = 0;
    let pointerTimer = 0;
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

        size = Math.min(width * 0.43, height * 0.62);
        centerX = width - size * 1.16;
        centerY = height * 0.5;
    }

    /** A neuron fires: it lights up and sends signals to some of its neighbours. */
    function fire(neuron: number, energy: number, cameFrom: number, now: number) {
        charge[neuron] = Math.max(charge[neuron], energy);

        if (restUntil[neuron] > now || energy < 0.2) {
            return;
        }

        restUntil[neuron] = now + REST_MS;

        brain.neighbors[neuron].forEach((next) => {
            const chance = 0.5 * energy + 0.3 * excite[neuron];

            if (next !== cameFrom && signals.length < MAX_SIGNALS && Math.random() < chance) {
                signals.push({ from: neuron, to: next, progress: 0, speed: 0.0016 + Math.random() * 0.0012, energy: energy * 0.78 });
            }
        });
    }

    function simulate(now: number, elapsed: number) {
        idleTimer += elapsed;
        pointerTimer += elapsed * pointerStrength;

        if (idleTimer > IDLE_FIRE_MS) {
            idleTimer = 0;
            fire(Math.floor(Math.random() * brain.nodes.length), 1, -1, now);
        }

        if (pointerTimer > POINTER_FIRE_MS) {
            pointerTimer = 0;

            const near = excite.flatMap((value, index) => (value > 0.25 ? [index] : []));

            if (near.length > 0) {
                fire(near[Math.floor(Math.random() * near.length)], 1, -1, now);
            }
        }

        signals = signals.filter((signal) => {
            signal.progress += signal.speed * elapsed;

            if (signal.progress < 1) {
                return true;
            }

            fire(signal.to, signal.energy, signal.from, now);
            return false;
        });

        charge.forEach((value, index) => {
            charge[index] = Math.max(0, value - elapsed / 700);
        });
    }

    function render(now: number, moving: boolean) {
        const elapsed = moving ? Math.min(now - lastFrameAt, 64) : 0;
        const intro = moving ? Math.min((now - startedAt) / INTRO_MS, 1) : 1;
        const yaw = -0.5 + (moving ? 0.42 * Math.sin((now / SWAY_MS) * Math.PI * 2) : 0);
        lastFrameAt = now;

        pointerStrength += ((pointer ? 1 : 0) - pointerStrength) * Math.min(elapsed / 260, 1);

        brain.nodes.forEach((node, index) => {
            const point = rotate(node, yaw, TILT);
            const scale = VIEW_DISTANCE / (VIEW_DISTANCE - point[2]);
            const place = screen[index];

            place.x = centerX + point[0] * size * scale;
            place.y = centerY + point[1] * size * scale;
            place.scale = scale;
            place.depth = Math.max(0, Math.min(1, (point[2] + 0.9) / 1.8));
            excite[index] = pointer
                ? Math.max(0, 1 - Math.hypot(place.x - pointer.x, place.y - pointer.y) / POINTER_REACH) * pointerStrength
                : 0;
        });

        if (moving && intro >= 1) {
            simulate(now, elapsed);
        }

        draw.clearRect(0, 0, width, height);
        draw.lineCap = "round";

        // The connections. They draw themselves from the front of the brain to the back.
        const drawn = (index: number) => smoothstep(0, 1, intro * 1.7 - (1 - (brain.nodes[index][0] + 1) / 2) * 0.7);

        draw.strokeStyle = palette.ink;
        draw.lineWidth = 0.6;
        brain.edges.forEach(([from, to]) => {
            const a = screen[from];
            const b = screen[to];
            const depth = (a.depth + b.depth) / 2;

            draw.globalAlpha = (0.035 + depth * depth * 0.17) * Math.min(drawn(from), drawn(to));
            draw.beginPath();
            draw.moveTo(a.x, a.y);
            draw.lineTo(b.x, b.y);
            draw.stroke();
        });

        // Connections that carry activity, or that are near the pointer, glow.
        draw.strokeStyle = palette.accent;
        draw.lineWidth = 0.8;
        brain.edges.forEach(([from, to]) => {
            const lit = Math.min(charge[from], charge[to]) * 0.5 + Math.min(excite[from], excite[to]) * 0.5;

            if (lit > 0.02) {
                draw.globalAlpha = lit * (0.35 + ((screen[from].depth + screen[to].depth) / 2) * 0.5);
                draw.beginPath();
                draw.moveTo(screen[from].x, screen[from].y);
                draw.lineTo(screen[to].x, screen[to].y);
                draw.stroke();
            }
        });

        draw.fillStyle = palette.ink;
        brain.nodes.forEach((_, index) => {
            const { x, y, scale, depth } = screen[index];
            const active = Math.max(charge[index], excite[index] * 0.6);
            const radius = (0.5 + depth * 0.9 + active * 0.9) * scale * drawn(index);

            if (radius > 0.05) {
                draw.globalAlpha = Math.min(1, 0.12 + depth * depth * 0.6 + active * 0.4) * drawn(index);
                draw.beginPath();
                draw.arc(x, y, radius, 0, Math.PI * 2);
                draw.fill();
            }
        });

        // The signals, and the glow of the neurons that fired.
        draw.fillStyle = palette.accent;
        draw.strokeStyle = palette.accent;
        draw.lineWidth = 1.1;
        signals.forEach((signal) => {
            const a = screen[signal.from];
            const b = screen[signal.to];
            const head = easeInOut(signal.progress);
            const tail = Math.max(0, head - 0.35);
            const depth = 0.45 + ((a.depth + b.depth) / 2) * 0.55;
            const x = a.x + (b.x - a.x) * head;
            const y = a.y + (b.y - a.y) * head;

            draw.globalAlpha = signal.energy * depth * 0.7;
            draw.beginPath();
            draw.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
            draw.lineTo(x, y);
            draw.stroke();
            draw.globalAlpha = signal.energy * depth;
            draw.beginPath();
            draw.arc(x, y, 1.5, 0, Math.PI * 2);
            draw.fill();
        });

        brain.nodes.forEach((_, index) => {
            const glow = Math.max(charge[index], excite[index] * 0.45);

            if (glow > 0.02) {
                const { x, y, scale, depth } = screen[index];

                draw.globalAlpha = glow * (0.08 + depth * 0.12);
                draw.beginPath();
                draw.arc(x, y, (3 + glow * 5) * scale, 0, Math.PI * 2);
                draw.fill();
                draw.globalAlpha = glow * (0.4 + depth * 0.6);
                draw.beginPath();
                draw.arc(x, y, (0.5 + depth * 0.9) * scale, 0, Math.PI * 2);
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
        const bounds = canvas.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;

        pointer = event.pointerType === "touch" || x < 0 || x > bounds.width ? null : { x, y };
    });
    hero.addEventListener("pointerleave", () => {
        pointer = null;
    });
}

function smoothstep(from: number, to: number, value: number) {
    const position = Math.max(0, Math.min(1, (value - from) / (to - from)));

    return position * position * (3 - 2 * position);
}

const easeInOut = (value: number) => (value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2);
