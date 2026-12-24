/* ===================== САША · АНГЛИЙСКИЙ: СЛОВАРНЫЕ ТЕСТЫ ===================== */
(function(){
  const id="social-problems";
  if(ITEMS[id]) return;
  const folder=FOLDERS["sasha-english"];
  if(!folder) return;

  const style=document.createElement("style");
  style.textContent="@media(max-width:600px){#typeForm{flex-direction:column}#typeInput{min-width:0;width:100%}#typeForm .btn{width:100%}}";
  document.head.appendChild(style);

  folder.children.unshift(id);
  PARENT[id]="sasha-english";
  ITEMS[id]={
    type:"vocab", hard:true, emoji:"🌍",
    title:"Социальные проблемы и общество",
    desc:"29 слов: literacy, poverty, famine, pollution, raise awareness и другие",
    words:[
      {n:1,en:"literacy",ru:"грамотность",acc:["literacy"]},
      {n:2,en:"illiteracy",ru:"безграмотность",acc:["illiteracy"]},
      {n:3,en:"homelessness",ru:"бездомность",acc:["homelessness"]},
      {n:4,en:"poverty",ru:"нищета",acc:["poverty"]},
      {n:5,en:"hunger",ru:"голод (чувство голода)",acc:["hunger"]},
      {n:6,en:"starvation",ru:"истощение (нет достаточного количества еды)",acc:["starvation"]},
      {n:7,en:"famine",ru:"голод (массовое бедствие, нехватка еды из-за неурожая, войны и т. д.)",acc:["famine"]},
      {n:8,en:"population growth",ru:"рост населения",acc:["population growth"]},
      {n:9,en:"ageing population",ru:"стареющее население",acc:["ageing population","aging population"]},
      {n:10,en:"pollution",ru:"загрязнение",acc:["pollution"]},
      {n:11,en:"affect",ru:"затрагивать, влиять",acc:["affect"]},
      {n:12,en:"suffer from",ru:"страдать от чего-то",acc:["suffer from"]},
      {n:13,en:"drop out of",ru:"бросать (учёбу)",acc:["drop out of","drop out","drop out of school"]},
      {n:14,en:"adopt",ru:"принять в семью",acc:["adopt"]},
      {n:15,en:"face",ru:"столкнуться",acc:["face"]},
      {n:16,en:"trust",ru:"доверять, доверие",acc:["trust"]},
      {n:17,en:"gain",ru:"получать, приобретать",acc:["gain"]},
      {n:18,en:"provide",ru:"обеспечить",acc:["provide"]},
      {n:19,en:"grab/draw attention",ru:"привлекать внимание",acc:["grab attention","draw attention","grab/draw attention","draw/grab attention"]},
      {n:20,en:"promote",ru:"продвигать",acc:["promote"]},
      {n:21,en:"raise awareness",ru:"повышать осведомлённость",acc:["raise awareness"]},
      {n:22,en:"determined",ru:"полный решимости",acc:["determined"]},
      {n:23,en:"habitat",ru:"среда обитания",acc:["habitat"]},
      {n:24,en:"produce",ru:"вырабатывать",acc:["produce"]},
      {n:25,en:"estimate",ru:"оценка, оценивать, подсчитывать",acc:["estimate"]},
      {n:26,en:"wealthy",ru:"богатый",acc:["wealthy"]},
      {n:27,en:"violence",ru:"насилие",acc:["violence"]},
      {n:28,en:"beg",ru:"попрошайничать",acc:["beg"]},
      {n:29,en:"miss out",ru:"упустить",acc:["miss out","miss out on"]}
    ]
  };

  const cultureId="sasha-culture-vocab";
  if(!ITEMS[cultureId]){
    folder.children.unshift(cultureId);
    PARENT[cultureId]="sasha-english";
    ITEMS[cultureId]={
      type:"vocab", hard:true, emoji:"🎭",
      title:"Культура и традиции",
      desc:"17 слов: performing arts, mystical, legend, freedom of expression и другие",
      words:[
        {n:1,en:"performing arts",ru:"сценическое искусство",acc:["performing arts","the performing arts"]},
        {n:2,en:"mystical",ru:"мистический",acc:["mystical"]},
        {n:3,en:"legend",ru:"легенда",acc:["legend"]},
        {n:4,en:"spiritual tradition",ru:"духовная традиция",acc:["spiritual tradition"]},
        {n:5,en:"muddy",ru:"грязный",acc:["muddy"]},
        {n:6,en:"loyal/faithful",ru:"верный, преданный",acc:["loyal","faithful","loyal/faithful","faithful/loyal","loyal or faithful","faithful or loyal"]},
        {n:7,en:"fan",ru:"фанат",acc:["fan"]},
        {n:8,en:"massage",ru:"массаж",acc:["massage"]},
        {n:9,en:"wander",ru:"бродить",acc:["wander"]},
        {n:10,en:"familiar",ru:"знакомый",acc:["familiar"]},
        {n:11,en:"unfamiliar",ru:"незнакомый",acc:["unfamiliar"]},
        {n:12,en:"stage",ru:"сцена",acc:["stage"]},
        {n:13,en:"promote",ru:"продвигать",acc:["promote"]},
        {n:14,en:"freedom of expression",ru:"свобода выражения мнения",acc:["freedom of expression"]},
        {n:15,en:"principles",ru:"принципы",acc:["principles"]},
        {n:16,en:"respect",ru:"уважать",acc:["respect"]},
        {n:17,en:"recover from",ru:"восстанавливаться",acc:["recover from","recover"]}
      ]
    };
  }

  /* В сложных тестах оба направления и письменный ввод обязательны.
     Остальные словарные тесты сохраняют обычные настройки. */
  const baseOpenTest=openTest;
  const dirLabel=$("dirLabel"), dirOpts=$("dirOpts"), modeOpts=$("modeOpts");
  const modeLabel=modeOpts.previousElementSibling;
  const masteryRule=modeOpts.nextElementSibling.nextElementSibling;
  openTest=function(t){
    baseOpenTest(t);
    const hard=!!t.hard;
    settings.dir="both";
    settings.mode=hard?"type":"choice";
    [["dirOpts","dir"],["modeOpts","mode"]].forEach(([id,key])=>{
      document.querySelectorAll("#"+id+" .opt").forEach(b=>b.classList.toggle("sel",b.dataset.v===settings[key]));
    });
    dirLabel.classList.toggle("hidden",hard);
    dirOpts.classList.toggle("hidden",hard);
    modeLabel.classList.toggle("hidden",hard);
    modeOpts.classList.toggle("hidden",hard);
    masteryRule.innerHTML=hard
      ?"Сложный режим: <b>EN → RU</b> — выбор перевода из 4 вариантов, <b>RU → EN</b> — самостоятельный ввод по-английски. Каждое слово нужно освоить в обоих направлениях. После ошибки оно вернётся, и потребуется <b>2 верных ответа подряд</b>. Тест закончится только при 100%."
      :"Слово засчитано, если ответил правильно. Если ошибся — слово вернётся через несколько вопросов, и его нужно будет ответить верно <b>2 раза подряд</b>.";
    $("tSub").textContent=hard
      ?`${t.words.length} слов · ${plural(t.words.length*2,["карточка","карточки","карточек"])} · перевод в обе стороны и написание по-английски`
      :`${t.words.length} слов · проверка в обе стороны · тест закончится, когда все выбранные слова будут выучены на 100%`;
  };

  if(!document.querySelector('link[rel~="icon"]')){
    const icon=document.createElement("link");
    icon.rel="icon";
    icon.href="data:,";
    document.head.appendChild(icon);
  }
  if(typeof route==="function") route();
})();
