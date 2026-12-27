import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const c = data[i] | 32;
  if (c > 96 && c < 123) data[i] ^= 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
