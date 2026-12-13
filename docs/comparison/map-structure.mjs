// Structural figures of a compiled argument map, used in README.md and criteria.md.
// Follows support and attack relations; this is a structural reading, not a logical one.
//
//   devbox run -- node docs/comparison/map-structure.mjs [MAP] [--mandate TITLE] [--shared TITLE] [--also TITLE]...
//
// MAP       main Argdown file, default work/reconstructions/main.argdown
// --mandate claim that the law should require removing the box
// --shared  claim that the box should go, by law or by choice
// --also    further central claim(s), left out when the map is split into fragments
// Titles default to those of the first run. Another run may word or divide the claims differently.
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { loadArgdown } from "../../harness/toolkit/src/core/project.ts";

const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    mandate: { type: "string", default: "Ban-the-Box Mandate" },
    shared: { type: "string", default: "Remove the Box" },
    also: { type: "string", multiple: true, default: ["No Ban-the-Box Mandate"] },
  },
});
const model = await loadArgdown(resolve(positionals[0] ?? "work/reconstructions/main.argdown"), ["build-map"]);

const flat = (ns) => ns.flatMap((n) => [n, ...flat(n.children ?? [])]);
const name = (n) => (n.type.startsWith("argument") ? `<${n.title}>` : `[${n.title}]`);
const isArg = (n) => n.startsWith("<");
const nodes = [...new Set(flat(model.map.nodes).filter((n) => n.type !== "group-map-node").map(name))];
const edges = [...new Map(model.map.edges.map((e) => {
  const edge = { from: name(e.from), to: name(e.to), type: e.relationType };
  return [JSON.stringify(edge), edge];
})).values()];
const args = nodes.filter(isArg);
const positive = (e) => /support|entail/.test(e.type);

const mandate = `[${opt.mandate}]`;
const shared = `[${opt.shared}]`;
for (const c of [mandate, shared]) if (!nodes.includes(c)) { console.error(`No claim ${c} in the map; set --mandate and --shared.`); process.exit(1); }
const central = new Set([mandate, shared, ...opt.also.map((t) => `[${t}]`)]);

const out = (title, rows) => console.log(`\n## ${title}\n${rows.join("\n")}`);
const list = (xs) => `${xs.length}${xs.length ? `: ${xs.join(" ")}` : ""}`;

const types = Object.groupBy(edges, (e) => e.type);
out("Size", [`arguments ${args.length}, claims ${nodes.length - args.length}`,
  ...Object.entries(types).map(([t, es]) => `${t} ${es.length}`)]);

out(`Relations from ${shared}`, edges.filter((e) => e.from === shared).map((e) => `${e.type} ${e.to}`));

// Effect on the mandate: signs of all simple paths. Contradictions are not followed, except
// one between central claims: whatever supports the opposite of the mandate counts against it.
const directed = [
  ...edges.filter((e) => e.type !== "contradictory"),
  ...edges.filter((e) => e.type === "contradictory" && central.has(e.from) && central.has(e.to))
    .flatMap((e) => [e, { ...e, from: e.to, to: e.from }]),
];
function paths(n, seen = [n], sign = 1) {
  if (n === mandate) return [{ sign, seen }];
  return directed.filter((e) => e.from === n && !seen.includes(e.to))
    .flatMap((e) => paths(e.to, [...seen, e.to], positive(e) ? sign : -sign));
}
const effect = new Map(args.map((a) => {
  const ps = paths(a);
  const signs = new Set(ps.map((p) => p.sign));
  const sign = signs.size === 2 ? "both ways" : signs.has(1) ? "for" : signs.has(-1) ? "against" : "no path";
  const via = ps.filter((p) => p.seen.includes(shared)).length;
  return [a, { sign, via: !via ? "not" : via === ps.length ? "only" : "partly" }];
}));
const classes = Object.groupBy(args, (a) => `${effect.get(a).sign}, ${effect.get(a).via} via ${shared}`);
out("Effect on the mandate", Object.entries(classes).map(([c, as]) => `${c} = ${list(as)}`));

const byFile = {};
for (const a of Object.values(model.arguments)) {
  if (!effect.has(`<${a.title}>`)) continue;
  for (const [file, ids] of Object.entries(a.data?.annotation_ids ?? {}))
    if ([ids].flat().length) (byFile[file] ??= []).push(`<${a.title}>`);
}
out("Effect on the mandate, by corpus file", Object.keys(byFile).sort().map((f) => {
  const g = Object.groupBy([...new Set(byFile[f])], (a) => effect.get(a).sign);
  return `${f}: ${Object.entries(g).map(([s, as]) => `${s} ${as.length}`).join(", ")}`;
}));

// Challenged: the argument, or a premise or conclusion shown as a non-central claim,
// is attacked or party to a contradiction.
const parts = (a) => [a, ...edges.filter((e) => positive(e) && !central.has(e.from) && !central.has(e.to))
  .flatMap((e) => (e.from === a && !isArg(e.to) ? [e.to] : e.to === a && !isArg(e.from) ? [e.from] : []))];
const challenged = args.filter((a) => parts(a).some((p) => edges.some((e) =>
  !positive(e) && (e.to === p || (e.type === "contradictory" && e.from === p)))));
out("Challenged arguments", [list(challenged), `never challenged: ${args.length - challenged.length} of ${args.length}`]);

const next = new Map(nodes.filter((n) => !central.has(n)).map((n) => [n, []]));
for (const e of edges) if (next.has(e.from) && next.has(e.to)) { next.get(e.from).push(e.to); next.get(e.to).push(e.from); }
const seen = new Set();
const fragments = [];
for (const start of next.keys()) {
  if (seen.has(start)) continue;
  seen.add(start);
  const part = [start];
  for (const n of part) for (const m of next.get(n)) if (!seen.has(m)) { seen.add(m); part.push(m); }
  if (part.some(isArg)) fragments.push(part.filter(isArg));
}
fragments.sort((a, b) => b.length - a.length);
out("Fragments without the central claims", [`${fragments.length}, of which ${fragments.filter((f) => f.length === 1).length} single arguments`,
  ...fragments.filter((f) => f.length > 1).map((f) => `- ${f.join(" ")}`)]);
