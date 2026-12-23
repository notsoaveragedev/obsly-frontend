// the code people copy while they set a project up
export const DSN = "https://o4821@ingest.obsly.dev/v1/web-storefront";

export const INSTALL: Record<string, string> = {
  npm: "npm install @obsly/sdk",
  pnpm: "pnpm add @obsly/sdk",
  yarn: "yarn add @obsly/sdk",
  bun: "bun add @obsly/sdk",
};

export type Framework = "nextjs" | "node" | "react";

export const FRAMEWORKS: { value: Framework; label: string }[] = [
  { value: "nextjs", label: "Next.js" },
  { value: "node", label: "Node" },
  { value: "react", label: "React" },
];

// one version in every snippet, because errors, releases and source maps are matched by it
const VERSION = "1.0.0";

const init = (dsn: string, environment: string) => `Obsly.init({
  dsn: "${dsn}",
  environment: ${environment},
  release: "${VERSION}",
});`;

const indent = (code: string, by: string) => code.replaceAll(/^/gm, by);

export type StartFile = { what: string; code: string };

// the files that start the SDK; Next.js needs one for the browser and one for the server
const START_FILES: Record<Framework, (dsn: string) => StartFile[]> = {
  nextjs: (dsn) => [
    {
      what: "browser start code",
      code: `// instrumentation-client.ts
import { Obsly } from "@obsly/sdk/react";

${init(dsn, "process.env.NODE_ENV")}`,
    },
    {
      what: "server start code",
      code: `// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { Obsly } = await import("@obsly/sdk/node");

${indent(init(dsn, "process.env.NODE_ENV"), "  ")}
}`,
    },
  ],
  node: (dsn) => [
    {
      what: "start code",
      code: `// instrument.ts, import it first in your server file
import { Obsly } from "@obsly/sdk/node";

${init(dsn, "process.env.NODE_ENV")}`,
    },
  ],
  react: (dsn) => [
    {
      what: "start code",
      code: `// main.tsx
import { Obsly } from "@obsly/sdk/react";

${init(dsn, '"production"')}`,
    },
  ],
};

export const startFiles = (framework: Framework, dsn: string) => START_FILES[framework](dsn);

export function frameworkFor(platform: string): Framework {
  if (platform === "Next.js") return "nextjs";
  return platform.startsWith("React") ? "react" : "node";
}

const HAS_SDK = ["Next.js", "Node", "React"];

export const hasSdk = (platform: string) => HAS_SDK.includes(platform);

export const INIT_OPTIONS = [
  { name: "environment", note: "Keeps staging errors apart from production." },
  { name: "release", note: "The version that is running, so you can see which one broke." },
  { name: "sampleRate", note: "The share of errors to send, from 0 to 1. Leave it at 1 to start." },
  { name: "beforeSend", note: "Change or drop an event first. Cookies, emails and card numbers are already removed." },
];

export const TEST_CODE = `Obsly.captureException(new Error("Hello from my app"));`;

export const UPLOADS: Record<string, { code: string; note: string }> = {
  Command: {
    note: "Run it after every production build.",
    code: `npx obsly-cli sourcemaps upload ./dist --release ${VERSION}`,
  },
  Vite: {
    note: "It uploads by itself on every production build.",
    code: `// vite.config.ts
import { defineConfig } from "vite";
import { obsly } from "@obsly/sdk/vite";

export default defineConfig({
  build: { sourcemap: true },
  plugins: [
    obsly({ apiKey: process.env.OBSLY_API_KEY, release: "${VERSION}" }),
  ],
});`,
  },
  webpack: {
    note: "It uploads by itself on every production build.",
    code: `// webpack.config.js
const { ObslyPlugin } = require("@obsly/sdk/webpack");

module.exports = {
  devtool: "source-map",
  plugins: [
    new ObslyPlugin({ apiKey: process.env.OBSLY_API_KEY, release: "${VERSION}" }),
  ],
};`,
  },
};

export const RELEASE_CODE = `npx obsly-cli releases create ${VERSION} \\
  --commit $(git rev-parse HEAD)`;

// lines to add to the start code, not a second start
export const TRACE_LINES = {
  browser: `tracesSampleRate: 1.0,
// the servers that may receive the trace header
tracePropagationTargets: ["https://api.example.com"],`,
  server: `tracesSampleRate: 1.0,`,
};
