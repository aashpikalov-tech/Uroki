/* ===================== ПОЛИНА · АНГЛИЙСКИЙ: НЕПРАВИЛЬНЫЕ ГЛАГОЛЫ 61–80 ===================== */
(function(){
  "use strict";

  const id="polina-irregular-61-80";
  const folder=FOLDERS["polina-english"];
  if(!folder||ITEMS[id]) return;

  const VERBS=[
    {n:61,inf:"pay",past:"paid",pp:"paid",ru:"платить"},
    {n:62,inf:"put",past:"put",pp:"put",ru:"класть"},
    {n:63,inf:"read",past:"read",pp:"read",ru:"читать"},
    {n:64,inf:"ride",past:"rode",pp:"ridden",ru:"ездить верхом"},
    {n:65,inf:"ring",past:"rang",pp:"rung",ru:"звонить"},
    {n:66,inf:"rise",past:"rose",pp:"risen",ru:"подниматься"},
    {n:67,inf:"run",past:"ran",pp:"run",ru:"бежать"},
    {n:68,inf:"say",past:"said",pp:"said",ru:"сказать"},
    {n:69,inf:"see",past:"saw",pp:"seen",ru:"увидеть"},
    {n:70,inf:"sell",past:"sold",pp:"sold",ru:"продать"},
    {n:71,inf:"send",past:"sent",pp:"sent",ru:"отправить"},
    {n:72,inf:"set",past:"set",pp:"set",ru:"ставить"},
    {n:73,inf:"sew",past:"sewed",pp:"sewn",ru:"шить"},
    {n:74,inf:"shake",past:"shook",pp:"shaken",ru:"трясти"},
    {n:75,inf:"shine",past:"shone",pp:"shone",ru:"сиять"},
    {n:76,inf:"shoot",past:"shot",pp:"shot",ru:"стрелять"},
    {n:77,inf:"show",past:"showed",pp:"shown",ru:"показывать"},
    {n:78,inf:"shut",past:"shut",pp:"shut",ru:"закрывать"},
    {n:79,inf:"sing",past:"sang",pp:"sung",ru:"петь"},
    {n:80,inf:"sit",past:"sat",pp:"sat",ru:"сесть"}
  ];

  function part(v){return v.n<=70?"p1":"p2";}

  function build(){
    const questions=[];
    VERBS.forEach((v,i)=>{
      const distractors=shuffle(VERBS.filter((_,j)=>j!==i).slice()).slice(0,3);
      const options=shuffle([v].concat(distractors)).map(x=>x.ru);
      questions.push({
        par:part(v),kind:"enru",type:"c",topic:`EN → RU · №${v.n}`,
        q:`Что означает глагол ${v.inf} — ${v.past} — ${v.pp}?`,
        opts:options,ans:v.ru,
        why:`${v.inf} — ${v.past} — ${v.pp} — ${v.ru}.`
      });
      questions.push({
        par:part(v),kind:"ruen",type:"t",topic:`RU → EN · №${v.n}`,
        q:`Напиши по-английски инфинитив глагола: «${v.ru}».`,
        ans:v.inf,acc:[v.inf,"to "+v.inf],ph:"Инфинитив по-английски",
        why:`${v.ru} — ${v.inf}. Полные формы: ${v.inf} — ${v.past} — ${v.pp}.`
      });
      questions.push({
        par:part(v),kind:"forms",type:"t",topic:`Три формы · №${v.n}`,
        q:`Напиши три формы глагола «${v.ru}» в порядке: Infinitive — Past — Past Participle.`,
        ans:`${v.inf} — ${v.past} — ${v.pp}`,
        acc:[
          `${v.inf} ${v.past} ${v.pp}`,
          `${v.inf}, ${v.past}, ${v.pp}`,
          `${v.inf}-${v.past}-${v.pp}`,
          `${v.inf} - ${v.past} - ${v.pp}`,
          `${v.inf} — ${v.past} — ${v.pp}`,
          `${v.inf}/${v.past}/${v.pp}`,
          `${v.inf} / ${v.past} / ${v.pp}`
        ],
        ph:"Например: pay paid paid",t:60,
        why:`Правильная последовательность: ${v.inf} — ${v.past} — ${v.pp}.`
      });
    });
    return questions;
  }

  folder.children.unshift(id);
  PARENT[id]="polina-english";
  ITEMS[id]={
    type:"mquiz",build,tmul:1.2,forms:["задание","задания","заданий"],emoji:"🔤",
    title:"Неправильные глаголы №61–80",
    desc:"20 глаголов: перевод EN → RU и RU → EN, самостоятельное написание всех трёх форм. Идёт до 100%",
    filters:{
      par:[["all","Все глаголы №61–80"],["p1","Часть 1: №61–70"],["p2","Часть 2: №71–80"]],
      kind:[["both","Перевод + три формы"],["enru","EN → RU: выбор перевода"],["ruen","RU → EN: написание"],["forms","Написание трёх форм"]]
    }
  };
  if(typeof route==="function") route();
})();
