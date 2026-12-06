export interface SignalNode {
    x: number;
    y: number;
    /** 0 is far away (small, faint, slow), 1 is close. */
    depth: number;
    /** Offset of the drift, so the nodes do not move in step. */
    phase: number;
}

export interface SignalGraph {
    nodes: SignalNode[];
    /** Pairs of node indexes, each pair once, smaller index first. */
    edges: [number, number][];
    /** For every node, the nodes it is connected to. */
    neighbors: number[][];
}

const CANDIDATES_PER_NODE = 14;
const LINKS_PER_NODE = 2;

/**
 * Lays out the network of the hero animation: nodes spread evenly over the
 * area, each linked to its nearest neighbours. `random` makes the layout
 * repeatable in tests.
 */
export function buildSignalGraph(width: number, height: number, count: number, random: () => number): SignalGraph {
    const nodes: SignalNode[] = [];
    const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

    // Best-candidate sampling: of several random points, keep the one farthest
    // from all nodes so far. This avoids clumps and holes.
    for (let index = 0; index < count; index++) {
        let best = { x: random() * width, y: random() * height };
        let bestDistance = -1;

        for (let attempt = 0; attempt < CANDIDATES_PER_NODE; attempt++) {
            const candidate = { x: random() * width, y: random() * height };
            const nearest = nodes.reduce((min, node) => Math.min(min, distance(node, candidate)), Infinity);

            if (nearest > bestDistance) {
                best = candidate;
                bestDistance = nearest;
            }
        }

        nodes.push({ ...best, depth: 0.25 + random() * 0.75, phase: random() * Math.PI * 2 });
    }

    const edgeKeys = new Set<string>();
    const edges: [number, number][] = [];
    const neighbors: number[][] = nodes.map(() => []);

    nodes.forEach((node, index) => {
        nodes
            .map((other, otherIndex) => ({ otherIndex, gap: distance(node, other) }))
            .filter(({ otherIndex }) => otherIndex !== index)
            .sort((a, b) => a.gap - b.gap)
            .slice(0, LINKS_PER_NODE)
            .forEach(({ otherIndex }) => {
                const pair: [number, number] = index < otherIndex ? [index, otherIndex] : [otherIndex, index];
                const key = pair.join("-");

                if (!edgeKeys.has(key)) {
                    edgeKeys.add(key);
                    edges.push(pair);
                    neighbors[pair[0]].push(pair[1]);
                    neighbors[pair[1]].push(pair[0]);
                }
            });
    });

    return { nodes, edges, neighbors };
}
