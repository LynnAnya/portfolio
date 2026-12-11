export type Job = {
  /** Years only, e.g. "2023–2025". */
  years: string;
  title: string;
  at: string;
  desc: string;
  tag?: "Study";
};

export const jobs = [
  {
    years: "2023–2025",
    tag: "Study",
    title: "Master of IT, Software Development",
    at: "QUT · Brisbane",
    desc: "My move into tech. I learned to plan, build and test software properly, and worked on team projects like the AWS video app.",
  },
  {
    years: "2021–2023",
    title: "Logistics Assistant",
    at: "David Jones · Brisbane & Sydney",
    desc: "I kept online orders accurate from stock check to dispatch, and helped new team members find their feet through the busiest trading periods.",
  },
  {
    years: "2019–2021",
    title: "Operations & customer service",
    at: "Various employers · NSW & QLD",
    desc: "I worked across retail, hospitality, customer service and agriculture, often for more than one employer at a time. It taught me to learn new systems quickly and work well with all kinds of teams.",
  },
  {
    years: "2018–2019",
    title: "Sales Coordinator",
    at: "CBRE · Bangkok, Thailand",
    desc: "At a global real estate firm, I kept internal teams and clients on the same page and double-checked contracts and figures before every deadline.",
  },
] satisfies Job[];
