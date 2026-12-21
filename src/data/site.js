import { Github, Linkedin } from "lucide-react";
import { Medium } from "@/components/ui/medium-icon";
import d from "../portfolio.json";
const p = d.profile,
  e = d.experience;
export const siteConfig = {
  navLinks: ["Overview", "Projects", "Journey", "Stack", "Contact"].map(
    (name, i) => ({ name, href: i ? "/" + name.toLowerCase() : "/" }),
  ),
  location: "Sri Lanka",
  email: p.email,
  focus: "Full-stack development & APIs",
  bio: p.about,
  resumeUrl: "./" + p.cv,
  socials: [
    {
      label: "GitHub",
      icon: Github,
      href: p.github,
      handle: "RasadhiSanchala",
    },
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: p.linkedin,
      handle: "sanchala-o-p-r",
    },
    { label: "Medium", icon: Medium, href: p.medium, handle: "@rasadhi1017" },
  ],
  experience: [
    {
      role: "Software Engineering Intern",
      org: "Atlato (Pty) Ltd",
      period: e.period,
      description: e.summary,
      actions: e.highlights,
    },
  ],
  projects: d.projects.map((x, i) => ({
    ...x,
    tech: x.stack,
    description: x.summary,
    year: x.category.split(" /")[0],
    status: x.demo ? "Demo" : undefined,
    caseStudy: x.case,
    href: x.github || x.figma,
    liveUrl: x.demo,
    linkLabel: x.figma ? "Figma" : x.githubLabel || "Code",
  })),
};
