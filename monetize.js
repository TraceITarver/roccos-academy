// Freemium layer: Free vs Rocco's Academy Plus
(function(){const u=new URLSearchParams(location.search).get("dev");
 if(u=="plus")localStorage.setItem("roccos-dev-plus","1");if(u=="off")localStorage.removeItem("roccos-dev-plus")})();
const isPlus=()=>!!(localStorage.getItem("roccos-plus")||S.plusActive||localStorage.getItem("roccos-dev-plus"));
const setPlus=v=>{v?localStorage.setItem("roccos-plus","1"):localStorage.removeItem("roccos-plus");S.plusActive=v;save();return v};
const isFree=id=>CONFIG.FREE_LESSONS.includes(id);
const lockedLesson=id=>!isFree(id)&&!isPlus();
const affiliateTag=()=>{const t=String((CONFIG&&CONFIG.AFFILIATE_TAG)||"").trim();return t&&!/HERE|PLACEHOLDER/i.test(t)?t:""};
const gearUrl=g=>{const tag=affiliateTag();return `https://www.amazon.com/s?k=${encodeURIComponent(g.q)}${tag?`&tag=${encodeURIComponent(tag)}`:""}`};
const DISCLOSURE=()=>affiliateTag()?`<p class="muted" style="font-size:12px">As an Amazon Associate we earn from qualifying purchases.</p>`:"";
const plusBadge=`<span class="badge" style="background:#fff0c2;color:#8a5a00">🔒 Plus</span>`;
const lockCard=(t)=>`<div class="card" style="text-align:center;border:2px dashed #f5b82e"><div style="font-size:30px">🔒</div><b>${t}</b><p class="muted">Part of Rocco's Academy Plus.</p><button onclick="location.hash='paywall'">See Plus</button></div>`;
// lesson rows
lessonRow=function(l){const p=prog(l.id),lk=lockedLesson(l.id);return `<div class="card lesson" onclick="location.hash='${lk?"paywall":"lesson/"+l.id}'"><div class="ic">${l.icon}</div><div class="grow"><h3>${l.title}</h3><small>${l.level} · ${l.summary}</small></div>${lk?plusBadge:`<span class="badge b${p}">${ST[p]}</span>`}</div>`};
const m_lesson=V.lesson;V.lesson=id=>{const l=LESSONS.find(x=>x.id==id);if(l&&lockedLesson(id))return `<p><a href="#lessons">← All lessons</a></p><div class="card"><h2 style="margin:0">${l.icon} ${l.title}</h2><p>${l.summary}</p></div>`+lockCard("Unlock "+l.title+" with Plus");
 let h=m_lesson(id);const g=(LESSON_GEAR[id]||[]).map(k=>GEAR.find(x=>x.id==k));
 if(g.length)h=h.replace(/<button style="width:100%" onclick="location.hash='train/,`<div class="card"><b>🎒 Helpful gear</b><div>${g.map(x=>`<a href="#gear">${x.icon} ${x.name}</a>`).join(" · ")}</div></div><button style="width:100%" onclick="location.hash='train/`);return h};
const m_lessons=V.lessons;V.lessons=()=>m_lessons()+`<div class="card lesson" onclick="location.hash='gear'"><div class="ic">🎒</div><div class="grow"><h3>Rocco's Gear Picks</h3><small>The few tools that actually help</small></div></div>`;
// plan
const m_plan=V.plan;V.plan=()=>{
 if(isPlus())return m_plan();
 if(!S.plan)return roccoTip("Answer a few questions about your dog and I'll build a week-by-week plan. Week 1 is free; later weeks unlock with Plus.")+`<button style="width:100%" onclick="location.hash='profile'">Take the quiz</button>`;
 const w=S.plan.weeks[0];
 return `<h2>${esc(S.dog.name||"Your dog")}'s training plan</h2>${roccoTip(w.note)}<div class="card"><b>Today</b>${tasksHTML()}</div>
 <div class="card wk cur"><b>Week 1 · this week</b><div class="muted">${w.perDay} sessions/day · ${w.mins} min each</div><div>🎯 New: ${w.focus.map(id=>`<a href="#lesson/${id}">${LESSONS.find(l=>l.id==id).title}</a>`).join(", ")}</div>${w.review.length?`<div>🔁 Review: ${w.review.map(id=>LESSONS.find(l=>l.id==id).title).join(", ")}</div>`:""}${w.fix?`<div>🛠️ Fix: <a href="#fix/${w.fix}">${PROBLEMS.find(p=>p.id==w.fix).title}</a></div>`:""}</div>
 ${S.plan.weeks.length>1?lockCard("Weeks 2–"+S.plan.weeks.length+" of your personalized plan"):""}
 <button class="ghost" style="width:100%" onclick="location.hash='profile'">Update answers & regenerate</button>`};
const m_home=V.home;V.home=()=>{let h=m_home();
 if(!isPlus()&&S.plan)h=h.replace("See full plan →","See week 1 of your plan →");
 if(!isPlus())h+=`<div class="card" style="background:linear-gradient(135deg,#fff4d6,#e6efe3)"><div class="row"><img class="mav" src="icon-192.png" alt=""><div class="grow"><b>Rocco's Academy Plus</b><div class="muted">${S.plan?"Later weeks, Fix My Problem, advanced lessons & reminders":"Personal plan, Fix My Problem, advanced lessons & reminders"}</div></div></div><button style="width:100%;margin-top:10px" onclick="location.hash='paywall'">Try 7 days free</button></div>`;
 return h+`<div class="card lesson" onclick="location.hash='gear'"><div class="ic">🎒</div><div class="grow"><h3>Rocco's Gear Picks</h3><small>Clickers, treats, harnesses & more</small></div></div>`};
// fix
const m_fix=V.fix;V.fix=id=>{const pr=PROBLEMS.find(p=>p.id==id);if(!pr||isPlus())return m_fix(id).replace(/<span class="badge b2">In plan<\/span>/g,"$&")+(pr?"":"")+(!pr&&!isPlus()?"":"");
 return `<p><a href="#fix">← All problems</a></p><div class="card"><h2 style="margin:0">${pr.icon} ${pr.title}</h2></div><div class="card"><b>🔍 Likely causes</b><ul>${pr.causes.map(x=>`<li>${x}</li>`).join("")}</ul></div>`+lockCard("Full fix plan, what to avoid, management & when to get help")+`<div class="card"><b>🩺 Safety note</b><p>${pr.pro}</p></div>`};
// profile reminder lock
const m_profile=V.profile;V.profile=()=>{let h=m_profile();if(!isPlus())h=h.replace(/<div class="card"><b>⏰ Daily practice reminder<\/b>[\s\S]*?<\/div><\/div><div class="card"><b>Data<\/b>/,`<div class="card lesson" onclick="location.hash='paywall'"><div class="ic">⏰</div><div class="grow"><h3>Daily practice reminder</h3><small>Get a daily nudge from Rocco</small></div>${plusBadge}</div><div class="card"><b>Data</b>`);
 return h+(isPlus()?`<p class="muted" style="text-align:center">⭐ Rocco's Academy Plus active${localStorage.getItem("roccos-dev-plus")?" (dev preview)":""}</p>`:"")};
const m_setRem=setReminder;setReminder=(on,t)=>isPlus()?m_setRem(on,t):(location.hash="paywall");
// gear
V.gear=()=>`<h2>Rocco's Gear Picks</h2>${roccoTip("You don't need much! Treats and patience do most of the work. These are the few tools that genuinely help.")}`+GEAR.map(g=>`<div class="card"><b>${g.icon} ${g.name}</b><p style="margin:6px 0">${g.blurb}</p><a class="btn ghost" href="${gearUrl(g)}" target="_blank" rel="noopener${affiliateTag()?" sponsored":""}">Shop on Amazon</a></div>`).join("")+DISCLOSURE();
// purchases (RevenueCat on iOS)
const RC=()=>NATIVE&&PL.Purchases;let OFFER=null;
async function rcInit(){if(!RC()||CONFIG.REVENUECAT_IOS_API_KEY.includes("_HERE"))return;try{await PL.Purchases.configure({apiKey:CONFIG.REVENUECAT_IOS_API_KEY});await refreshEnt();const o=await PL.Purchases.getOfferings();OFFER=o.current;render()}catch(e){console.log("RC init",e)}}
async function refreshEnt(){const r=await PL.Purchases.getCustomerInfo();setPlus(!!r.customerInfo.entitlements.active[CONFIG.ENTITLEMENT])}
function pkgFor(k){if(!OFFER)return null;return OFFER.availablePackages.find(p=>p.product.identifier==CONFIG.PRODUCTS[k])}
async function buy(k){if(!RC()){toast("Coming soon on the App Store!");return}const p=pkgFor(k);if(!p){toast("Store not available yet");return}
 try{const r=await PL.Purchases.purchasePackage({aPackage:p});setPlus(!!r.customerInfo.entitlements.active[CONFIG.ENTITLEMENT]);toast(isPlus()?"Welcome to Plus! 🎉":"Purchase pending");location.hash="home"}catch(e){if(!e.userCancelled)toast("Purchase didn't go through")}}
async function restore(){if(!RC()){toast("Coming soon on the App Store!");return}try{const r=await PL.Purchases.restorePurchases();setPlus(!!r.customerInfo.entitlements.active[CONFIG.ENTITLEMENT]);toast(isPlus()?"Plus restored ✅":"No purchases found");render()}catch(e){toast("Restore failed")}}
const price=k=>{const p=pkgFor(k);return p?p.product.priceString+({monthly:"/month",yearly:"/year"}[k]):CONFIG.PRICES[k]};
const CMP=[["Dog profile, timer & clicker, log, streak","✓","✓"],["Core lessons (7)","✓","✓"],["Advanced lessons (6)","Preview","✓"],["Trick library (12+)","2 tricks","✓"],["Training programs (5 courses)","Day 1","✓"],["Personalized weekly plan","Week 1","✓"],["Fix My Problem full plans","Causes only","✓"],["Progress charts, XP & badges","Rank only","✓"],["Journal & behavior tracking","–","✓"],["Multiple dogs","1 dog","Unlimited"],["Daily reminders (iPhone)","–","✓"],["Backup & restore","–","✓"],["Certificates","–","✓"]];
V.paywall=()=>`<div class="card" style="text-align:center"><img src="icon-512.png" alt="Rocco" style="width:110px;height:110px;border-radius:50%;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,.12)"><h2 style="margin:10px 0 4px">Get a better-behaved dog, one 5-minute session at a time</h2><p class="muted">Rocco's Academy Plus gives you structured courses, a plan built for your dog, and real fixes for real problems.</p></div>
<div class="card"><ul style="list-style:none;padding:0;margin:0">${["🎓 5 step-by-step programs: Puppy Bootcamp, Leash Walking, Calm Dog, Recall, Home Alone","🗓️ A personalized week-by-week plan","🛠️ Full fix plans for 12 problem behaviors","🎪 12+ tricks, 6 advanced lessons","📈 Charts, XP, ranks, badges & certificates","🐕 All your dogs, with a journal & behavior tracking"].map(x=>`<li style="margin:9px 0">${x}</li>`).join("")}</ul></div>
<div class="card" style="padding:10px"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr><th style="text-align:left;padding:6px">Feature</th><th>Free</th><th style="color:var(--p)">Plus</th></tr>${CMP.map(r=>`<tr style="border-top:1px solid #ebe8de"><td style="padding:6px">${r[0]}</td><td style="text-align:center;color:var(--m)">${r[1]}</td><td style="text-align:center;font-weight:700;color:var(--g)">${r[2]}</td></tr>`).join("")}</table></div>
${isPlus()?`<div class="card" style="text-align:center"><b>⭐ Plus is active</b></div>`:`<h2>Choose your plan</h2><div class="card" style="border:2px solid var(--p);background:linear-gradient(180deg,#f4faf6,#fff)"><span class="badge" style="background:var(--p);color:#fff">BEST VALUE · SAVE 52%</span><h3 style="margin:8px 0 2px">Yearly: ${price("yearly")}</h3><div class="muted">7-day free trial, then ${price("yearly")}. Cancel anytime during the trial and you won't be charged.</div><button style="width:100%;margin-top:10px" onclick="buy('yearly')">Start 7-day free trial</button></div>
<div class="card"><h3 style="margin:0 0 2px">Monthly: ${price("monthly")}</h3><div class="muted">Flexible, cancel anytime.</div><button class="ghost" style="width:100%;margin-top:10px" onclick="buy('monthly')">Choose monthly</button></div>
${NATIVE?"":`<div class="card" style="text-align:center;background:#fff4d6"><b>📱 Coming soon on the App Store</b><p class="muted">Purchases will be available in the iPhone app.</p></div>`}`}
<p style="text-align:center"><a href="javascript:restore()">Restore purchases</a></p><p class="muted" style="text-align:center;font-size:12px">Payment is charged to your Apple ID. Monthly and yearly subscriptions renew automatically unless canceled at least 24 hours before the end of the current period. The yearly plan includes a 7-day free trial; cancel before it ends and you won't be charged. Manage or cancel anytime in your App Store account settings.</p><p class="muted" style="text-align:center;font-size:13px"><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Terms of Use</a> · <a href="privacy.html" onclick="event.preventDefault();location.assign('privacy.html')">Privacy Policy</a></p>`;
rcInit();render();
