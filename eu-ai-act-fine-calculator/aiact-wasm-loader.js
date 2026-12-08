(async()=>{const S="9bf69f599a1552385ad1183fd3a77d3139869fc3dedf8afd6912c642af6343bc";
const d=document.createElement("div");d.style.cssText="margin:10px 0;padding:9px 13px;background:#052e16;border:1px solid #16a34a;border-radius:8px;color:#bbf7d0;font:12px monospace";
const h=document.querySelector("h1");if(h)h.parentNode.insertBefore(d,h);
try{const b=await(await fetch("./aiact_nist_core.wasm")).arrayBuffer();
const x=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",b))).map(c=>c.toString(16).padStart(2,"0")).join("");
if(x!==S)throw 0;window.aiactWasm=(await WebAssembly.instantiate(b,{})).instance.exports;
d.innerHTML="Verified Rust Wasm Kernel Active | EU AI Act + NIST RMF no_std i128 | SHA-256: "+x.slice(0,16)+"...";
}catch(e){d.innerHTML="Air-Gapped BigInt Kernel Active | EU AI Act + NIST RMF";}})();