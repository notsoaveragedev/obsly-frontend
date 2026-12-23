import type { ArtName } from "@/lib/art";
import type { Repo } from "@/lib/mock/github";
import type { Project } from "@/lib/mock/projects";

const COVERS: ArtName[] = ["valleySky", "field", "water"];

// stands in for the backend, which will create real keys
export function newKeys(name: string) {
  const random = crypto.randomUUID().replaceAll("-", "");
  return { dsn: `https://o${random.slice(0, 4)}@ingest.obsly.dev/v1/${name}`, apiKey: `obs_live_sk_${random.slice(8)}` };
}

export function projectFromRepo({ full, language }: Repo, count: number): Project {
  const name = full.split("/")[1];
  return {
    id: name,
    name,
    platform: language,
    repo: full,
    branch: "main",
    createdAt: "just now",
    cover: COVERS[count % COVERS.length],
    ...newKeys(name),
  };
}
