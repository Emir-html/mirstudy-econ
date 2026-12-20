// Read-only references in plan201226-b25bf100: key, module, nominal minutes, paper IDs.
const legacyLessons = [
  ["vre-s1-1",1,85,["10t22"]],
  ["vre-s1-2",1,55,["26t1.3"]],
  ["vre-s1-2b",1,60,["22t1.1"]],
  ["vre-s1-3",1,80,["21t4.1"]],
  ["vre-s1-4",1,75,["21t3.2"]],
  ["vre-s1-8",1,115,["21w5"]],
  ["vre-s1-5",2,90,["23t1.4"]],
  ["vre-s1-5b",2,70,["13t7"]],
  ["vre-s1-6",2,75,["20t2.2"]],
  ["vre-s1-7",2,35,["11t13"]],
  ["vre-s1-7-tax",2,45,["18t5"]],
  ["vre-s1-7-import",2,40,["21t4.3"]],
  ["vre-s1-9",2,85,["22t1.3"]],
  ["vre-s2-1",3,75,["21t1.1","9t7"]],
  ["vre-s2-2a",3,85,["12t9","13t18","26t1.2"]],
  ["vre-s2-2",3,110,["15w1","21t1.1","25t2.4"]],
  ["vre-s2-3",3,135,["10t32","14t4","26t2.2"]],
  ["vre-s2-4",3,130,["11w5","21w8","23t3.4"]],
  ["vre-s2-5",3,120,["16w1","17t16","22t3.3","23t4.1"]],
  ["vre-s2-6",3,115,["14t16","20t3.4","22w7","23t1.2"]],
  ["vre-s2-8",3,100,["19w4","22w7","23t4.1"]],
  ["vre-s2-7",3,60,["13w1","16t11","19t19","21w8"]],
  ["vre-s3-1",4,75,["19t18","23t3.1"]],
  ["vre-s3-2",4,100,["21t4.3","22t2.3","23t3.1"]],
  ["vre-s3-3",4,45,["15t5","18t20"]],
  ["vre-s3-4",4,60,["18t16"]],
  ["vre-s3-5",4,65,["18w1","23w8"]],
  ["vre-m5-1",5,135,["21t3.2","23w8"]],
  ["vre-m5-2",5,95,["22t2.2","24t3.3"]],
  ["vre-m5-3",5,115,["18t18","23w6"]],
  ["vre-m5-4",5,65,["09t3","9t3"]],
  ["vre-m5-z",5,65,["20w6","23t3.3","25t3.5"]],
  ["vre-m6-1",6,90,["20t3.1","24t2.5","26t1.4"]],
  ["vre-m6-2",6,145,["21t2.5","23w5","24t2.2"]],
  ["vre-m6-3",6,135,["22t3.5","23t4.5"]],
  ["vre-m6-4",6,155,["16t17","17t5","23w5","26t2.1"]],
  ["vre-m6-5",6,120,["23t3.2","26w4.2"]],
  ["vre-m6-z",6,65,["20t4.3","21t3.5"]],
  ["vre-m7-1",7,140,["21t4.2","23t4.2"]],
  ["vre-m7-2",7,115,["26t2.4"]],
  ["vre-m7-3",7,135,["22t4.4","24w4.2"]],
  ["vre-m7-4",7,155,["14t11","26w4.1"]],
  ["vre-m7-5",7,85,["23t2.4"]],
  ["vre-m7-6a",7,105,["16t18","24t3.5","25t3.3"]],
  ["vre-m7-6",7,110,["23t4.4"]],
  ["vre-m7-z",7,70,["19w2","21t4.4","24t1.2","26t1.3"]],
  ["vre-m8-1",8,100,["26t3.5"]],
  ["vre-m8-2",8,155,["18t10","23t4.3","25t2.1"]],
  ["vre-m8-3",8,180,["24t3.2","25w4.3","26w4.3"]],
  ["vre-m8-4",8,125,["22t4.3","22t4.5","25t2.3"]],
  ["vre-m8-5",8,110,["16t13","22t1.2","24t1.3","26t3.4"]],
  ["vre-m8-z",8,65,["18t10","23t4.3"]],
  ["vre-m9-1",9,170,["19w3","22t4.1","26t2.5"]],
  ["vre-m9-2",9,80,["14t19","21t2.4"]],
  ["vre-m9-3",9,150,["23t1.1"]],
  ["vre-m9-3a",9,175,["26t3.1"]],
  ["vre-m9-4",9,210,["21w7","22t4.2"]],
  ["vre-m9-5",9,140,["22w6","23t2.5"]],
  ["vre-m9-6",9,115,["21t4.5","26t1.5"]],
  ["vre-m9-7",9,170,["22t2.4","26t3.4"]],
  ["vre-m9-z",9,80,["21t2.4","23w7"]],
  ["vre-m10-1",10,45,["22t3.1","25t1.1","26t1.1"]],
  ["vre-m10-2",10,75,["18t7","23t1.5"]]
];
const legacyWriting = {"a1":"25w4.1","a2":"23w5","a3":"24w4.1","a4":"22w8","a5":"26w4.2","a6":"24w4.2","a7":"22w7","a8":"25w4.3","a9":"26w4.1","a10":"21w5","a11":"23w7","a12":"23w6","a13":"26w4.3","a14":"22w6","a15":"23w8","a16":"19w3","a17":"21w6","a18":"21w8","a19":"25w4.2","a20":"24w4.3","a21":"21w7","a22":"19w2","a23":"22w5","a24":"20w6"};
// End of the generated index.

export const moduleNames = Object.freeze([
  '', 'Спрос, предложение и равновесие', 'Эластичность', 'КПВ и выбор',
  'Международная торговля', 'Регулирование и внешние эффекты',
  'Производство и издержки', 'Рыночная власть и труд', 'Финансы',
  'Макроэкономика и неравенство', 'Актуальные знания'
]);
export const reasons = Object.freeze([
  '', 'Тема ещё не изучена', 'Забыта теория', 'Неизвестна формула',
  'Непонятно происхождение формулы', 'Не распознана механика',
  'Неверно составлена модель', 'Неверно выбрана стратегия',
  'Вычислительная ошибка', 'Не учтены ограничения', 'Пропущен граничный случай',
  'Неверно понято условие', 'Не хватает экономического обоснования',
  'Не хватает математического доказательства', 'Ошибка в оформлении',
  'Не хватило времени', 'Невнимательность', 'Угаданный ответ', 'Недостаточно данных'
]);
export const phaseNames = Object.freeze([
  'Теория', 'Осмысление', 'Формулы', 'Разбор', 'Практика', 'Контроль', 'Исправления', 'Повторение'
]);
const UNTESTED='Не проверено', UNSEEN='Не изучалось', ZERO='Не освоено',
  SOME='Частично освоено', REVIEW='Требуется закрепление', READY='Освоено';
const DAY=86400000, EXAM='2027-01-26';
const list = a => Array.isArray(a) ? a : [];
const positive = n => Number.isFinite(n) && n>0;
const amount = n => positive(n) ? n : 0;
const clean = n => Math.round(n*1e6)/1e6;
const sum = (arr,fn) => clean(arr.reduce((a,x)=>a+fn(x),0));
const median = xs => {
  const values=xs.slice().sort((x,y)=>x-y), n=values.length;
  return n ? (values[(n-1)>>1]+values[n>>1])/2 : null;
};
function ymd(ms) {
  const t=new Date(ms);
  return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
}
function dateOrDefault(value) {
  const date=String(value||'').slice(0,10);
  return /^\d{4}-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(date))
    && new Date(date).toISOString().slice(0,10)===date ? date : EXAM;
}

// A snapshot of old results only. Never write to the user's book, profile or calendar.
export function readPrior(progress={},course={},book={},examDate) {
  const data=progress?.data||progress||{}, done=progress?.done||data.done||{};
  const tests=progress?.tests||data.tests||{}, time=data.time||{}, saved=data.reStudy||{};
  const modules=moduleNames.slice(1).map((name,i)=>({
    module:i+1,name,total:0,done:0,correct:0,tests:0,seconds:0,historyHits:0,historyCount:0
  }));
  const lessons=new Map(), samples=[], familiar=new Set(), years=new Set();
  const dayRows=Object.entries(time.d||{});
  for (const [k,m,nominal,refs] of legacyLessons) {
    const group=modules[m-1], stamp=done[k], sec=amount(time.k?.[k]);
    lessons.set(k,group);
    group.total++; group.seconds+=sec;
    if (stamp) group.done++;
    if (stamp || sec>0) refs.forEach(id=>familiar.add(id));
    // Follow MSregionalTiming. Keep post-completion review and incomplete daily histories out.
    if (!positive(stamp)) continue;
    const date=ymd(stamp);
    const measured=sum(dayRows,([day,row])=>day<=date ? amount(row?.k?.[k]) : 0);
    const visible=sum(dayRows,([,row])=>amount(row?.k?.[k]));
    if (measured>=600 && sec<=visible+60) samples.push(measured/(60*nominal));
  }
  lessons.set('vre-prep-11a',modules[1]);
  const keyOf=new Map(list(course?.topics??course?.accessibleTopics).map(t=>[t.id,t.key]));
  const pool=Array.isArray(course?.tests) ? course.tests : Object.values(course?.testsByTopic||{}).flat();
  const topicOf=new Map(pool.filter(t=>t&&!t.hidden).map(t=>[t.tid,keyOf.get(t.topic)]));
  for (const [id,r] of Object.entries(tests)) {
    const group=lessons.get(topicOf.get(id));
    if (group && typeof r?.lastOk==='boolean') {
      group.tests++; group.correct+=Number(r.lastOk);
    }
  }
  function markItem(id) {
    if (/^\d{1,2}[tw]\d+(?:\.\d+)?$/.test(id)) familiar.add(id);
    if (id.startsWith('writing.')) {
      const doc=legacyWriting[id.split('.').pop()];
      if (typeof doc==='string') familiar.add(doc);
    }
  }
  const attempts={...saved.attempts};
  for (const [key,x] of Object.entries(book?.attempts||{})) {
    const prev=attempts[key];
    if (x && (!prev || (x.updated||x.at||0)>=(prev.updated||prev.at||0))) attempts[key]=x;
  }
  for (const [id,r] of Object.entries(attempts)) {
    markItem(id);
    const group=lessons.get(r?.from);
    if (group && !r.pending && typeof r.ok==='boolean') {
      group.tests++; group.correct+=Number(r.ok);
    }
  }
  for (const notes of Object.values(book?.lessonNotes||{})) {
    for (const [id,note] of Object.entries(notes||{})) if (note?.val || note?.graded) markItem(id);
  }
  const reports=new Map();
  for (const r of [...list(saved.history),...list(book?.history)]) {
    if (!r?.checked) continue;
    reports.set(String(r.id??r.start),r);
  }
  for (const r of reports.values()) {
    if (r.type==='year' && Number.isInteger(r.y)) years.add(r.y);
    for (const [m,xs] of Object.entries(r.skills||{})) {
      const group=modules[+m];
      if (!group) continue;
      for (const hit of list(xs)) if (typeof hit==='boolean') {
        group.historyCount++; group.historyHits+=Number(hit);
      }
    }
  }
  const minutes=list(data.plan?.minutes);
  const weekly=minutes.length===7 && minutes.every(v=>Number.isFinite(v)&&v>=0&&v<=1440) ? [...minutes] : null;
  return {modules,familiar:[...familiar],years:[...years],samples,weekly,
    examDate:dateOrDefault(examDate??data.plan?.examDate),papers:reports.size};
}

function timing(prior,lessons) {
  const fresh=lessons.filter(l=>l.full===true && positive(l.finished) && positive(l.plannedMinutes)
    && positive(l.seconds)).map(l=>l.seconds/(60*l.plannedMinutes));
  const old=list(prior.samples).filter(positive);
  const updated=fresh.length>=3, legacy=!updated&&old.length>=3;
  const ratios=updated ? fresh : legacy ? old : [];
  const pace=median(ratios)??(159.5/92);
  const source=updated ? 'По полным урокам новой программы' : legacy ? 'По завершённым урокам РЭ в профиле'
    : 'Предварительно по прежней оценке 159,5 ч на 92 ч плана';
  return {pace,source,samples:ratios.length,newSamples:fresh.length,priorSamples:old.length};
}

// An estimate of effort before the lesson is written. Keep all eight components visible.
const budgets={
  start:[15,10,10,15,20,10,7,5], focus:[4,5,5,8,15,8,5,5],
  transfer:[0,1,1,0,8,7,3,4], check:[0,0,0,0,4,5,1,2],
  writing:[2,4,2,8,15,6,6,4], speed:[0,2,0,3,10,5,3,3]
};
function estimate(kind,difficulty,pace) {
  const factor=1+0.12*(difficulty-3);
  const weights=budgets[kind].map(n=>n*factor);
  const base=Math.round(sum(weights,n=>n));
  // Distribute rounded minutes without allowing the individual phases to change the total.
  function split(multiplier) {
    let minutes=0, cursor=0;
    const phases=weights.map(w=>{
      cursor+=w;
      const next=Math.round(cursor*base*multiplier*pace/sum(weights,n=>n));
      const n=next-minutes;
      minutes=next;
      return n;
    });
    return phases;
  }
  const fastPhases=split(.8), phases=split(1), slowPhases=split(1.3);
  return {base,phases,fastPhases,slowPhases,fast:sum(fastPhases,n=>n),realistic:sum(phases,n=>n),slow:sum(slowPhases,n=>n)};
}
function overview(rows) {
  return {count:rows.length,score:sum(rows,r=>r.score),max:sum(rows,r=>r.max)};
}
function counts(rows) {
  const timed=rows.filter(r=>r.seconds!=null);
  return {
    ...overview(rows),lost:sum(rows,r=>r.lost),seconds:sum(rows,r=>amount(r.seconds)),
    meanSeconds:timed.length ? Math.round(sum(timed,r=>r.seconds)/timed.length) : null,
    independent:rows.filter(r=>r.independent).length,
    independence:rows.length ? Math.round(rows.filter(r=>r.independent).length*100/rows.length) : null,
    known:overview(rows.filter(r=>r.known)),fresh:overview(rows.filter(r=>!r.known)),
    written:overview(rows.filter(r=>r.written)),retained:overview(rows.filter(r=>r.retained))
  };
}
function reasonCode(n,lost) {
  return n===17 || (lost>0 && Number.isInteger(n) && n>=1 && n<=18) ? n : lost>0 ? 18 : 0;
}
function errorStats(rows) {
  const groups=new Map();
  for (const row of rows) {
    const reasonsInTask=new Map();
    const parts=row.parts.length && Math.abs(sum(row.parts,p=>p.lost)-row.lost)<.001 ? row.parts : [row];
    for (const p of parts) {
      if (p.reason) reasonsInTask.set(p.reason,(reasonsInTask.get(p.reason)||0)+p.lost);
    }
    if (row.reason===17 && !reasonsInTask.has(17)) reasonsInTask.set(17,0);
    for (const [reason,lost] of reasonsInTask) {
      if (!groups.has(reason)) groups.set(reason,{reason,label:reasons[reason],count:0,lost:0,ids:new Set()});
      const g=groups.get(reason);
      g.count++; g.lost=clean(g.lost+lost); g.ids.add(row.id);
    }
  }
  return [...groups.values()].map(({ids,...g})=>({...g,distinct:ids.size}))
    .sort((a,b)=>b.lost-a.lost||b.count-a.count||a.reason-b.reason);
}
function makeRow(q,r,run,known) {
  const max=q.max;
  if (!positive(max) || !Number.isFinite(r.score) || r.score<0 || r.score>max+.000001) return null;
  const score=Math.min(max,r.score), lost=clean(max-score), reason=reasonCode(r.reason,lost);
  const confidence=[1,2,3].includes(r.confidence) ? r.confidence : 0;
  const independent=r.independent===true && !r.hint && confidence!==1 && reason!==17 && reason!==1 && !r.blank;
  const written=q.type==='written'||(!q.type && (q.parts?.length>0 || /w/.test(q.doc||q.id)));
  const parts=list(r.parts).map((p,i)=>{
    const originalMax=q.parts?.[i]?.max??p?.max;
    if (!positive(originalMax) || !Number.isFinite(p?.score) || p.score<0 || p.score>originalMax) return null;
    const scale=max/(q.originalMax||max), cost=clean((originalMax-p.score)*scale);
    return {name:q.parts?.[i]?.name||p.name||String(i+1),score:clean(p.score*scale),max:clean(originalMax*scale),
      originalScore:p.score,originalMax,lost:cost,reason:reasonCode(p.reason,cost)};
  }).filter(Boolean);
  return {
    attemptId:run.id,setId:run.setId,id:q.id,label:q.label||q.num||q.id,
    finished:run.finished,mode:run.mode||'exam',skill:q.skill||moduleNames[q.module],module:q.module,
    score,max,lost,seconds:Number.isFinite(r.seconds)&&r.seconds>=0 ? r.seconds : null,
    reason,known,independent,confidence,hint:!!r.hint,written,parts,potential:!!q.potential,
    difficulty:q.difficulty>=1&&q.difficulty<=5 ? q.difficulty : 3
  };
}

const yearlyId=id=>/^202[1-6](?:-\d+)?$/.test(id);
const annual=id=>yearlyId(id) ? id.slice(0,4) : id;
const extensionId=id=>/^x\d+$/.test(id);
const titleOf=q=>q.group||q.skill||moduleNames[q.module];
const refOf=q=>String(q.doc||q.id).replace(/^09([tw])/,'9$1');
const groupBy=(rows,key)=>{
  const groups=new Map();
  for (const row of rows) {
    const k=key(row);
    if (!groups.has(k)) groups.set(k,[]);
    groups.get(k).push(row);
  }
  return groups;
};

// Both rounds go into the same denominator. Only aggregate values enter the ranking.
function frequency(sets) {
  const papers=groupBy(sets.filter(s=>yearlyId(s.id)),s=>annual(s.id));
  const stats=new Map();
  for (const rounds of papers.values()) {
    const items=rounds.flatMap(s=>s.items), maximum=sum(items,q=>q.max);
    if (!maximum) continue;
    for (const [key,xs] of groupBy(items,titleOf)) {
      if (!stats.has(key)) stats.set(key,{seasons:0,weight:0});
      const g=stats.get(key);
      g.seasons++;
      g.weight+=sum(xs,q=>q.max)*100/maximum;
    }
  }
  return {stats,n:papers.size};
}
function classify(rows,lastLesson) {
  if (!rows.length) return UNTESTED;
  const recent=rows.filter(r=>r.finished>lastLesson);
  if (!recent.length) return REVIEW;
  const last=recent.at(-1);
  if (last.reason===1 && !last.score) return UNSEEN;
  if (last.retained && last.score===last.max) return READY;
  const substantive=recent.filter(r=>![1,15,17].includes(r.reason) && !r.unknownBlank);
  if (!substantive.length) return last.reason===17 ? REVIEW : UNTESTED;
  if (last.score===last.max) return REVIEW;
  if (substantive.some(r=>r.score>0)) return SOME;
  if (substantive.some(r=>!r.known && (r.independent||r.reason!==18))) return ZERO;
  return UNTESTED;
}
function moduleStatus(children) {
  const labels=children.map(g=>g.status);
  if (!labels.length) return UNTESTED;
  if (labels.every(v=>v===labels[0])) return labels[0];
  if (labels.every(v=>[READY,REVIEW].includes(v))) return REVIEW;
  if (labels.some(v=>[READY,REVIEW,SOME].includes(v))) return SOME;
  return labels.includes(ZERO) ? ZERO : UNTESTED;
}
function recommendation(status,latest,prior,lastLesson,observed) {
  if (!latest) return ['check','Данных пока нет'];
  if (status===READY) return ['check','Перенос подтверждён. Повторять весь урок не требуется'];
  if (lastLesson>=latest.finished) return ['transfer','После урока реши новую задачу без подсказки'];
  if (status===UNSEEN) return ['start','Урок с нуля, самостоятельный аналог и проверка переноса'];
  if (latest.reason===15) return ['speed','Проверь навык отдельно, затем реши аналог на время'];
  if (latest.reason===17 || latest.confidence===1) return ['check','Проверь предположение на незнакомой задаче с обоснованием'];
  if (status===UNTESTED) return ['check','Уточни причину и выполни короткую проверку'];
  if (!latest.lost && !latest.independent) return ['check','Реши незнакомый аналог самостоятельно'];
  if (!latest.lost && latest.known) return ['check','Проверь перенос на незнакомом условии'];
  if (!latest.lost) return ['check','Через 48–72 часа реши новую задачу без подсказки'];
  const cause=latest.reason!==18 ? latest.reason : latest.parts.find(p=>p.lost&&p.reason!==18)?.reason;
  if ([12,13,14].includes(cause)) return ['writing','Перепиши слабый шаг и сверь чистовик с критериями'];
  if (cause===3||cause===4) return ['focus','Восстанови вывод формулы и проверь его в новой задаче'];
  if ([8,9,10,16].includes(cause)) return ['focus','Отработай вычисления и проверку ограничений на новом примере'];
  if (cause===11) return ['focus','Перепиши условие в виде модели и проверь на аналоге'];
  if (status===ZERO && !prior?.done && !prior?.tests && observed>=2)
    return ['start','Проверь предпосылки и восстанови метод с основ'];
  return ['focus','Разбери первый неверный шаг, затем реши самостоятельный аналог'];
}

// Dependencies indicate what to check first. They never assign a failure to an untested skill.
const foundations={2:[1],4:[1,3],5:[1,2],6:[3],7:[1,2,6],8:[3],9:[8],10:[9]};
function rankSkill(g,prior,frequencyInfo,bySet,weakModules,urgent) {
  if (g.status===READY) return 0;
  const recent=g.rows.slice(-3);
  // A one-item exercise is not a full 100-point paper. For extra work use only
  // the nominal item value, never the fraction of a short block that was lost.
  const loss=recent.map(r=>r.lost*100/(bySet.get(annual(r.setId))||100));
  const measured=median(loss)||0;
  const current=g.rows.at(-1);
  const evidence=current.lost ? Math.max(.25,(measured+loss.at(-1))/2) : .15;
  const st=frequencyInfo.stats.get(g.name);
  const weight=st && frequencyInfo.n ? st.weight/frequencyInfo.n : 0;
  const dependencies=[...weakModules].filter(m=>foundations[m]?.includes(g.module)).length;
  const breadth=1+Math.min(.6,dependencies*.15);
  const repeated=g.errors.some(e=>e.distinct>=2&&e.reason!==18);
  const n=(prior?.tests||0)+(prior?.historyCount||0);
  const priorWeight=n>=3 ? 1+.2*(1-((prior?.correct||0)+(prior?.historyHits||0))/n) : 1;
  const duration=Math.max(1,g.time.realistic);
  // A relative queue, never a forecast of the student's score.
  return (evidence+Math.min(1,evidence)*weight*.2)*breadth*priorWeight*(repeated?1.2:1)
    *(g.due?1.25:1)*(urgent&&current.lost?1.15:1)*60/duration;
}
function selectExtensions(sets,finished,groups,prior,seen) {
  if (!finished.has('main')) return [];
  const recommended=[];
  for (const set of sets) {
    if (!extensionId(set.id) || finished.has(set.id)) continue;
    let value=0;
    const ids=[];
    for (const q of set.items) {
      if (seen.has(refOf(q))) continue;
      const module=groups[q.module-1];
      if (!module || module.status===UNSEEN || module.status===READY) continue;
      const same=module.rows.filter(r=>r.skill===titleOf(q));
      if (same.at(-1)?.reason===1 || (same.at(-1)?.retained && !same.at(-1)?.lost)) continue;
      const old=prior.modules?.[q.module-1];
      const priorWeak=(old?.tests||0)>=3 && old.correct/old.tests<.65;
      const relevant=same.length ? same : module.rows;
      const uncertain=relevant.some(r=>r.reason===15||r.reason===17||r.known||!r.independent||r.unknownBlank);
      const error=relevant.some(r=>r.lost>0&&r.reason!==1);
      const hits=new Set(relevant.filter(r=>!r.lost&&r.independent&&!r.known).map(r=>r.id)).size;
      const sparse=!relevant.length || (hits<2 && priorWeak);
      if (!uncertain && !error && !sparse) continue;
      ids.push(q.id);
      value+=uncertain?3:error?2:1;
    }
    if (ids.length) recommended.push({id:set.id,minutes:set.minutes,count:ids.length,ids,value});
  }
  const next=[];
  let minutes=0;
  for (const {value,...work} of recommended.sort((a,b)=>
    b.value/Math.max(1,b.minutes)-a.value/Math.max(1,a.minutes)||a.id.localeCompare(b.id))) {
    if (next.length && minutes+work.minutes>25) continue;
    next.push(work);
    minutes+=work.minutes;
    if (next.length===3) break;
  }
  return next;
}
function capacity(prior,now) {
  const examDate=dateOrDefault(prior.examDate), start=Date.parse(ymd(now));
  const days=Math.max(0,Math.round((Date.parse(examDate)-start)/DAY));
  const weekly=list(prior.weekly);
  let available=null;
  if (weekly.length===7 && weekly.every(v=>Number.isFinite(v)&&v>=0&&v<=1440)) {
    const first=(new Date(start).getUTCDay()+6)%7;
    available=Math.floor(days/7)*sum(weekly,n=>n);
    for (let i=0;i<days%7;i++) available+=weekly[(first+i)%7];
  }
  return {examDate,days,available};
}
function aggregateTimes(groups) {
  const total={};
  for (const key of ['fast','realistic','slow','base']) total[key]=sum(groups,g=>g.time[key]);
  for (const key of ['fastPhases','phases','slowPhases']) total[key]=phaseNames.map((_,i)=>sum(groups,g=>g.time[key][i]));
  return total;
}
function orderedSets(sets) {
  const value=s=>s.id==='main' ? 0 : Number(s.id.slice(0,4))*10+(Number(s.id.slice(5))||0);
  return sets.filter(s=>s.id==='main'||yearlyId(s.id)).sort((a,b)=>value(a)-value(b));
}
function dedup(array) {
  const unique=new Map();
  for (const x of list(array)) if (x?.id) unique.set(x.id,x);
  return [...unique.values()];
}

export function analyze({sets=[],history=[],prior=readPrior(),lessons=[],now=Date.now()}={}) {
  const catalog=dedup(sets).filter(s=>list(s.items).length);
  const byId=new Map(catalog.map(s=>[s.id,s]));
  const validLessons=dedup(lessons).filter(l=>!l.finished||l.finished<=now);
  const fullRuns=dedup(history).filter(h=>positive(h.finished)&&h.finished<=now&&byId.has(h.setId)
    && !h.preview && ['exam','single','repeat','transfer'].includes(h.mode||'exam')).sort((a,b)=>a.finished-b.finished);
  const studied=new Set(), seen=new Set(), submitted=new Set(), finished=new Set(), attempts=[], rows=[];
  const oldSeen=new Set(list(prior.familiar)), oldYears=new Set(list(prior.years));
  for (const run of fullRuns) {
    const set=byId.get(run.setId), mode=run.mode||'exam';
    const results=new Map(list(run.results).filter(r=>r?.id).map(r=>[r.id,r]));
    const targets=mode==='exam' ? set.items : set.items.filter(q=>results.has(q.id));
    if (!targets.length) continue;
    const graded=[];
    let seconds=0,newSkills=0;
    for (const q of targets) {
      const result=results.get(q.id);
      if (!result) continue;
      const ref=refOf(q);
      const known=seen.has(ref) || (typeof result.known==='boolean' ? result.known
        : oldSeen.has(q.id)||oldSeen.has(q.doc)||oldYears.has(q.year));
      seen.add(ref);
      seconds+=amount(result.seconds);
      const position=Array.isArray(run.items) ? run.items.indexOf(q.id) : targets.indexOf(q);
      const blank=result.blank??(run.answers!=null && !String(run.answers[position]??'').trim());
      const row=makeRow(q,{...result,blank},run,known);
      if (!row) continue;
      row.mode=mode;
      row.skill=titleOf(q);
      row.detail=q.skill||row.skill;
      row.unknownBlank=!row.score && row.reason===18 &&
        (blank || (!row.independent&&!row.confidence&&!row.hint&&!row.seconds));
      if (!studied.has(row.skill)) { studied.add(row.skill);newSkills++; }
      graded.push(row); rows.push(row);
    }
    const max=sum(targets,q=>q.max), pending=targets.length-graded.length;
    const stats=counts(graded);
    const cumulativeSeconds=seconds+sum(attempts,a=>a.seconds)+
      sum(validLessons.filter(l=>l.finished&&l.finished<=run.finished),l=>amount(l.seconds));
    const percent=!pending&&max>0 ? Math.round(stats.score*1000/max)/10 : null;
    attempts.push({id:run.id,setId:run.setId,mode,finished:run.finished,score:stats.score,max,percent,pending,
      known:stats.known,fresh:stats.fresh,written:stats.written,seconds:clean(seconds),
      cumulativeHours:Math.round(cumulativeSeconds/36)/100,newSkills});
    if (mode==='exam') {
      submitted.add(run.setId);
      if (!pending) finished.add(run.setId);
    }
  }
  // The lesson clock stops while the student works on its exercises.
  // Include those segments in calibration only. They already count in total.seconds.
  const calibratedLessons=validLessons.map(lesson=>{
    const related=attempts.filter(a=>byId.get(a.setId)?.lesson===lesson.id);
    const firstPractice=related.find(a=>a.mode==='single'||a.mode==='transfer');
    const boundary=firstPractice && lesson.finished
      ? Math.min(firstPractice.finished-1,lesson.finished) : lesson.finished;
    return {...lesson,boundary,seconds:amount(lesson.seconds)+sum(related,a=>a.seconds)};
  });
  const pace=timing(prior,calibratedLessons);
  const skills=[], reviews=[];
  for (const [name,items] of groupBy(rows,r=>r.skill)) {
    const last=items.at(-1), module=last.module;
    const completed=calibratedLessons.filter(l=>l.skill===name&&positive(l.finished)).sort((a,b)=>a.boundary-b.boundary);
    const lastLesson=completed.at(-1)?.boundary||0;
    const checks=completed.map(l=>l.boundary);
    let anchor=null, ready=false;
    for (const row of items) {
      while (checks.length && checks[0]<row.finished) { checks.shift();anchor=null; ready=false; }
      const embeddedPractice=byId.get(row.setId)?.lesson && row.mode==='single';
      const fresh=row.independent&&!row.known&&!embeddedPractice;
      row.retained=!!(fresh && anchor && row.finished-anchor.finished>=2*DAY);
      if (row.lost>0) { anchor=null;ready=false; }
      else if (fresh) {
        if (row.retained) ready=true;
        if (!anchor||row.retained) anchor=row;
      }
    }
    if (checks.length) { anchor=null;ready=false; }
    const status=ready ? READY : classify(items,lastLesson);
    let due=false;
    if (anchor && status!==READY) {
      const from=anchor.finished+2*DAY, to=anchor.finished+3*DAY;
      due=now>=from;
      reviews.push({skill:name,module,from,to,due});
    }
    const difficulty=median(items.map(r=>r.difficulty));
    const postPractice=byId.get(last.setId)?.lesson && last.mode==='single' && !last.lost;
    const [kind,action]=postPractice ? ['transfer','Проверь перенос на незнакомой задаче без подсказки']
      : recommendation(status,last,prior.modules?.[module-1],lastLesson,items.length);
    const affectedModules=[...new Set(items.map(r=>r.module))];
    skills.push({...counts(items),module,affectedModules,name,status,kind,action,due,errors:errorStats(items),rows:items,
      time:status===READY ? aggregateTimes([]) : estimate(kind,difficulty,pace.pace),priority:0});
  }
  reviews.sort((a,b)=>a.from-b.from);
  const modules=moduleNames.slice(1).map((name,i)=>{
    const module=i+1, members=rows.filter(r=>r.module===module);
    const children=skills.filter(g=>g.rows.some(r=>r.module===module));
    return {...counts(members),name,module,status:moduleStatus(children),errors:errorStats(members),rows:members,
      action:'',priority:0,time:aggregateTimes(skills.filter(g=>g.module===module))};
  });
  const extensions=selectExtensions(catalog,finished,modules,prior,seen);
  const remaining=orderedSets(catalog).filter(s=>!finished.has(s.id));
  const exams=sum(remaining.filter(s=>!submitted.has(s.id)),s=>amount(s.minutes)),extra=sum(extensions,s=>amount(s.minutes));
  const plan=skills.filter(g=>g.status!==READY);
  const estimateTotals=aggregateTimes(plan), budget=capacity(prior,now);
  const forecast={...pace,...budget,exams,extra,lessons:estimateTotals.realistic};
  for (const key of ['fast','realistic','slow']) forecast[key]=exams+extra+estimateTotals[key];
  const urgent=budget.available!=null&&budget.available<forecast.realistic;
  const bySet=new Map();
  for (const s of orderedSets(catalog)) {
    const k=annual(s.id);
    bySet.set(k,(bySet.get(k)||0)+sum(s.items,q=>q.max));
  }
  const frequencyInfo=frequency(catalog);
  const weakModules=new Set(plan.filter(g=>g.lost>0).map(g=>g.module));
  const rates=new Map(plan.map(g=>[g.name,rankSkill(g,prior.modules?.[g.module-1],frequencyInfo,bySet,weakModules,urgent)]));
  const top=Math.max(0,...rates.values());
  for (const group of plan) group.priority=Math.max(1,Math.round(100*rates.get(group.name)/(top||1)));
  plan.sort((a,b)=>b.priority-a.priority||a.module-b.module||a.name.localeCompare(b.name,'ru'));
  for (const m of modules) {
    const first=plan.find(g=>g.affectedModules.includes(m.module));
    m.priority=first?.priority||0;
    m.action=first?.action||(m.count?'Повторять весь модуль не требуется':'Данных пока нет');
  }
  const errors=errorStats(rows);
  const total={...counts(rows),seconds:sum(attempts,r=>r.seconds)+sum(validLessons,l=>amount(l.seconds)),
    mastered:skills.filter(g=>g.status===READY).length,repeated:errors.filter(e=>e.reason!==18&&e.distinct>=2).length,
    errors};
  // Select the first completed exam of each round. Later tries remain in attempts.
  const years=[];
  for (const [year,rounds] of groupBy(orderedSets(catalog).filter(s=>yearlyId(s.id)),s=>annual(s.id))) {
    const records=rounds.map(s=>attempts.find(a=>a.setId===s.id&&a.mode==='exam'&&!a.pending)).filter(Boolean);
    if (!records.length) continue;
    const complete=records.length===rounds.length;
    const score=sum(records,a=>a.score), max=sum(rounds,s=>sum(s.items,q=>q.max));
    const combine=k=>({count:sum(records,a=>a[k].count),score:sum(records,a=>a[k].score),max:sum(records,a=>a[k].max)});
    years.push({year:Number(year),complete,score,max,percent:complete&&max>0?Math.round(score*1000/max)/10:null,
      seconds:sum(records,a=>a.seconds),known:combine('known'),fresh:combine('fresh'),written:combine('written'),
      rounds:records.map(a=>a.id)});
  }
  return {modules,skills,plan,extensions,reviews,nextSetId:remaining[0]?.id??null,attempts,years,total,forecast,prior};
}
