import { readdirSync, readFileSync, writeFileSync } from "node:fs";

function encodeRunLength(s) {
  let out = "";
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    out += (j - i) + s[i];
    i = j;
  }
  return out;
}

for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + name, "utf8").trim().split("\n");
  const t = Number(lines[0]);
  const answers = lines.slice(1, 1 + t).map(encodeRunLength);
  writeFileSync("/output/" + name.slice(0, -3) + ".out", answers.join("\n") + "\n");
}
