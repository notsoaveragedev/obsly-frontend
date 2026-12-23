import type { IconType } from "react-icons";
import { SiDiscord, SiExpress, SiFastify, SiGithub, SiJavascript, SiNextdotjs, SiNodedotjs, SiReact, SiVite, SiWebpack } from "react-icons/si";
import { FaSlack } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";

export type Tool = { name: string; icon: IconType; note?: string };

export const RUNS_IN: Tool[] = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "Fastify", icon: SiFastify },
  { name: "Browser JS", icon: SiJavascript },
];

export const WORKS_WITH: Tool[] = [
  { name: "webpack", icon: SiWebpack, note: "source maps" },
  { name: "Vite", icon: SiVite, note: "source maps" },
  { name: "GitHub", icon: SiGithub, note: "code and commits" },
  { name: "Slack", icon: FaSlack, note: "webhook alerts" },
  { name: "Discord", icon: SiDiscord, note: "webhook alerts" },
  { name: "Email", icon: LuMail, note: "alerts" },
];
