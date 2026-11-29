(function () {
  const path = location.pathname.replace(/^\/|\/$/g, "") || "home";
  let uid = "";
  try {
    uid = localStorage.getItem("apumia_uid") || "";
    if (!uid) { uid = "apu_" + crypto.randomUUID().slice(0, 12); localStorage.setItem("apumia_uid", uid); }
  } catch (e) {}

  const ping = (niche) => fetch("https://apumia.space", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ niche }),
    keepalive: true
  }).catch(() => {});

  let visited = [];
  try { visited = JSON.parse(localStorage.getItem("apumia_journey") || "[]"); } catch (e) {}
  if (!visited.includes(path)) {
    visited.push(path);
    try { localStorage.setItem("apumia_journey", JSON.stringify(visited)); } catch (e) {}
    if (visited.length > 1) ping("funnel_4_cross_tool");
  }

  const chains = [
    { href: "../section-179-depreciation-calculator/", label: "1. IRS Sec. 179 Tax Shield" },
    { href: "../fincen-boi-penalty-calculator/", label: "2. FinCEN BOI 25% & Penalty" },
    { href: "../stripe-merchant-fee-calculator/", label: "3. Merchant Fee (bps) Audit" },
    { href: "../sba-dscr-calculator/", label: "4. SBA 7(a) 1.25x DSCR Check" },
    { href: "../cpa-audit-desk/", label: "CPA Multi-Client Desk ($199)" }
  ];

  function collectSnapshot() {
    const inputs = [];
    document.querySelectorAll("input, select").forEach((el, idx) => {
      if (el.type === "hidden" || el.id === "q") return;
      const lblEl = el.parentElement ? el.parentElement.querySelector("label") : null;
      const name = (lblEl ? lblEl.textContent : (el.id || el.name || `param_${idx+1}`)).trim();
      const val = el.tagName === "SELECT" && el.selectedOptions ? el.selectedOptions.text.trim() : String(el.value || "").trim();
      if (val !== "") inputs.push({ name, val });
    });
    const outputs = [];
    document.querySelectorAll(".kpi .card").forEach((c) => {
      const k = c.querySelector(".k"), v = c.querySelector(".v");
      if (k && v) outputs.push({ name: k.textContent.trim(), val: v.textContent.trim() });
    });
    return { module: path, inputs, outputs };
  }

  document.addEventListener("DOMContentLoaded", () => {
    const st = document.createElement("style");
    st.textContent = "@media print{body{background:#fff!important;color:#000!important;padding:0!important}.wrap,#apumia-unified-record,.card{background:#fff!important;color:#000!important;border-color:#cbd5e1!important}.btns,.no-print,button{display:none!important}input,select{border:1px solid #94a3b8!important;color:#000!important;background:#f8fafc!important}}";
    document.head.appendChild(st);

    const box = document.createElement("div");
    box.id = "apumia-unified-record";
    box.style.cssText = "max-width:820px;margin:18px auto;padding:18px 20px;background:#0f172a;border:1px solid #38bdf855;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;color:#e2e8f0;font-size:13px";
    document.body.appendChild(box);

    let timer = null, calcTracked = false;
    async function refreshSeal(anchorNow) {
      const snap = collectSnapshot();
      const canonical = JSON.stringify(snap);
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(canonical));
      const hash = Array.from(new Uint8Array(buf)).map(x => x.toString(16).padStart(2, "0")).join("");
      const verifyUrl = "https://apumia.space" + hash;

      const paramsHtml = snap.inputs.length
        ? '<div style="background:#090d16;border:1px solid #1e293b;border-radius:8px;padding:10px 12px;margin-bottom:10px;font-family:monospace;font-size:11px;color:#cbd5e1">' +
            '<div style="color:#94a3b8;font-weight:700;margin-bottom:4px;text-transform:uppercase">Reproducible Input Parameters (Included in Fingerprint):</div>' +
            snap.inputs.map(i => `<div>&bull; ${i.name}: <b style="color:#fff">${i.val}</b></div>`).join("") +
          '</div>'
        : "";

      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
          '<span style="font-weight:800;color:#38bdf8;letter-spacing:.4px">TAMPER-EVIDENT CALCULATION RECORD &bull; v1.0</span>' +
          '<span style="background:#1e293b;padding:3px 9px;border-radius:6px;font-family:monospace;color:#10b981;font-size:11px">SHA-256: ' + hash + '</span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:10px;font-size:11px;color:#cbd5e1">' +
          '<div style="background:#090d16;padding:8px 10px;border-radius:6px;border:1px solid #1e293b"><b style="color:#10b981">&#10003; Tamper-Evident:</b> Cryptographically sealed so numbers cannot be silently altered after issue.</div>' +
          '<div style="background:#090d16;padding:8px 10px;border-radius:6px;border:1px solid #1e293b"><b style="color:#10b981">&#10003; 100% Zero-PII:</b> Client data never leaves your browser; only an anonymous hash is recorded.</div>' +
          '<div style="background:#090d16;padding:8px 10px;border-radius:6px;border:1px solid #1e293b"><b style="color:#10b981">&#10003; Independently Verifiable:</b> Backed by Ed25519 signature &amp; public GitHub Merkle log.</div>' +
        '</div>' +
        paramsHtml +
        '<div id="apu-sig-box" style="background:#090d16;border:1px solid #10b98144;border-radius:8px;padding:9px 12px;margin-bottom:10px;font-family:monospace;font-size:11px;color:#a7f3d0;word-break:break-all">Signing tamper-evident record with Ed25519 key on apumia.space...</div>' +
        '<div style="color:#94a3b8;margin-bottom:10px;word-break:break-all">Independent Verification Link: <a href="' + verifyUrl + '" target="_blank" style="color:#38bdf8">' + verifyUrl + '</a> &bull; <a href="https://github.com" target="_blank" style="color:#94a3b8">GitHub Merkle Log</a></div>' +
        '<div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
          '<button id="apu-copy-link" style="padding:8px 13px;border:none;border-radius:7px;background:#10b981;color:#042f1e;font-weight:800;cursor:pointer;font-size:12px">Copy Verification Link for Client / CPA / Lender</button>' +
        '</div>' +
        '<div class="no-print" style="border-top:1px solid #1e293b;padding-top:12px">' +
          '<div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:8px">Run Next Audit Check in This Session:</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            chains.filter(c => !c.href.includes(path)).map(c =>
              '<a href="' + c.href + '" style="padding:6px 10px;background:#1e293b;color:#f8fafc;border-radius:6px;text-decoration:none;font-size:12px;border:1px solid #334155">' + c.label + ' &rarr;</a>'
            ).join("") +
          '</div>' +
        '</div>' +
        '<div style="margin-top:10px;padding-top:8px;border-top:1px dashed #334155;font-size:11px;color:#94a3b8">Tamper-Evident Calculation Record &mdash; preliminary estimate reproducible from listed inputs; Ed25519 signature &amp; SHA-256 verify mathematical consistency and UTC timestamp only (Zero-PII). Not an offer, statutory signature, legal, or CPA opinion. Source: <a href="https://github.io" target="_blank" style="color:#38bdf8">apumiaaifund.github.io</a>.</div>';

      const btn = document.getElementById("apu-copy-link");
      if (btn) {
        btn.onclick = () => {
          refreshSeal(true);
          navigator.clipboard.writeText(verifyUrl).catch(() => {});
          btn.textContent = "Signed & Copied! Ready for Client / CPA / Lender";
          ping("funnel_2_pdf_seal");
        };
      }

      if (anchorNow) {
        (async () => {
          let pow_nonce = 0;
          for (; pow_nonce < 500000; pow_nonce++) {
            const pb = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(hash + ":" + pow_nonce));
            if (new DataView(pb).getUint16(0) === 0) break;
          }
          const r = await fetch("https://apumia.space", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ hash, module: path, pow_nonce })
          }).then(x => x.json()).catch(() => null);
          const sb = document.getElementById("apu-sig-box");
          if (sb && r && r.proof) {
            sb.innerHTML = `Standard: <b>W3C DataIntegrityProof (${r.proof.cryptosuite})</b> &bull; Key: <b>${r.proof.verificationMethod}</b> &bull; UTC: <b>${r.record.anchored_at}</b><br/>Ed25519 Signature: <span style="color:#fff">${r.proof.proofValue}</span>`;
          }
        })();
      }
    }

    refreshSeal(true);
    window.addEventListener("beforeprint", () => { refreshSeal(true); ping("funnel_2_pdf_seal"); });
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a && a.href && a.href.includes("lava.top")) ping("funnel_3_checkout_click");
      if (e.target.closest("button") && /csv/i.test(e.target.textContent)) ping("funnel_2_pdf_seal");
    });
    document.addEventListener("input", () => {
      if (!calcTracked) { calcTracked = true; ping("funnel_1_calc"); }
      clearTimeout(timer);
      timer = setTimeout(() => refreshSeal(false), 300);
    });
    document.addEventListener("change", () => {
      if (!calcTracked) { calcTracked = true; ping("funnel_1_calc"); }
      refreshSeal(true);
    });
  });
})();
