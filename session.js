// A message is only a hint. Never trust a peer tab for amounts or credentials.
export function watchSession({ refresh, end }) {
  const topic = "feltwing.pages:session";
  let channel;
  let deadline = 0;
  let expiry, queued;
  let stopped = false;
  function close() {
    if (stopped) return;
    stopped = true;
    clearTimeout(expiry);
    clearTimeout(queued);
    channel?.close();
    end();
  }
  function schedule() {
    if (stopped) return;
    if (deadline && Date.now() >= deadline) return close();
    clearTimeout(queued);
    queued = setTimeout(refresh, 100);
  }
  function receive(kind) {
    if (kind === "ended") close();
    if (kind === "changed") schedule();
  }
  try {
    channel = new BroadcastChannel(topic);
    channel.onmessage = (event) => receive(event.data);
  } catch {
    window.addEventListener("storage", (event) => {
      if (event.key === topic && event.newValue) receive(event.newValue);
    });
  }
  // No polling. A returning tab or a page restored from the back-forward cache
  // checks the same session without extending its idle timeout.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) schedule();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) schedule();
  });
  return {
    close,
    schedule,
    get closed() {
      return stopped;
    },
    observe({ now, expires }) {
      if (stopped || !Number.isFinite(now) || !Number.isFinite(expires)) return;
      clearTimeout(expiry);
      const delay = Math.max(0, expires - now);
      deadline = Date.now() + delay;
      expiry = setTimeout(close, delay);
    },
    notify(kind) {
      if (stopped) return;
      if (channel) channel.postMessage(kind);
      else {
        try {
          localStorage.setItem(topic, kind);
          localStorage.removeItem(topic);
        } catch {
          // If storage is unavailable, foreground changes still trigger a sync.
        }
      }
    },
  };
}
