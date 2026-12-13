// Renders the argument map at the resolution of docs/assets/argument-map.png
// (`just map-export` renders it smaller, for agents).
//
//   devbox run -- node docs/comparison/render-map.mjs OUT.png
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import "../../harness/toolkit/src/map.ts";
import { loadArgdown } from "../../harness/toolkit/src/core/project.ts";

const out = process.argv[2];
if (!out) { console.error("Usage: render-map.mjs OUT.png"); process.exit(1); }
const model = await loadArgdown(resolve("work/reconstructions/main.argdown"),
  ["build-map", "transform-closed-groups", "colorize", "export-dot", "export-svg", "export-png"], { image: { density: 160 } });
writeFileSync(out, model.png);
