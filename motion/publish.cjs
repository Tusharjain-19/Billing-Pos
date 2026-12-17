const fs = require("fs");
const root = "../website/",
  base = root + "public/assets/demo/billing_pos_demo";
const script = require("./script.json");
const chapters = require("./timeline.json").map(({ name, start }, i) => ({
  name,
  start: +start.toFixed(3),
  text: script[i].slice(1).join(" "),
}));
fs.writeFileSync(
  root + "src/demo.json",
  JSON.stringify(chapters, null, 2) + "\n",
);
fs.copyFileSync("captions.vtt", base + ".vtt");
fs.copyFileSync("finished.mp4", base + ".mp4");
fs.copyFileSync("poster.jpg", base + ".jpg");
