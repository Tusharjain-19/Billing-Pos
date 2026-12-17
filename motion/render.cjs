const fs = require("fs"),
  req = require;
const { chromium } = req("playwright-core"),
  chapters = require("./timeline.json");
const preview = process.argv.includes("--preview");
(async () => {
  let b = await chromium.launch({
    channel: "chrome",
    args: ["--disable-background-timer-throttling"],
  });
  try {
    let page = await b.newPage({
      viewport: preview
        ? { width: 1280, height: 720 }
        : { width: 1920, height: 1080 },
      deviceScaleFactor: 1,
    });
    page.on("pageerror", (e) => console.error(e.message));
    await page.goto(
      require("url").pathToFileURL(process.cwd() + "/index.html").href,
    );
    await page.evaluate(() =>
      Promise.all([...document.images].map((i) => i.decode())),
    );
    if (!preview)
      await page.addStyleTag({
        content: "main {transform-origin: top left; transform:scale(1.5)}",
      });
    const cd = await page.context().newCDPSession(page);
    const dir = preview ? "preview" : "frames";
    fs.mkdirSync(dir, { recursive: true });
    const list = [];
    for (let [i, c] of chapters.entries()) {
      const frames = Math.round(c.duration * 24);
      let last = "",
        file;
      for (let f = 0; f < frames; f++) {
        if (preview && f !== frames - 12) continue;
        let key = await page.evaluate(
          ([i, t]) => {
            draw(t);
            return Array.from(
              document.querySelectorAll(".clip")[i].querySelectorAll("[style]"),
            )
              .map((e) => e.style.cssText)
              .join("");
          },
          [i, c.start + f / 24 + 0.00001],
        );
        if (last !== key || !file) {
          last = key;
          file = dir + "/" + i + "-" + f + ".jpg";
          let shot = await cd.send("Page.captureScreenshot", {
            format: "jpeg",
            quality: 93,
            optimizeForSpeed: true,
          });
          fs.writeFileSync(file, Buffer.from(shot.data, "base64"));
        }
        list.push("file '" + file + "'\noption framerate 24");
      }
      console.log(i, c.name, list.length);
    }
    if (!preview) fs.writeFileSync("frames.txt", list.join("\n"));
  } finally {
    await b.close();
  }
})();
