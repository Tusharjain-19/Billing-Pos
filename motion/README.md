# A shift at the café

The website ships the rendered MP4, poster, WebVTT captions and chapter transcript. This folder is optional for playback.

To edit the video, run npm install here with Chrome and FFmpeg installed. Edit script.json and template.html. The voice is synthetic (Kokoro af_heart), and build.cjs synthesizes the instrumental music and cues. Food thumbnails come from the project screenshot.

Run the following from this folder in PowerShell. Delete the corresponding local WAV cache for any lines you rewrite before running voice.cjs. The first speech run fetches the quantized model unless a local copy is available in voice/.

~~~powershell
ffmpeg -y -i ../website/public/assets/screenshots/01_rapid_billing.png -vf scale=1920:1128 -frames:v 1 grid.png
node voice.cjs
node build.cjs
node render.cjs --preview
node render.cjs
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i frames.txt -f f32le -ar 24000 -ac 1 -i mix.f32 -i captions.vtt -map 0:v -map 1:a -map 2:s -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -r 24 -af "highpass=f=50,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000" -c:a aac -b:a 128k -c:s mov_text -metadata:s:s:0 language=eng -disposition:s:0 0 -movflags +faststart finished.mp4
ffmpeg -y -ss 7.1 -i finished.mp4 -frames:v 1 -q:v 2 poster.jpg
~~~

Review finished.mp4 and captions.vtt. Run node publish.cjs to refresh the website files locally. Update the poster time if you change the opening sequence.
