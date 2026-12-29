// Static support and legal documents. Each panel keeps its own headings and links.
(() => {
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  GoldmereLocale.mount(document.querySelector("#lang-select"), panels.map(p => p.dataset.panel), code => {
    const active = panels.find(p => p.dataset.panel === code);
    for (const panel of panels) panel.classList.toggle("hidden", panel !== active);
    const app = document.querySelector(".back-link").textContent.replace("← ", "");
    const heading = active.querySelector("h2").textContent;
    const title = heading.includes(app) ? heading : app + " · " + heading;
    return { title: title + " | Goldmere", description: title + " — " + active.querySelector("p:not(.updated)").textContent };
  });
})();
