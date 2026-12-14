(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!toggle) return;

  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") {
    root.dataset.theme = stored;
  }

  const isDark = () =>
    root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;

  const syncMeta = () => {
    if (meta) meta.content = isDark() ? "#141311" : "#f2efe7";
  };

  syncMeta();

  toggle.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncMeta();
  });
})();
