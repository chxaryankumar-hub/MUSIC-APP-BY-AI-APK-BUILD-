(function () {
  if (window.__chxBgSyncLoaded) return;
  window.__chxBgSyncLoaded = true;

  function getMedia() {
    return document.querySelector("audio, video");
  }

  window.__chxHandleNotifCmd = function (cmd, posMs) {
    const media = getMedia();
    if (cmd === "play" && media) media.play();
    else if (cmd === "pause" && media) media.pause();
    else if (cmd === "seek" && media) media.currentTime = posMs / 1000;
    else if (cmd === "next") document.querySelector('[data-action="next"], .next-btn, #nextBtn')?.click();
    else if (cmd === "prev") document.querySelector('[data-action="prev"], .prev-btn, #prevBtn')?.click();
  };

  setInterval(function () {
    const n = window.CHXNative;
    const media = getMedia();
    if (!n || typeof n.updatePlaybackQueue !== "function" || !media) return;

    const title = (document.querySelector(".track-title, .song-title, #trackTitle")?.textContent || document.title || "CHX Music").trim();
    const artist = (document.querySelector(".track-artist, .artist-name, #trackArtist")?.textContent || "CHX Music").trim();
    const playing = !media.paused && !media.ended;
    const posMs = Math.max(0, Math.floor((media.currentTime || 0) * 1000));
    const durMs = Number.isFinite(media.duration) ? Math.max(0, Math.floor(media.duration * 1000)) : 0;
    const url = /^https?:\/\//.test(media.currentSrc || "") ? media.currentSrc : "";

    if (playing || durMs > 0) {
      n.updatePlaybackQueue(title, artist, posMs, durMs, playing, url, "[]", 0, false);
    }
  }, 1000);
})();
