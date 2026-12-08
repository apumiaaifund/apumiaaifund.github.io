async function runStampBridge(){
const h=async s=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))).map(b=>b.toString(16).padStart(2,"0")).join("");
const body={formula_sha256:await h(stForm.value||"f"),inputs_sha256:await h(stIn.value||"i"),output_sha256:await h(stOut.value||"o"),engine_tag:(stEng.value||"zero-float-i128").trim()};
const r=await fetch("https://apumia.space",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
const d=await r.json();stRes.style.display="block";
stRes.innerHTML="<img src=\""+d.badge_svg_url+"\" alt=badge><br><strong>Verify URL:</strong> <a href=\""+d.verification_url+"\" target=_blank>"+d.verification_url+"</a><br><strong>Markdown:</strong> <code style=font-size:11px;word-break:break-all>"+d.markdown_badge.replace(/</g,"&lt;")+"</code>";
}