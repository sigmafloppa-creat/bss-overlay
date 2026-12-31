const $=s=>document.querySelector(s)
const copy={
features:'Возможности|Features|Можливості',
install:'Установка|Installation|Встановлення',
get:'Скачать|Download|Завантажити',
windows:'Скачать для Windows|Download for Windows|Завантажити для Windows',
size:'130 МБ|130 MB|130 МБ',
lead:'Следи за бафами и сбором мёда в реальном времени. Подробно разбирай каждый буст и проверяй цены на стикеры во встроенном BSS Value List.|Track buffs and honey as you play. Review each boost in detail and check sticker prices in the built-in BSS Value List.|Стеж за бафами та збором меду в реальному часі. Докладно аналізуй кожен буст і перевіряй ціни на стікери у вбудованому BSS Value List.',
prefs:'Настройки|Settings|Налаштування',
heading:'Что умеет оверлей|Overlay features|Що вміє оверлей',
timer:'Таймеры бафов|Buff timers|Таймери бафів',
timers:'Выбери нужные бафы, расставь их по порядку и настрой звуковые уведомления перед окончанием действия.|Choose which buffs to show, change their order and set sound alerts before they expire.|Вибери потрібні бафи, зміни їхній порядок і налаштуй звукові сповіщення про завершення дії.',
analytics:'Смотри, какие бафы работали на пике сбора мёда. Сравнивай два буста и сохраняй графики в PNG.|See which buffs were active at peak honey collection. Compare two boosts and save the charts as PNG files.|Дивись, які бафи діяли на піку збору меду. Порівнюй два бусти та зберігай графіки у PNG.',
priceTitle:'Цены на стикеры|Sticker values|Ціни на стікери',
pricesBody:'Ищи стикеры по названию прямо в игре. Справочник BSS Value List работает офлайн и обновляется через GitHub.|Find stickers by name in game. BSS Value List works offline and gets updates from GitHub.|Шукай стікери за назвою прямо у грі. Довідник BSS Value List працює офлайн та оновлюється через GitHub.',
how:'Как установить|How to install|Як встановити',
folder:'и запусти установщик.|and run the installer.|і запусти інсталятор.',
start:'Выбери язык и папку установки. Если нужен ярлык на рабочем столе, оставь галочку.|Choose a language and installation folder. Leave the desktop shortcut option checked if you want one.|Вибери мову та папку встановлення. Залиш позначку, якщо потрібен ярлик на робочому столі.',
upgrade:'Переходишь с v1.7? Закрой старый оверлей и запусти установщик из папки с прежними настройками и историей. При первом запуске программа скопирует их автоматически.|Updating from v1.7? Close the old overlay and run the installer from the folder containing your settings and boost history. The app copies them on first launch.|Переходиш із v1.7? Закрий старий оверлей і запусти інсталятор із папки з попередніми налаштуваннями та історією. Програма скопіює їх під час першого запуску.',
play:'Открой Bee Swarm Simulator и выбери бафы в настройках. F5 скрывает и показывает панель.|Open Bee Swarm Simulator and choose your buffs in Settings. Press F5 to hide or show the panel.|Відкрий Bee Swarm Simulator і вибери бафи в налаштуваннях. F5 приховує та показує панель.',
top:'Наверх ↑|Back to top ↑|Нагору ↑',
history:'История бустов|Boost history|Історія бустів',
functions:'Функции|Functions|Функції',
info:'Информация|Information|Інформація',
prices:'Цены|Prices|Ціни',
close:'Закрыть|Close|Закрити',
saw:'Автоматически использует шипы|Automatically uses stingers|Автоматично використовує жала',
vial:'Автоматически использует облачко|Automatically uses Cloud Vials|Автоматично використовує хмаринку',
glitter:'Автоматически использует глиттер|Automatically uses Glitter|Автоматично використовує глітер',
boost:'Считает мёд и записывает активность бафов|Tracks honey and buff activity|Рахує мед і записує активність бафів',
key:'Клавиша|Key|Клавіша',
interval:'Интервал, с|Interval, s|Інтервал, с',
stop:'Отмена|Cancel|Скасувати',
min:'Минимум мёда/с|Minimum honey/s|Мінімум меду/с',
buffs:'Бафы|Buffs|Бафи',
empty:'Нет активных бафов|No active buffs|Немає активних бафів',
search:'Найти стикер|Find a sticker|Знайти стікер',
no:'Ничего не найдено|No matches|Нічого не знайдено',
hint:'Демонстрация меню. Переключатели меняют только этот пример.|Interactive preview. Switches affect this demo only.|Демонстрація меню. Перемикачі змінюють лише цей приклад.',
hide:'Скрыть панель|Toggle panel|Приховати панель',
reset:'Перезапуск|Restart|Перезапуск',
example:'Пример цен из версии 1.7.1|Sample values from v1.7.1|Приклад цін із версії 1.7.1',
language:'Язык|Language|Мова'
}
let lang=0,tab=0
const t=k=>copy[k].split('|')[lang]
const buffs=['PrecisionMark','Precision','Haste','RedBoost','Focus','BabyLove','Melody','ScorchingStar','BearMorph']
const colors=['#ff926e','#c980ff','#eee','#ff6969','#88f039','#ff91c9','#fff','#ff844e','#ffbe8a']
const times=['2/3','44.1s','14.1s','13.0s','18.0s','13.5s','28.3s','36.2s','22.6s']
const names=['AutoStarSaw','AutoCloudVial','AutoGlitter','BoostAnalysis']
const enable=[false,false,false,false], show=buffs.map((_,i)=>i<4)
const fields=[['2',10,'Esc'],['3',15,'Esc'],['4',900,'Esc'],['F9',0,'Esc']]
const label=k=>k.replace(/([a-z])([A-Z])/g,'$1 $2')
const icon=k=>'<img src="ui_icons/'+k+'.png" alt="">'
const points=[6, 7, 14, 12, 12, 12, 12, 11, 10, 10, 10, 8, 7, 7, 6, 5, 6, 6, 5, 5, 5, 4, 4, 4, 4, 4, 3, 3, 3, 3, 4, 4, 4, 6, 7, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 10, 11, 14, 29, 30, 32, 36, 57, 77, 79, 84, 84, 70, 70, 69, 66, 54, 37, 33, 29, 25, 23, 22, 20, 20, 17, 12, 8, 7, 6, 6, 6, 7, 9, 9, 12, 17, 17, 23, 33, 43, 52, 62, 95, 102, 98, 96, 93, 85, 75, 66, 56, 30].map((v,i)=>i*2+','+(60-v*.54)).join(' ')
const chart='<svg viewBox="0 0 194 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18H194 M0 38H194 M0 58H194" stroke="#343c49"/><polygon points="0,62 '+points+' 194,62" fill="#ffcc3430"/><polyline points="'+points+'" fill="none" stroke="#ffca38" stroke-width="2.4"/></svg>'
$('#sample').innerHTML=chart
function historyView(){$('dialog').showModal()}
$('#sample').onclick=historyView
$('#dismiss').onclick=()=>$('dialog').close()
$('#close').onclick=()=>$('#studio').style.visibility='hidden'
$('#gear').onclick=()=>{let box=$('#studio');if(box.style.visibility!=='hidden')tab=1;box.style.visibility='visible';render()}
function rows(){
 $('#rows').innerHTML=buffs.map((k,i)=>show[i]?'<div class="buff">'+icon(k)+label(k)+'<span style="color:'+colors[i]+'">'+times[i]+'</span></div>':'').join('')||'<div class="buff">'+t('empty')+'</div>'
 $('#count').textContent=show.filter(Boolean).length
}
function toggle(name,state,i){
 return '<button class="switch" role="switch" aria-label="'+name+'" aria-checked="'+state+'" data-id="'+i+'"></button>'
}
const panel=$('#panel')
function render(){
 rows()
 $('#tabs').innerHTML=['functions','prefs','info','prices'].map((k,i)=>'<button aria-pressed="'+(tab===i)+'">'+t(k)+'</button>').join('')
 ;[...$('#tabs').children].forEach((b,i)=>b.onclick=()=>{tab=i;render();$('#tabs').children[i].focus()})
 panel.scrollTop=0
 if(tab===0){
  panel.innerHTML=names.map((name,i)=>'<div class="tool"><div class="line"><button aria-expanded="false">'+name+'</button>'+toggle(name,enable[i],i)+'</div><p>'+t(['saw','vial','glitter','boost'][i])+'</p><div hidden>'+['key',i===3?'min':'interval','stop'].map((k,j)=>'<label class="pair">'+t(k)+'<input data-i="'+i+'" data-j="'+j+'" '+(j===1?'type="number" min="0"':'maxlength="8"')+'></label>').join('')+(i===3?'<button class="gold">'+t('history')+'</button>':'')+'</div></div>').join('')
  panel.querySelectorAll('input').forEach(el=>{let {i,j}=el.dataset;el.value=fields[i][j];el.oninput=()=>fields[i][j]=el.value})
  panel.querySelectorAll('[aria-expanded]').forEach(b=>b.onclick=()=>{
    let box=b.closest('.tool');let open=box.lastElementChild.hidden
    box.lastElementChild.hidden=!open;b.setAttribute('aria-expanded',open)
    if(open)panel.scrollTop+=Math.max(0,box.getBoundingClientRect().bottom-panel.getBoundingClientRect().bottom+10)
  })
  panel.querySelector('.gold').onclick=historyView
 }else if(tab===1){
  panel.innerHTML='<div class="tool"><strong>'+t('buffs')+'</strong>'+buffs.map((k,i)=>'<div class="pair"><div class="buff" style="margin:0">'+icon(k)+label(k)+'</div>'+toggle(label(k),show[i],i)+'</div>').join('')+'</div>'
 }else if(tab===2){
  panel.innerHTML='<div class="tool"><strong>SoVt1lator v1.7.1</strong><p>'+t('hint')+'</p><div class="pair">'+t('hide')+'<b>F5</b></div><div class="pair">'+t('reset')+'<b>F10 · 2s</b></div></div>'
 }else{
  panel.innerHTML='<input type="search" aria-label="'+t('search')+'" placeholder="'+t('search')+'"><p>'+t('example')+'</p><div id="list"></div>'
  const search=panel.querySelector('input')
  search.oninput=()=>{
   const list=$('#list');list.replaceChildren()
   for(const [name,value] of prices.filter(([k])=>k.toLowerCase().includes(search.value.trim().toLowerCase()))){
    const row=document.createElement('div'),im=new Image(),v=document.createElement('b')
    row.className='price';im.alt='';im.loading='lazy';im.onerror=()=>{im.onerror=null;im.src='values.png'}
    const iconName={'Colored Drives (10-15x)':'Colored Drives (9-10x)','Sprouts (45-55x)':'Sprouts (50-55x)'}[name]||name
    im.src=['Hex Trim Hive Skin','Black Crowned Hive Skin','Smoking PoP (Planter Of Plenty)'].includes(name)?'values.png':'sticker_icons/'+encodeURIComponent(iconName)+'.png'
    v.textContent=value;row.append(im,name,v);list.append(row)
   }
   if(!list.childElementCount)list.textContent=t('no')
  };search.oninput()
 }
 panel.querySelectorAll('.switch').forEach(b=>b.onclick=()=>{
  const state=tab===1?show:enable,i=Number(b.dataset.id)
  state[i]=!state[i];b.setAttribute('aria-checked',state[i]);rows()
  if(tab===0&&state[i]&&b.previousElementSibling.getAttribute('aria-expanded')==='false')b.previousElementSibling.click()
 })
}
function language(code){
 lang=['ru','en','uk'].indexOf(code)
 document.documentElement.lang=code
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t))
 $('.languages').setAttribute('aria-label',t('language'))
 document.querySelectorAll('.languages button').forEach(b=>b.setAttribute('aria-pressed',b.lang===code))
 $('#sample').setAttribute('aria-label',t('history'))
 $('#history').src='boost'+(lang?'-'+code:'')+'.png?v=1.7.1'
 for(const id of ['#close','#dismiss'])$(id).setAttribute('aria-label',t('close'))
 render()
}
document.querySelectorAll('.languages button').forEach(b=>b.onclick=()=>{language(b.lang);try{localStorage.setItem('bss-overlay.language',b.lang)}catch{}})
let initial='ru'
try{let saved=localStorage.getItem('bss-overlay.language');if(['ru','en','uk'].includes(saved))initial=saved}catch{}
language(initial)

