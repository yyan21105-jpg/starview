// 每张预览图都是可离线显示的功能示意图，不载入第三方页面。
function preview(project) {
  const name = project.id.split('/')[1];
  const box = (x,y,w,h,color='#fff',r=6,edge='none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${edge}"/>`;
  const circle = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const label = (x,y,s,size=10,c='#24273a',weight=600) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${c}">${s}</text>`;
  const glyph = (x,y,key,size=14,color='#353849') =>
    `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="${color}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
  const times = (n,make) => Array.from({length:n},(_,i)=>make(i)).join('');
  const dots = (x,y) => ['#ff6960','#ffca50','#4bc67b'].map((c,i)=>circle(x+i*8,y,2.4,c)).join('');
  let art='', bg='#ecedf9', pattern=false;
  const frame=(color='#fff')=>box(36,24,288,170,color,10)+dots(51,36);
  const key=catalog.find(item=>item.id===project.id) ? name : '';
  switch(key) {
    case 'excalidraw':
      bg='#e5e0ff';
      art=box(30,22,300,163,'#fefeff',9)+box(30,22,300,163,'url(#dots-excalidraw)',9)
        +box(81,31,197,24,'white',6,'#e9e9ef')+box(86,34,18,18,'#dcd8ff',4)
        +['MousePointer2','RectangleHorizontal','Diamond','Circle','MoveRight','Pencil','Type','Image','Eraser'].map((v,i)=>glyph(89+i*21,37,v,12)).join('')
        +`<g stroke="#282737" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
          <path d="M54 88Q54 82 63 82L112 81Q120 81 120 90L119 117Q119 123 112 123L61 124Q53 123 54 116Z" fill="#ffed94"/>
          <path d="M146 105L183 75 218 104 183 134Z" fill="#cfdcff"/>
          <path d="M248 105C246 77 309 73 310 102S248 133 248 105Z" fill="#adf2cd"/>
          <path d="M125 103l16 1-6-5m6 5-7 4m89-4 19-1-7-4m7 4-7 5M89 129Q103 156 170 143l-9-3m9 3-7 6" fill="none"/>
          <path d="M273 68l2-7m5 9 7-8m-1 12 8-3"/></g>
          <g font-family="Comic Sans MS,cursive" transform="rotate(-2 180 100)">
          ${label(70,108,'Idea',16)}${label(165,109,'Build',14)}${label(263,111,'Ship',16)}</g>`;
      break;
    case 'dify': {
      bg='#d9eaff'; pattern=true;
      const node=(x,y,title,ico,c,s)=>box(x,y,90,49,'white',7,'#d4dff5')+box(x+7,y+7,15,15,c,4)+glyph(x+10,y+10,ico,9,'white')+label(x+26,y+18,title,9)+box(x+7,y+28,76,14,'#f4f6fb',3)+label(x+12,y+38,s,7,'#616a80')+circle(x+90,y+24,3.5,'#518bff')+circle(x,y+24,3.5,'#518bff');
      art=box(26,24,308,155,'#f4f8ff',9)+box(26,24,308,155,'url(#dots-dify)',9)
        +box(26,24,308,21,'white',8)+box(26,38,308,8,'white',0)+glyph(37,29,'Workflow',12,'#316aff')+label(54,38,'Workflow',9)+box(273,29,33,12,'#3676ff',3)+label(279,38,'Publish',6,'white')
        +`<path d="M101 110C135 110 119 87 151 87M210 87C249 87 227 123 259 123" fill="none" stroke="#4c88ff" stroke-width="2.3"/>`
        +`<g transform="translate(35 90) scale(.83)">${node(0,0,'START','Play','#438bff','{x}   query')}</g>`
        +node(135,61,'LLM','Bot','#8864ee','✦    GPT-4o')
        +`<g transform="translate(251 103) scale(.83)">${node(0,0,'ANSWER','MessageCircle','#10b883','{x}   text')}</g>`
        +box(136,130,87,22,'white',4,'#d8e4f7')+glyph(142,136,'Database',10,'#3874ff')+label(156,144,'Knowledge',8);
      break;
    }
    case 'uptime-kuma':
      bg='#ccf3e2';
      art=box(32,23,296,160,'#1d2334',9)+glyph(45,34,'Activity',15,'#59e5a8')+label(65,46,'Uptime Kuma',11,'#62e4ab',700)
        +circle(301,41,6,'#435064')+box(45,60,76,13,'#5ddfa7',6)+label(55,69,'+  Add Monitor',7,'#152e2d')
        +times(4,i=>box(45,81+21*i,77,17,i?'#282f41':'#3a4355',4)+circle(53,89+21*i,3,'#5ce5ab')+label(60,92+21*i,['Website','API Service','Database','Server'][i],7,'#e8f2f3'))
        +label(137,69,'Website',11,'white')+box(272,59,39,13,'#57e4a9',6)+label(280,68,'100%',8,'#11362b')
        +times(35,i=>box(137+i*5,82,3.5,17,'#55e3a1',1.7))+label(137,115,'Response Time',8,'#a9b6ca')
        +`<path fill="#2c594f" d="M137 145l9-2 7 1 6-10 5 9 8 1 6-4 7 4 9-20 6 18 9 2 7-4 5 4 6-7 7 6 10 1 7-16 6 14 8 2 8-6 8 5 8-8 7 6 15 1v22H137Z"/>
        <path stroke="#54e2a2" stroke-width="1.8" fill="none" d="M137 145l9-2 7 1 6-10 5 9 8 1 6-4 7 4 9-20 6 18 9 2 7-4 5 4 6-7 7 6 10 1 7-16 6 14 8 2 8-6 8 5 8-8 7 6 15 1"/>`;
      break;
    case 'carbon':
      bg='#ffd7c2';
      art=box(42,24,276,130,'#242336',10)+dots(59,40)+`<g font-family="Consolas,monospace">`+
        label(66,71,'const greet = (name) =&gt; {',14,'#d5afff')+label(83,94,'return "Hello, " + name',14,'#9decd6')+label(66,116,'}',14,'#d5afff')+label(66,138,'greet("World")',14,'#ffca85')+'</g>'; break;
    case 'AppFlowy':
      bg='#dbe8fa';art=frame()+label(57,64,'Project board',16)+times(3,i=>{
        const x=54+i*87;
        return box(x,77,79,110,'#f4f6fa')+circle(x+11,88,4,['#f1bf4c','#719aff','#3dcc98'][i])+label(x+20,91,['To do','In progress','Done'][i],8)+times(2,j=>box(x+5,100+j*39,69,34)+label(x+10,113+j*39,['New idea','Design','Research','Prototype','Review','Launch'][i*2+j],8)+box(x+10,120+j*39,29,5,['#c9dfef','#ffdfb6','#b1eadd'][i],2))
      });break;
    case 'hello-algo':
      bg='#fff0ba';art=frame()+label(56,66,'Hello 算法',15)+label(226,65,'Bubble Sort',11,'#529e85')
        +[3,6,2,4,1,5,7,8].map((v,i)=>box(63+i*30,152-v*9,22,v*9,i<3?'#ffc957':'#79dabb',3)+label(71+i*30,145-v*9,v,10)).join('');break;
    case 'lobehub':
      bg='#efe2ff';art=frame()+glyph(54,50,'Bot',34)+label(98,73,'LobeHub',20)+box(70,92,124,22,'#f0edff')+label(80,107,'今天想一起做什么？',10)+box(154,123,148,24,'#e7f3ff')+label(166,139,'一起想个开源项目吧！',10);break;
    case 'drawdb':
      bg='#e6ecff';pattern=true;
      art='<path d="M118 82H180V122H213" stroke="#7880d3" stroke-width="2" fill="none"/>'+times(2,i=>{
        const x=52+152*i,y=24+33*i;
        return box(x,y,104,94)+box(x,y,104,23,i?'#3980de':'#805adc')+label(x+12,y+16,i?'posts':'users',12,'white')+times(3,j=>label(x+12,y+42+j*19,['id',i?'user_id':'name',i?'title':'email'][j],10)+label(x+67,y+42+j*19,j?'text':'int',9,'#7f8196'))
      });break;
    case 'it-tools':
      bg='#d6f2e5';art=frame()+label(56,65,'IT Tools',16,'#158561')+['JSON','Base64','QR Code','UUID','Time','Color'].map((s,i)=>{
        const x=56+i%3*85,y=77+Math.floor(i/3)*43;
        return box(x,y,78,38,'#edfaf6')+glyph(x+6,y+12,['Braces','Terminal','LayoutGrid','CodeXml','Clock','Palette'][i],14,'#179f76')+label(x+26,y+23,s,10)
      }).join('');break;
    case 'vscode':
      bg='#cadfff';art=frame('#1c2130')+box(36,49,80,140,'#292f40')+label(49,69,'EXPLORER',8,'white')+['index.html','style.css','app.js'].map((s,i)=>label(55,89+i*17,s,9,'#cedaff')).join('')+label(130,64,'JS   app.js     ×',9,'#ffcf72')+label(132,90,'function hello() {',12,'#96b8ff')+label(146,111,'console.log("你好")',12,'#91d5ae')+label(132,132,'}',12,'#e2b3fc');break;
    case 'public-apis':
      bg='#ffe3dc';art=frame()+label(56,66,'Public APIs',16)+['Animals','Books','Music','Weather'].map((s,i)=>box(54,79+i*24,247,20,i%2?'#fff':'#f7f5fd',3)+label(65,93+i*24,s,10)+label(224,93+i*24,'HTTPS    ✓',9,'#298370')).join('');break;
    case 'hoppscotch':
      bg='#d1eee8';art=frame('#212127')+label(54,65,'Hoppscotch',14,'white')+box(54,79,242,22,'#343440')+label(63,94,'GET',10,'#62e4ac')+label(102,94,'https://api.example.com/',9,'#ddd')+box(249,79,49,22,'#30be89')+label(261,94,'Send',9,'white')+label(54,124,'200  OK',10,'#68eda8')+label(54,145,'{ "message": "hello" }',11,'#c4cbe7');break;
    default:
      pattern=true;
      art=glyph(157,40,'CodeXml',46)+label(180,113,escapeHTML(name.slice(0,24)),16).replace('<text ','<text text-anchor="middle" ');
  }
  const id='dots-'+escapeHTML(project.id.replace('/','-'));
  return `<svg class="preview" viewBox="0 0 360 166" role="img" aria-label="${key?'功能示意图':'仓库封面'}" preserveAspectRatio="xMidYMid slice">
    <defs><pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#68679d" opacity=".22"/></pattern></defs>
    ${box(0,0,360,166,bg,0)}${pattern?box(0,0,360,166,'url(#'+id+')',0):''}
    <g class="mock">${art.replaceAll('url(#dots-'+name+')','url(#'+id+')')}</g></svg>`;
}
