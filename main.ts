import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const lower = data[i] | 32;
  if (lower > 96 && lower < 123) data[i] ^= 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
