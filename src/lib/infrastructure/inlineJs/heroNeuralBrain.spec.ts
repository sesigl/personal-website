import { describe, expect, it } from "vitest";
import { buildBrain, FISSURE, rotate } from "./heroNeuralBrain";

function seededRandom(seed: number) {
    return () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;

        return seed / 4294967296;
    };
}

describe("hero neural brain", () => {
    const brain = buildBrain(300, seededRandom(11));
    const extent = (axis: number) => Math.max(...brain.nodes.map((node) => node[axis])) - Math.min(...brain.nodes.map((node) => node[axis]));

    it("has the proportions of a brain: longer than wide, wider than tall", () => {
        expect(brain.nodes).toHaveLength(300);
        expect(extent(0)).toBeGreaterThan(extent(2));
        expect(extent(2)).toBeGreaterThan(extent(1));
        expect(extent(0)).toBeLessThan(2.3);
    });

    it("has two halves with a gap between them in the upper part", () => {
        const upper = brain.nodes.filter((node) => node[1] < 0);

        expect(upper.every((node) => Math.abs(node[2]) >= FISSURE)).toBe(true);
        expect(upper.some((node) => node[2] > 0.4)).toBe(true);
        expect(upper.some((node) => node[2] < -0.4)).toBe(true);
    });

    it("connects every neuron, each connection once and in both directions", () => {
        const keys = brain.edges.map(([from, to]) => `${from}-${to}`);

        expect(new Set(keys).size).toBe(keys.length);
        expect(brain.edges.every(([from, to]) => from < to)).toBe(true);
        expect(brain.neighbors.every((list) => list.length >= 3)).toBe(true);
        brain.edges.forEach(([from, to]) => {
            expect(brain.neighbors[from]).toContain(to);
            expect(brain.neighbors[to]).toContain(from);
        });
    });

    it("connects only neurons that are close to each other", () => {
        const longest = Math.max(...brain.edges.map(([from, to]) => Math.hypot(...brain.nodes[from].map((value, axis) => value - brain.nodes[to][axis]))));

        expect(longest).toBeLessThan(0.6);
    });

    it("is repeatable with the same random numbers", () => {
        expect(buildBrain(40, seededRandom(3))).toEqual(buildBrain(40, seededRandom(3)));
    });

    it("rotates around the vertical axis and tilts, and keeps the length", () => {
        const quarter = rotate([0, 0, 1], Math.PI / 2, 0);

        expect(quarter[0]).toBeCloseTo(1, 10);
        expect(quarter[2]).toBeCloseTo(0, 10);
        expect(rotate([0, 1, 0], 0, Math.PI / 2)[2]).toBeCloseTo(1, 10);
        expect(Math.hypot(...rotate([0.6, 0.48, 0.64], 1.1, 0.4))).toBeCloseTo(1, 10);
    });
});
