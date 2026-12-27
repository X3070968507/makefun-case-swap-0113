import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  const isUpper = byte >= 65 && byte <= 90;
  const isLower = byte >= 97 && byte <= 122;
  if (isUpper || isLower) data[i] = byte ^ 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
