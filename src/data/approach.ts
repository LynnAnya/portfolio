import type { IconName } from "../components/Icon.astro";

export type ApproachStep = {
  icon: IconName;
  title: string;
  body: string;
  /** Part of `body` to underline in rose. */
  highlight?: string;
};

export const steps = [
  {
    icon: "question",
    title: "Ask and understand",
    body: "I start by asking people what's stuck, then listen until I understand the problem and what a good outcome looks like for them.",
  },
  {
    icon: "adjustments",
    title: "Choose the right tools",
    body: "I compare options and pick the tools and approach that fit the problem, rather than reaching for whatever's popular.",
  },
  {
    icon: "sparkles",
    title: "Prototype fast, build with care",
    body: "AI tools help me move quickly, but I apply my knowledge of software fundamentals to build it properly, with people and security in mind. I ask for feedback and keep improving.",
    highlight: "feedback and keep improving",
  },
  {
    icon: "lightbulb",
    title: "Explain it plainly",
    body: "I can walk anyone through what I built and why, in plain language anyone can understand.",
  },
] satisfies ApproachStep[];
