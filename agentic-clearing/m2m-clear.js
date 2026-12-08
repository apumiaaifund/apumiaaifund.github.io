async function runM2MClear(){
const out=document.getElementById("clrOut");out.style.display="block";out.textContent="Executing atomic M2M clearing on apumia.space/mcp...";
const args={gross_cents:Number(cGross.value||100000),platform_fee_bps:Number(cFee.value||250),reserve_bps:Number(cRes.value||500),counterparty_id:cPeer.value||"agent_vendor_01"};
const r=await fetch("https://apumia.space",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"settle_m2m_clearing_split",arguments:args}})});
const j=await r.json();const d=JSON.parse(j.result.content[0].text);
const fmt=c=>"$"+(BigInt(c)/100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",")+"."+(BigInt(c)%100n).toString().padStart(2,"0");
out.innerHTML="<strong>Cent-Conserved Split:</strong> Provider Net "+fmt(d.provider_net_cents)+" | Platform Fee "+fmt(d.platform_fee_cents)+" | Escrow Reserve "+fmt(d.reserve_cents)+"<br><strong>Ed25519 Clearing Receipt:</strong> <code style=font-size:11px;word-break:break-all>"+d.clearing_receipt.ed25519_signature_hex+"</code>";
}