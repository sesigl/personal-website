/** A point in 3D. x goes to the front of the brain, y goes down, z goes to its left side. */
export type Vector = [number, number, number];

export interface NeuralBrain {
    nodes: Vector[];
    /** Pairs of node indexes, each pair once, smaller index first. */
    edges: [number, number][];
    /** For every node, the nodes it is connected to. */
    neighbors: number[][];
}

const CANDIDATES_PER_NODE = 6;
const LINKS_PER_NODE = 3;
/** Half the width of the gap between the two halves of the brain. */
export const FISSURE = 0.09;
const CEREBELLUM_SHARE = 0.11;

/**
 * The network of the hero animation: neurons in the shape of a brain, each
 * connected to its nearest neighbours. The brain is about 2 units long, has
 * two halves with a gap between them and a small cerebellum under the back.
 * `random` makes the result repeatable in tests.
 */
export function buildBrain(count: number, random: () => number): NeuralBrain {
    const nodes: Vector[] = [];
    const distance = (a: Vector, b: Vector) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

    // Best-candidate sampling: of several random places, keep the one farthest
    // from all neurons so far. This avoids clumps and holes.
    for (let index = 0; index < count; index++) {
        let best = randomPlace(random);
        let bestDistance = -1;

        for (let attempt = 0; attempt < CANDIDATES_PER_NODE; attempt++) {
            const candidate = randomPlace(random);
            const nearest = nodes.reduce((min, node) => Math.min(min, distance(node, candidate)), Infinity);

            if (nearest > bestDistance) {
                best = candidate;
                bestDistance = nearest;
            }
        }

        nodes.push(best);
    }

    const keys = new Set<string>();
    const edges: [number, number][] = [];
    const neighbors: number[][] = nodes.map(() => []);

    nodes.forEach((node, index) => {
        nodes
            .map((other, otherIndex) => ({ otherIndex, length: distance(node, other) }))
            .filter((entry) => entry.otherIndex !== index)
            .sort((a, b) => a.length - b.length)
            .slice(0, LINKS_PER_NODE)
            .forEach(({ otherIndex }) => {
                const edge: [number, number] = index < otherIndex ? [index, otherIndex] : [otherIndex, index];
                const key = edge.join("-");

                if (!keys.has(key)) {
                    keys.add(key);
                    edges.push(edge);
                    neighbors[edge[0]].push(edge[1]);
                    neighbors[edge[1]].push(edge[0]);
                }
            });
    });

    return { nodes, edges, neighbors };
}

function randomPlace(random: () => number): Vector {
    const down = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const flat = Math.sqrt(1 - down * down);
    const direction: Vector = [flat * Math.cos(angle), down, flat * Math.sin(angle)];
    // Most neurons are near the surface, like the cortex. Some are inside.
    const depth = random() < 0.85 ? 0.8 + 0.2 * random() : Math.cbrt(random()) * 0.8;
    const side = direction[2] < 0 ? -1 : 1;

    if (random() < CEREBELLUM_SHARE) {
        return [-0.5 + direction[0] * 0.28 * depth, 0.33 + direction[1] * 0.17 * depth, direction[2] * 0.42 * depth];
    }

    // Soft bumps on the surface, so the outline is not a plain ellipse.
    const bumps = 1 + 0.1 * Math.sin(direction[0] * 7 + direction[1] * 5) * Math.cos(direction[2] * 6);
    // The underside is flatter and shorter than the top.
    const under = Math.max(direction[1], 0);
    // The temporal lobes hang lower at the sides, a little in front of the middle.
    const temporal = 0.2 * Math.abs(direction[2]) * Math.exp(-((direction[0] - 0.15) ** 2) / 0.18);

    return [
        direction[0] * depth * bumps * (1 - 0.22 * under) + 0.04,
        direction[1] * depth * bumps * (direction[1] > 0 ? 0.42 + temporal : 0.72) - 0.06,
        side * (Math.abs(direction[2]) * depth * bumps * 0.74 + FISSURE),
    ];
}

/** Turns a point around the vertical axis by `yaw`, then tips it towards the viewer by `tilt` (radians). */
export function rotate(point: Vector, yaw: number, tilt: number): Vector {
    const x = point[0] * Math.cos(yaw) + point[2] * Math.sin(yaw);
    const z = -point[0] * Math.sin(yaw) + point[2] * Math.cos(yaw);

    return [x, point[1] * Math.cos(tilt) - z * Math.sin(tilt), point[1] * Math.sin(tilt) + z * Math.cos(tilt)];
}
