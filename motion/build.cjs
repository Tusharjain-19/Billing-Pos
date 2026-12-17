const fs = require("fs"),
  script = require("./script.json"),
  rate = 24000;
const data = [],
  chapters = [];
let t = 0,
  vtt = "WEBVTT\n\n";
function stamp(s) {
  return new Date(Math.round(s * 1000)).toISOString().slice(11, 23);
}
function wrap(l) {
  if (l.length < 43) return l;
  const j = l.indexOf(" ", l.length / 2 - 5);
  return l.slice(0, j) + "\n" + l.slice(j + 1);
}
for (const [i, [name, ...lines]] of script.entries()) {
  let start = t,
    marks = [];
  t += 0.34;
  for (const [j, l] of lines.entries()) {
    let f = i + "-" + j + ".wav";
    if (!fs.existsSync(f) && !process.argv.includes("--preview"))
      throw Error(f);
    const wav = fs.existsSync(f)
      ? fs.readFileSync(f).subarray(44)
      : Buffer.alloc(4 * rate * 4);
    marks.push(t - start);
    data.push([Math.round(t * rate), wav]);
    const end = t + wav.length / 4 / rate;
    vtt +=
      stamp(t - 0.05) + " --> " + stamp(end + 0.09) + "\n" + wrap(l) + "\n\n";
    t = end + 0.24;
  }
  t = Math.ceil((t + 0.27) * 24) / 24;
  chapters.push({ name, start, duration: t - start, marks });
}
fs.writeFileSync("timeline.json", JSON.stringify(chapters));
fs.writeFileSync("captions.vtt", vtt);
fs.copyFileSync(require.resolve("gsap/dist/gsap.min.js"), "gsap.min.js");
require("qrcode").toString(
  "Sample receipt | Table 04 | INR 168 | Not a payment link",
  { type: "svg", margin: 1 },
  (e, s) => fs.writeFileSync("qr.svg", s),
);
fs.writeFileSync(
  "index.html",
  fs
    .readFileSync("template.html", "utf8")
    .replace("TIMINGS", JSON.stringify(chapters))
    .replace("DURATION", t),
);
console.log(
  t,
  chapters.map((c) => [c.name, c.start]),
);
const n = Math.round(rate * t),
  out = new Float32Array(n),
  tau = 2 * Math.PI;
function pluck(time, f, amp, decay, kind = 0) {
  for (
    let k = 0, a = Math.round(time * rate);
    a + k < n && k < rate * decay * 5;
    k++
  ) {
    let x = k / rate,
      w = tau * x * f;
    out[a + k] +=
      amp *
      Math.exp(-x / decay) *
      Math.min(1, x * 85) *
      (Math.sin(w + 0.32 * Math.sin(w * 2) * Math.exp(-9 * x)) +
        0.14 * Math.sin(2 * w) +
        kind * Math.sin(3 * w));
  }
}
const chords = [
  [50, 57, 61, 64, 66],
  [45, 52, 56, 59, 64],
  [47, 54, 57, 62, 66],
  [43, 50, 54, 57, 62],
];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
for (let beat = 0; beat * 0.6 < t; beat++) {
  let c = chords[Math.floor(beat / 4) % 4],
    time = beat * 0.6;
  if (beat % 4 === 0)
    c.slice(1).forEach((m, i) => pluck(time + i * 0.031, hz(m), 0.023, 0.75));
  if (beat % 2 === 0) pluck(time, hz(c[0] - 12), 0.05, 0.32);
  if (beat % 4 !== 2)
    pluck(time + 0.3, hz(c[[3, 2, 4, 1][beat % 4]] + 12), 0.016, 0.16, 0.08);
  if (beat % 2) pluck(time, 1450, 0.009, 0.022);
}
for (let c of chapters) {
  pluck(c.start + 0.16, 620, 0.026, 0.06);
  if (["Kitchen", "Payment", "Reports"].includes(c.name)) {
    let x = c.start + c.duration - 1.22;
    pluck(x, 784, 0.041, 0.13);
    pluck(x + 0.13, 1175, 0.026, 0.2);
  }
}
for (let k = 0; k < n; k++) out[k] *= Math.min(1, (n - k) / rate / 1.3);
for (let [pos, w] of data) {
  let max = 0;
  for (let k = 0; k < w.length; k += 4)
    max = Math.max(max, Math.abs(w.readFloatLE(k)));
  for (let k = 0; k < w.length / 4; k++)
    out[pos + k] +=
      ((w.readFloatLE(4 * k) * 0.82) / max) *
      Math.min(1, k / 120, (w.length / 4 - k) / 160);
}
fs.writeFileSync("mix.f32", Buffer.from(out.buffer));
