import type { ArtName } from "@/lib/art";

type InstallStep = { id: "package" | "key" | "test"; title: string; body: string; art: ArtName };

export const INSTALL_STEPS: InstallStep[] = [
  {
    id: "package",
    title: "Install one package",
    body: "It listens for uncaught errors and rejected promises, and keeps a short list of what happened just before.",
    art: "trail",
  },
  {
    id: "key",
    title: "A few lines where your app starts",
    body: "The key tells Obsly which project an error belongs to. It is safe to ship in the browser.",
    art: "stack",
  },
  {
    id: "test",
    title: "Send a test error and watch it land",
    body: "Setup waits with you until the first event arrives, so you know it works before your users find out.",
    art: "fault",
  },
];
