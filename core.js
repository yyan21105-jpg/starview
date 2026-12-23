// 纯函数与网络接口。网页不需要登录，也不保存 GitHub 令牌。
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
}

function repoId(value) {
  const text = value.trim().replace(/^(?:https?:\/\/)?(?:www\.)?github\.com\//i, '');
  const match = text.match(/^([\w-]{1,39})\/([\w.-]{1,100})(?:[/?#].*)?$/);
  if (!match) return '';
  const name = match[2].replace(/\.git$/i, '');
  return name && !/^\.+$/.test(name) ? match[1] + '/' + name : '';
}

function safeURL(value) {
  try {
    const u = new URL(value);
    if (u.protocol === 'https:' && !u.username && !u.password) return u.href;
  } catch { /* 无效的主页地址不展示 */ }
  return '';
}

const keywords = {
  '人工智能':'ai','ai 助手':'ai assistant','ai助手':'ai assistant','聊天机器人':'chatbot',
  '开发工具':'developer tools','笔记':'notes','白板':'whiteboard','截图工具':'screenshot',
  '截图':'screenshot','流程图':'flowchart','个人博客':'blog','博客':'blog','算法':'algorithm',
  '翻译':'translator','音乐':'music','视频':'video','网站监控':'uptime monitor','图床':'image hosting',
  '数据库':'database','记账':'expense tracker','待办':'todo','学习':'tutorial','前端':'frontend',
  '设计':'design','工作流':'workflow','自动化':'automation','阅读器':'reader','桌面宠物':'desktop pet'
};
function searchTerm(query) {
  return keywords[query.toLowerCase()] || query;
}

const topicLabels = {
  'machine-learning':'机器学习', 'deep-learning':'深度学习', ai:'人工智能', llm:'大语言模型',
  chatbot:'聊天机器人', 'ai-agents':'AI 智能体', automation:'自动化', 'developer-tools':'开发工具',
  'command-line':'命令行工具', cli:'命令行工具', database:'数据库', frontend:'前端开发',
  backend:'后端开发', web:'网页开发', framework:'开发框架', library:'程序库', design:'设计',
  editor:'编辑器', monitoring:'监控', productivity:'效率工具', tutorial:'教程', app:'应用',
  'self-hosted':'自托管', education:'教育', documentation:'文档', search:'搜索', translation:'翻译',
  markdown:'Markdown', 'data-visualization':'数据可视化', android:'安卓', ios:'iOS'
};
const hasChinese = text => /[\u3400-\u9fff]/.test(text);
function chinesePart(text) {
  if (!text) return '';
  const blocks=text.split(/\s*(?:\||／| · | — |\n|(?<=。)|(?<=！)|(?<=\.)\s+)\s*/);
  return blocks.filter(s=>hasChinese(s) && (s.match(/[\u3400-\u9fff]/g)||[]).length>=4).join(' ').trim();
}

// 翻译不可用时，只根据仓库明确列出的用途给出分类提示。
const topicsForUse = [
  [/\b(screenshot|screen capture)\b/i,'屏幕截图','截取屏幕内容，用于分享操作步骤或记录页面问题。'],
  [/\b(flowchart|diagram editor|whiteboard)\b/i,'绘图工具','把步骤、想法或数据关系画成图，方便讨论和说明。'],
  [/\b(note[- ]taking|notes app)\b/i,'笔记工具','记录和整理笔记，方便日后查阅。'],
  [/\b(chatbot|chat interface|chat ui)\b/i,'对话助手','用聊天的方式提问并查看助手的回答。'],
  [/\b(code editor|text editor|editor)\b/i,'编辑工具','编辑内容并检查修改结果。'],
  [/\b(machine[- ]learning)\b/i,'机器学习','研究如何用数据训练模型或进行预测。'],
  [/\b(awesome[- ]list|curated list)\b/i,'资源清单','按主题浏览整理好的链接，从中挑选工具和学习资料。'],
  [/\b(translator|translation)\b/i,'翻译工具','在不同语言之间转换内容。'],
  [/\b(tutorial|course|curriculum)\b/i,'学习教程','跟着课程或示例逐步学习相关技术。'],
  [/\b(workflow automation|automation platform)\b/i,'自动化工具','把重复工作串成可以自动执行的步骤。']
];
function localHint(p) {
  const text=[p.description,...(p.topics||[]),p.id.split('/')[1]].join(' ');
  const match=topicsForUse.find(([pattern])=>pattern.test(text));
  if(match) return {title:match[1],summary:'按项目类型推测，可用于'+match[2]};
  const tags=p.tags.filter(hasChinese);
  return {title:tags[0]||'开源项目',summary:tags.length?'项目主题包括'+tags.join('、')+'，具体用途待确认。':'现有资料不足以确认具体用途。'};
}
function fromGitHub(data, previous) {
  if (!repoId(data.full_name) || data.private) throw Error('请使用公开仓库的地址。');
  const topics = [...new Set((data.topics || []).map(t => topicLabels[t] || t))];
  const known = topics.filter(hasChinese);
  const language = data.language || '';
  const summary = chinesePart(data.description) || (known.length?'项目主题包括'+known.join('、')+'。':'');
  return {
    id:data.full_name, stars:data.stargazers_count, forks:data.forks_count,
    license:data.license?.spdx_id || '', updated:(data.pushed_at || '').slice(0,10),
    home:safeURL(data.homepage), language, description:data.description || '',
    asOf:new Date().toLocaleDateString('sv-SE'), live:true,
    topics:data.topics||[],
    tags:previous?.points?previous.tags:[...known,...topics.filter(t=>!hasChinese(t))].slice(0,2),
    category:previous?.category, demo:previous?.demo, points:previous?.points,
    summary:previous?.summary && !previous.live ?previous.summary:summary
  };
}

async function github(path) {
  let r;
  try {
    r = await fetch('https://api.github.com/' + path, {signal:AbortSignal.timeout(12000)});
  } catch { throw Error('暂时无法连接 GitHub，请检查网络后重试。'); }
  if (r.status === 404) throw Error('找不到该公开仓库或文件，请检查链接。');
  if ([403,429].includes(r.status)) throw Error('GitHub 暂时限制了请求，请稍后再试。');
  if (!r.ok) throw Error('GitHub 请求失败（'+r.status+'），请稍后重试。');
  return r.json();
}

function plainText(line) {
  return line.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1')
    .replace(/<[^>]*>|https?:\/\/\S+|[*_\x60~]/g,'').replace(/^[-+>\s#]+/,'').replace(/\s+/g,' ').trim();
}

// 只提取说明性段落和特性列表，跳过代码、徽章和链接目录。
function readHighlights(markdown) {
  const clean = markdown.slice(0,150000).replace(/<!--[\s\S]*?-->/g,'')
    .replace(/(?:\x60{3}|~{3})[\s\S]*?(?:\x60{3}|~{3})/g,'')
    .replace(/<(?:table|picture|aside|details)\b[^>]*>[\s\S]*?<\/(?:table|picture|aside|details)>/gi,'')
    .replace(/<(?:p|div)\s+[^>]*align=["']?center[^>]*>[\s\S]*?<\/(?:p|div)>/gi,'');
  const intro = [], features = [];
  let inFeatures = false, skip = false;
  for(const raw of clean.split(/\r?\n/)) {
    if (/^#{1,6}\s/.test(raw)) {
      inFeatures = /feature|highlight|功能|特性|亮点|特点|why /i.test(raw);
      skip = /sponsor|license|contribut|support|questions|issues|backers|credits|in touch|changelog|contact|contents|merch|swag|community|partners|donat|installation|鸣谢|赞助|贡献|目录|许可|致谢|社区|安装/i.test(raw);
      continue;
    }
    if (skip || /sponsor|funded by|backed by|thanks to|supported by|support (my|this|our)|open.source work|pull requests?|enhance your experience|upgrade your experience|github actions runners?|remote container builds?|join (our|us)|discord|follow (us|me)|buy me a coffee|赞助|捐赠|加入社群|特别感谢/i.test(raw)) continue;
    if (/^\s*(\||!\[|<img|<picture|<source|\[!|[-*]\s+\[[^\]]+\]\(#)/i.test(raw)) continue;
    const line = plainText(raw);
    if (line.length < (hasChinese(line)?7:24) || /shields\.io|^\[|^npm |^pip |^copyright|opencollective|^manual install instructions/i.test(line)) continue;
    if(!inFeatures && !hasChinese(line) && !/\b(is|are|provides?|supports?|lets?|enables?|allows?|tools?|library|framework|build|create|manage|generate|convert|run|analyze|helps?|designed|using|for)\b/i.test(line)) continue;
    const dest = inFeatures ? features : intro;
    if (dest.length < 5) dest.push(line.length>220 ? line.slice(0,219)+'…' : line);
  }
  return [...new Set([...features,...intro])].slice(0,3);
}

// 仅使用同一公开仓库中的中文版文件。图片限于 GitHub 托管的截图或演示。
function chinesePath(markdown) {
  const match=markdown.match(/(?:\]\(|href=["'])(?:\.\/)?((?:[\w.-]+\/)*readme[._-](?:zh(?:[._-](?:cn|hans))?|cn|chinese)\.md)(?:[)"'#])/i);
  return match && !match[1].includes('..') ? match[1] : '';
}
function demoImage(markdown,id) {
  const candidates = markdown.matchAll(/!\[([^\]]*)\]\(([^ )]+)|<img\b[^>]*?src=["']([^'"]+)/gi);
  for (const [,alt,path,src] of candidates) {
    const value = path || src;
    if (!/demo|screenshot|preview|示例|截图|演示|\.gif$|github\.com\/user-attachments\/assets\//i.test((alt||'')+value)) continue;
    if (/badge|logo|shield|icon|sponsor|\.svg/i.test(value)) continue;
    try {
      const u = new URL(value,'https://raw.githubusercontent.com/'+id+'/HEAD/');
      if (u.protocol!=='https:' || u.username || u.password || u.port) continue;
      if ((u.hostname==='raw.githubusercontent.com' && u.pathname.startsWith('/'+id+'/') && /\.(png|jpe?g|gif|webp)$/i.test(u.pathname))
        || (u.hostname==='github.com' && /^\/user-attachments\/assets\/[\da-f-]+$/i.test(u.pathname))) return u.href;
    } catch { /* 忽略无法解析的图片 */ }
  }
  return '';
}
async function rawText(id,path) {
  const r=await fetch('https://raw.githubusercontent.com/'+id+'/HEAD/'+path,{signal:AbortSignal.timeout(8000)});
  if(!r.ok || Number(r.headers.get('Content-Length'))>2000000) throw Error('无法读取 README。');
  return r.text();
}
async function readProject(id) {
  let markdown;
  try { markdown=await rawText(id,'README.md'); }
  catch {
    const file=await github('repos/'+id+'/readme');
    if (!file.content || file.encoding!=='base64') throw Error('没有可读取的 README 内容。');
    markdown=new TextDecoder().decode(Uint8Array.from(atob(file.content), c=>c.charCodeAt(0)));
  }
  const path=chinesePath(markdown);
  let zh='';
  if(path) {
    try { zh=await rawText(id,path); } catch { /* 保留默认说明 */ }
  }
  const translatedLines=zh?readHighlights(zh):[];
  const lines=translatedLines.length?translatedLines:readHighlights(markdown);
  return {lines,zh:translatedLines.length?path:'',image:demoImage(markdown,id)};
}

async function translateEnglish(text) {
  if (!text || chinesePart(text)) return chinesePart(text);
  let part = '';
  for (const c of text) {
    if (new TextEncoder().encode(part+c).length > 490) break;
    part+=c;
  }
  const url = new URL('https://api.mymemory.translated.net/get');
  url.search = new URLSearchParams({q:part,langpair:'en|zh-CN'});
  const r = await fetch(url,{signal:AbortSignal.timeout(14000)});
  const data = await r.json();
  const result = data.responseData?.translatedText;
  if(!r.ok || Number(data.responseStatus)!==200 || !hasChinese(result) || data.quotaFinished) throw Error('翻译服务暂不可用');
  const translated=/\bplayground\b/i.test(text)&&/editor|code|online|programming/i.test(text)
    ?result.replaceAll('游乐场','在线试用区'):result;
  return translated+(part.length<text.length?'…':'');
}

if (typeof module !== 'undefined') module.exports = {
  repoId,safeURL,escapeHTML,fromGitHub,readHighlights,searchTerm,translateEnglish,readProject,chinesePath,demoImage
};
