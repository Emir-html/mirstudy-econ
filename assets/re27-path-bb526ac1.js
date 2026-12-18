// МирСтади · РЭ 2027. План хранится отдельно для каждого профиля.
export function createPath(R, course, native, previous, useProgress, useSearch, D, profileSuffix='') {
 const prefix='path'+profileSuffix+':';
 const h=R.createElement, {useState:state,useEffect:effect}=R, form=Object.fromEntries(D.lessons.map(v=>[v.n,v]));
 const keys={}, byKey={}, days=D.days, first=days[0].date, last=days.at(-1).date;
 const local=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(prefix+k))??d}catch{return d}};
 function store(k,v){try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{document.getElementById('j-fail')?.removeAttribute('hidden');return false}}
 const today=()=>{let parts=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg'}).format(new Date());return parts<first?first:parts>last?last:parts};
 const dayIndex=d=>days.findIndex(k=>k.date===d);
 const mins=m=>m>=60?Math.floor(m/60)+' ч'+(m%60?' '+m%60+' мин':''):m+' мин';
 const txt=(tag,c,...ch)=>h(tag,{className:'mj-'+c},...ch);
 const box=(c,...ch)=>txt('div',c,...ch), hint=s=>txt('p','muted',s), bold=s=>h('b',null,s), cap=s=>txt('span','k',s);
 const act=(v,click,c='plain',more={})=>h('button',{type:'button',className:'mj-'+c,onClick:click,...more},v);
 const a=(v,to,c='link')=>h('a',{className:'mj-'+c,href:'#/app/'+to},v);
 const fld=(name,body,more={})=>h('details',{className:'mj-fold',...more},h('summary',null,name),box('foldbody',body));
 const ext=(label,url)=>h('a',{className:'mj-link',href:url,target:'_blank',rel:'noopener noreferrer'},label);
 const bad=()=>h('p',{hidden:true,id:'j-fail',role:'alert'},'Браузер заблокировал сохранение. Выгрузи результат перед закрытием.');
 const toLesson=(n,d,p='')=>'topics/'+keys[n]+'?day='+d+(p?'&block='+p:'');
 const part=v=>v.n===24?(v.block===1?'Вместимость порта':'Выбор экспортёра'):form[v.n].title;
 const dd=d=>d.slice(8)+'.'+d.slice(5,7);
 const dayname=d=>new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',weekday:'long',timeZone:'UTC'}).format(new Date(d));
 const unique=arr=>[...new Set(arr.filter(Boolean))];
 function fix(n,b) {
   const p=b.p||{};
   if(b.t==='BZ2LessonHead')p.minutes=form[n].minutes;
   if(b.t==='BZ2Example'&&Array.isArray(p.steps)){
    if(n===42&&p.cond==='Спрос на труд w = 100 − 2L, предложение w = 10 + L. Вводится МРОТ 50.'){
      p.msPilot=true;p.cond='Спрос на труд w = 112 − 2L, предложение w = 10 + L. Ставка w в рублях, L — число работников. Вводится МРОТ 54 ₽. Найди занятость, безработицу и потери при найме работников с наименьшими резервными ставками.';
      p.steps=[['Найди равновесие¶112 − 2L = 10 + L ⇒ L = 34, w = 44 ₽.','Спрос и предложение совпадают. Новый минимум выше равновесной ставки.'],['Сравни две стороны¶Спрос (112 − 54)/2 = 29, предложение 54 − 10 = 44.','Фирмы наймут 29 человек. Работать хотят на 44 − 29 = 15 человек больше.'],['Найди площадь потерь¶(54 − 39) × (34 − 29)/2 = 37,5 ₽.','При L = 29 ставка предложения 10 + 29 = 39 ₽. На пяти несостоявшихся наймах разрыв сокращается от 15 до нуля. Площадь — треугольник.']];
      p.answer='Заняты 29 человек, без работы 15. Потери составляют 37,5 ₽.'
    }
    if(n===45)for(let step of p.steps)if(typeof step[0]==='string'&&step[0].includes('i·π/(1 + π)')){
      step[0]='Проверяем приближение¶15,5% − 5% = 10,5%. Точное значение 10%. Разница 0,5 п. п.';
      step[1]='Вычитаем точную ставку. (i − π) − (i − π)/(1 + π) = π(i − π)/(1 + π). Подстановка даёт 0,05 × 0,105 / 1,05 = 0,005.';
    }

   }
   if(b.t==='EconFormula')for(const v of p.items||[]){
     if(typeof v!=='object'||!v)continue;
     if(v.n==='Добровольное финансирование (Нэш)'&&n===30){
      v.e='G = max(G₁, G₂, …)';v.d='При постоянной цене и убывающей предельной выгоде Gᵢ — объём, который житель выбрал бы один. При положительных взносах без ограничений платят люди с наибольшей целью. При равных целях они могут делить оплату. Двум жителям с целью 10 подходят и 6 + 4, и 5 + 5.'}
     if(v.n==='НДФЛ с процентов в РФ'&&[45,50].includes(n)){
       v.n='Налог при одном лимите и одной ставке';v.e='Налог = t × max(проценты за год − лимит, 0)';v.d='Превышение облагают по ставке t из условия. Если доход ниже лимита, налог равен нулю. При нескольких ставках разбей положительную базу на части.'}
     if(n===51&&v.n==='Устойчивый уровень')v.d='За период доля s занятых теряет работу, доля f безработных её находит. При постоянной рабочей силе из двух групп sE = fU. Делим на E + U и получаем s(1 − u) = fu. Отсюда u = s/(s + f), если s + f > 0. При входе и выходе людей учитывай каждый поток.';
     if(n===45&&v.n==='Фишер приближённо')v.d='Точно r = (i − π)/(1 + π), где π > −1. Приближение минус точный результат равно π(i − π)/(1 + π). Ставки в долях за один период.';
     if(n===30&&v.n==='Чистые потери')v.d='При линейных спросе и предложении до остановки торговли. После этого объём уже нулевой и потери больше не растут.';
   }
   if(Array.isArray(b.c))b.c.forEach(x=>{if(x&&typeof x==='object')fix(n,x)});
 }
 for(const t of course.topics){
  const n=+t.num, x=form[n]; if(!x||!t.key.startsWith('vre-'))continue;
  const row=course.topic_content.find(v=>v.topic===t.id);
  if(!row?.lesson)throw Error('Нет урока '+n);
  keys[n]=t.key;byKey[t.key]=x;t.mins=x.minutes;fix(n,row.lesson);
  t.title=t.title.replace(/^Урок [0-9]+\.\s*/,'');
  const id='re27-step-'+n;
  if(course.tests.some(q=>q.tid==='q:'+id)||course.cards.some(q=>q.cid===id))throw Error('Повтор идентификатора '+id);
  const test={id:'mstest27lesson'+n,tid:'q:'+id,topic:t.id,type:'short',qkind:'num',q:x.test.q,a:x.test.a,why:x.test.why,opts:[],num:null,src:'МирСтади',level:2,hidden:false,bank:'lesson',msJStep:true,msGrade:{level:2,name:'РЭ',origin:'Учебное задание',rule:'Применение метода на новых данных.',proto:null}};
  course.tests.push(test);
  course.cards.push({id:'msflip27lesson'+n,cid:id,topic:t.id,front:x.rules.flip,back:x.rules.answer,hidden:false});
  if(t.counts)t.counts={...t.counts,tests:(t.counts.tests||0)+1,cards:(t.counts.cards||0)+1};

  const defs=row.lesson.c.filter(o=>o?.t==='EconFormula').flatMap(o=>o.p.items||[]).filter(v=>v?.e&&typeof v.e==='string');
  t.formulas=unique([x.rule,x.rules.formula,...defs.map(v=>v.e),...(t.formulas||[])]);
  row.konspekt={lead:x.cue,parts:[{h:'Способ решения',text:x.rule,trap:x.trap},{h:'Пример · '+x.demo.title,text:x.demo.given,f:x.demo.steps.map(s=>s[1]),ex:x.demo.answer},{h:x.rules.name,text:x.rules.why,f:[x.rules.formula]},...defs.map(v=>({h:v.n||'Связь',text:v.d,f:[v.e]}))]};
 }
 if(Object.keys(keys).length!==50)throw Error('Неполный маршрут РЭ');
 const daysByN=n=>days.filter(d=>d.study.some(b=>b.n===n));
 function pdf(kind,ref){
  const bin=atob(D[kind][ref]),buf=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  const u=URL.createObjectURL(new Blob([buf],{type:'application/pdf'})),link=document.createElement('a');
  link.href=u;
  if(navigator.pdfViewerEnabled===false)link.download='RE-'+ref.replace('/','-')+(kind==='prob'?'-task':'-key')+'.pdf';
  else{link.target='_blank';link.rel='noopener noreferrer'}
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),300000)
 }
 function rowList(d){
   let r=[];
   if(d.mock)r.push([180,'Пробник № '+d.mock,'11:00–14:00 · 18 заданий, 100 баллов','plan?mode=exam&day='+d.date+'&paper='+d.mock]);
   if(d.debrief)r.push([d.debrief,'Разбор пробника № '+d.debrief_id,d.mock?'Оцени чистовик и найди первую ошибку.':'Повтори ошибочный шаг на новых данных.','plan?mode=exam&day='+d.date+'&paper='+d.debrief_id]);
   if(d.review)r.push([d.review,'Повтор по памяти',d.due,'',box('flex',...unique([...d.due.matchAll(/(\d+) \(\+/g)].map(t=>t[1])).map(n=>a('№ '+n,toLesson(n,d.date,'review'))))]);
   for(const v of d.study)r.push([v.minutes,'Урок '+v.n+' · '+part(v),v.label||form[v.n].cue,toLesson(v.n,d.date,v.block)]);
   for(const w of d.write)r.push([60,'РЭ '+w.reference+' · '+w.topic,'35 минут на чистовик, 15 на критерии, 10 на смену условия.','',h(Archive,{w,key:w.reference})]);
   if(d.flexible)r.push([d.flexible,'Работа над ошибками','Сначала реши новую задачу по самой дорогой потере.','plan?mode=adapt&day='+d.date]);
   return r
 }
 function Archive({w}){
  const [show,set]=state(false);
  return box('flex',act('Условие ↗',()=>pdf('prob',w.reference),'link'),show?act('Критерии ↗',()=>pdf('sol',w.reference),'link'):act('Я записал решение',()=>set(true),'sub'),a('К уроку '+w.lesson,toLesson(w.lesson,w.date)))
 }
 const dateLink=(d,mode='')=>'plan?day='+d+(mode?'&mode='+mode:'');
 function Plan({small=false}){
  const [sp]=useSearch(),date=sp.get('day'),mode=sp.get('mode')||'',i=Math.max(0,dayIndex(dayIndex(date)>=0?date:today())),d=days[i],rows=rowList(d);
  const [checks,set]=state(()=>local('done',{})),[module,setM]=state('3');
  const cleared=(d,n)=>!!checks[d.date+'|'+n];
  function toggle(d,n){let next={...checks,[d.date+'|'+n]:!cleared(d,n)};store('done',next);set(next)}
  let paid=0;for(let day of days)rowList(day).forEach((r,j)=>{if(cleared(day,j))paid+=r[0]});
  const focus=rows.find((q,j)=>!cleared(d,j)),current=local('active');
  if(small)return box('root',box('hero',box('between',cap('РЭ по экономике · '+dd(d.date)),a('Весь план →',dateLink(d.date))),h('h2',null,current?'Продолжить пробник № '+current:focus?.[1]||(rows.length?'План на день выполнен':'День отдыха')),hint(focus?focus[2]:d.goal),a(current?'К работе':focus?.[3]?'Открыть':'К плану',current?'plan?mode=exam&paper='+current:focus?.[3]||dateLink(d.date),'primary')));
  const tabs=box('tabs',...[['','По дням'],['lessons','Уроки'],['exam','Пробники'],['adapt','Ошибки']].map(([m,t])=>a(t,dateLink(d.date,m),mode===m?'active':'tab')));
  if(['exam','adapt','kpv'].includes(mode))return h(Tool,{key:mode+'-'+sp.toString(),mode,sp,d,tabs});
  return h('div',{className:'page wide mj-root'},bad(),box('between',h('h1',null,'План РЭ'),cap('11 класс · 2027')),tabs,
  current&&box('note',a('Идёт пробник № '+current+' · вернуться к таймеру →','plan?mode=exam&paper='+current+'&day='+d.date)),
  mode==='lessons'?h(R.Fragment,null,box('flex',...[3,4,5,6,7,8,9,10].map(v=>act('М'+v,()=>setM(String(v)),+module===v?'active':'tab'))),box('card',...D.lessons.filter(x=>x.module===+module).map(x=>box('item',a(x.n+' · '+x.title,toLesson(x.n,daysByN(x.n)[0].date),'name'),cap(mins(x.minutes)))))):
  h(R.Fragment,null,box('hero',box('between',cap('День '+(i+1)+' из 38'),box('flex',i?a('←',dateLink(days[i-1].date),'arrow'):null,a('Сегодня',dateLink(today()),'plain'),i<37?a('→',dateLink(days[i+1].date),'arrow'):null)),h('h2',null,dayname(d.date)),box('between',txt('span','muted',d.total?mins(d.total)+' занятий':'Выходной'),cap(mins(paid)+' из 190 ч')),focus?.[3]&&!current&&box('flex',a('Открыть · '+focus[1],focus[3],'primary')),h('progress',{value:paid,max:11400,'aria-label':'Выполнение плана'})),
  box('grid',box('card',box('between',h('h3',null,rows.length?'Занятия':'Свободный день'),cap(rows.length?rows.filter((r,j)=>cleared(d,j)).length+' / '+rows.length:'')),
    ...rows.map(([t,v,sub,to,more],j)=>h('div',{className:'mj-item'+(cleared(d,j)?' cleared':''),key:d.date+j},h('input',{type:'checkbox',checked:cleared(d,j),'aria-label':'Готово · '+v,onChange:()=>toggle(d,j)}),box('content',to?a(v,to,'name'):bold(v),hint(sub),more),cap(mins(t)))),!rows.length&&hint('Новых заданий нет. Повторы с пятницы уже перенесены на субботу.')),
    box('aside',box('card',h('h3',null,'Декабрь → январь'),box('cal',...('Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(k=>h('small',null,k))),...Array.from({length:5},()=>h('span')), ...days.map(y=>h('a',{href:'#/app/'+dateLink(y.date),key:y.date,title:dd(y.date)+' · '+mins(y.total),'aria-label':dd(y.date),className:'mj-day'+(d===y?' sel':'')+(!y.total?' off':'')+(y.mock?' exam':'')},Number(y.date.slice(-2)),h('small',null,y.mock?'№'+y.mock:!y.total?'—':y.date==='2027-01-01'?'Янв':' ')))),hint('Номер под датой — пробник. Пятница свободна.')),
    box('card',cap('До 11 января'),h('h3',null,'50 уроков · 92 часа'),hint('С 12 января — повтор, чистовики, пробники и работа над ошибками.'),a('Все уроки →',dateLink(d.date,'lessons'))))),
  fld('Как проходить программу',box('body',hint('Отмечай завершённые блоки по одному. Время над календарём — сумма плановых минут отмеченных занятий. Зачёт в обычном курсе хранится отдельно.'),hint('В уроке сначала разберись с основным примером и проверь себя на новых данных. Изучи подтемы, реши задачу и задание РЭ, затем пройди итоговую проверку. Зафиксируй ошибку на том шаге, где сбился впервые.'),hint('После пробника оцени чистовики и передай работу в журнал. Знакомые задания в независимый результат не входят.'),a('Перейти к журналу',dateLink(d.date,'adapt'))))))
 }

 function Tool({mode,sp,d,tabs}){
  let [big,setBig]=state(false);
  effect(()=>{let on=e=>{if(e.key==='Escape')setBig(false)};window.addEventListener('keydown',on);return()=>window.removeEventListener('keydown',on)},[]);
  const opt=Object.fromEntries(['paper','lesson','elapsed','hints','target'].map(k=>['data-'+k,sp.get(k)||'']));
  return h('div',{className:'page wide mj-root'},tabs,box(big?'big':'tool',
    box('between',a('← '+dd(d.date)+' · к плану',dateLink(d.date)),act(big?'Свернуть':'На весь экран',()=>setBig(!big),'plain')),
    h('iframe',{title:({exam:'Пробные туры',adapt:'Журнал занятий',kpv:'Эксперимент с КПВ'})[mode],...opt,'data-store':prefix,'data-day':d.date,srcDoc:D[mode],className:'mj-frame'})))
 }
 function Example({x}){
  const u=x.demo;
  return box('sample',native({t:'BZ2Example',p:{title:u.title,cond:u.given,msPilot:true,msExampleSource:'МирСтади',steps:u.steps.map(([action,formula,reason])=>[action+'¶'+formula,reason]),answer:u.answer}}),txt('p','verify',bold('Проверка. '),u.verify))
 }
 function steps(list){return h('ol',{className:'mj-steps'},...list.map(([title,v,why],i)=>h('li',{key:i},txt('b','count',i+1),box('content',bold(title),txt('p','expr',math(v)),hint(math(why))))))}
 function math(s){
  if(typeof s!=='string')return s;
  return s.split(/(_[LKds]|\^\([−-]?\d+\/\d+\))/g).map((v,i)=>i%2?h(v[0]==='_'?'sub':'sup',{key:i},v.slice(1)):v)
 }
 function Quick({q,r,i}){
  const [attempt,set]=state(false);
  return box('quick',txt('p','statement',bold((i+1)+'. '),math(q)),act(attempt?'Скрыть ответ':'Я ответил · сверить',()=>set(!attempt),'sub'),attempt?box('reply',math(r)):null)
 }
 function Try({id,question,tips=[],solution,report,caption='Сверить решение'}){
  const [rec,set]=state(()=>local('task:'+id,{val:'',open:false,hints:0,paper:false}));
  function change(p){
    let r={...rec,...p};set(r);store('task:'+id,r);
    if(p.hints!==undefined)report?.(p.hints)
  }
  return box('attempt',txt('p','statement',math(question)),
   h('textarea',{placeholder:'Запиши ответ и первый шаг решения',value:rec.val,readOnly:rec.open,'aria-label':'Твоё решение',onChange:e=>change({val:e.target.value.slice(0,6000)})}),
   !rec.open&&h('label',{className:'mj-check'},h('input',{type:'checkbox',checked:rec.paper,onChange:e=>change({paper:e.target.checked})}),'Решил на бумаге'),
   ...tips.slice(0,rec.hints).map((s,i)=>box('tip',bold(i+1+'. '),math(s))),
   box('flex',!rec.open&&rec.hints<tips.length&&act('Подсказка '+(rec.hints+1)+' из '+tips.length,()=>change({hints:rec.hints+1}),'plain'),
   !rec.open?act(caption,()=>change({open:true}),'primary',{disabled:!rec.val.trim()&&!rec.paper}):act('Решить заново',()=>change({val:'',open:false,hints:0,paper:false}),'plain')),
   rec.open?solution:null)
 }
 function Official({x,session,report}){
  const r=x.real;if(!r)return null;
  const src=box('between',cap('РЭ '+r.year+' · '+r.grade+' кл. · № '+r.num+' · '+r.points+' б.'),ext('Оригинал ↗',r.url));
  const sol=box('sol',
   h('h3',null,'1. Ошибки'),h('ul',null,...r.errors.map((e,i)=>h('li',{key:i},e))),
   h('h3',null,'2. Как проверяет эксперт'),txt('p','statement',r.grading),ext('Источник ключа ↗',r.keyUrl),
   h('h3',null,'3. Максимум'),steps(r.steps),
   h('h3',null,'4. Итог для чистовика'),box('reply',math(r.clean)),
   h('h3',null,'Тот же приём в новой задаче'),cap('Авторская задача · МирСтади'),
   h(Try,{id:session+'-new',question:r.analog,solution:box('reply',math(r.solution))}));
  return box('card',src,hint(r.why),h(Try,{id:session+'-re',question:r.given,tips:r.hints,solution:sol,report,caption:'Открыть разбор'}))
 }
 function Lab({n}){
  const tax=n===26,trade=n===22||n===21,line=n===12,curve=n===13,lorenz=n===54,rate=n===45;
  const m=curve?10:line?12:lorenz?50:rate?30:40,init=curve?4:line?5:lorenz?35:rate?5:tax?15:10;
  const [x,set]=state(init),[guess,choose]=state('');
  const [first,second,unit,prompt,description]=line?['X','Y','шт. X','Если увеличить выпуск X, сколько Y придётся отдать за каждую штуку?','В этом эксперименте выпуск делим. За 60 минут можно сделать X по 5 минут и Y по 3 минуты. При полной загрузке 5X + 3Y = 60. Отсюда Y = (60 − 5X)/3.']:
   curve?['X','Y','шт. X','Будет ли следующая единица X стоить столько же, сколько предыдущая?','По условию Y = 100 − X². Цена ещё одной целой единицы X равна разности Y(X) − Y(X + 1).']:
   lorenz?['Люди, %','Доход, %','% дохода бедной половины','Что произойдёт с неравенством при росте доли дохода бедной половины до 50%?','Две равные по численности группы. В каждой группе доход одинаков. Если доля дохода первой группы равна y, то G = 0,5 − y. Это удвоенная площадь между ломаной и диагональю.']:
   rate?['Инфляция, %','Ставка, %','% инфляции','При какой инфляции доход в товарах станет нулевым?','Вклад за год растёт на 20%. Делим индекс суммы на индекс цен. Реальная доходность равна 1,20/(1 + π) − 1.']:
   ['Q, шт.','P, ₽',trade?'₽ пошлины':'₽ налога',trade?'Когда импорт полностью прекратится?':'На сколько вырастет цена покупателя при росте налога на 1 ₽?','Спрос Q = 100 − P, предложение Q = P − 20. Без внешней торговли и налога 100 − P = P − 20, поэтому P = 60. '+(trade?'Мировая цена 40 ₽. До прекращения импорта цена равна 40 + t, после неё остаётся 60 ₽.':'Цена покупателя превышает цену продавца на t. Из равенства объёмов 100 − Pп = Pп − t − 20 следует Pп = 60 + t/2.')];
  const aMax=curve?10:line?12:lorenz?100:rate?30:80,bMax=curve||lorenz?100:line?20:rate?22:100,bMin=rate?-10:0;
  let sx=a=>45+335*a/aMax,sy=b=>206-169*(b-bMin)/(bMax-bMin),fmt=y=>Number(y.toFixed(2)).toLocaleString('ru-RU');
  const paint='#8b69e6',mint='var(--mj-teal)',gray='currentColor',el=(tag,props,...children)=>h(tag,props,...children);
  const paths=[],dots=[];const path=(list,color,dash='')=>paths.push(el('polyline',{points:list.map(([a,b])=>sx(a)+','+sy(b)).join(' '),fill:'none',stroke:color,strokeWidth:2.6,strokeDasharray:dash}));
  const point=(a,b,c)=>dots.push(el('circle',{cx:sx(a),cy:sy(b),r:5,fill:c,stroke:'var(--mj-sheet)',strokeWidth:1.6}));
  const plot=(fn,c,end=aMax)=>path(Array.from({length:61},(_,i)=>[i*end/60,fn(i*end/60)]),c);
  const price=k=>Math.min(60,40+k), real=k=>100*(1.2/(1+k/100)-1),y=k=>line?(60-5*k)/3:100-k*k;
  let fn,msg;
  if(line||curve){plot(y,paint);point(x,y(x),paint);path([[x,0],[x,y(x)],[0,y(x)]],mint,'4 4');fn=k=>[['Выпуск Y',fmt(y(k))],['Цена следующей X',k===m?'Ресурс исчерпан':fmt(y(k)-y(k+1))+' Y']];msg=curve?'Цена следующей единицы растёт. (X + 1)² − X² = 2X + 1.':'Одна штука X требует 5 минут. За эти минуты можно было выпустить 5/3 штуки Y.'}
  if(lorenz){path([[0,0],[100,100]],mint,'4 3');path([[0,0],[50,x],[100,100]],paint);point(50,x,paint);fn=k=>[['Доля второй группы',(100-k)+'%'],['Джини',fmt(.5-k/100)]];msg='При равном распределении ломаная совпадает с диагональю. Джини равен нулю.'}
  if(rate){plot(real,paint);point(x,real(x),paint);path([[0,0],[30,0]],mint,'5 4');fn=k=>[['Реальная ставка',fmt(real(k))+'%'],['Приближение',(20-k)+'%']];msg='При инфляции 20% на вклад можно купить ровно столько же товаров, сколько в начале.'}
  if(trade||tax){plot(q=>100-q,paint);plot(q=>20+q,mint);
    if(trade){path([[0,price(x)],[80,price(x)]],gray,'5 4');point(100-price(x),price(x),paint);point(price(x)-20,price(x),mint);
       fn=k=>[['Цена',price(k)+' ₽'],['Импорт',120-2*price(k)+' шт.'],['Сборы',k*(120-2*price(k))+' ₽']];msg='При t ≥ 20 ₽ спрос и предложение внутри страны совпадают. Дальнейший рост пошлины ничего не меняет.'}
    else{let q=40-x/2;path([[q,60-x/2],[q,60+x/2]],gray,'3 1');point(q,60+x/2,paint);point(q,60-x/2,mint);fn=k=>[['Покупатель',fmt(60+k/2)+' ₽'],['Продавец',fmt(60-k/2)+' ₽'],['Продажи',fmt(40-k/2)+' шт.']];msg='У спроса и предложения одинаковая чувствительность к цене. На каждый рубль налога покупатель доплачивает 50 копеек.'}}
  const label=(k,v,t,align='middle')=>el('text',{x:k,y:v,fill:gray,fontSize:12,textAnchor:align},t);
  return box('card',cap('Эксперимент'),h('h3',null,prompt),txt('p','statement',description),
   h('input',{className:'mj-guess',placeholder:'Сначала сделай прогноз',value:guess,onChange:e=>choose(e.target.value),'aria-label':'Прогноз'}),
   h('svg',{viewBox:'0 0 412 242',role:'img','aria-label':first+' и '+second+'. '+fn(x).map(a=>a.join(' ')).join('. ')},...([0,.5,1].flatMap(k=>[el('line',{x1:45,x2:380,y1:sy(bMin+k*(bMax-bMin)),y2:sy(bMin+k*(bMax-bMin)),stroke:gray,opacity:.2}),label(38,sy(bMin+k*(bMax-bMin))+4,fmt(bMin+k*(bMax-bMin)),'end'),label(sx(k*aMax),223,fmt(k*aMax))])),el('path',{d:'M45 32V206H389',stroke:gray,opacity:.65,fill:'none'}),label(42,19,second,'start'),label(250,237,first),...paths,...dots),
   (tax||trade)?hint('Фиолетовый — спрос. Зелёный — предложение.'):null,
   h('label',null,bold(x+' '+unit),h('input',{type:'range',min:0,max:m,step:1,value:x,onChange:e=>set(+e.target.value)})),
   h('table',null,h('thead',null,h('tr',null,...['Показатель','При '+init,'При '+x].map(s=>h('th',null,s)))),h('tbody',null,...fn(x).map(([v,r],j)=>h('tr',null,h('td',null,v),h('td',null,fn(init)[j][1]),h('td',null,r))))),
   fld('Сверить прогноз',msg))
 }

 function Learning({x,tree,k,sp}){
  let n=x.n,day=sp.get('day'),backDate=dayIndex(day)>=0?day:daysByN(n)[0].date,section=sp.get('block')||'',blocks=daysByN(n);
  const review=section==='review',split=blocks.length===2&&!review,late=split&&(section==='2'||(!section&&backDate===blocks[1].date)),early=split&&!late;
  const second=n===24&&late,firstPart=n===24&&early,session=n+'@'+backDate+(review?'-review':'');
  const getHints=()=>Math.min(4,['-re','-task'].reduce((sum,s)=>sum+(local('task:'+session+s,{}).hints||0),0));
  const [detail,toggle]=state(false),[used,setUsed]=state(getHints);
  const [timeMs,setTime]=state(()=>Number(local('elapsed:'+session,0)));
  const [paused,pause]=state(false);
  effect(()=>{
   if(paused)return;
   let t=Date.now(),m=timeMs;
   const update=()=>{let z=Date.now();if(!document.hidden){m+=Math.max(0,Math.min(3000,z-t));store('elapsed:'+session,m);setTime(m)}t=z};
   let ref=setInterval(update,1000);return()=>clearInterval(ref)
  },[paused,session]);
  const segments=[];let seg;
  for(let o of tree.c){
   const t=o?.t;
   if(t==='BZ2Sub'){seg={name:o.p.title,parts:[],eg:false,q:false};segments.push(seg);continue}
   if(['BZ2LessonHead','MSReBridge','MSPilotFinal','MSKpvSheet','MSL10Review','MSExamLesson','RHExtra','EconRead','EconLinks'].includes(t))continue;
   if(!seg)continue;
   if(['EconFormula','TTerm','TCompare','TSteps','TP','TStepBox','MathPlot','RELab','TKey','TMistake','BZ2Plate','EconGraph','TCheck'].includes(t))seg.parts.push(o);
   if(t==='BZ2Example'&&!seg.eg&&!o.p?.msDoc){seg.parts.push(o);seg.eg=true}
   if(t==='BZ2Quiz'&&!seg.q){seg.parts.push(o);seg.q=true}
  }
  const stampPlan=days[dayIndex(backDate)].study.find(v=>v.n===n);
  const endMin=Math.max(1,Math.round(timeMs/60000)),total=stampPlan?.minutes||x.minutes;
  const next=days.flatMap(d=>d.study.map(v=>({...v,date:d.date}))),pos=next.findIndex(v=>v.n===n&&v.date===backDate);
  const target=next[pos+1];
  const log=dateLink(backDate,'adapt')+'&lesson='+n+'&elapsed='+Math.min(1440,endMin)+'&hints='+used+(review?'':'&target='+total);
  let sel=segments.filter(v=>v.parts.length&&!/проверь себя|итоговый тест/i.test(v.name));
  if(n===24)sel=second?sel.slice(1):sel.slice(0,1);
  const trial=box('card',cap('Самостоятельно · МирСтади'),h('h3',null,'Попробуй на новых данных'),h(Try,{id:session+'-task',question:x.task,tips:x.demo.hints,solution:box('reply',math(x.answer)),report:()=>setUsed(getHints())}));
  const qset=box('card',cap('Самопроверка'),h('h3',null,'Проверь себя без подсказок'),...x.demo.quick.map(([q,r],i)=>h(Quick,{q,r,i,key:i})));
  const tests=tree.c.filter(o=>['MSPilotFinal','MSL10Review'].includes(o?.t));
  const extra=x.real?.given?null:hint('Для этого занятия доступны полные разборы курса.');
  return h('div',{className:'mj-root mj-lesson'},bad(),
   box('between',a('← '+dd(backDate)+' · План РЭ',dateLink(backDate)),box('flex',act(paused?'Продолжить':'Пауза',()=>pause(!paused),'sub'),cap(Math.floor(timeMs/60000)+':'+String(Math.floor(timeMs/1000)%60).padStart(2,'0')+(review?' · повтор':' / '+total+' мин')))),
   box('tabs',act(review?'Повтор':'Основной маршрут',()=>toggle(false),detail?'tab':'active'),act('Все материалы',()=>toggle(true),detail?'active':'tab'),a('К журналу',log,'tab')),
   detail?previous(k,tree):h('article',{className:'lesson ms-pilot-v2 mj-stack'},
    blocks.length>1&&box('note',bold('Урок разбит на два занятия.'),box('flex',...blocks.map((d,i)=>a(dd(d.date)+' · '+d.study.find(v=>v.n===n).minutes+' мин',toLesson(n,d.date,i+1))))),
    review?h(R.Fragment,null,qset,fld('Вспомнить метод',box('rule',x.rule)),a('Открыть основной урок →',toLesson(n,blocks[0].date))):h(R.Fragment,null,
    late&&!second?box('card',cap('Часть 2 · самостоятельная работа'),h('h3',null,x.cue),fld('Вспомнить метод',box('rule',x.rule))):
    second?box('card',cap('Урок 24 · вторая часть'),h('h3',null,'Когда продавать за рубеж?'),hint('За границей единицу можно продать по фиксированной цене за вычетом перевозки. Сравни эту сумму с выручкой от ещё одной продажи дома. Цена на внутреннем рынке зависит от объёма.'),
     steps([['Считаем выручку дома','P = 80 − q, поэтому TR = (80 − q)q.','Пусть фирма уже выпустила 30 тонн, спрос дома задан этой формулой, а за рубежом можно продать сколько угодно по 40 тыс. ₽ за тонну.'],['Учитываем экспорт','TR = 80q − q² + 40(30 − q) = 1 600 − (q − 20)².','Из 30 тонн за границу уйдут оставшиеся 30 − q. Издержки выпуска фиксированы.'],['Проверяем максимум','0 ≤ 20 ≤ 30. На экспорт 30 − 20 = 10 т.','При q = 20 квадрат равен нулю. На обоих концах интервала выручка ниже.']]),box('reply','Дома 20 т по 60 тыс. ₽, за границей 10 т по 40 тыс. ₽. Всего 1 600 тыс. ₽.')):
    h(R.Fragment,null,box('card',cap('Урок '+n+' · Модуль '+x.module),h('h3',null,x.cue),txt('p','statement',x.demo.why),box('rule',x.rule),hint(x.trap)),h(Example,{x})),
    !late&&h('div',{className:'mj-native-check'},native({t:'BZ2Quiz',p:{id:'re27-step-'+n,label:'Проверь метод · МирСтади'}})),
    !late&&[12,13,21,22,26,45,54].includes(n)&&h(Lab,{n}),
    n===13&&a('Эксперимент с границей без уравнения →',dateLink(backDate,'kpv')),
    (!late||second)&&sel.length?box('card',cap('Подтемы урока'),h('h3',null,'Разбери по порядку'),...sel.map((p,j)=>fld((j+1)+'. '+p.name,h(Lazy,{items:p.parts}),{key:j}))):null,
    (!early||firstPart)&&!second&&trial,
    !early&&box('card',cap('Перед заданием РЭ'),h('h3',null,x.rules.name),box('rule',math(x.rules.formula)),hint(math(x.rules.why))),
    !early&&h(Official,{x,session,report:()=>setUsed(getHints())}),extra,
    !early&&qset,
    !early&&tests.length>0&&fld('Итог урока · тест и повторение',h(Lazy,{items:tests}))),
    box('card',cap('Самопроверка перед переходом'),txt('p','statement',firstPart?'Могу найти внутреннюю цену и плату за доступ при ограниченной вместимости. Вторую часть пройду после урока 37.':early?'Могу без подсказок объяснить каждый шаг примера и проверить результат. Самостоятельная работа — во второй части.':review?'Восстановил решение по памяти и проверил все три ответа.':x.pass),
      box('flex',a('Записать результат',log,'primary'),!review&&target&&pos>=0?a((target.n===n?'Продолжить '+dd(target.date):'Дальше · № '+target.n)+' →',toLesson(target.n,target.date,target.block),'plain'):a('Вернуться к плану',dateLink(backDate),'plain')))))
 }
 function Lazy({items}){
  const ref=R.useRef(null),[open,set]=state(false);
  effect(()=>{let parent=ref.current?.closest('details');const handler=()=>{if(parent.open)set(true)};if(parent){handler();parent.addEventListener('toggle',handler);return()=>parent.removeEventListener('toggle',handler)}},[]);
  return h('div',{ref},open?native({t:'div',c:items}):null)
 }
 function Lesson({tree,k}){
  const [sp]=useSearch(),x=byKey[k];
  if(!x||['practice','task','back','session','focus','q','anchor','ref','section'].some(k=>sp.has(k)))return previous(k,tree);
  return h(Learning,{key:k+':'+sp.toString(),x,tree,k,sp})
 }
 function After({k}){
  const [sp]=useSearch(),d=sp.get('day')||today();
  return box('root',a('← Вернуться к плану РЭ',dateLink(d)))
 }
 function useToday(){
  const m=new Map(),d=days[dayIndex(today())];
  for(let v of d.study)m.set(keys[v.n],{next:m.size===0,headline:'изучить тему',to:toLesson(v.n,d.date,v.block)});
  return m
 }
 return {Plan,After,Lesson,has:k=>!!byKey[k],useToday,budget:k=>byKey[k]?{n:String(byKey[k].n),theory:byKey[k].minutes,source:0,total:byKey[k].minutes}:null};
}
