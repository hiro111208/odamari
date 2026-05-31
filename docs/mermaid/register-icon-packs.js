/**
 * Registers additional Iconify packs for Mermaid (architecture-beta icons).
 * @see https://mermaid.ai/open-source/config/icons.html
 *
 * Built-in Markdown preview (bierner.markdown-mermaid) already includes mdi + logos.
 * Use this script with Markdown Preview Enhanced, or adapt for other hosts that
 * expose `mermaid.registerIconPacks` before diagrams render.
 */
(function () {
  const packs = [
    {
      name: "fa6-solid",
      loader: () =>
        fetch("https://unpkg.com/@iconify-json/fa6-solid@1/icons.json").then(
          (res) => res.json()
        ),
    },
    {
      name: "lucide",
      loader: () =>
        fetch("https://unpkg.com/@iconify-json/lucide@1/icons.json").then(
          (res) => res.json()
        ),
    },
  ];

  function register() {
    if (typeof mermaid === "undefined" || !mermaid.registerIconPacks) {
      return;
    }
    mermaid.registerIconPacks(packs);
  }

  register();
  document.addEventListener("DOMContentLoaded", register);
})();
