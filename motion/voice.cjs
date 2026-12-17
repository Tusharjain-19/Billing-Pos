const fs = require("fs"),
  dir = __dirname + "/",
  req = require;
const { KokoroTTS } = req("kokoro-js");
const { env } = req("@huggingface/transformers");
env.localModelPath = dir;
(async () => {
  const t = await KokoroTTS.from_pretrained(
    fs.existsSync("voice/config.json")
      ? "voice"
      : "onnx-community/Kokoro-82M-v1.0-ONNX",
    { dtype: "q8", device: "cpu" },
  );
  for (const [i, [name, ...lines]] of require("./script.json").entries()) {
    for (const [j, line] of lines.entries()) {
      let path = i + "-" + j + ".wav";
      if (fs.existsSync(path)) continue;
      let out = await t.generate(
        line
          .replaceAll("UPI", "U P I")
          .replace("ID", "I D")
          .replace("GST", "G S T")
          .replace("QR", "Q R")
          .replace("58 or 80", "fifty eight or eighty")
          .replace("dosa", "dohsa"),
        { voice: "af_heart", speed: 1.04 },
      );
      await out.save(path);
      console.log(path, out.audio.length / 24000);
    }
  }
})();
