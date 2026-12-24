document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
    }));
  }
  document.querySelectorAll(".person-photo img").forEach(img => img.addEventListener("error", () => { img.hidden = true; }));
  const first = document.getElementById("agriVideo");
  const second = document.getElementById("robotVideo");
  const play = document.getElementById("syncPlay");
  const pause = document.getElementById("syncPause");
  const status = document.getElementById("syncStatus");
  if (first && second && play && pause) {
    play.addEventListener("click", async () => {
      const startAt = Math.max(first.currentTime || 0, second.currentTime || 0);
      first.currentTime = startAt; second.currentTime = startAt;
      try { await Promise.all([first.play(), second.play()]); if(status) status.textContent = "两路视频正在同步播放。"; }
      catch (e) { if(status) status.textContent = "请先确认两路视频文件已放入 videos 文件夹，再点击播放。"; }
    });
    pause.addEventListener("click", () => { first.pause(); second.pause(); if(status) status.textContent = "两路视频已暂停。"; });
    first.addEventListener("seeking", () => { if (!second.paused && Math.abs(first.currentTime-second.currentTime) > 0.6) second.currentTime = first.currentTime; });
    second.addEventListener("seeking", () => { if (!first.paused && Math.abs(first.currentTime-second.currentTime) > 0.6) first.currentTime = second.currentTime; });
  }
});
