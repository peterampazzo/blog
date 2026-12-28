import { describe, expect, it } from "vitest";

import { buildStoryGraph } from "@/lib/story-graph";

const numbers = (path: string) => (path.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);

const collapsed = [76, 172, 268, 364, 460, 556, 652, 748].map((y, index) => ({
  y,
  branch:
    ["work", "community", "side", "community", "work", "side", "community", "community"][index] ??
    "work",
}));

describe("story path geometry", () => {
  it("draws one lane per branch that leaves the main line and returns to it", () => {
    const graph = buildStoryGraph({ height: 830, gutter: 88, nodes: collapsed });

    expect(graph.branches.map((branch) => branch.id)).toEqual(["work", "community", "side"]);
    for (const branch of graph.branches) {
      const points = numbers(branch.path);
      // Starts and ends exactly on the main line.
      expect(points.slice(0, 2)).toEqual([graph.mainX, branch.forkY]);
      expect(points.slice(-2)).toEqual([graph.mainX, branch.mergeY]);
      // The fork and merge sit on the drawn part of the main line.
      expect(branch.forkY).toBeGreaterThanOrEqual(graph.top);
      expect(branch.mergeY).toBeLessThanOrEqual(graph.bottom);
      // Every milestone sits on the straight part of its own lane.
      const [laneTop, laneBottom] = [points[7] ?? NaN, points[9] ?? NaN];
      for (const node of branch.nodes) {
        expect(node.y).toBeGreaterThanOrEqual(laneTop);
        expect(node.y).toBeLessThanOrEqual(laneBottom);
      }
      expect(branch.x).toBeGreaterThan(graph.mainX);
      expect(branch.x).toBeLessThan(88);
    }
    // Branches run in parallel: all three are open at the same time.
    const latestFork = Math.max(...graph.branches.map((branch) => branch.forkY));
    const earliestMerge = Math.min(...graph.branches.map((branch) => branch.mergeY));
    expect(latestFork).toBeLessThan(earliestMerge);
  });

  it("stays connected when a milestone expands and pushes the others down", () => {
    const expanded = collapsed.map((node, index) =>
      index > 2 ? { ...node, y: node.y + 140 } : node,
    );
    const graph = buildStoryGraph({ height: 970, gutter: 60, nodes: expanded });

    for (const branch of graph.branches) {
      const points = numbers(branch.path);
      expect(points.slice(0, 2)).toEqual([graph.mainX, branch.forkY]);
      expect(points.slice(-2)).toEqual([graph.mainX, branch.mergeY]);
      expect(branch.mergeY).toBeLessThanOrEqual(graph.bottom);
      expect(branch.nodes.map((node) => node.y)).toEqual(
        expanded.filter((node) => node.branch === branch.id).map((node) => node.y),
      );
    }
  });

  it("never draws outside the container, even when milestones touch its edges", () => {
    const graph = buildStoryGraph({
      height: 120,
      gutter: 60,
      nodes: [
        { branch: "work", y: 4 },
        { branch: "side", y: 118 },
      ],
    });

    for (const branch of graph.branches) {
      for (const [index, value] of numbers(branch.path).entries()) {
        if (index % 2 === 1) {
          expect(value).toBeGreaterThanOrEqual(graph.top);
          expect(value).toBeLessThanOrEqual(graph.bottom);
        }
        expect(Number.isFinite(value)).toBe(true);
      }
    }
  });
});
