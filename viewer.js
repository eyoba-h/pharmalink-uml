(() => {
  const img = document.querySelector("[data-zoom-image]");
  if (!img) return;
  const stage = img.parentElement;
  let scale = 1,
    x = 0,
    y = 0,
    drag = false,
    sx = 0,
    sy = 0,
    ox = 0,
    oy = 0;
  function apply() {
    img.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  }
  function reset() {
    scale = 1;
    x = 0;
    y = 0;
    apply();
  }
  document.querySelectorAll("[data-action]").forEach((b) =>
    b.addEventListener("click", () => {
      const a = b.dataset.action;
      if (a === "in") scale = Math.min(8, scale * 1.25);
      if (a === "out") scale = Math.max(0.25, scale / 1.25);
      if (a === "reset" || a === "fit") reset();
      if (a === "full") {
        if (!document.fullscreenElement) stage.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
      apply();
    }),
  );
  stage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const r = stage.getBoundingClientRect(),
        px = e.clientX - r.left - r.width / 2,
        py = e.clientY - r.top - r.height / 2,
        old = scale;
      scale = Math.min(
        8,
        Math.max(0.25, scale * (e.deltaY < 0 ? 1.12 : 1 / 1.12)),
      );
      x = px - ((px - x) * scale) / old;
      y = py - ((py - y) * scale) / old;
      apply();
    },
    { passive: false },
  );
  img.addEventListener("pointerdown", (e) => {
    drag = true;
    img.classList.add("dragging");
    sx = e.clientX;
    sy = e.clientY;
    ox = x;
    oy = y;
    img.setPointerCapture(e.pointerId);
  });
  img.addEventListener("pointermove", (e) => {
    if (!drag) return;
    x = ox + e.clientX - sx;
    y = oy + e.clientY - sy;
    apply();
  });
  function stop() {
    drag = false;
    img.classList.remove("dragging");
  }
  img.addEventListener("pointerup", stop);
  img.addEventListener("pointercancel", stop);
})();
