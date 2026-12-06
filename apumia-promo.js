(function () {
  const LAVA_SUITE_URL = "https://app.lava.top/products/6e67f08e-07d1-49ad-a7c5-07fdfb546989";
  const DEALS_URL = "https://apumiaaifund.github.io/deals/";
  const BOT_URL = "https://t.me/LRadar_AI_bot";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isMainOrDeals = path === "/" || path === "/index.html" || path.startsWith("/deals");
  const SANDBOX_ID = isMainOrDeals ? "main-storefront" : path.replace(/^\//, "").replace(/[^a-zA-Z0-9_-]/g, "_");

  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref") || params.get("partner") || localStorage.getItem("apumia_ref");
  if (ref) localStorage.setItem("apumia_ref", ref);

  function decorateLinks() {
    document.querySelectorAll('a[href*="/deals"]').forEach((link) => {
      try {
        const url = new URL(link.href);
        url.searchParams.set("utm_source", isMainOrDeals ? "storefront" : "sandbox");
        url.searchParams.set("utm_medium", "web_portal");
        url.searchParams.set("utm_content", SANDBOX_ID);
        if (ref) url.searchParams.set("ref", ref);
        link.href = url.toString();
      } catch (e) {}
    });
  }

  decorateLinks();
  if (isMainOrDeals) return;

  const bar = document.createElement("div");
  bar.id = "apumia-promo-bar";
  bar.style.cssText = "position:fixed;bottom:0;left:0;right:0;z-index:99999;background:#0f172a;color:#f8fafc;border-top:1px solid #334155;padding:10px 16px;font-family:system-ui,-apple-system,sans-serif;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;font-size:13px;box-shadow:0 -4px 20px rgba(0,0,0,0.45);";

  const botLink = BOT_URL + "?start=calc_" + encodeURIComponent(SANDBOX_ID.slice(0, 32));
  const suiteUrl = new URL(LAVA_SUITE_URL);
  suiteUrl.searchParams.set("utm_source", "sandbox");
  suiteUrl.searchParams.set("utm_content", SANDBOX_ID);
  if (ref) suiteUrl.searchParams.set("ref", ref);

  bar.innerHTML =
    "<span>🛡️ <b>APUMIA Enterprise Engine:</b> Export Certified PDF/XLSX &amp; Ed25519 Seal — <b>$149</b></span>" +
    "<a href=\"" + suiteUrl.toString() + "\" target=\"_blank\" rel=\"noopener\" style=\"background:#2563eb;color:#fff;text-decoration:none;padding:6px 14px;border-radius:6px;font-weight:600;\">Get MCP &amp; DocGen ($149) →</a>" +
    "<a href=\"" + botLink + "\" target=\"_blank\" rel=\"noopener\" style=\"background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;text-decoration:none;padding:5px 12px;border-radius:6px;font-weight:600;\">Free AI Audit Bot ↗</a>";

  document.body.appendChild(bar);
  document.body.style.paddingBottom = "58px";
})();
