(() => {
  const evento = window.EVENTO;
  if (!evento) return;

  document.title = `${evento.nombre} | Eventos Amy`;
  document.getElementById("eventName").textContent = evento.nombre;
  document.getElementById("eventCategory").textContent = evento.categoria;
  document.getElementById("eventDescription").textContent = evento.descripcion;
  document.getElementById("galleryHeading").textContent = `Galería de ${evento.nombre.toLowerCase()}`;

  const grid = document.getElementById("mediaGrid");
  const dialog = document.getElementById("galleryDialog");
  const stage = document.getElementById("galleryStage");
  const title = document.getElementById("galleryTitle");
  const count = document.getElementById("galleryCount");
  const caption = document.getElementById("galleryCaption");
  let mediosDisponibles = [];
  let activeIndex = 0;

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function getSources(media) {
    // Prueba src, luego la ruta sugerida y finalmente una imagen demo opcional.
    return [media.src, media.ruta, media.fallback]
      .filter(source => typeof source === "string")
      .map(source => source.trim())
      .filter((source, index, sources) => source && sources.indexOf(source) === index);
  }

  function makePlaceholder(media) {
    const isVideo = media.tipo === "video";
    const titleText = media.texto || (isVideo ? "Video" : "Foto");
    const pathText = media.ruta || "Agrega la ruta del archivo en src o ruta";
    const placeholder = document.createElement("div");
    placeholder.className = `media-card media-card--placeholder${isVideo ? " media-card--video" : ""}`;
    placeholder.setAttribute("aria-label", `Espacio reservado para ${titleText}`);

    const icon = document.createElement("span");
    icon.className = "media-card__placeholder-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = isVideo ? "▶" : "✦";

    const heading = document.createElement("strong");
    heading.className = "media-card__placeholder-title";
    heading.textContent = titleText;

    const path = document.createElement("code");
    path.className = "media-card__placeholder-path";
    path.textContent = pathText;

    placeholder.append(icon, heading, path);
    return placeholder;
  }

  function makeMediaCard(media, index, source) {
    const isVideo = media.tipo === "video";
    const titleText = media.texto || (isVideo ? "Video" : "Foto");
    const button = document.createElement("button");
    button.className = `media-card${isVideo ? " media-card--video" : ""}`;
    button.type = "button";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `Abrir ${isVideo ? "video" : "foto"}: ${titleText}`);

    if (isVideo && !media.poster) {
      const art = document.createElement("span");
      art.className = "media-card__video-art";
      art.setAttribute("aria-hidden", "true");
      const play = document.createElement("span");
      play.className = "media-card__play";
      play.textContent = "▶";
      art.append(play);
      button.append(art);
    } else {
      const image = document.createElement("img");
      image.src = isVideo ? media.poster : source;
      image.alt = isVideo ? "" : titleText;
      image.loading = "lazy";
      button.append(image);
      if (isVideo) {
        const play = document.createElement("span");
        play.className = "media-card__play";
        play.setAttribute("aria-hidden", "true");
        play.textContent = "▶";
        button.append(play);
      }
    }

    const label = document.createElement("span");
    label.className = "media-card__label";
    label.textContent = titleText;
    button.append(label);
    return button;
  }

  // Mantén el espacio guía hasta comprobar que la foto/video existe y es legible.
  const slots = evento.medios.map(media => {
    const placeholder = makePlaceholder(media);
    grid.append(placeholder);
    return { media, placeholder, sources: getSources(media) };
  });

  function checkMediaExists(slot) {
    const trySource = index => {
      const source = slot.sources[index];
      if (!source) return Promise.resolve("");

      return new Promise(resolve => {
        let settled = false;
        const finish = exists => {
          if (settled) return;
          settled = true;
          resolve(exists ? source : "");
        };

        if (slot.media.tipo === "video") {
          const probe = document.createElement("video");
          probe.preload = "metadata";
          probe.onloadedmetadata = () => finish(true);
          probe.onerror = () => finish(false);
          probe.src = source;
          probe.load();
        } else {
          const probe = new Image();
          probe.onload = () => finish(true);
          probe.onerror = () => finish(false);
          probe.src = source;
        }
      }).then(foundSource => foundSource || trySource(index + 1));
    };

    return trySource(0);
  }

  Promise.all(slots.map(checkMediaExists)).then(results => {
    mediosDisponibles = slots
      .map((slot, index) => results[index] ? { media: slot.media, source: results[index] } : null)
      .filter(Boolean);

    let mediaIndex = 0;
    slots.forEach((slot, slotIndex) => {
      if (!results[slotIndex]) return;
      const card = makeMediaCard(slot.media, mediaIndex, results[slotIndex]);
      mediaIndex += 1;
      slot.placeholder.replaceWith(card);
    });
  });

  grid.addEventListener("click", event => {
    const card = event.target.closest("button.media-card[data-index]");
    if (!card) return;
    activeIndex = Number(card.dataset.index);
    title.textContent = evento.nombre;
    showMedia();
    dialog.showModal();
  });

  function showMedia() {
    const currentVideo = stage.querySelector("video.gallery-media");
    if (currentVideo) currentVideo.pause();
    stage.querySelectorAll("img.gallery-media, video.gallery-media").forEach(node => node.remove());

    const item = mediosDisponibles[activeIndex];
    if (!item) return;
    const { media, source } = item;
    let element;
    if (media.tipo === "video") {
      element = document.createElement("video");
      element.controls = true;
      element.playsInline = true;
      element.preload = "metadata";
      if (media.poster) element.poster = media.poster;
    } else {
      element = document.createElement("img");
      element.alt = media.texto || evento.nombre;
    }
    element.className = "gallery-media";
    element.src = source;
    stage.insertBefore(element, document.getElementById("nextMedia"));
    count.textContent = `${activeIndex + 1} de ${mediosDisponibles.length}`;
    caption.textContent = media.texto || "";
    document.getElementById("previousMedia").hidden = mediosDisponibles.length < 2;
    document.getElementById("nextMedia").hidden = mediosDisponibles.length < 2;
  }

  function move(step) {
    if (mediosDisponibles.length < 2) return;
    activeIndex = (activeIndex + step + mediosDisponibles.length) % mediosDisponibles.length;
    showMedia();
  }

  document.getElementById("previousMedia").addEventListener("click", () => move(-1));
  document.getElementById("nextMedia").addEventListener("click", () => move(1));
  document.getElementById("closeGallery").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    const video = stage.querySelector("video.gallery-media");
    if (video) video.pause();
  });
  document.addEventListener("keydown", event => {
    if (!dialog.open) return;
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  });
})();
