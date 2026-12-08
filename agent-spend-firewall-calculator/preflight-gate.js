async function testPreflight(){
const el=document.getElementById("pfOut");el.style.display="block";el.textContent="Signing Ed25519 Clearance Token on apumia.space/mcp...";
const args={action_type:pfAct.value,amount_cents:Number(pfAmt.value||0),budget_cap_cents:Number(pfCap.value||1),jurisdiction:pfJur.value,contains_pii_phi:pfPhi.value==="yes",has_baa_dpa:pfBaa.value==="yes"};
const r=await fetch("https://apumia.space",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"preflight_action_gate",arguments:args}})});
const j=await r.json();const d=JSON.parse(j.result.content[0].text);
el.style.borderLeftColor=d.allowed?"#16a34a":"#dc2626";
el.innerHTML="<strong>Verdict:</strong> "+d.verdict+(d.halt_reasons.length?" ("+d.halt_reasons.join(", ")+")":"")+"<br><strong>Ed25519 Signature:</strong> <code style=font-size:11px;word-break:break-all>"+d.clearance_certificate.ed25519_signature_hex+"</code>";
}