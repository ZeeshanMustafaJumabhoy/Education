/** Interests the quiz measures. The label completes "You enjoy ...". */
export const tagLabels = {
  logic: "solving logic puzzles",
  maths: "working with numbers",
  science: "understanding how living things and nature work",
  computers: "working with computers",
  building: "making things that work",
  investigating: "digging for the truth",
  protecting: "keeping people safe",
  explaining: "explaining ideas",
  helping: "helping people directly",
  listening: "listening closely",
  speaking: "speaking and persuading",
  creating: "coming up with new ideas",
  organising: "planning and organising",
  justice: "standing up for fairness",
  hands: "careful work with your hands",
  children: "being around children",
} as const;

export type Tag = keyof typeof tagLabels;

export const tagList = Object.keys(tagLabels) as [Tag, ...Tag[]];
