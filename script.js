const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const heroVideos = Array.from(document.querySelectorAll(".hero video"));
const playButton = document.querySelector('[data-video-toggle="play"]');
const muteButtons = Array.from(document.querySelectorAll('[data-video-toggle="mute"]'));
const soundBadge = document.querySelector(".sound-badge");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const syncVideoButtons = () => {
  const mainVideo = document.querySelector(".hero-video-main");
  if (!mainVideo) {
    return;
  }

  const isPaused = mainVideo.paused;
  const isMuted = mainVideo.muted;
  if (playButton) {
    playButton.textContent = isPaused ? "Play" : "Pause";
    playButton.setAttribute("aria-label", isPaused ? "Play intro video" : "Pause intro video");
  }
  muteButtons.forEach((button) => {
    button.textContent = isMuted ? "Sound" : "Mute";
    button.setAttribute("aria-label", isMuted ? "Unmute intro video" : "Mute intro video");
  });
  soundBadge?.classList.toggle("is-hidden", !isMuted);
};

playButton?.addEventListener("click", async () => {
  const mainVideo = document.querySelector(".hero-video-main");
  if (!mainVideo) {
    return;
  }

  if (mainVideo.paused) {
    await Promise.allSettled(heroVideos.map((video) => video.play()));
  } else {
    heroVideos.forEach((video) => video.pause());
  }
  syncVideoButtons();
});

muteButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const mainVideo = document.querySelector(".hero-video-main");
    if (!mainVideo) {
      return;
    }

    const shouldMute = !mainVideo.muted;
    heroVideos.forEach((video) => {
      video.muted = shouldMute;
    });
    if (!shouldMute) {
      await Promise.allSettled(heroVideos.map((video) => video.play()));
    }
    syncVideoButtons();
  });
});

heroVideos.forEach((video) => {
  video.addEventListener("play", syncVideoButtons);
  video.addEventListener("pause", syncVideoButtons);
  video.addEventListener("volumechange", syncVideoButtons);
});

syncVideoButtons();
