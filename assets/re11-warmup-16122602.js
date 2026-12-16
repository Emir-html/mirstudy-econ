// МирСтади · РЭ · 11 класс. Предстартовая разминка. Отдельно от попытки D11–02.
export function createWarmup(React,NumberEntry,Verdict,feedback,Check) {
  const {createElement:h, useEffect, useRef, useState} = React;
  const e=(name,cls,...body)=>h(name,{className:cls},...body);
  const div=(cls,...body)=>e('div',cls,...body);
  const p=(...body)=>e('p','',...body);
  const strong=(...body)=>e('strong','',...body);
  const num=(letter,sub)=>h('span',{className:'mw-var'},e('i','',letter),e('sub','',sub));
  const frac=(a,b)=>h('span',{className:'mw-frac','aria-label':a+' делить на '+b},
     e('span','',a),e('span','',b));
  const formula=(...body)=>div('mw-eq',...body);
  const chip=(label)=>e('span','mw-chip',label);
  const button=(label,fn,mode='soft',opt={})=>h('button',{type:'button',
     className:'btn btn-sm btn-'+mode,onClick:fn,...opt},label);
  const line=(n,title,math,why)=>div('mw-step',e('span','mw-number',n),
    div('mw-body',strong(title),math,p(why)));
  const takeaway=(...txt)=>div('mw-take',...txt);
  const fold=(title,...body)=>h('details',{className:'mw-more'},h('summary',null,title),...body);
  const shuffled=xs=>{
    const ids=xs.map((_,i)=>i);
    for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
    return ids;
  };
  const decimal=x=>/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(x.trim());
  const value=x=>decimal(x)?Number(x.trim().replace(',','.')):NaN;
  const qs=[
    {title:'Билеты на фестиваль',type:'Один ответ',minutes:2,
      intro:'В субботу организаторы фестиваля продали 75 билетов по 400 рублей, а в воскресенье — 60 билетов по 500 рублей.',
      ask:'Как изменилось количество проданных билетов в воскресенье относительно субботы?',
      options:['Снизилось на 25%','Снизилось на 20%','Осталось прежним','Выросло на 25%'],
      answer:[1], risk:'базу сравнения', correct:'В воскресенье продали на 20% меньше билетов.',
      solution:()=>[
        line(1,'Что сравниваем?',formula(num('Q','0'),' = 75 шт.','　',num('Q','1'),' = 60 шт.'),
        'Ноль обозначает субботу, единица — воскресенье. Спрашивают о числе билетов, поэтому цены в расчёт не входят.'),
        line(2,'Находим изменение в штуках',formula('ΔQ = 60 − 75 = −15 шт.'),
        'Вычитаем исходное количество из нового. Минус означает, что в воскресенье продали на 15 билетов меньше.'),
        line(3,'Переводим разницу в проценты',formula(frac('−15','75'),' × 100% = −20%'),
        '«Относительно субботы» задаёт базу в 75 билетов. Если разделить 15 на 60, получим рост на 25% при обратном сравнении.'),
        takeaway('Выручка в оба дня составила 30 000 ₽. За каждый билет в воскресенье платили больше.')
      ],
      next:['В понедельник продали 48 билетов, а во вторник — 60. На сколько процентов выросли продажи в штуках?','%','25',
      ['С какого дня начинается сравнение?','Найди прирост в билетах.','Раздели прирост на понедельничные продажи и умножь на 100%.'],
      'За базу берём 48. Прирост равен 12 билетам, это четверть от 48, то есть 25%.']},
    {title:'Выручка мастерской',type:'Все верные ответы',minutes:3,
      intro:'В ноябре мастерская продала 100 одинаковых значков по 80 рублей за штуку. В декабре цену подняли на четверть, а количество проданных значков снизилось на пятую часть. Данных о затратах нет.',
      ask:'Какие утверждения обязательно верны?',
      options:['В декабре один значок стоил 100 рублей.','Декабрьская выручка выросла на 5%.','В декабре продали 80 значков.','Прибыль в декабре осталась прежней.'],
      answer:[0,2],risk:'полноту набора ответов',correct:'Цена — 100 ₽. Продано 80 значков.',
      solution:()=>[
        line(1,'Восстанавливаем цену',formula(num('P','1'),' = 80 × (1 + ',frac('1','4'),') = 100 ₽'),
        'Четверть от ноябрьских 80 ₽ равна 20 ₽. Прибавляем её к прежней цене. Индекс 1 обозначает декабрь.'),
        line(2,'Находим объём продаж',formula(num('Q','1'),' = 100 × (1 − ',frac('1','5'),') = 80 шт.'),
        'Продажи упали на пятую часть. Из каждых пяти значков теперь продают четыре.'),
        line(3,'Сравниваем выручку',
          div('mw-pair',div('',e('span','','Ноябрь'),strong('80 × 100 = 8 000 ₽')),div('',e('span','','Декабрь'),strong('100 × 80 = 8 000 ₽'))),
          'Выручка равна цене, умноженной на количество. Рост цены на 25% и падение объёма на 20% дают множитель 1,25 × 0,8 = 1.'),
        line(4,'Можно ли судить о прибыли?',formula('Прибыль = выручка − затраты'),
        'Даже при равной выручке затраты могли измениться. Например, если они выросли на 500 ₽, прибыль упала на те же 500 ₽.')
      ],
      next:['Цена футболки выросла на 20%, а количество продаж снизилось на четверть. Как изменилась выручка в процентах? Снижение запиши со знаком минус.','%','-10',
        ['Как связаны цена, количество и выручка?','Вырази новую цену и количество в долях от прежних.','Перемножь 1,2 и 0,75. Сравни результат с единицей.'],
        'От прежней выручки осталось 1,2 × 0,75 = 0,9. Это 90% прежней выручки, изменение равно −10%.']},
    {title:'Бюджет фестиваля',type:'Краткий ответ',minutes:2,
      intro:'На аренду зала и печать афиш выделили 24 тысячи рублей. Аренда обошлась в 16 500 рублей, печать — в 3 000 рублей.',
      ask:'Сколько тысяч рублей осталось?',unit:'тыс. ₽',risk:'единицы измерения',correct:'Осталось 4,5 тыс. ₽.',
      solution:()=>[
        line(1,'Приводим суммы к рублям',formula('24 × 1 000 = 24 000 ₽'),'Бюджет указан в тысячах, а расходы даны в рублях.'),
        line(2,'Вычитаем обе статьи расходов',formula('24 000 − 16 500 − 3 000 = 4 500 ₽'),'Обратная проверка даёт 4 500 + 16 500 + 3 000 = 24 000 ₽.'),
        line(3,'Возвращаемся к вопросу',formula(frac('4 500','1 000'),' = 4,5 тыс. ₽'),'В каждой тысяче 1 000 рублей. В поле с подписью «тыс. ₽» нужно ввести 4,5.'),
        takeaway('Число 4 500 в этом поле означало бы четыре с половиной миллиона рублей.')
      ],
      next:['На поездку собрали 18,5 тыс. ₽. За автобус заплатили 12 750 ₽, за билеты — 3 500 ₽. Сколько тысяч рублей осталось?','тыс. ₽','2.25',
        ['В чём дан бюджет?','Приведи все три числа к рублям.','Из 18 500 вычти оба расхода. Раздели остаток на тысячу.'],
        'После расходов осталось 18 500 − 12 750 − 3 500 = 2 250 ₽, или 2,25 тыс. ₽.']},
    {title:'Наборы для финалистов',type:'Письменное решение',minutes:5,correct:'25 наборов. Останутся 3 ручки и 2 блокнота.',
      intro:'Для награждения приготовили 53 ручки и 77 блокнотов. В каждый набор кладут ровно две ручки и три блокнота.',
      ask:'Сколько полных наборов можно собрать? Докажи, что больше собрать нельзя, и укажи оба остатка.',
      solution:()=>[
        line(1,'Задаём число наборов',formula('2n ≤ 53','　','3n ≤ 77'),
          'Пусть n — целое неотрицательное число наборов. На каждый уходят две ручки и три блокнота. Оба ограничения должны выполняться одновременно.'),
        line(2,'Ищем верхнюю границу',
          div('mw-pair',div('',e('span','','По ручкам'),strong('53 = 2 × 26 + 1')),div('',e('span','','По блокнотам'),strong('77 = 3 × 25 + 2'))),
          'Ручек хватит на 26 наборов, блокнотов — на 25. Для 26 понадобятся 78 блокнотов. Одного не хватает, поэтому 26 и больше невозможны.'),
        line(3,'Доказываем достижимость',formula('53 − 2 × 25 = 3'), 'Уходят 50 ручек и 75 блокнотов. Остаток блокнотов равен 77 − 3 × 25 = 2. Оба остатка неотрицательны.'),
        takeaway(strong('Образец чистовика. '),'Пусть n — число полных наборов. Тогда 2n ≤ 53 и 3n ≤ 77. Из второго ограничения n ≤ 25, поскольку n целое. Для 25 наборов нужны 50 ручек и 75 блокнотов, запасов хватает. Максимум — 25 наборов. Остаются 3 ручки и 2 блокнота.')
      ],
      next:['Для каждого участника нужны три карандаша и две тетради. Есть 68 карандашей и 55 тетрадей. Сколько участников можно обеспечить полным комплектом?','чел.','22',
        ['Какой запас закончится раньше?','Запиши два ограничения на число участников.','Раздели 68 на 3 и 55 на 2. Выбери меньшую целую часть.'],
        'Для 23 человек нужны 69 карандашей. Для 22 нужны 66 карандашей и 44 тетради. Остаются два карандаша и 11 тетрадей.']}
  ];

  const prompts=['Учёл оба ограничения.','Обосновал невозможность 26 наборов.','Показал достижимость 25 и нашёл оба остатка.'];
  function Follow({data,state,save}) {
    const [ask,unit,key,hints,why]=data;
    const {draft='',checked=false,hint=0}=state||{};
    const valid=decimal(draft);
    const ok=value(draft)===Number(key);
    const answer=key.replace('-', '−').replace('.', ',')+(unit==='%'?'':' ')+unit;
    const result=useRef(null), pending=useRef(false);
    const submit=()=>{
      if(checked||!valid||pending.current)return;
      pending.current=true;
      save({draft,checked:true,hint});
      feedback(ok?'success':'error');
    };
    useEffect(()=>{
      if(!checked||!pending.current)return;
      pending.current=false;
      const frame=requestAnimationFrame(()=>{
        const box=result.current;
        if(!box)return;
        const r=box.getBoundingClientRect();
        if(r.bottom>window.innerHeight-108||r.top<75)
          box.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      });
      return ()=>cancelAnimationFrame(frame);
    },[checked]);
    return div('mw-follow',chip('Проверь себя'),p(ask),
       numberInput(draft,v=>save({draft:v,hint}),unit,'Ответ на дополнительную задачу',submit,checked),
       !checked&&hint>0&&div('mw-clues',...hints.slice(0,hint).map((text,i)=>p(strong((i+1)+'. '),text))),
       !checked?div('mw-actions',
          hint<3&&button('Подсказка '+(hint+1)+' из 3',()=>save({draft,hint:hint+1}),'ghost'),
          button('Проверить',submit,'primary',{disabled:!valid})):
       h(React.Fragment,null,
         h('div',{ref:result,className:'feedback '+(ok?'ok':'bad'),role:'status','aria-atomic':'true'},
            h(Verdict,{ok}),
            p(ok?'Ответ  ':'Правильный ответ  ',e('b','mono mw-value',answer)),
            e('p','why',why)),
         !ok&&div('mw-actions',button('Попробовать ещё раз',()=>save({draft:'',hint:0}),'soft'))));
  }

  function numberInput(draft,setDraft,unit,label,onEnter,disabled=false) {
    return div('',h('label',{className:'mw-input'},
      h(NumberEntry,{editable:true,value:draft,placeholder:unit==='%'?'Число со знаком':'Введи число',ariaLabel:label,
       onChange:setDraft,onEnter,disabled}),strong(unit)),
       draft.trim()&&!decimal(draft)&&p('Введи только число. Дробную часть отдели запятой или точкой.'));
  }
  function newRun(){
    return {start:Date.now(),answers:[[],[],'',''],orders:[shuffled(qs[0].options),shuffled(qs[1].options)],marks:[false,false,false],practice:{}};
  }
  function Timer({start}){
    const [now,tick]=useState(Date.now);
    useEffect(()=>{const id=setInterval(()=>tick(Date.now()),500);return ()=>clearInterval(id)},[start]);
    const sec=Math.max(0,720-Math.floor((now-start)/1000));
    return e('span','mw-clock',sec?[Math.floor(sec/60),sec%60].map(n=>String(n).padStart(2,'0')).join(':'):'Время вышло · можно продолжать');
  }
  const score=answers=>[0,1,2].map(i=>i===2?value(answers[2])===4.5:
     answers[i].length===qs[i].answer.length&&qs[i].answer.every(x=>answers[i].includes(x)));
  const answered=a=>Array.isArray(a)?a.length>0:!!a.trim();
  function renderChoices(i,q,run,change,review) {
    const a=run.answers[i];
    return h('div',{role:i?'group':'radiogroup','aria-label':q.type,className:'mw-options'},
      ...run.orders[i].map((id,j)=>{
        const on=a.includes(id), correct=q.answer.includes(id);
        const status=review?(correct?'good':on?'bad':''):(on?'on':'');
        const toggle=()=>change(i,i?(on?a.filter(v=>v!==id):[...a,id]):[id]);
        return h('label',{key:id,className:'mw-option '+status},
          h('input',{name:'mswarm-'+i,type:i?'checkbox':'radio',checked:on,disabled:review,onChange:toggle}),
          e('span','mw-letter','АБВГ'[j]+'.'),e('span','',q.options[id]),
          review&&correct?e('span','mw-ok','Верно'):null);
      }));
  }
  const plan=()=>fold('Как разобрать Д0 за два часа',
      p(strong('15 мин. '),'Раздели ошибки на незнакомые темы, модель, расчёт, чтение условия и оформление.'),
      p(strong('25 мин. '),'Возьми одну ошибку по изученной теме. Найди первый неверный шаг и разбери его на другом примере.'),
      p(strong('35 мин. '),'Реши две новые задачи с тем же методом, в одной выведи модель из текста.'),
      p(strong('30 мин. '),'Перепиши один письменный пункт без образца. Сверь каждую строку с критериями.'),
      p(strong('15 мин. '),'Проверь метод на новом условии. Запиши, что повторить завтра.'));
  function startCard(start,again) {
    return div('card mw-box mw-entry',
      div('mw-head',chip('Перед Д0'),e('span','mw-caption','4 задания · 12 минут')),
      e('h3','','Разминка перед диагностикой'),
      p('Один вариант, несколько ответов, число и решение на бумаге. Разберёшь каждый формат на отдельном примере.'),
      div('mw-actions',button(again?'Продолжить разминку':'Начать разминку',start,'primary'),e('span','mw-caption','Таймер Д0 не запустится.')),
      p('Можешь пропустить разминку и сразу перейти к условиям Д0 ниже.'));
  }
  return function Warmup({children}) {
    const [run,setRun]=useState(null), [at,setAt]=useState(0), [mode,setMode]=useState('intro');
    const anchor=useRef(null), scroll=useRef(false);
    useEffect(()=>{
      if(scroll.current && anchor.current){
        anchor.current.focus({preventScroll:true});
        anchor.current.scrollIntoView({block:'start',behavior:'instant'});scroll.current=false;
      }
    },[mode,at]);
    const go=(m,n)=>{scroll.current=true;setAt(n);setMode(m)};
    const open=()=>{if(!run)setRun(newRun());go('test',run?at:0)};
    const edit=(idx,a)=>setRun(prev=>({...prev,answers:prev.answers.map((v,j)=>idx===j?a:v)}));
    const review=mode==='review', exam=mode==='test', active=review||exam;
    const q=qs[at], a=run?.answers[at], correct=run?score(run.answers):[];
    const invalid=at===2&&answered(a)&&!decimal(a);
    const summary=mode==='result';
    const wrap=body=>h('section',{className:'ms-warm'+(mode==='intro'||mode==='ready'?'':' mw-in-progress'),tabIndex:-1,ref:anchor,'aria-label':'Разминка перед Д0'},h('style',null,css),body);
    if(mode==='intro'||mode==='ready'){
      return div('stack-lg',wrap(mode==='intro'?startCard(open,!!run):div('card mw-box',
        div('mw-head',chip('Разминка завершена'),button('К разборам',()=>go('result',0))),
        p('Если есть 180 минут без перерывов, прочти условия ниже и нажми «Начать 180 минут». Сохрани файл результата и чистовики.'))),children);
    }
    function written(){
      return div('mw-written',strong('Сверь с тем, что написал до разбора.'),
        ...prompts.map((t,i)=>h('label',{key:i,className:'mw-check'},
          h('input',{type:'checkbox',checked:run.marks[i],onChange:()=>setRun(prev=>({...prev,marks:prev.marks.map((v,k)=>k===i?!v:v)}))}),e('span','',t))),
        p('В чистовике есть '+run.marks.filter(Boolean).length+' из 3 элементов. Это самопроверка.'));
    }
    if(summary){
      const missed=qs.slice(0,3).filter((_,i)=>!correct[i]).map(q=>q.risk);
      return wrap(div('card mw-box',
        div('mw-head',chip('Самопроверка'),e('span','mw-caption','Разминка · Д0 ещё не началась')),
        e('h3','','Короткие задания · '+correct.filter(Boolean).length+' из 3'),
        p(missed.length?'Проверь '+missed.join(', ')+'. Затем сверь чистовик с образцом.':'Все три ответа верны. Проверь, доказал ли ты максимум в письменном решении.'),
        div('mw-results',...qs.map((v,i)=>h('button',{key:i,type:'button',onClick:()=>go('review',i)},
          e('span','mw-number',i+1),strong(v.title),e('span','mw-caption',i===3?'Чистовик · '+run.marks.filter(Boolean).length+'/3':correct[i]?'Верно':answered(run.answers[i])?'Ошибка':'Пропуск'),e('span','','→')))),
        p('Выбери задание, чтобы открыть разбор и закрепить метод. Результат разминки не входит в балл Д0.'),
        plan(),div('mw-actions',button('К условиям Д0',()=>go('ready',0),'primary'),button('Ещё раз',()=>{setRun(newRun());go('test',0)}))));
    }
    const nav=div('mw-track',...qs.map((item,j)=>h('button',{key:j,type:'button',className:j===at?'current':answered(run.answers[j])?'filled':'',
      'aria-label':'Задание '+(j+1)+' · '+item.type,'aria-current':j===at?'step':undefined,
      onClick:()=>go(mode,j)},'0'+(j+1))));
    const prompt=div('mw-problem',p(q.intro),strong(q.ask));
    const yourAnswer=at<2?renderChoices(at,q,run,edit,true):p(strong(at===2?'Твой ответ. ':'Твоя запись. '),a.trim()|| (at===3?'Сверь решение на бумаге.':'Пропуск'));
    const field=()=>at<2?renderChoices(at,q,run,edit,false):at===2?numberInput(a,v=>edit(at,v),q.unit,'Краткий ответ'):
        h('textarea',{placeholder:'Если решаешь на бумаге, оставь поле пустым.',rows:4,value:a,'aria-label':'Письменное решение',onChange:evt=>edit(3,evt.target.value)});
    const header=div('mw-head',div('mw-meta',chip(review?'Разобранный пример':'Разминка · '+(at+1)+' из 4'),
      e('span','mw-caption',review?'МирСтади · задание '+(at+1):q.type+' · '+q.minutes+' мин')),
      exam?h(Timer,{start:run.start}):button('Все результаты',()=>go('result',0)));
    if(active)return wrap(div('card mw-box '+(review?'mw-review':'mw-test'),header,
      exam&&nav,e('h3','',q.title),
      exam?prompt:div('mw-statement',prompt),
      exam?div('mw-field',field(),
        e('span','mw-caption',[
          'Выбери один вариант. Ответ можно изменить до сдачи.',
          'Засчитывается только полный набор верных утверждений.',
          'Можно использовать запятую или точку.',
          'Подойдёт любой обоснованный способ решения.'
        ][at]))
      :h('div',{className:'mw-explain',key:at},
        div('mw-answer',e('span','',h(Check,{size:16,'aria-hidden':true}),'Правильный ответ'),strong(q.correct)),
        fold(at===3?'Моя запись':!answered(a)?'Пропуск · сверить ответ':correct[at]?'Верно · мой ответ':'Ошибка · сверить ответ',yourAnswer),
        ...q.solution(),at===3&&written(),h(Follow,{key:at,data:q.next,state:run.practice[at],save:v=>setRun(old=>({...old,practice:{...old.practice,[at]:v}}))})),
      div('mw-actions',at>0&&button('Назад',()=>go(mode,at-1)),
        exam&&at<2&&a.length>0?button('Снять выбор',()=>edit(at,[]),'ghost'):null,
        at<3?button(review?'Следующий разбор':answered(a)?'Дальше':'Пропустить',()=>go(mode,at+1),'primary',{disabled:exam&&invalid}):
        button(review?'Все результаты':'К сдаче',()=>go(review?'result':'confirm',0),'primary')),
      exam&&div('mw-foot',e('span','mw-caption','Через 12 минут автосдачи нет. Ответы хранятся до выхода из темы или перезагрузки.'),
        button('К условиям Д0',()=>go('intro',at),'ghost'))));
    const bad=answered(run.answers[2])&&!decimal(run.answers[2]);
    return wrap(div('card mw-box',div('mw-head',chip('Перед сдачей'),h(Timer,{start:run.start})),
      e('h3','','Открыть разборы?'),p('В коротких заданиях заполнено '+run.answers.slice(0,3).filter(answered).length+' из 3. Письменное решение проверь сам по образцу. После сдачи ответы изменить нельзя.'),
      bad&&p('В третьем задании введи число или оставь поле пустым.'),
      div('mw-actions',button('Вернуться',()=>go('test',bad?2:3)),button('Сдать разминку',()=>go('result',0),'primary',{disabled:bad}))));
  }
}

const css=`
.ms-warm {--mw-ink:color-mix(in srgb,var(--teal) 75%,var(--text));--mw-tint:color-mix(in srgb,var(--teal) 8%,var(--surface));--mw-sub:color-mix(in srgb,var(--text-muted) 77%,var(--text));--mw-line:color-mix(in srgb,var(--teal) 31%,var(--border));min-width:0;scroll-margin-block-start:68px;outline:none}
.ms-warm .mw-review {--mw-ink:color-mix(in srgb,var(--violet) 78%,var(--text));--mw-tint:color-mix(in srgb,var(--violet) 7%,var(--surface));--mw-line:color-mix(in srgb,var(--violet) 32%,var(--border))}
.ms-warm .mw-box{display:flex;flex-direction:column;gap:17px;padding:clamp(18px,3vw,26px);border:1px solid var(--mw-line);background:linear-gradient(179deg,var(--mw-tint),var(--surface) 170px);border-radius:22px;line-height:1.55;font:400 16px/1.56 var(--font);color:var(--text);min-width:0;box-shadow:var(--card-shadow);overflow-wrap:anywhere}
.ms-warm .mw-box *{min-width:0;box-sizing:border-box}
.ms-warm .mw-box h3{margin:0;color:var(--text);font:730 clamp(21px,3vw,26px)/1.21 var(--font);letter-spacing:-.03em}
.ms-warm .mw-box p{font:inherit;margin:0;color:inherit;white-space:pre-wrap}
.ms-warm strong{font-weight:660}
.ms-warm .mw-head,.ms-warm .mw-actions,.ms-warm .mw-foot,.ms-warm .mw-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px}
.ms-warm .mw-meta,.ms-warm .mw-actions{justify-content:flex-start}
.ms-warm .mw-foot{padding-top:12px;border-top:1px solid var(--border)}
.ms-warm .mw-foot>span{flex:1 1 270px}
.ms-warm .mw-caption{font:480 14px/1.45 var(--font);color:var(--mw-sub)}
.ms-warm .mw-chip,.ms-warm .mw-number,.ms-warm .mw-letter,.ms-warm .mw-clock,.ms-warm .mw-track button{font:600 13px/1.24 var(--mono);letter-spacing:.03em}
.ms-warm .mw-chip{display:inline-flex;align-self:flex-start;border-radius:8px;color:var(--mw-ink);padding:6px 9px;border:1px solid var(--mw-line);background:var(--mw-tint);font-size:12px;letter-spacing:.065em;text-transform:uppercase}
.ms-warm .mw-clock{font-size:15px;color:var(--mw-ink);font-variant-numeric:tabular-nums}
.ms-warm .mw-track{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ms-warm .mw-track button{padding:10px 0;color:var(--mw-sub);background:transparent;border:0;border-bottom:3px solid var(--border);border-radius:8px 8px 0 0;cursor:pointer}
.ms-warm .mw-track .filled{border-bottom-color:var(--mw-line)}
.ms-warm .mw-track .current{border-bottom-color:var(--mw-ink);color:var(--mw-ink);background:var(--mw-tint)}
.ms-warm .mw-field,.ms-warm .mw-options,.ms-warm .mw-results,.ms-warm .mw-problem,.ms-warm .mw-body,.ms-warm .mw-pair>div,.ms-warm .mw-follow,.ms-warm .mw-written,.ms-warm .mw-explain{display:flex;flex-direction:column;gap:10px}
.ms-warm .mw-explain{gap:20px}
.ms-warm .mw-option,.ms-warm .mw-results>button,.ms-warm .mw-check,.ms-warm .mw-input{display:flex;align-items:center;gap:10px;padding:13px 15px;border:1px solid var(--border);border-radius:14px;background:var(--surface-2);color:var(--text);font:inherit;cursor:pointer;text-align:left;transition:background .15s,border-color .15s}
.ms-warm .mw-option span:nth-child(3),.ms-warm .mw-results strong{flex:1}
.ms-warm .mw-letter{color:var(--mw-sub);font-size:15px}
.ms-warm .mw-option.on,.ms-warm .mw-option.good,.ms-warm .mw-option:focus-within,.ms-warm .mw-input:focus-within,.ms-warm .mw-results button:hover,.ms-warm .mw-option:hover{border-color:var(--mw-ink);background:var(--mw-tint)}
.ms-warm .mw-option.bad{border-color:var(--rust)}
.ms-warm .mw-option input,.ms-warm .mw-check input{flex:0 0 auto;appearance:auto;width:19px;height:19px;margin:0;accent-color:var(--teal);cursor:pointer}
.ms-warm .mw-check{background:transparent}
.ms-warm .mw-ok,.ms-warm .mw-input strong{font-size:14px;color:color-mix(in srgb,var(--teal) 75%,var(--text))}
.ms-warm .mw-input input,.ms-warm .mw-box textarea{flex:1;outline:none;border:none;background:transparent;color:var(--text);font:inherit;padding:0;width:100%}
.ms-warm .mw-box textarea{padding:14px;min-height:110px;border:1px solid var(--border);border-radius:14px;resize:vertical;background:var(--surface-2)}
.ms-warm .mw-box textarea:focus,.ms-warm .mw-box button:focus-visible,.ms-warm .mw-box summary:focus-visible{outline:2px solid var(--mw-ink);outline-offset:2px}
.ms-warm .mw-box .btn{min-height:42px;white-space:normal;height:auto;padding:10px 17px;font-size:15px}
.ms-warm .mw-box .btn:disabled{opacity:.55}
.ms-warm .mw-box .btn-ghost{padding-inline:6px;color:var(--mw-sub)}
.ms-warm .mw-test .mw-actions .btn-primary,.ms-warm .mw-review .mw-actions .btn-primary{margin-left:auto}
.ms-warm .mw-more{font:inherit;color:var(--text);border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:11px 0}
.ms-warm .mw-more summary{cursor:pointer;color:var(--mw-ink);font:600 15px/1.5 var(--font)}
.ms-warm .mw-more[open]>*:not(summary){margin-top:10px}
.ms-warm .mw-step{display:flex;gap:12px;align-items:flex-start}
.ms-warm .mw-number{display:inline-flex;align-items:center;justify-content:center;flex:0 0 26px;height:26px;border-radius:50%;background:var(--mw-tint);color:var(--mw-ink);border:1px solid var(--mw-line)}
.ms-warm .mw-body{flex:1;gap:7px}
.ms-warm .mw-body p{color:var(--mw-sub)}
.ms-warm .mw-eq{line-height:1.6;font-size:18px;font-variant-numeric:tabular-nums;letter-spacing:.005em;overflow-wrap:normal}
.ms-warm .mw-var{white-space:nowrap;line-height:1.6}
.ms-warm .mw-var i{font:italic 1.15em Georgia,serif}
.ms-warm .mw-var sub{position:static;vertical-align:sub;font-size:.73em;line-height:1}
.ms-warm .mw-frac{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;font-size:.92em;line-height:1.22;margin:3px}
.ms-warm .mw-frac span{padding:2px 4px}
.ms-warm .mw-frac span:first-child{border-bottom:1.3px solid currentColor}
.ms-warm .mw-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.ms-warm .mw-pair>div{border-radius:14px;background:var(--mw-tint);gap:3px;padding:10px 13px}
.ms-warm .mw-pair>div span{color:var(--mw-ink);font-size:14px}
.ms-warm .mw-take{padding:14px 16px;background:color-mix(in srgb,var(--teal) 8%,var(--surface));border-left:3px solid var(--teal);border-radius:4px 14px 14px 4px}
.ms-warm .mw-review .mw-option.good,.ms-warm .mw-review .mw-option.bad{cursor:default}
.ms-warm .mw-review .mw-option.good{background:var(--sage-soft);border-color:var(--sage)}
.ms-warm .mw-review .mw-option.bad{background:var(--rust-soft);border-color:var(--rust)}
.ms-warm .mw-option.good .mw-ok{color:var(--sage)}
.ms-warm .mw-answer{padding:14px 17px;border-radius:16px;background:var(--sage-soft);display:flex;flex-direction:column;gap:4px}
.ms-warm .mw-answer span,.ms-warm .mw-follow .feedback.ok .verdict{color:color-mix(in srgb,var(--sage) 85%,var(--text))}
.ms-warm .mw-answer span{font:650 13px/1.35 var(--font);display:flex;align-items:center;gap:6px}
.ms-warm .mw-answer strong{font:700 18px/1.45 var(--font);color:color-mix(in srgb,var(--sage) 63%,var(--text));font-variant-numeric:tabular-nums}
.ms-warm .mw-follow .feedback.bad .verdict{color:color-mix(in srgb,var(--rust) 85%,var(--text))}
.ms-warm .mw-follow .feedback{scroll-margin-block:110px}
.ms-warm .mw-follow .feedback p{font-size:15px;line-height:1.55}
.ms-warm .mw-value{white-space:nowrap;display:inline-block}
.ms-warm .mw-clues{font-size:15px;color:var(--mw-sub)}
.ms-warm .mw-clues p+p{margin-top:5px}
.ms-warm .mw-follow .mw-input:has(input:disabled){cursor:default}
.ms-warm .mw-follow .mw-input input:disabled{opacity:1;color:var(--text);-webkit-text-fill-color:var(--text)}
@media(prefers-reduced-motion:reduce){.ms-warm .mw-follow .feedback{animation:none}}
.ms-warm .mw-follow{padding-top:18px;border-top:1px solid var(--border)}
@media(max-width:540px){
.ms-warm .mw-box{gap:14px;padding:16px;border-radius:17px}
.ms-warm .mw-head,.ms-warm .mw-actions,.ms-warm .mw-meta{gap:8px}
.ms-warm .mw-meta{display:contents}
.ms-warm .mw-meta .mw-caption{width:100%;order:3}
.ms-warm .mw-box .btn{font-size:14px;padding:10px 13px}
.ms-warm .mw-option,.ms-warm .mw-results>button,.ms-warm .mw-check{padding:12px 10px;gap:7px}
.ms-warm .mw-results>button{display:grid;grid-template-columns:26px 1fr auto}
.ms-warm .mw-results .mw-caption{grid-column:2}
.ms-warm .mw-results>button>span:last-child{grid-row:1/3;grid-column:3}
.ms-warm .mw-step{gap:8px}
.ms-warm .mw-body .mw-eq{font-size:16px}
.ms-warm .mw-box .mw-letter{font-size:14px}
.ms-warm .mw-review .mw-option{flex-wrap:wrap}
.ms-warm .mw-review .mw-option span:nth-child(3){flex:1 1 66%}
.ms-warm .mw-results strong{font-size:15px}
.ms-warm .mw-review .mw-ok{margin-left:auto}
}
`;
