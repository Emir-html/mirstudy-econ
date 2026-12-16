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
    ['practice','Практика','/app/tests'], ['cards','Карточки','/app/cards'], ['intensive','Интенсив','/app/intensive']
  ];
  const sections={tests:0,part2:0,cheatsheets:0,cards:1,boosters:1,intensive:2};
  const sidebarIcons=Object.fromEntries([...main,...modes].map(([name])=>[name,props=>h(Icon,{...props,name})]));
  function firstOpen(locked) {
    return modes.find(([key])=>!locked[key]) || modes[0];
  }
  function sidebar(items, locked) {
    return [
      {...items[0],icon:sidebarIcons.home}, {...items[1],icon:sidebarIcons.topics},
      {to:firstOpen(locked)[2],label:'Тренировка',icon:sidebarIcons.practice,match:Object.keys(sections).map(k=>'/app/'+k)},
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
    function start(e) {
      if (!e.isPrimary || e.button!==0) return;
      ignore.current=0;
      drag.current={id:e.pointerId,x:e.clientX,y:e.clientY};
    }
    function move(e) {
      const d=drag.current, bar=e.currentTarget;
      if (!d || d.id!==e.pointerId) return;
      if (!d.rect) {
        const dx=Math.abs(e.clientX-d.x),dy=Math.abs(e.clientY-d.y);
        if (dy>dx && dy>7) {drag.current=null;return}
        if (dx<7) return;
        d.rect=bar.getBoundingClientRect();
        bar.setPointerCapture?.(d.id);
        bar.classList.add('is-tracking');
      }
      const pos=Math.min(2,Math.max(0,3*(e.clientX-d.rect.left)/d.rect.width-.5));
      d.index=Math.round(pos);
      bar.style.setProperty('--drag',pos);
      bar.dataset.preview=d.index;
    }
    function finish(e,cancel=false) {
      const d=drag.current, bar=e.currentTarget;
      if (!d || d.id!==e.pointerId) return;
      drag.current=null;
      if (!d.rect) return;
      bar.classList.remove('is-tracking');
      bar.style.removeProperty('--drag');
      delete bar.dataset.preview;
      if (cancel) return;
      ignore.current=performance.now()+450;
      const [key,,to]=items[d.index];
      if (d.index!==active && check(locked,key)) navigate(to);
    }
    return h('nav',{className:dock?'bottomnav mg-bar mg-dock':'mg-bar mg-modes',
      'aria-label':dock?'Нижнее меню':'Режим тренировки',style:{'--slot':active},
      onPointerDown:start,onPointerMove:move,onPointerUp:finish,
      onPointerCancel:e=>finish(e,true),onLostPointerCapture:e=>{if (e.target===e.currentTarget) finish(e,true)}},
      h('span',{className:'mg-track','aria-hidden':true},h('span',{className:'mg-lens'})),
      items.map(([key,label,to],i)=>{
        const isLocked=!!locked?.[key], selected=i===active;
        return h(Link,{key,to,draggable:false,className:'mg-item'+(selected?' is-on':''),
          'aria-current':selected?'location':undefined,
          onClick:e=>{
            if (e.detail && performance.now()<ignore.current) {e.preventDefault();return}
            check(locked,key,e);
          }},
          isLocked?h(Lock,{size:15,'aria-label':'Откроется позже'}):h(Icon,{name:key,size:dock?25:18}),
          h('span',null,label));
      })
    );
  }
  function Bottom({path}) {
    const active=/^\/app\/profile(?:\/|$)/.test(path)?2:
      /^\/app\/(?:topics|tests|part2|cheatsheets|cards|boosters|intensive)(?:\/|$)/.test(path)?1:0;
    return h(Switch,{items:main,active,dock:true});
  }
  function Entry({compact=false}) {
    const {locked}=useLock();
    if (compact) {
      const [key,,to]=firstOpen(locked);
      return h(Link,{to,className:'mg-entry',onClick:e=>check(locked,key,e)},
        h(Icon,{name:'practice',size:18}),'Тренировка');
    }
    return h('nav',{className:'mg-shortcuts','aria-label':'Тренировка'},modes.map(([key,label,to])=>
      h(Link,{key,to,onClick:e=>check(locked,key,e)},locked[key]?h(Lock,{size:15,'aria-label':'Откроется позже'}):h(Icon,{name:key,size:18}),label)));
  }
  function Hub({path,locked}) {
    const slug=path.replace(/\/$/,'').split('/').slice(2).join('/');
    if (!Object.prototype.hasOwnProperty.call(sections,slug)) return null;
    return h('section',{className:'page wide mg-hub','aria-label':'Тренировка'},
      h('div',{className:'page-head'},h('div',{className:'titles'},h('h1',null,'Тренировка')),
         h(Help,{key:slug,k:slug==='cheatsheets'?'cheats':slug})),
      h(Switch,{items:modes,active:sections[slug],locked}));
  }
  function Sub({tabs,active,mode,onMode}) {
    const titles={cards:'Повторение',boosters:'Бустеры · ошибки'};
    const opts={topics:'Тесты по темам',variant:'Пробный 1 тур',t2:'Пробный 2 тур'};
    return h('nav',{className:'mg-sub','aria-label':'Разделы тренировки'},tabs.map(({id,to,label})=>
      id==='tests' && onMode ? h('label',{key:id,className:'mg-select'},
        opts[mode],h(Icon,{name:'down',size:14,strokeWidth:2.5}),
        h('select',{'aria-label':'Формат тестов',value:mode,onChange:e=>onMode(e.target.value)},
          Object.entries(opts).map(([v,title])=>h('option',{key:v,value:v},title)))) :
      h(Link,{key:id,to,'aria-current':id===active?'page':undefined},titles[id]||label)));
  }
  return {Bottom,Entry,Hub,Sub,sidebar};
}
