// Pure geometry for the story path: turns measured milestone positions into one connected SVG graph.
// Everything is in CSS pixels of the path container, so nothing is stretched or scaled.

export type StoryGraphInput = {
  /** Height of the path container. */
  height: number;
  /** Width of the gutter the graph is drawn in (the cards start here). */
  gutter: number;
  /** One entry per milestone, top to bottom: its branch and the vertical centre of its heading. */
  nodes: { branch: string; y: number }[];
};

export type StoryBranch = {
  id: string;
  x: number;
  forkY: number;
  mergeY: number;
  path: string;
  nodes: { index: number; y: number; link: string }[];
};

export type StoryGraph = {
  width: number;
  height: number;
  mainX: number;
  top: number;
  bottom: number;
  main: string;
  branches: StoryBranch[];
};

const MAIN_X = 8;
const END_INSET = 7;
const LEAD = 8;

const round = (value: number) => Math.round(value * 10) / 10;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function buildStoryGraph({ height, gutter, nodes }: StoryGraphInput): StoryGraph {
  const top = END_INSET;
  const bottom = Math.max(top, height - END_INSET);

  // Lanes in order of first appearance, like a git graph.
  const ids: string[] = [];
  for (const node of nodes) if (!ids.includes(node.branch)) ids.push(node.branch);

  const step = ids.length > 0 ? Math.max(8, (gutter - MAIN_X - 16) / ids.length) : 0;

  // The fork and merge curves scale with the tightest gap between milestones.
  const ys = nodes.map((node) => node.y).sort((a, b) => a - b);
  let minGap = 90;
  for (let i = 1; i < ys.length; i += 1) {
    const gap = (ys[i] ?? 0) - (ys[i - 1] ?? 0);
    if (gap > 0) minGap = Math.min(minGap, gap);
  }
  const curve = clamp(minGap * 0.4, 14, 34);

  const branches = ids.map((id, lane): StoryBranch => {
    const x = round(MAIN_X + step * (lane + 1));
    const own = nodes.flatMap((node, index) =>
      node.branch === id ? [{ index, y: round(node.y) }] : [],
    );
    const first = Math.min(...own.map((node) => node.y));
    const last = Math.max(...own.map((node) => node.y));

    // Leave the main line above the first milestone and rejoin it below the last one,
    // always inside the main line's own extent.
    const laneStart = clamp(first - LEAD, top + 4, bottom - 4);
    const laneEnd = clamp(last + LEAD, laneStart, bottom - 4);
    const forkY = round(clamp(laneStart - curve, top + 2, laneStart));
    const mergeY = round(clamp(laneEnd + curve, laneEnd, bottom - 2));
    const inH = laneStart - forkY;
    const outH = mergeY - laneEnd;

    const path = [
      `M ${MAIN_X} ${forkY}`,
      `C ${MAIN_X} ${round(forkY + inH * 0.6)}, ${x} ${round(forkY + inH * 0.4)}, ${x} ${round(laneStart)}`,
      `L ${x} ${round(laneEnd)}`,
      `C ${x} ${round(laneEnd + outH * 0.6)}, ${MAIN_X} ${round(laneEnd + outH * 0.4)}, ${MAIN_X} ${mergeY}`,
    ].join(" ");

    return {
      id,
      x,
      forkY,
      mergeY,
      path,
      nodes: own.map((node) => ({
        ...node,
        link: `M ${round(x + 8)} ${node.y} L ${round(gutter - 4)} ${node.y}`,
      })),
    };
  });

  return {
    width: round(gutter),
    height: round(height),
    mainX: MAIN_X,
    top,
    bottom: round(bottom),
    main: `M ${MAIN_X} ${top} L ${MAIN_X} ${round(bottom)}`,
    branches,
  };
}
