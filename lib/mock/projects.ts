import type { ArtName } from "@/lib/art";

export type Project = {
  id: string;
  name: string;
  platform: string;
  repo: string | null;
  branch: string;
  dsn: string;
  apiKey: string;
  createdAt: string;
  // the painting that stands for this project
  cover: ArtName;
  // a test error was sent from Setup, but nothing came from the app yet
  hasTested?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "web-storefront",
    name: "web-storefront",
    platform: "Next.js",
    repo: "acme/web-storefront",
    branch: "main",
    dsn: "https://o4821@ingest.obsly.dev/v1/web-storefront",
    apiKey: "obs_live_sk_9f3c1a7e42b08d6510fb29ac",
    createdAt: "Mar 2026",
    cover: "trail",
  },
  {
    id: "checkout-api",
    name: "checkout-api",
    platform: "Node",
    repo: "acme/checkout-api",
    branch: "main",
    dsn: "https://o5514@ingest.obsly.dev/v1/checkout-api",
    apiKey: "obs_live_sk_2b71e0d9c4a6f3128ab5d07e",
    createdAt: "Mar 2026",
    cover: "strata",
  },
  {
    id: "mobile-ios",
    name: "mobile-ios",
    platform: "React Native",
    repo: "acme/mobile-ios",
    branch: "release",
    dsn: "https://o6620@ingest.obsly.dev/v1/mobile-ios",
    apiKey: "obs_live_sk_7d2f83b1e59c0a4462fe1db8",
    createdAt: "Apr 2026",
    cover: "night",
  },
  {
    id: "edge-workers",
    name: "edge-workers",
    platform: "Cloudflare",
    repo: null,
    branch: "main",
    dsn: "https://o7788@ingest.obsly.dev/v1/edge-workers",
    apiKey: "obs_live_sk_c1a9047e63b2d8f5104ea27b",
    createdAt: "May 2026",
    cover: "dusk",
  },
];
