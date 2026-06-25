const audio = document.getElementById("bgm");
const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");

let isPlaying = false;

playButton.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await audio.play();
      isPlaying = true;
      playIcon.textContent = "Ⅱ";
    } else {
      audio.pause();
      isPlaying = false;
      playIcon.textContent = "▶";
    }
  } catch (error) {
    alert("音乐暂时无法播放，请确认 assets/music/bgm.mp3 文件是否已经放好。");
  }
});
