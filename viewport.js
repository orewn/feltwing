// Keep keyboard focus visible after rotation, viewport changes and modal transitions.
export function watchViewport(dialog) {
  const viewport = window.visualViewport;
  let frame = 0;
  let keyboard = false;
  window.addEventListener(
    "keydown",
    () => {
      keyboard = true;
    },
    true,
  );
  window.addEventListener(
    "pointerdown",
    () => {
      keyboard = false;
    },
    true,
  );
  function align() {
    const target = document.activeElement;
    if (!(target instanceof HTMLElement) || target === document.body || !target.isConnected) return;
    const top = viewport?.offsetTop ?? 0;
    const end = top + (viewport?.height ?? innerHeight);
    const box = target.getBoundingClientRect();
    if (dialog.open) {
      if (!dialog.contains(target) || target.id === "close") return;
      const header = dialog.firstElementChild.getBoundingClientRect();
      const availableTop = Math.max(top, header.bottom) + 6;
      const bottom = Math.min(end, dialog.getBoundingClientRect().bottom) - 6;
      if (box.top < availableTop || box.bottom > bottom) {
        dialog.scrollTop += box.top - availableTop - Math.max(0, (bottom - availableTop - box.height) / 2);
      }
    } else if (keyboard && (box.top < top || box.bottom > end)) {
      target.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(align);
  }
  function resize() {
    if (viewport) {
      dialog.style.setProperty("--view-height", `${Math.round(viewport.height)}px`);
      dialog.style.setProperty("--view-top", `${Math.round(viewport.offsetTop)}px`);
    }
    schedule();
  }
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", resize);
  window.addEventListener("resize", resize);
  dialog.addEventListener("focusin", schedule);
  dialog.addEventListener("close", schedule);
  resize();
  return (target) => {
    if (
      keyboard &&
      document.activeElement === document.body &&
      !dialog.open &&
      !target.disabled &&
      target.offsetWidth
    ) {
      target.focus({ preventScroll: true });
      schedule();
    }
  };
}
