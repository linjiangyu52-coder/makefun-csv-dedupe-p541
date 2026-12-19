import { mkdirSync, writeFileSync } from "node:fs";

// The judged artifact: a lean Node program (main.mjs) that deduplicates a
// CSV by whole lines. latin1 keeps every byte exact and skips UTF-8
// decode/encode; the header seeds the Set so it prints exactly once, and
// a Set size change is the single probe that marks a first occurrence.
const program = `import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
const file = readdirSync("/input").find((f) => f.endsWith(".in"));
const lines = readFileSync(\`/input/\${file}\`, "latin1").split("\\n");
if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line
const seen = new Set();
const out = [];
for (let line of lines) {
  if (line.endsWith("\\r")) line = line.slice(0, -1); // CRLF in, LF out
  const before = seen.size;
  seen.add(line);
  if (seen.size !== before) out.push(line); // first occurrence, in order
}
mkdirSync("/output", { recursive: true });
writeFileSync(\`/output/\${file.slice(0, -3)}.out\`,
  out.length ? out.join("\\n") + "\\n" : "", "latin1");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
