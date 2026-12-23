const $ = selector => document.querySelector(selector);
const html = escapeHTML;
const icon = (name,size=18) => `<svg aria-hidden="true" class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML=icon(el.dataset.icon));
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem('starview.'+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key,value) {
  try { localStorage.setItem('starview.'+key,JSON.stringify(value)); }
  catch { toast('当前浏览器无法保存，更改只在本次打开时有效。'); }
}
const dialog=$('#dialog'), input=$('#query');
const narrow=matchMedia('(max-width: 590px)');
const defaultHint=input.placeholder;
function fitHint(){input.placeholder=narrow.matches?'搜关键词或粘贴仓库链接':defaultHint;}
narrow.addEventListener('change',fitHint);
fitHint();
const saved=new Map(load('saved',[]).map(p=>[p.id,p]));
const projects=new Map([...popularSnapshot,...catalog,...saved.values()].map(p=>[p.id,p]));
const cached=new Map();
let autoTranslate=load('autoTranslate',true);
const translations=new Map();
const pendingTranslations=new Map();
const failedTranslations=new Set();
const guideFor=p=>guides[p.id.toLowerCase()];
function translatedText(text) {
  return chinesePart(text)||translations.get(text)||'';
}
async function translateOnce(text) {
  if(!text||translatedText(text)) return translatedText(text);
  if(!pendingTranslations.has(text)) {
    const job=translateEnglish(text).then(value=>{
      failedTranslations.delete(text);
      translations.set(text,value);
      return value;
    }).catch(error=>{
      failedTranslations.add(text);
      throw error;
    }).finally(()=>pendingTranslations.delete(text));
    pendingTranslations.set(text,job);
  }
  return pendingTranslations.get(text);
}
function explanation(p) {
  const guide=guideFor(p);
  if(guide) return guide;
  if(p.points) return p;
  const hint=localHint(p);
  const excerpt=(cached.get(p.id)?.lines||[]).map(translatedText).find(Boolean);
  const summary=translatedText(p.description)||excerpt;
  return {title:hint.title,summary:summary||hint.summary,estimated:!summary};
}
function needsTranslation(p) {
  return !p.points&&!guideFor(p)&&p.description&&!translatedText(p.description)&&!failedTranslations.has(p.description);
}
// 仅翻译浏览到的卡片，共享详情请求，避免整页重复调用翻译接口。
const cardQueue=new Set();
let running=0;
function translateVisible() {
  while(autoTranslate&&running<3&&cardQueue.size) {
    const node=cardQueue.values().next().value;
    cardQueue.delete(node);
    if(!node.isConnected) continue;
    const p=projects.get(node.dataset.summary);
    if(!p||!needsTranslation(p)) continue;
    running++;
    translateOnce(p.description).catch(()=>{}).finally(()=>{
      if(node.isConnected) node.textContent=explanation(p).summary;
      running--;
      translateVisible();
    });
  }
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries) {
    if(entry.isIntersecting) cardQueue.add(entry.target);
    else cardQueue.delete(entry.target);
  }
  translateVisible();
},{rootMargin:'150px'});
const categories=['全部','AI 工具','开发工具','效率提升','设计创意','学习资源'];
let mode='discover',category='全部',query='',results=[],request=0,notice='',busy=false;
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  const t=$('#toast');
  t.textContent=message; t.hidden=false;
  toastTimer=setTimeout(()=>t.hidden=true,2400);
}
function theme(dark) {
  document.documentElement.dataset.theme=dark?'dark':'light';
  $('#theme').innerHTML=icon(dark?'Sun':'Moon',20);
  $('#theme').title=dark?'切换浅色模式':'切换深色模式';
  $('#theme').setAttribute('aria-label',$('#theme').title);
}
theme(load('dark',false));
$('#theme').onclick=()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  theme(dark); save('dark',dark);
};

function toggle(id) {
  if(saved.has(id)) { saved.delete(id); toast('已取消收藏'); }
  else { saved.set(id,projects.get(id)); toast('已加入我的收藏'); }
  save('saved',[...saved.values()]); render();
  if(dialog.open) updateSaveButton(id);
}
function remember(p) {
  projects.set(p.id,p);
  if(saved.has(p.id)) {saved.set(p.id,p); save('saved',[...saved.values()]);}
  return p;
}
function known(id) {
  return [...projects.values()].find(p=>p.id.toLowerCase()===id.toLowerCase());
}
function count(n) {
  if(n==null) return '暂无';
  return n<1000 ? String(n) : (n>=1e6?(n/1e6).toFixed(1)+'m':(n/1e3).toFixed(1)+'k');
}
const colors={TypeScript:'#3178c6',Python:'#3772a6',JavaScript:'#ebc431',Vue:'#41b883',Dart:'#00a4b7',Rust:'#bd6c42',Go:'#00add8',Java:'#b07219','C++':'#f34b7d',HTML:'#e34c26'};
function card(p) {
  const [org,name]=p.id.split('/');
  const marked=saved.has(p.id);
  const copy=explanation(p);
  const cover=p.points?preview(p):'<div class="purpose">'+icon('BookOpen',22)+html(copy.title)+'</div>';
  const pending=autoTranslate&&needsTranslation(p);
  return `<article class="card">
    <div class="cover">${cover}</div>
    <button class="bookmark" data-save="${html(p.id)}" aria-pressed="${marked}" title="${marked?'取消收藏':'收藏项目'}" aria-label="${marked?'取消收藏':'收藏'} ${html(name)}">${icon('Bookmark',18)}</button>
    <div class="body">
      <div class="name">
        <button class="repo" data-open="${html(p.id)}" title="${html(p.id)}">
          <span>${html(org)} / </span><strong>${html(name)}</strong>
        </button>
        <span class="stars" title="GitHub Star · ${p.stars?.toLocaleString()||'暂无'}">${icon('Star',16)}${count(p.stars)}</span>
      </div>
      <p ${pending?'data-summary="'+html(p.id)+'"':''}>${html(pending&&copy.estimated?'正在翻译项目用途…':copy.summary)}</p>
      <div class="meta">
        <span class="language"><b style="background:${colors[p.language]||'#858d9b'}"></b>${html(p.language||'未标注')}</span>
        ${p.tags.filter(hasChinese).map(t=>'<span class="tag">'+html(t)+'</span>').join('')}
      </div>
    </div>
  </article>`;
}
function render() {
  const fav=mode==='favorites';
  const popular=mode==='popular';
  const online=popular||Boolean(query);
  $('#savedCount').hidden=!saved.size; $('#savedCount').textContent=saved.size;
  $('#discover').setAttribute('aria-current',fav?'false':'page');
  $('#favorites').setAttribute('aria-current',fav?'page':'false');
  $('.hero').hidden=fav;
  $('#title').textContent=fav?'我的收藏':popular?'GitHub 热门项目':query?'搜索结果':'精选项目';
  $('#hot').hidden=online||fav;
  $('#filters').innerHTML=online||fav?'':categories.map(c=>`<button aria-pressed="${c===category}">${c}</button>`).join('');
  let list=fav?[...saved.values()].reverse():online?results.map(id=>projects.get(id)):
    catalog.map(p=>projects.get(p.id)).filter(p=>category==='全部'||p.category===category);
  const order=$('#order');
  $('#orderLabel').textContent=order.selectedOptions[0].text;
  if(order.value==='stars') list.sort((a,b)=>b.stars-a.stars);
  if(order.value==='updated') list.sort((a,b)=>b.updated.localeCompare(a.updated));
  $('#notice').textContent=notice;
  if(autoTranslate&&list.some(needsTranslation)) {
    $('#notice').textContent+=' 可见的英文简介由 MyMemory 自动翻译，可在使用指南中关闭。';
  }
  observer.disconnect();
  cardQueue.clear();
  $('#grid').innerHTML=list.map(card).join('');
  document.querySelectorAll('[data-summary]').forEach(el=>observer.observe(el));
  if(!list.length&&!busy) $('#grid').innerHTML=`<div class="empty">${icon(fav?'Bookmark':'Search',32)}
    <h3>${fav?'还没有收藏项目':'没有找到匹配的项目'}</h3>
    <p>${fav?'在项目卡片上点击书签，即可保存在本浏览器。':'试试更短的关键词，或粘贴完整的公开仓库链接。'}</p>
    <button class="primary" data-reset>浏览精选项目</button></div>`;
  const keyword=query&&!repoId(query)&&!query.includes('://')&&!/^github\.com\//i.test(query);
  let more='';
  if(paging?.next) {
    const label=busy?'加载中…':paging.next>1?'加载更多':popular?'重试':'在 GitHub 搜索「'+searchTerm(query)+'」';
    more=`<button id="remote" ${busy?'disabled':''}>${html(label)}${icon('ArrowRight',16)}</button>`;
  } else if(keyword&&!paging&&!busy) {
    more='<button id="remote">在 GitHub 搜索「'+html(searchTerm(query))+'」'+icon('ArrowRight',16)+'</button>';
  }
  $('#more').innerHTML=online?'<button data-reset>返回精选</button>'+more:'';
  $('#source').textContent=fav?'收藏仅保存在当前浏览器':online?'数据来自 GitHub · 详情内可刷新':'GitHub 数据快照 · '+catalog[0].asOf+' · 详情内可刷新';
  $('#clear').hidden=!input.value;
}
const pageSize=25;
let paging=null;
function reset(next='discover') {
  request++; mode=next; category='全部'; query=''; input.value=''; notice=''; busy=false;
  paging=null; results=[];
  $('#order').value='default'; render(); window.scrollTo(0,0);
}
function discoverMore() {
  reset('popular');
  paging={term:'stars:>=1000 archived:false fork:false',sort:'stars',next:1};
  loadMore();
}
async function loadMore() {
  if(busy) return;
  paging ??= {term:searchTerm(query),next:1};
  const {term,sort,next}=paging;
  if(!next) return;
  const seq=++request;
  const params=new URLSearchParams({q:term,per_page:pageSize,page:next});
  if(sort) params.set('sort',sort);
  busy=true;
  notice='正在读取 GitHub 公开数据…';
  render();
  try {
    let response;
    if(!paging.offline) {
      try { response=await github('search/repositories?'+params); }
      catch(error) {
        if(seq!==request) return;
        if(mode!=='popular'||next!==1) throw error;
        paging.offline=true;
      }
    }
    if(seq!==request) return;
    if(paging.offline) {
      response={items:popularSnapshot.slice((next-1)*pageSize,next*pageSize),total_count:popularSnapshot.length};
    }
    const ids=new Map(results.map(id=>[id.toLowerCase(),id]));
    for(const data of response.items) {
      const project=paging.offline?(known(data.id)||remember(data)):remember(fromGitHub(data,known(data.full_name)));
      ids.set(project.id.toLowerCase(),project.id);
    }
    results=[...ids.values()];
    paging.next=response.items.length===pageSize && next*pageSize<Math.min(response.total_count,1000) ? next+1 : 0;
    notice=(paging.offline?'GitHub 暂不可用，正在浏览 '+popularSnapshot[0].asOf+' 的本地快照。':'')+'已显示 '+results.length+' 个项目。'+(paging.next?'':'已到本次结果末尾。');
  } catch(error) {
    if(seq!==request) return;
    notice=error.message+(results.length?' 已加载的项目仍可浏览。':'');
  }
  if(seq!==request) return;
  busy=false;
  render();
}
async function search(value) {
  const term=value.trim(), seq=++request;
  if(!term) return reset();
  mode='discover'; input.value=query=term; results=[]; notice=''; busy=false;
  paging=null;
  const id=repoId(term), prior=id&&known(id);
  if(prior) results=[prior.id];
  if(!id){
    if(term.includes('://') || /^github\.com\//i.test(term)) {
      notice='请粘贴 github.com 上的公开仓库链接，例如 https://github.com/vuejs/core';
      return render();
    }
    const words=term.toLowerCase().split(/\s+/);
    results=[...projects.values()].filter(p=>{
      const copy=explanation(p);
      const haystack=[p.id,p.description,copy.title,copy.summary,p.category,p.language,...p.tags,...(p.points||[])].join(' ').toLowerCase();
      return words.every(w=>haystack.includes(w));
    }).map(p=>p.id);
    if(results.length) {
      notice='找到 '+results.length+' 个本地匹配项目，可在下方继续搜索 GitHub。';
      return render();
    }
    return loadMore();
  }
  busy=true; notice='正在读取 GitHub 公开数据…';render();
  try {
    const response=await github('repos/'+id);
    if(seq!==request) return;
    results=[remember(fromGitHub(response,known(response.full_name))).id];
    notice='已获取 GitHub 最新数据。';
  } catch(error) {
    if(seq!==request) return;
    notice=error.message+(results.length?' 正在显示本地结果。':'');
    if(!prior){
      $('#notice').textContent=notice+' 正在尝试直接读取 README…';
      try {
        const info=await readProject(id);
        if(seq!==request) return;
        cached.set(id,info);
        const first=info.lines[0];
        remember({id,summary:hasChinese(first)?first:'已读取 README，打开查看原文和翻译。',stars:null,
          forks:null,updated:'',language:'',description:'',tags:[],asOf:'暂无'});
        results=[id];
        notice='已从仓库读取 README，Star 等数据暂不可用。';
      } catch { /* 显示 GitHub 的错误信息 */ }
    }
  }
  if(seq!==request) return;
  busy=false; render();
  if(id&&results.length) openDetail(results[0]);
}
function link(url,label,primary=false) {
  const target=safeURL(url);
  return target?`<a class="${primary?'primary':'outline'}" href="${html(target)}" target="_blank" rel="noopener noreferrer">${label}${icon('ArrowUpRight',16)}</a>`:'';
}
function showDialog(content) {
  dialog.innerHTML='<button class="close" title="关闭" aria-label="关闭">'+icon('X',20)+'</button>'+content;
  dialog.querySelector('.close').onclick=()=>dialog.close();
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function updateSaveButton(id) {
  const btn=$('#saveDetail');
  if(!btn) return;
  btn.innerHTML=icon('Bookmark',17)+(saved.has(id)?'已收藏':'收藏');
  btn.setAttribute('aria-pressed',saved.has(id));
}
function openDetail(id,backId='') {
  const p=projects.get(id);
  const url='https://github.com/'+id;
  const info=cached.get(id);
  const guide=guideFor(p);
  const copy=explanation(p);
  const dynamic=!guide&&!p.points;
  const lines=info?.lines||[];
  const excerpts=lines.map(translatedText).filter(t=>t&&t!==copy.summary);
  const texts=[p.description,...lines].filter(Boolean);
  const missing=dynamic?texts.filter(t=>!translatedText(t)):[];
  const machine=dynamic&&texts.some(t=>translations.has(t));
  const pending=dynamic&&(!info||autoTranslate&&missing.length&&!info.attempted);
  const intro=pending&&copy.estimated?'正在读取项目说明并整理中文用途…':copy.summary;
  const bullets=p.points||excerpts;
  const pointHTML=bullets.map(t=>'<li>'+icon('CircleCheck',17)+'<span>'+html(t)+'</span></li>').join('');
  const related=id.toLowerCase()==='sindresorhus/awesome'
    ?['vinta/awesome-python','awesome-selfhosted/awesome-selfhosted','avelino/awesome-go']:[];
  const examples=related.map(key=>'<button class="outline" data-example="'+key+'">'+html(guides[key].title)+icon('ChevronRight',14)+'</button>').join('');
  const original=texts.map(t=>'<p>'+html(t)+'</p>').join('');
  showDialog(`<div class="detail">
    ${backId?'<button id="backGuide">← 返回资源总目录</button>':''}
    <h2 id="dialogTitle">${html(guide?.title||id)}</h2>
    ${guide?'<div class="fullName">'+html(id)+'</div>':''}
    <p class="summary">${html(intro)}</p>
    <div class="metrics">
      <span class="stars">${icon('Star',17)}${p.stars?.toLocaleString()||'暂无'} 收藏</span>
      <span>${icon('GitFork',16)}${p.forks?.toLocaleString()||'暂无'} 复刻</span>
      ${p.language?'<span>'+icon('CodeXml',16)+html(p.language)+'</span>':''}
      <span>${icon('Clock',15)}推送于 ${html(p.updated||'未知')}</span>
    </div>
    ${p.points?'<div class="demo">'+preview(p)+'<small>功能示意图</small></div>':''}
    ${info?.image?'<div class="example"><button class="outline" id="showImage">'+icon('Image')+'查看 README 配图</button></div>':''}
    ${guide?`<h3>适合谁</h3><p>${html(guide.who)}</p>
      <h3>怎么开始</h3><p>${html(guide.start)}</p>
      ${examples?'<h3>选个主题试试</h3><div class="examples">'+examples+'</div>':''}`:''}
    ${pointHTML?'<h3>'+(p.points?'项目亮点':'项目说明摘录')+'</h3><ul id="points">'+pointHTML+'</ul>':''}
    ${dynamic?`<div class="translation">
      ${pending&&!copy.estimated?'<small>正在整理中文说明…</small>':''}
      ${!pending&&missing.length?'<button class="outline" id="translate">'+icon('Languages')+(info?.attempted?'重试翻译':'翻译成中文')+'</button><small>'+(info?.attempted?'部分内容未能翻译。':'点击后将公开简介和摘录交给 MyMemory 翻译。')+'</small>':''}
      ${machine?'<small>MyMemory 机器翻译 · 可展开下方原文核对</small>':''}
      ${info?.failed?'<small>未能读取仓库说明，可点击下方刷新数据重试。</small>':''}
      </div>`:''}
    ${original?'<details><summary>查看原文</summary>'+original+'</details>':''}
    <div class="stamp"><span>${p.live?'读取日期':'快照日期'} ${html(p.asOf)}${p.license&&p.license!=='NOASSERTION'?' · '+html(p.license):''}</span><button id="refresh">${icon('RefreshCw',14)}刷新数据</button></div>
    <div id="feedback" role="status"></div>
    <div class="actions">${link(p.demo||p.home,p.demo?'在线体验':'项目官网',true)}${link(url,'GitHub 仓库',!p.demo&&!p.home)}
      <button id="saveDetail" class="outline"></button>
    </div>
  </div>`);
  const feedback=$('#feedback');
  if(backId) $('#backGuide').onclick=()=>openDetail(backId);
  for(const button of dialog.querySelectorAll('[data-example]')) {
    button.onclick=()=>{
      const key=button.dataset.example;
      const item=known(key);
      openDetail(item.id,id);
    };
  }
  if($('#showImage')) $('#showImage').onclick=e=>{
    const wrap=e.currentTarget.parentElement;
    const img=new Image();
    img.alt='README 配图';
    img.onerror=()=>wrap.textContent='图片加载失败，可到仓库查看原图。';
    img.src=info.image;
    wrap.replaceChildren(img);
  };
  updateSaveButton(id);
  $('#saveDetail').onclick=()=>toggle(id);
  $('#refresh').onclick=async e=>{
    e.currentTarget.disabled=true; feedback.textContent='正在刷新…';
    try {
      const data=await github('repos/'+id);
      const fresh=remember(fromGitHub(data,p));
      cached.delete(id);
      if(feedback.isConnected&&dialog.open) openDetail(fresh.id,backId);
      render();
    } catch(error) {
      feedback.textContent=error.message;
      if(feedback.isConnected) $('#refresh').disabled=false;
    }
  };
  async function fillDetail(translate) {
    const data=info||await readProject(id).catch(()=>({lines:[],failed:true}));
    if(!feedback.isConnected||!dialog.open) return;
    if(translate) {
      const parts=[p.description,...data.lines].filter(Boolean);
      await Promise.allSettled(parts.map(translateOnce));
      data.attempted=true;
    }
    if(!feedback.isConnected||!dialog.open) return;
    cached.set(id,data);
    render();
    openDetail(id,backId);
  }
  if(pending) fillDetail(autoTranslate);
  if($('#translate')) $('#translate').onclick=e=>{
    e.currentTarget.disabled=true;
    feedback.textContent='正在翻译…';
    fillDetail(true);
  };
}
$('#guide').onclick=()=>showDialog(`<div class="detail guide">
  <h2 id="dialogTitle">使用指南</h2>
  <h3>怎么找更多项目？</h3><p>点击「发现更多项目」查看 GitHub 热门仓库。浏览热门项目或在线搜索时，可以在列表底部点「加载更多」。</p>
  <h3>如何找项目？</h3><p>输入「流程图」等中文关键词，或粘贴公开仓库链接，例如 github.com/vuejs/core。先匹配本地项目，没有匹配时自动搜索 GitHub。部分中文关键词会转换为英文检索。</p>
  <h3>怎么看效果和重点？</h3><p>精选卡片展示手绘的功能示意图，点开查看中文亮点。点击「在线体验」可打开实际应用。「项目官网」由仓库提供，可能需要注册或安装。</p>
  <h3>中文介绍从哪来？</h3><p>热门项目优先展示内置中文解读。其他仓库会读取中文说明，自动翻译开启时会把可见卡片的公开英文简介和打开详情后的说明摘录发送给 MyMemory。机器翻译有配额，原文可以展开核对。</p>
  <label class="check"><input type="checkbox" id="autoGuide" ${autoTranslate?'checked':''}>自动翻译列表和详情中的公开英文内容</label>
  <h3>Star 和书签有什么区别？</h3><p>黄色星星是 GitHub 上的 Star 总数。k 表示千，m 表示百万。详情中显示准确数字和读取日期，也可手动刷新。书签只保存在当前浏览器，清除网站数据会移除收藏。</p>
  <h3>无法连接时怎么办？</h3><p>公开接口有请求频率限制。稍后再试，或先浏览内置的 12 个项目。</p>
</div>`);
dialog.addEventListener('change',e=>{
  if(e.target.id==='autoGuide'){
    autoTranslate=e.target.checked;
    save('autoTranslate',autoTranslate);
    render();
  }
});
dialog.onclick=e=>{
  if(e.target===dialog) {
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
  }
};
$('#discover').onclick=()=>reset();
$('#hot').onclick=discoverMore;
$('#favorites').onclick=()=>reset('favorites');
$('#search').onsubmit=e=>{e.preventDefault();search(input.value);};
input.oninput=()=>$('#clear').hidden=!input.value;
$('#clear').onclick=()=>{reset();input.focus();};
$('#order').onchange=render;
$('#filters').onclick=e=>{if(e.target.matches('button')){category=e.target.textContent;render();}};
$('.try').onclick=e=>{if(e.target.matches('button'))search(e.target.textContent);};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b) return;
  if(b.dataset.save) toggle(b.dataset.save);
  if(b.dataset.open) openDetail(b.dataset.open);
  if(b.hasAttribute('data-reset')) reset();
  if(b.id==='remote') loadMore();
});
render();
