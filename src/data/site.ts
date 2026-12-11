import type { IconName } from "../components/Icon.astro";

/*
 * If you add your own domain, update url here, the Sitemap line in
 * public/robots.txt and the widget's hostnames in Cloudflare Turnstile.
 */
export const site = {
  name: "Lynn",
  title: "Lynn | AI product developer",
  description:
    "Hi, I'm Lynn. I build tools that fit the way you work. See my AI, web and data projects, from a live customer records system to a rentals data pipeline.",
  ogImageAlt:
    "Clay figure of Lynn waving beside a speech bubble that says Hi, I'm Lynn",
  url: "https://lynn-portfolio.anyarinn-ch.workers.dev",
  email: "lynn.anyarin@gmail.com",
  linkedin: "https://www.linkedin.com/in/lynn-anyarin-05781b161",
  github: "https://github.com/LynnAnya",
  cv: "/cv/Lynn-Anyarin-CV.pdf",
  formspreeId: "xvkrkznr",
  // Public site key; the secret key lives only in Formspree's CAPTCHA settings.
  turnstileSiteKey: "0x4AAAAAAGql2UDdfE_ZE1dB",
} as const;

export type NavLink = {
  label: string;
  href: string;
  /** Used by the nav CSS to hide links on small screens or style the CV button. */
  class?: "about" | "approach" | "cv";
  newTab?: boolean;
};

export const navLinks = [
  { label: "About", href: "#about", class: "about" },
  { label: "Projects", href: "#work" },
  { label: "Approach", href: "#how", class: "approach" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  { label: "CV", href: site.cv, class: "cv", newTab: true },
] satisfies NavLink[];

export type FooterLink = {
  label: string;
  href: string;
  icon: IconName;
  newTab?: boolean;
};

export const footerLinks = [
  { label: "Email", href: `mailto:${site.email}`, icon: "envelope" },
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin", newTab: true },
  { label: "GitHub", href: site.github, icon: "github", newTab: true },
  { label: "Back to top", href: "#top", icon: "arrow-up" },
] satisfies FooterLink[];
