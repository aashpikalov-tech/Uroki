/* ===================== ОБЩИЕ РЕЗУЛЬТАТЫ ТЕСТОВ =====================
   Сначала показываются реальные прохождения из localStorage. Если настроена
   синхронизация с results/<ребёнок>.json, удалённые записи добавляются без
   дублирования. Название теста определяется по его идентификатору.
   ================================================================== */
(function(){
  const defs=[{id:"results-sasha",child:"sasha"},{id:"results-polina",child:"polina"}];
  const remote={sasha:null,polina:null};
  const loading={sasha:false,polina:false};
  let lastSignature="";
  let activeFilter="all";

  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const childFor=id=>pathTo(id).some(n=>n&&n.id==="sasha")?"sasha":pathTo(id).some(n=>n&&n.id==="polina")?"polina":"";
  const titleFor=(id,rec)=>rec.testTitle||(ITEMS[id]&&ITEMS[id].title)||rec.testId||id||"Тест";
  const keyOf=r=>[r.testId||"",r.ts||"",r.label||"",r.total||"",r.first??"",r.err??"",r.sec??""].join("|");

  function localFor(child){
    const data=hLoad(), rows=[];
    Object.keys(data).forEach(id=>{
      if(!id||id.startsWith("results-")||childFor(id)!==child||!Array.isArray(data[id])) return;
      data[id].forEach(rec=>rows.push(Object.assign({},rec,{testId:rec.testId||id,testTitle:titleFor(id,rec),child:child,source:"local"})));
    });
    return rows;
  }
  function allFor(child){
    const map=new Map();
    localFor(child).concat(Array.isArray(remote[child])?remote[child]:[]).forEach(r=>map.set(keyOf(r),r));
    return Array.from(map.values()).sort((a,b)=>(Number(b.ts)||0)-(Number(a.ts)||0));
  }
  function signature(child){
    return child+"|"+activeFilter+"|"+JSON.stringify(localFor(child).map(keyOf))+"|"+JSON.stringify((remote[child]||[]).map(keyOf));
  }
  function time(sec){
    const n=Math.max(0,Number(sec)||0);
    return Math.floor(n/60)+":"+String(Math.round(n)%60).padStart(2,"0");
  }

  function draw(child){
    const box=document.getElementById("urokiResults");
    if(!box) return;
    let rows=allFor(child);
    const tests=Array.from(new Map(rows.map(r=>[r.testId,titleFor(r.testId,r)])).entries()).sort((a,b)=>a[1].localeCompare(b[1],"ru"));
    if(activeFilter!=="all"&&!tests.some(t=>t[0]===activeFilter)) activeFilter="all";
    if(activeFilter!=="all") rows=rows.filter(r=>r.testId===activeFilter);
    const total=allFor(child).length;
    const best=rows.length?Math.max(...rows.map(r=>Number(r.first)||0)):0;
    const avg=rows.length?Math.round(rows.reduce((s,r)=>s+(Number(r.first)||0),0)/rows.length):0;
    const syncOn=typeof GH_RESULTS_TOKEN!=="undefined"&&GH_RESULTS_TOKEN;
    const filter=tests.length>1?`<label style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 0"><b>Показать:</b><select id="urokiResultsFilter" style="font:inherit;padding:9px 12px;border:2px solid var(--line);border-radius:10px;background:#fff;max-width:100%"><option value="all">Все тесты (${total})</option>${tests.map(([id,title])=>`<option value="${esc(id)}" ${id===activeFilter?"selected":""}>${esc(title)}</option>`).join("")}</select></label>`:"";
    if(!rows.length){
      box.innerHTML=`<p><b>${total?"Для выбранного теста нет прохождений.":"Пока нет сохранённых результатов."}</b></p><p class="hsum">После прохождения теста до конца здесь появятся его название, выбранный раздел, дата и результат.</p>${filter}`;
    }else{
      const body=rows.slice(0,200).map(r=>{
        const first=Number(r.first)||0, leaves=Number(r.leaves)||0;
        return `<tr><td style="white-space:nowrap">${esc(hFmtDate(r.ts))}</td><td><b>${esc(titleFor(r.testId,r))}</b><br><span class="hsum">${esc(r.total||0)} вопр.</span></td><td>${esc(r.label||"Все вопросы")}</td><td class="${first===best?'best':''}" style="white-space:nowrap"><b>${first}%</b></td><td>${Number(r.err)||0}</td><td>${time(r.sec)}</td><td${leaves?' style="color:var(--bad);font-weight:800"':''}>${r.leaves==null?"—":r.leaves+" / "+(Number(r.tout)||0)}</td></tr>`;
      }).join("");
      box.innerHTML=`<div class="card"><p class="hsum" style="margin:0">${activeFilter==="all"?"Пройдено до конца":"Показано прохождений"}: <b>${plural(rows.length,["раз","раза","раз"])}</b> · тестов: <b>${new Set(rows.map(r=>r.testId)).size}</b> · лучший результат <b>${best}%</b> · средний <b>${avg}%</b></p></div>${filter}<div class="card" style="margin-top:14px"><div style="overflow-x:auto"><table style="min-width:980px"><thead><tr><th>Дата</th><th>Тест</th><th>Раздел / режим</th><th>С первого раза</th><th>Ошибок</th><th>Время</th><th>Уходы / ⏱</th></tr></thead><tbody>${body}</tbody></table></div>${rows.length>200?'<p class="foot">Показаны последние 200 прохождений.</p>':""}</div>`;
    }
    const note=syncOn?"Прохождения сохраняются в этом браузере; доступные синхронизированные записи также показаны.":"Прохождения сохраняются в этом браузере на этом устройстве. Автоматическая синхронизация между разными устройствами сейчас не настроена.";
    box.insertAdjacentHTML("beforeend",`<p class="foot">${note}</p>`);
    const select=document.getElementById("urokiResultsFilter");
    if(select) select.onchange=()=>{activeFilter=select.value;lastSignature="";draw(child);};
  }

  function loadRemote(child){
    if(loading[child]||remote[child]) return;
    /* Без настроенной синхронизации страница полностью локальная:
       не делаем лишний сетевой запрос и не зависим от доступности GitHub. */
    if(typeof GH_RESULTS_TOKEN==="undefined"||!GH_RESULTS_TOKEN){remote[child]=[];return;}
    loading[child]=true;
    fetch("https://raw.githubusercontent.com/"+GH_RESULTS_REPO+"/main/results/"+child+".json?ts="+Date.now())
      .then(r=>r.ok?r.json():[])
      .then(list=>{remote[child]=(Array.isArray(list)?list:[]).map(r=>Object.assign({},r,{testId:r.testId||"",testTitle:titleFor(r.testId,r),child:child,source:"remote"}));lastSignature="";})
      .catch(()=>{remote[child]=[];lastSignature="";})
      .finally(()=>{loading[child]=false;draw(child);});
  }

  function btoaUtf8(s){return btoa(unescape(encodeURIComponent(s)));}
  function atobUtf8(s){return decodeURIComponent(escape(atob(s.replace(/\n/g,""))));}
  async function syncResult(rec){
    if(typeof GH_RESULTS_TOKEN==="undefined"||!GH_RESULTS_TOKEN||!rec.child) return;
    const path="results/"+rec.child+".json";
    try{
      let list=[],sha=null;
      const get=await fetch("https://api.github.com/repos/"+GH_RESULTS_REPO+"/contents/"+path,{headers:{Authorization:"Bearer "+GH_RESULTS_TOKEN,Accept:"application/vnd.github+json"}});
      if(get.ok){const data=await get.json();sha=data.sha;try{list=JSON.parse(atobUtf8(data.content))||[];}catch(e){list=[];}}
      else if(get.status!==404)return;
      if(!list.some(r=>keyOf(r)===keyOf(rec))) list.push(rec);
      if(list.length>500)list=list.slice(-500);
      await fetch("https://api.github.com/repos/"+GH_RESULTS_REPO+"/contents/"+path,{method:"PUT",headers:{Authorization:"Bearer "+GH_RESULTS_TOKEN,Accept:"application/vnd.github+json"},body:JSON.stringify({message:"Результат: "+rec.testTitle+" — "+rec.first+"%",content:btoaUtf8(JSON.stringify(list,null,1)),...(sha?{sha}:{})})});
    }catch(e){/* Локальная запись уже сохранена. */}
  }

  /* Единая точка сохранения: сначала локально, затем необязательная копия. */
  hSave=function(id,rec){
    const child=childFor(id);
    const full=Object.assign({},rec,{testId:id,testTitle:titleFor(id,rec),child:child});
    let ok=false;
    try{
      const data=hLoad();
      (data[id]=data[id]||[]).push(full);
      localStorage.setItem(H_KEY,JSON.stringify(data));
      ok=true;
      lastSignature="";
    }catch(e){}
    syncResult(full);
    return ok;
  };

  defs.forEach(def=>{
    const item=ITEMS[def.id];
    if(!item)return;
    item.kind="📊 история прохождений";
    item.desc="Какие тесты пройдены, с каким результатом, сколько ошибок и сколько времени заняло";
    item.intro="Здесь собраны все тесты, пройденные до конца. Процент показывает долю правильных ответов с первой попытки — сам тест всегда продолжается до 100%.";
    item.topics=[{t:"Все прохождения",h:'<div id="urokiResults">Загружаю результаты…</div>'}];
  });

  function tick(){
    const id=decodeURIComponent(location.hash.replace("#",""));
    const def=defs.find(d=>d.id===id);
    const cta=document.querySelector("#cheat .cta");
    if(cta)cta.style.display=def?"none":"";
    if(!def){lastSignature="";activeFilter="all";return;}
    loadRemote(def.child);
    const sig=signature(def.child);
    if(sig!==lastSignature){lastSignature=sig;draw(def.child);}
  }
  window.addEventListener("hashchange",()=>setTimeout(tick,0));
  setInterval(tick,500);
  if(typeof route==="function")route();
  setTimeout(tick,0);
})();

/* Дополнительные материалы. */
(function(){
  ["eng-social.js","eng-polina-irregular.js","eng-polina-irregular-81-101.js","math6-percent.js","hist-revolutions.js","hist-petr.js","hist-polina-migration.js"].forEach(src=>{
    const script=document.createElement("script");
    script.src=src;
    script.async=false;
    document.head.appendChild(script);
  });
})();
