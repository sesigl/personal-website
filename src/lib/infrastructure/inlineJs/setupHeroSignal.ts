import { buildBrain, rotate } from "./heroNeuralBrain";

interface Palette {
    /** Colour of signals and glow. */
    accent: string;
    /** Colour of connections that carry activity. Darker than the accent in the light theme. */
    active: string;
    ink: string;
    dark: boolean;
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
const INTRO_MS = 1800;
/** The brain sways from side to side. One sway takes this long. */
const SWAY_MS = 70_000;
const TILT = 0.2;
/** Distance of the viewer in brain lengths. Smaller means stronger perspective. */
const VIEW_DISTANCE = 4.2;
/** Time between two neurons that fire on their own, in ms. */
const IDLE_FIRE_MS = 280;
/** The same near the pointer. A little slower in the light theme, where signals stand out more. */
const POINTER_FIRE_MS = 120;
const POINTER_REACH = 170;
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

    const glowSprite = document.createElement("canvas");

    let signals: Signal[] = [];
    let introDone = false;
    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let size = 0;
    let palette: Palette = { accent: "", active: "", ink: "", dark: false };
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

        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        const accent = value("--accent", "#c2410c");

        paintGlowSprite(accent);

        return {
            accent,
            active: dark ? accent : value("--accent-text", accent),
            ink: value("--text-strong", "#111111"),
            dark,
        };
    }

    /** A soft round glow, painted once per theme and then stamped for every neuron that is active. */
    function paintGlowSprite(color: string) {
        const sprite = glowSprite.getContext("2d");

        glowSprite.width = glowSprite.height = 64;

        if (!sprite) {
            return;
        }

        const gradient = sprite.createRadialGradient(32, 32, 0, 32, 32, 32);

        // The canvas has no "colour to transparent" gradient that keeps the hue, so fade the opacity in steps.
        [1, 0.55, 0.26, 0.1, 0.03, 0].forEach((opacity, step) => {
            sprite.globalAlpha = 1;
            gradient.addColorStop(step / 5, withOpacity(sprite, color, opacity));
        });
        sprite.fillStyle = gradient;
        sprite.fillRect(0, 0, 64, 64);
    }

    function glow(x: number, y: number, radius: number, alpha: number) {
        draw.globalAlpha = Math.min(1, alpha);
        draw.drawImage(glowSprite, x - radius, y - radius, radius * 2, radius * 2);
    }

    palette = readPalette();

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

        size = Math.min(width * 0.37, height * 0.56);
        centerX = width - size * 1.24;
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
            const chance = 0.6 * energy + 0.25 * excite[neuron];

            if (next !== cameFrom && signals.length < MAX_SIGNALS && Math.random() < chance) {
                signals.push({ from: neuron, to: next, progress: 0, speed: 0.0011 + Math.random() * 0.0008, energy: energy * 0.87 });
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

        if (pointerTimer > (palette.dark ? POINTER_FIRE_MS : POINTER_FIRE_MS * 1.35)) {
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
            charge[index] = Math.max(0, value - elapsed / 1100);
        });
    }

    function render(now: number, moving: boolean) {
        const elapsed = moving ? Math.min(now - lastFrameAt, 64) : 0;
        const intro = moving ? Math.min((now - startedAt) / INTRO_MS, 1) : 1;
        const yaw = -0.5 + (moving ? 0.34 * Math.sin((now / SWAY_MS) * Math.PI * 2) : 0);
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
                ? Math.max(0, 1 - Math.hypot(place.x - pointer.x, place.y - pointer.y) / POINTER_REACH) ** 2 * pointerStrength
                : 0;
        });

        if (moving && intro >= 1) {
            if (!introDone) {
                // The intro ends with one wave of activity that starts at the front of the brain.
                introDone = true;
                brain.nodes
                    .map((node, index) => ({ index, front: node[0] }))
                    .sort((a, b) => b.front - a.front)
                    .slice(0, 6)
                    .forEach(({ index }) => fire(index, 1, -1, now));
            }

            simulate(now, elapsed);
        }

        draw.clearRect(0, 0, width, height);
        draw.lineCap = "round";

        // The connections. They draw themselves from the front of the brain to the back.
        const drawn = (index: number) => smoothstep(0, 1, intro * 1.7 - (1 - (brain.nodes[index][0] + 1) / 2) * 0.7);

        const lineStrength = palette.dark ? 1.25 : 0.85;

        draw.strokeStyle = palette.ink;
        brain.edges.forEach(([from, to]) => {
            const a = screen[from];
            const b = screen[to];
            const depth = (a.depth + b.depth) / 2;

            draw.lineWidth = 0.45 + depth * 0.5;
            draw.globalAlpha = Math.min(0.22, 0.02 + Math.pow(depth, 2.5) * 0.26) * lineStrength * Math.min(drawn(from), drawn(to));
            draw.beginPath();
            draw.moveTo(a.x, a.y);
            draw.lineTo(b.x, b.y);
            draw.stroke();
        });

        // Connections that carry activity glow. The pointer alone adds only a hint.
        draw.strokeStyle = palette.active;
        draw.lineWidth = 1;
        brain.edges.forEach(([from, to]) => {
            const lit = Math.min(charge[from], charge[to]) * 0.7 + Math.min(excite[from], excite[to]) * 0.12;

            if (lit > 0.02) {
                draw.globalAlpha = Math.min(1, lit * (0.35 + ((screen[from].depth + screen[to].depth) / 2) * 0.5) * (palette.dark ? 1 : 1.3));
                draw.beginPath();
                draw.moveTo(screen[from].x, screen[from].y);
                draw.lineTo(screen[to].x, screen[to].y);
                draw.stroke();
            }
        });

        draw.fillStyle = palette.ink;
        brain.nodes.forEach((_, index) => {
            const { x, y, scale, depth } = screen[index];
            const active = Math.max(charge[index], excite[index] * 0.3);
            const radius = (0.5 + depth * 0.9 + active * 0.8) * scale * drawn(index);

            if (radius > 0.05) {
                draw.globalAlpha = Math.min(1, 0.08 + depth * depth * 0.77 + active * 0.4) * drawn(index);
                draw.beginPath();
                draw.arc(x, y, radius, 0, Math.PI * 2);
                draw.fill();
            }
        });

        // The signals, and the glow of the neurons that fired. In the dark theme light adds up.
        draw.globalCompositeOperation = palette.dark ? "lighter" : "source-over";
        draw.fillStyle = palette.dark ? palette.accent : palette.active;
        draw.strokeStyle = palette.active;
        draw.lineWidth = 1.1;
        signals.forEach((signal) => {
            const a = screen[signal.from];
            const b = screen[signal.to];
            const head = easeInOut(signal.progress);
            const tail = Math.max(0, head - 0.5);
            const nearness = (a.depth + b.depth) / 2;
            const strength = signal.energy * (0.45 + nearness * 0.55);
            const x = a.x + (b.x - a.x) * head;
            const y = a.y + (b.y - a.y) * head;
            const trail = draw.createLinearGradient(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail, x, y);

            trail.addColorStop(0, withOpacity(draw, palette.active, 0));
            trail.addColorStop(1, palette.active);
            draw.strokeStyle = trail;
            draw.globalAlpha = Math.min(1, strength * (palette.dark ? 0.8 : 0.96));
            draw.beginPath();
            draw.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
            draw.lineTo(x, y);
            draw.stroke();
            glow(x, y, 5 + nearness * 2, strength * (palette.dark ? 0.5 : 0.3));
            draw.globalAlpha = strength;
            draw.beginPath();
            draw.arc(x, y, (palette.dark ? 1.2 : 1.5) + nearness * 0.8, 0, Math.PI * 2);
            draw.fill();
        });

        brain.nodes.forEach((_, index) => {
            const lit = Math.max(charge[index], excite[index] * 0.2);

            if (lit > 0.02) {
                const { x, y, scale, depth } = screen[index];

                glow(x, y, (palette.dark ? 9 + lit * 8 : 6 + lit * 5) * scale, lit * (0.3 + depth * 0.7) * (palette.dark ? 0.5 : 0.32));
                draw.globalAlpha = lit * (0.4 + depth * 0.6);
                draw.beginPath();
                draw.arc(x, y, (0.5 + depth * 0.9) * scale, 0, Math.PI * 2);
                draw.fill();
            }
        });

        draw.globalCompositeOperation = "source-over";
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

/** The colour with the given opacity, in a form every canvas gradient accepts. */
function withOpacity(context: CanvasRenderingContext2D, color: string, opacity: number) {
    context.fillStyle = color;

    const hex = String(context.fillStyle);

    if (!hex.startsWith("#") || hex.length !== 7) {
        return opacity === 0 ? "transparent" : color;
    }

    const channel = (start: number) => parseInt(hex.slice(start, start + 2), 16);

    return `rgba(${channel(1)}, ${channel(3)}, ${channel(5)}, ${opacity})`;
}

const easeInOut = (value: number) => (value < 0.5 ? 2 * value * value : 1 - Math.pow(-2 * value + 2, 2) / 2);
