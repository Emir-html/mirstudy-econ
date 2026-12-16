// МирСтади · общая навигация. Режимы используют прежние адреса и родные экраны.
export function createNavigation(React, Link, useNavigate, useLock, showLock, feedback, Help, Lock) {
  const {createElement: h, useRef} = React;
  const paths = {
    home: 'M3.3 10.1 10.2 4a2.7 2.7 0 0 1 3.6 0l6.9 6.1c.6.5.9 1.3.8 2.1l-.5 6.6a2.5 2.5 0 0 1-2.5 2.3H15v-5a3 3 0 0 0-6 0v5H5.5A2.5 2.5 0 0 1 3 18.8l-.5-6.6c-.1-.8.2-1.6.8-2.1Z',
    topics: 'M12 6.1C9.4 4.2 6.6 3.7 3.7 4a1.5 1.5 0 0 0-1.4 1.5v12a1.4 1.4 0 0 0 1.6 1.4c3.1-.3 5.7.3 8.1 2 2.4-1.7 5-2.3 8.1-2a1.4 1.4 0 0 0 1.6-1.4v-12A1.5 1.5 0 0 0 20.3 4C17.4 3.7 14.6 4.2 12 6.1Zm0 0v14.8',
    profile: 'M16.4 7.1a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 14c-4.9 0-8.1 2.8-8.1 5.4 0 1.4 1.3 1.9 2.7 1.9h10.8c1.4 0 2.7-.5 2.7-1.9 0-2.6-3.2-5.4-8.1-5.4Z',
    practice: 'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 6-6m0 0 .4-2.4 2.8-1-.3 2.9L18 6Z',
    cards: 'M3.3 15.7 2 7.8a2.6 2.6 0 0 1 2.2-3l11-1.9a2.6 2.6 0 0 1 2.9 1.9M9 8.3l10 .9a2.8 2.8 0 0 1 2.6 3l-.6 6.5a2.8 2.8 0 0 1-3 2.5l-10-.9a2.8 2.8 0 0 1-2.6-3l.6-6.5a2.8 2.8 0 0 1 3-2.5Z',
    intensive: 'M14 2.4 4.5 13.1a.65.65 0 0 0 .5 1.1h5.8l-1.4 7.1a.45.45 0 0 0 .8.4L19.6 11a.7.7 0 0 0-.5-1.2h-5.8l1.5-7a.45.45 0 0 0-.8-.4Z',
    down: 'm6 9 6 6 6-6'
  };
  function Icon({name, size=21, strokeWidth=1.85}) {
    return h('svg', {width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',
      strokeWidth,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:false},
      h('path',{d:paths[name]}));
  }
  const main=[
    ['home','Главная','/app'], ['topics','Темы','/app/topics'], ['profile','Профиль','/app/profile']
  ];
  const modes=[
    ['practice','Задания','/app/tests'], ['cards','Карточки','/app/cards'], ['intensive','Интенсив','/app/intensive']
  ];
  const sections={tests:0,re:0,part2:0,cheatsheets:0,cards:1,boosters:1,intensive:2};
  const sidebarIcons=Object.fromEntries([...main,...modes].map(([name])=>[name,props=>h(Icon,{...props,name})]));
  function firstOpen(locked) {
    return modes.find(([key])=>!locked[key]) || modes[0];
  }
  function sidebar(items, locked) {
    return [
      {...items[0],icon:sidebarIcons.home}, {...items[1],icon:sidebarIcons.topics},
      {to:firstOpen(locked)[2],label:'Практика',icon:sidebarIcons.practice,match:Object.keys(sections).map(k=>'/app/'+k)},
      {...items[items.length-1],icon:sidebarIcons.profile}
    ];
  }
  function check(locked, key, event) {
    if (locked && locked[key]) {
      event?.preventDefault();
      showLock(key);
      return false;
    }
    feedback('select');
    return true;
  }
  // Нативный переход по ссылке для клика и клавиатуры. Во время перетаскивания
  // движется только линза. Смена адреса происходит один раз при отпускании.
  function Switch({items, active, dock=false, locked}) {
    const navigate=useNavigate(), drag=useRef(null), ignore=useRef(0);
    function reset(){
      const d=drag.current;if(!d)return;
      if(d.frame)cancelAnimationFrame(d.frame);
      d.lens?.style.removeProperty('--drag');
      d.bar.classList.remove('is-tracking');
      delete d.bar.dataset.preview;
      drag.current=null;
    }
    React.useEffect(()=>{
      window.addEventListener('blur',reset);window.addEventListener('pagehide',reset);
      document.addEventListener('visibilitychange',reset);
      return ()=>{reset();window.removeEventListener('blur',reset);window.removeEventListener('pagehide',reset);document.removeEventListener('visibilitychange',reset)}
    },[active]);
    function start(e) {
      if (!e.isPrimary || e.button!==0) return;
      ignore.current=0;
      reset();drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,bar:e.currentTarget};
    }
    function move(e) {
      const d=drag.current, bar=e.currentTarget;
      if (!d || d.id!==e.pointerId) return;
      if (!d.rect) {
        const dx=Math.abs(e.clientX-d.x),dy=Math.abs(e.clientY-d.y);
        if (dy>dx && dy>7) {drag.current=null;return}
        if (dx<7) return;
        d.rect=(dock?bar.querySelector('.mg-primary'):bar).getBoundingClientRect();
        // Центр зазора разделяет зоны захвата двух островков.
        d.split=dock?(d.rect.right+bar.querySelector('.mg-profile').getBoundingClientRect().left)/2:Infinity;
        try{bar.setPointerCapture?.(d.id)}catch{reset();return}
        d.lens=bar.querySelector('.mg-lens');
        bar.classList.add('is-tracking');
      }
      const pos=Math.min(2,Math.max(0,3*(e.clientX-d.rect.left)/d.rect.width-.5));
      d.index=e.clientX>=d.split?3:Math.round(pos);
      d.pos=pos;
      if(!d.frame)d.frame=requestAnimationFrame(()=>{
        d.frame=0;if(drag.current!==d)return;
        d.lens?.style.setProperty('--drag',d.pos);
        if(bar.dataset.preview!==String(d.index))bar.dataset.preview=d.index
      });
    }
    function finish(e,cancel=false) {
      const d=drag.current, bar=e.currentTarget;
      if (!d || d.id!==e.pointerId) return;
      reset();
      if(!d.rect||cancel||d.index==null)return;
      ignore.current=performance.now()+450;
      const [key,,to]=items[d.index];
      if (d.index!==active && check(locked,key)) navigate(to);
    }
    const lens=h('span',{className:'mg-track','aria-hidden':true},h('span',{className:'mg-lens'}));
    const links=items.map(([key,label,to],i)=>{
      const isLocked=!!locked?.[key], selected=i===active;
      return h(Link,{key,to,draggable:false,'data-slot':i,
        className:'mg-item'+(key==='profile'?' mg-profile':'')+(selected?' is-on':''),
        'aria-current':selected?'location':undefined,
        onClick:e=>{
          if (e.detail && performance.now()<ignore.current) {e.preventDefault();return}
          check(locked,key,e);
        }},
        isLocked?h(Lock,{size:16,'aria-label':'Откроется позже'}):h(Icon,{name:dock && i===2?'practice':key,size:dock?17:18,strokeWidth:dock?2:1.85}),
        h('span',null,label));
    });
    return h('nav',{className:dock?'bottomnav mg-bar mg-dock':'mg-bar mg-modes',
      'aria-label':dock?'Нижнее меню':'Режим практики',style:{'--slot':Math.min(2,active)},
      'data-current':active,
      onPointerDown:start,onPointerMove:move,onPointerUp:finish,
      onPointerCancel:e=>finish(e,true),onLostPointerCapture:e=>{if (e.target===e.currentTarget) finish(e,true)}},
      dock?h('div',{className:'mg-primary'},lens,links.slice(0,3)):lens,
      dock?links[3]:links);
  }
  function Bottom({path}) {
    const {locked}=useLock();
    const [mode,,to]=firstOpen(locked);
    const active=/^\/app\/profile(?:\/|$)/.test(path)?3:
      /^\/app\/(?:re|tests|part2|cheatsheets|cards|boosters|intensive)(?:\/|$)/.test(path)?2:
      /^\/app\/topics(?:\/|$)/.test(path)?1:0;
    return h(Switch,{items:[main[0],main[1],[mode,'Практика',to],main[2]],active,dock:true,locked});
  }
  function Hub({path,locked}) {
    const slug=path.replace(/\/$/,'').split('/').slice(2).join('/');
    if (!Object.prototype.hasOwnProperty.call(sections,slug)) return null;
    return h('section',{className:'page wide mg-hub','aria-label':'Практика'},
      h('div',{className:'page-head'},h('div',{className:'titles'},h('h1',null,'Практика')),
         h(Help,{key:slug,k:slug==='re'?'tests':slug==='cheatsheets'?'cheats':slug})),
      h(Switch,{items:modes,active:sections[slug],locked}));
  }
  function Sub({tabs,active,mode,onMode}) {
    const titles={cards:'Повторение',boosters:'Бустеры · ошибки'};
    const opts={topics:'Тесты по темам',variant:'Пробный 1 тур',t2:'Пробный 2 тур'};
    return h('nav',{className:'mg-sub','aria-label':'Разделы практики'},tabs.map(({id,to,label})=>
      id==='tests' && onMode ? h('label',{key:id,className:'mg-select'},
        opts[mode],h(Icon,{name:'down',size:14,strokeWidth:2.5}),
        h('select',{'aria-label':'Формат тестов',value:mode,onChange:e=>onMode(e.target.value)},
          Object.entries(opts).map(([v,title])=>h('option',{key:v,value:v},title)))) :
      h(Link,{key:id,to,'aria-current':id===active?'page':undefined},titles[id]||label)));
  }

  // Motion stays with the current route. No outgoing copy of the page, timer or task form.
  const playing=new WeakMap(), lowMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const compact=()=>!!document.documentElement.dataset.arLite;
  function play(el,keys,ms,curve='cubic-bezier(.18,.79,.24,1)'){
    if(!el)return;
    const prev=playing.get(el);
    if(prev){prev.cancel();playing.delete(el)}
    if(!el.animate||document.hidden||lowMotion()||document.getElementById('ms-splash'))return;
    try{
      const motion=el.animate(keys,{duration:ms,easing:curve});
      motion.id='ms-silk';
      playing.set(el,motion);
      const stop=()=>{if(playing.get(el)===motion)playing.delete(el)};
      motion.onfinish=motion.oncancel=stop;
      return motion
    }catch{}
  }
  function display(el,direction,level='main',rush=false){
    if(!el||!el.isConnected||lowMotion())return;
    // Keep fixed-position controls anchored. Only move the viewport content itself.
    const short=level!=='main', small=compact()||rush;
    let x=Math.sign(direction)*(short?13:Math.min(26,innerWidth*.051));
    const safe=!small&&direction&&level!=='article'&&CSS.supports('overflow-x','clip')&&!el.querySelector('.overlay,.toc-fab,.tw-panel,.calc-fab,.modal,.tour-pop,.fixed,.shroud');
    if(!safe)return play(el,[{opacity:small?.84:.74},{opacity:1}],small?124:175);
    if(innerWidth>=768&&level==='main')return play(el,[
      {opacity:.67,transform:'translate3d(0,'+Math.sign(x)*11+'px,0)'},
      {opacity:1,transform:'translate3d(0,0,0)'}],262);
    return play(el,[{opacity:.63,transform:'translate3d('+x+'px,0,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],short?226:286)
  }
  const sectionName=p=>p.replace(/^\/app\/?/,'').split('/')[0];
  const which=name=>name==='topics'?1:name==='profile'?3:Object.prototype.hasOwnProperty.call(sections,name)?2:0;
  const positions={re:['home','year','module','mixed','history'],topics:['lesson','notes','tests','cards','review']};
  function useSilk(location){
    const previous=useRef(null);
    const path=location.pathname,search=location.search;
    React.useLayoutEffect(()=>{
      const dom=document.querySelector('.main > .route-fade'),mode=sectionName(path);
      const slug=which(mode),tab=new URLSearchParams(search).get('tab')||positions[mode]?.[0]||'';
      const last=previous.current,current=performance.now();
      previous.current={path,slug,mode,tab,time:current};
      if(!last||!dom||last.path===path&&last.tab===tab)return;
      const rush=current-last.time<94;
      // Changing only a filter, a question or a draft doesn't start a page transition.
      if(path===last.path){
        if(!positions[mode])return;
        const delta=positions[mode].indexOf(tab)-positions[mode].indexOf(last.tab);
        const area=mode==='re'?dom.querySelector('.rh-tabs ~ :last-child'):dom.querySelector('.tab-fade');
        if(delta&&area)display(area,delta,mode==='re'?'panel':'article',rush);
        return
      }
      const mainChanged=last.slug!==slug;
      const direction=mainChanged?slug-last.slug:slug===2?(sections[mode]??0)-(sections[last.mode]??0):0;
      const isLesson=path.startsWith('/app/topics/')||path.startsWith('/app/part2/');
      const hub=document.querySelector('.main > .mg-hub');
      if(hub&&mainChanged)display(hub,direction,'main',rush);
      display(dom,direction,isLesson?'article':mainChanged?'main':'panel',rush)
    },[path,search]);
    React.useLayoutEffect(()=>{
      const nav=document.querySelector('.sidebar .nav');
      if(!nav)return;
      let frame=0;
      function sync(){
        frame=0;
        const a=nav.querySelector('.side-item.active');
        if(!a||!nav.offsetWidth){nav.removeAttribute('data-silk');return}
        nav.style.setProperty('--silk-y',a.offsetTop+'px');
        nav.style.setProperty('--silk-h',a.offsetHeight+'px');
        nav.dataset.silk='on'
      }
      function resize(){if(!frame)frame=requestAnimationFrame(sync)}
      sync();
      const ob=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
      ob?.observe(nav);window.addEventListener('resize',resize,{passive:true});
      return ()=>{ob?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',resize)}
    },[path])
  }
  function glideSections(el,delta){
    const root=el.closest('.split-main');
    const strip=el.closest('.ar-tracks');
    const page=root?.querySelector('.tblocks,.ar-area')||strip?.nextElementSibling;
    if(page&&delta)display(page,delta,'panel')
  }


  return {Bottom,Hub,Sub,sidebar,useSilk,glideSections};
}

// Сводка профиля. Берём счётчики приложения и его локальные даты.
// Временной диапазон влияет только на график, не на накопленные результаты.
export function createOverview(React,Link,formatMinutes,plural) {
  const {createElement:h,useState}=React;
  const weekdays=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
  const dayName=date=>date.toLocaleDateString('ru-RU',{day:'numeric',month:'short'}).replace(/\.$/,'');
  const short=n=>Number(n||0).toLocaleString('ru-RU');
  function duration(seconds){
    if(seconds>0 && seconds<60)return '< 1 мин';
    return formatMinutes(Math.round(seconds/60));
  }
  function Overview({days,topics,solved,accuracy,streak,xp,correct,children}) {
    const [range,setRange]=useState(7);
    const [selected,select]=useState(null);
    const [open,expand]=useState(false);
    const rows=days.slice(-range).map(day=>({...day,seconds:Math.max(0,Number(day.row.t)||0)}));
    const total=rows.reduce((a,b)=>a+b.seconds,0), max=Math.max(1,...rows.map(d=>d.seconds));
    const active=rows.filter(d=>d.seconds>0).length;
    const picked=rows.find(d=>d.day===selected);
    const caption=picked?dayName(picked.date):'За '+range+' дней';
    const number=duration(picked?picked.seconds:total);
    const accuracyLabel=solved?accuracy+'%':'—';
    const dayButton=(d,i)=>{
      const label=dayName(d.date)+', '+duration(d.seconds);
      const mark=range===7?weekdays[d.date.getDay()]:(i%7===0?String(d.date.getDate()):'');
      return h('button',{key:d.day,className:'mp-day'+(d.day===selected?' selected':'')+(i===range-1?' today':''),
        type:'button','aria-label':label,title:label,'aria-pressed':d.day===selected,
        onClick:()=>select(d.day===selected?null:d.day),
        style:{'--height':d.seconds?Math.max(6,100*d.seconds/max)+'%':'0%'}},
        h('span',{className:'mp-rail'},h('i')),h('span',{className:'mp-day-name','aria-hidden':true},mark));
    };
    return h('section',{className:'mp-stats','aria-label':'Статистика занятий'},
      h('div',{className:'mp-panel'},
        h('div',{className:'mp-top'},h('h2',null,'Статистика'),
          h('div',{className:'mp-ranges',role:'group','aria-label':'Период графика'},
            [7,30].map(n=>h('button',{key:n,type:'button','aria-pressed':range===n,
              onClick:()=>{setRange(n);select(null)}},n+' дней')))),
        h('div',{className:'mp-time','aria-live':'polite','aria-atomic':true},
          h('strong',null,number),h('span',null,caption.toLowerCase()),
          picked&&h('button',{type:'button',onClick:()=>select(null)},'К итогу')),
        h('div',{className:'mp-graph'+(range===30?' month':''),'aria-label':'Активное время по дням',role:'group'},rows.map(dayButton)),
        h('div',{className:'mp-caption'},
          h('span',null,active?'Дней с занятиями · '+active+' из '+range:'Пока нет занятий за этот период'),
          h('span',null,'Сегодня · '+duration(rows.at(-1).seconds))),
        h('div',{className:'mp-separator'}),
        h('div',{className:'mp-title'},h('span',null,'За всё время'),h('span',null,short(xp)+' XP')),
        h('div',{className:'mp-totals'},
          h(Link,{to:'/app/topics','aria-label':'Изучено тем · '+topics},h('b',null,short(topics)),h('span',null,'Тем изучено')),
          h(Link,{to:'/app/tests','aria-label':'Заданий с ответом · '+solved},h('b',null,short(solved)),h('span',null,'Заданий')),
          h('div',{title:'По последнему ответу на каждое задание'},h('b',{className:'mp-accuracy'},accuracyLabel),h('span',null,'Точность'))),
        h('div',{className:'mp-foot'},
          h('span',null,h('svg',{width:15,height:15,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.9,strokeLinejoin:'round','aria-hidden':true},
            h('path',{d:'M11 2c1 6-7 8-7 13a8 7 0 0 0 16 0c0-3-1.6-5.8-3.6-7.5.2 2-1 3.6-2 4.1C16 7 14 4 11 2Z'})),
            streak?short(streak)+' '+plural(streak,'день','дня','дней')+' подряд':'Серия · 0 дней'),
          h('span',null,solved?'Верно · '+short(correct)+' из '+short(solved):'Нет ответов')),
        h('button',{className:'mp-toggle',type:'button','aria-expanded':open,'aria-controls':'mp-details',onClick:()=>expand(!open)},
          open?'Свернуть статистику':'Подробная статистика',
          h('svg',{viewBox:'0 0 20 20',width:16,height:16,'aria-hidden':true},h('path',{d:'m5 8 5 5 5-5',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round',fill:'none'})))),
      h('div',{id:'mp-details',hidden:!open},open?children:null));
  }
  return Overview;
}
