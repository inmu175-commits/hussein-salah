const P=location.pathname;const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function dec(pw,o){const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(o.s),iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(o.i)},k,b64(o.c)))}
async function go(pw){try{document.getElementById('app').innerHTML=await dec(pw,window.PAYLOAD);localStorage.setItem('hpw',pw);return true}catch(e){return false}}
function lock(msg){document.getElementById('app').innerHTML='<div class="lock"><h2>صفحة خاصة</h2><p>اكتب الباسورد عشان تفتح.</p><input id="pw" type="password" autocomplete="current-password" autofocus><button id="b">افتح</button><div class="err" id="e">'+(msg||'')+'</div></div>';
var i=document.getElementById('pw'),b=document.getElementById('b'),er=document.getElementById('e');
var f=async()=>{if(b.disabled)return;b.disabled=true;er.textContent='';if(await go(i.value))return;b.disabled=false;er.textContent='الباسورد غلط';i.select()};
b.onclick=f;i.onkeydown=x=>{if(x.key=='Enter')f()}}
(async()=>{const s=localStorage.getItem('hpw');if(s){if(await go(s))return;localStorage.removeItem('hpw');lock('الباسورد المحفوظ مش مقبول، اكتبه تاني.');return}lock('')})();
