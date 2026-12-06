import { describe, expect, it } from "vitest";
import { buildSignalGraph } from "./heroSignalGraph";

/** A small repeatable random number generator. */
function seeded(seed: number) {
    return () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };
}

describe("buildSignalGraph", () => {
    const graph = buildSignalGraph(520, 380, 28, seeded(7));

    it("places every node inside the area", () => {
        expect(graph.nodes).toHaveLength(28);
        for (const node of graph.nodes) {
            expect(node.x).toBeGreaterThanOrEqual(0);
            expect(node.x).toBeLessThanOrEqual(520);
            expect(node.y).toBeGreaterThanOrEqual(0);
            expect(node.y).toBeLessThanOrEqual(380);
            expect(node.depth).toBeGreaterThan(0);
            expect(node.depth).toBeLessThanOrEqual(1);
        }
    });

    it("connects every node, so a pulse can always travel on", () => {
        for (const linked of graph.neighbors) {
            expect(linked.length).toBeGreaterThanOrEqual(1);
        }
    });

    it("lists each connection once and in both directions of the neighbour lists", () => {
        const keys = graph.edges.map(([from, to]) => `${from}-${to}`);

        expect(new Set(keys).size).toBe(keys.length);
        for (const [from, to] of graph.edges) {
            expect(from).toBeLessThan(to);
            expect(graph.neighbors[from]).toContain(to);
            expect(graph.neighbors[to]).toContain(from);
        }
    });

    it("spreads the nodes instead of stacking them", () => {
        const gaps = graph.nodes.flatMap((node, index) =>
            graph.nodes.slice(index + 1).map((other) => Math.hypot(node.x - other.x, node.y - other.y))
        );

        expect(Math.min(...gaps)).toBeGreaterThan(20);
    });

    it("builds the same layout from the same random numbers", () => {
        expect(buildSignalGraph(520, 380, 28, seeded(7))).toEqual(graph);
    });
});
