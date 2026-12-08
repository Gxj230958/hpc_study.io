// Show the last observed counts immediately, then refresh while the page is visible.
(() => {
  const panels = document.querySelectorAll(".repo-stats");
  if (!panels.length) return;
  const repo = new URL(panels[0].dataset.repoUrl).pathname;
  const cacheKey = "github-counts:" + repo;
  const interval = 5 * 60 * 1000;
  let lastAttempt = 0;
  let pending = false;

  function show(stats) {
    if (![stats.stars, stats.forks, stats.checked].every(Number.isSafeInteger)
        || stats.stars < 0 || stats.forks < 0) return false;
    for (const panel of panels) {
      for (const count of panel.querySelectorAll("[data-count]")) {
        count.textContent = stats[count.dataset.count].toLocaleString("en");
        count.closest("a").title = "Last checked " + new Date(stats.checked).toLocaleString();
      }
    }
    return true;
  }

  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey));
    if (cached && show(cached)) lastAttempt = cached.checked;
  } catch { /* Storage can be unavailable in a private browsing session. */ }

  async function refresh() {
    if (document.hidden || pending || Date.now() - lastAttempt < interval) return;
    lastAttempt = Date.now();
    pending = true;
    try {
      const response = await fetch("https://api.github.com/repos" + repo, {
        credentials: "omit", signal: AbortSignal.timeout(10000)
      });
      if (!response.ok) return;
      const data = await response.json();
      const stats = { stars: data.stargazers_count, forks: data.forks_count, checked: Date.now() };
      if (show(stats)) sessionStorage.setItem(cacheKey, JSON.stringify(stats));
    } catch { /* Keep the last observed values and their timestamp. */ }
    finally { pending = false; }
  }

  refresh();
  document.addEventListener("visibilitychange", refresh);
  setInterval(refresh, interval);
})();
