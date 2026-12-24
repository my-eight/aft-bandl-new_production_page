(() => {
  const launcher = document.querySelector("[data-stories-open]");
  const dialog = document.getElementById("production-stories");
  const items = [...document.querySelector("[data-stories-items]").content.children];
  const image = dialog.querySelector("[data-story-image]");
  const video = dialog.querySelector("[data-story-video]");
  const progress = dialog.querySelector("[data-stories-progress]");
  const title = dialog.querySelector("[data-story-title]");
  const caption = dialog.querySelector("[data-story-caption]");
  const message = dialog.querySelector("[data-stories-status]");
  const sound = dialog.querySelector("[data-stories-sound]");
  const pause = dialog.querySelector("[data-stories-pause]");
  const previous = dialog.querySelector("[data-story-previous]");
  const next = dialog.querySelector("[data-story-next]");

  if (!items.length) {
    launcher.hidden = true;
    return;
  }

  const segments = items.map(() => {
    const rail = document.createElement("span");
    const fill = document.createElement("span");
    rail.className = "production__stories-segment";
    rail.append(fill);
    progress.append(rail);
    return fill;
  });

  let index = 0;
  let revision = 0;
  let muted = false;
  let paused = false;
  let frame = 0;
  let previousTick = 0;
  let photoElapsed = 0;

  function setMessage(text) {
    message.textContent = text;
    message.hidden = !text;
  }

  function setMuted(value) {
    muted = value;
    video.muted = value;
    sound.setAttribute("aria-pressed", String(!value));
    sound.textContent = value ? "Звук выкл." : "Звук вкл.";
  }

  function updatePauseLabel() {
    pause.textContent = paused ? "Продолжить" : "Пауза";
  }

  function stopPlayback() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTick = 0;
    video.pause();
  }

  function startPlayback() {
    if (!dialog.open || paused || document.hidden) return;

    if (!frame) frame = requestAnimationFrame(tick);
    if (video.hidden) return;

    const request = revision;
    video.play().catch((error) => {
      if (request !== revision || paused || document.hidden || !dialog.open || error.name === "AbortError") return;
      if (error.name === "NotAllowedError" && !muted) {
        setMuted(true);
        startPlayback();
        return;
      }

      paused = true;
      stopPlayback();
      updatePauseLabel();
      setMessage(error.name === "NotAllowedError" ? "Нажмите «Продолжить», чтобы запустить видео." : "Видео не загрузилось.");
    });
  }

  function tick(now) {
    frame = 0;
    if (!dialog.open || paused || document.hidden) return;

    let fraction = 0;
    if (video.hidden) {
      if (image.complete && image.naturalWidth && previousTick) {
        photoElapsed += now - previousTick;
      }
      const duration = Number(items[index].dataset.seconds || 5) * 1000;
      fraction = photoElapsed / duration;
    } else if (Number.isFinite(video.duration) && video.duration > 0) {
      fraction = video.currentTime / video.duration;
    }

    previousTick = now;
    segments[index].style.transform = `scaleX(${Math.min(1, fraction)})`;
    if (fraction >= 1) {
      showStory(index + 1);
      return;
    }

    frame = requestAnimationFrame(tick);
  }

  function showStory(position) {
    if (position < 0) return;
    if (position >= items.length) {
      dialog.close();
      return;
    }

    revision += 1;
    stopPlayback();
    index = position;
    photoElapsed = 0;

    const { type, src, alt, title: storyTitle, caption: storyCaption } = items[index].dataset;
    const isVideo = type === "video";
    video.hidden = !isVideo;
    image.hidden = isVideo;
    title.textContent = storyTitle;
    caption.textContent = storyCaption;
    previous.disabled = index === 0;
    next.setAttribute("aria-label", index === items.length - 1 ? "Завершить просмотр" : "Следующая история");
    segments.forEach((segment, i) => {
      segment.style.transform = i < index ? "scaleX(1)" : "scaleX(0)";
    });
    setMessage("Загрузка…");

    if (isVideo) {
      image.removeAttribute("src");
      video.src = src;
    } else {
      video.removeAttribute("src");
      video.load();
      image.alt = alt;
      image.src = src;
    }

    startPlayback();
  }

  launcher.addEventListener("click", () => {
    paused = false;
    updatePauseLabel();
    setMuted(muted);
    dialog.showModal();
    showStory(0);
  });

  sound.addEventListener("click", () => setMuted(!muted));
  pause.addEventListener("click", () => {
    paused = !paused;
    updatePauseLabel();
    if (paused) stopPlayback();
    else startPlayback();
  });
  previous.addEventListener("click", () => showStory(index - 1));
  next.addEventListener("click", () => showStory(index + 1));
  dialog.querySelector("[data-stories-close]").addEventListener("click", () => dialog.close());

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showStory(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  dialog.addEventListener("close", () => {
    revision += 1;
    stopPlayback();
    video.removeAttribute("src");
    video.load();
    image.removeAttribute("src");
    launcher.focus({ preventScroll: true });
  });

  document.addEventListener("visibilitychange", () => {
    if (!dialog.open) return;
    if (document.hidden) stopPlayback();
    else startPlayback();
  });

  image.addEventListener("load", () => setMessage(""));
  image.addEventListener("error", () => setMessage("Фото не загрузилось."));
  video.addEventListener("loadeddata", () => setMessage(""));
  video.addEventListener("playing", () => setMessage(""));
  video.addEventListener("error", () => setMessage("Видео не загрузилось."));
  video.addEventListener("ended", () => {
    if (dialog.open && !video.hidden && video.ended) showStory(index + 1);
  });
})();
