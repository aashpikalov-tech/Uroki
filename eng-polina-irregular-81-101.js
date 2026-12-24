/* ===================== ПОЛИНА · АНГЛИЙСКИЙ: НЕПРАВИЛЬНЫЕ ГЛАГОЛЫ 81–101 ===================== */
(function(){
  "use strict";

  const id="polina-irregular-81-101";
  const folder=FOLDERS["polina-english"];
  if(!folder||ITEMS[id]) return;

  const VERBS=[
    {n:81,inf:"sleep",past:"slept",pp:"slept",ru:"спать"},
    {n:82,inf:"smell",past:"smelt",pp:"smelt",ru:"нюхать, пахнуть"},
    {n:83,inf:"speak",past:"spoke",pp:"spoken",ru:"говорить"},
    {n:84,inf:"spell",past:"spelt",pp:"spelt",ru:"диктовать по буквам"},
    {n:85,inf:"spend",past:"spent",pp:"spent",ru:"тратить"},
    {n:86,inf:"stand",past:"stood",pp:"stood",ru:"вставать"},
    {n:87,inf:"steal",past:"stole",pp:"stolen",ru:"красть"},
    {n:88,inf:"stick",past:"stuck",pp:"stuck",ru:"застрять"},
    {n:89,inf:"sting",past:"stung",pp:"stung",ru:"жалить"},
    {n:90,inf:"swim",past:"swam",pp:"swum",ru:"плавать"},
    {n:91,inf:"take",past:"took",pp:"taken",ru:"брать"},
    {n:92,inf:"teach",past:"taught",pp:"taught",ru:"учить кого-то"},
    {n:93,inf:"tear",past:"tore",pp:"torn",ru:"рвать"},
    {n:94,inf:"tell",past:"told",pp:"told",ru:"рассказывать"},
    {n:95,inf:"think",past:"thought",pp:"thought",ru:"думать"},
    {n:96,inf:"throw",past:"threw",pp:"thrown",ru:"бросать"},
    {n:97,inf:"understand",past:"understood",pp:"understood",ru:"понимать"},
    {n:98,inf:"wake",past:"woke",pp:"woken",ru:"будить"},
    {n:99,inf:"wear",past:"wore",pp:"worn",ru:"носить"},
    {n:100,inf:"win",past:"won",pp:"won",ru:"выигрывать"},
    {n:101,inf:"write",past:"wrote",pp:"written",ru:"писать"}
  ];

  function part(v){return v.n<=90?"p1":"p2";}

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
        ph:"Например: sleep slept slept",t:60,
        why:`Правильная последовательность: ${v.inf} — ${v.past} — ${v.pp}.`
      });
    });
    return questions;
  }

  folder.children.unshift(id);
  PARENT[id]="polina-english";
  ITEMS[id]={
    type:"mquiz",build,tmul:1.2,forms:["задание","задания","заданий"],emoji:"🔤",
    title:"Неправильные глаголы №81–101",
    desc:"21 глагол: перевод EN → RU и RU → EN, самостоятельное написание всех трёх форм. Идёт до 100%",
    filters:{
      par:[["all","Все глаголы №81–101"],["p1","Часть 1: №81–90"],["p2","Часть 2: №91–101"]],
      kind:[["both","Перевод + три формы"],["enru","EN → RU: выбор перевода"],["ruen","RU → EN: написание"],["forms","Написание трёх форм"]]
    }
  };
  if(typeof route==="function") route();
})();
