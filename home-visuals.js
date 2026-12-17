// V11 homepage illustrations. Keep the mock-data captions with every preview.
(() => {
  const root = document.querySelector('.in-home');
  const $ = selector => root.querySelector(selector);
  const paths = {
  person:'M17 21H2Q2 13 10 13T18 21M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 11l2 2 4-5',
  doctor:'M3 3v5a6 6 0 0 0 12 0V3M3 3h2m8 0h2M9 14v2a5 5 0 0 0 10 0v-3m2-2a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  phone:'M7 2H17Q19 2 19 4V20Q19 22 17 22H7Q5 22 5 20V4Q5 2 7 2M10 19h4M9 10l2 2 4-4',
  chart:'M3 3V21H22M6 15l5-6 4 3 6-8',
  shield:'M12 2Q17 5 21 5Q22 18 12 22Q2 18 3 5Q7 5 12 2ZM8 12l3 3 5-6',
  screen:'M4 3H20Q22 3 22 5V15Q22 17 20 17H4Q2 17 2 15V5Q2 3 4 3M12 17v4M7 21h10M6 10h3l2-4 2 7 2-3h3',
  edit:'M14 5H5Q3 5 3 7V19Q3 21 5 21H17Q19 21 19 19V12M9 15l1-4 9-9 3 3-9 9Z',
  pill:'M4 13L13 4C19-2 26 6 20 11L11 20C5 26-2 18 4 13ZM9 8l7 7',
  spark:'M10 4Q11 13 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1V8M15.5 4.5h7',
  lock:'M6 10H18Q20 10 20 12V20Q20 22 18 22H6Q4 22 4 20V12Q4 10 6 10M7 10V7a5 5 0 0 1 10 0V10M12 15v2',
  file:'M5 2H14L20 8V22H5ZM14 2V8H20M9 12h7M9 16h5',
  moon:'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',smile:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 14Q12 19 16 14M9 9v1M15 9v1',home:'M2 10L12 2 22 10V21H15V14H9V21H2Z'}
  const icon=(i,x=0,y=0,w=24,c='currentColor')=>`<svg aria-hidden="true" x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`
  root.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
  // Illustrative data from V11 only. No user data or network requests.
  const blue='#418bd1',ink='#263f5a',gray='#60778c',green='#4ab79e',purple='#9581de',white='#fff'
  const rect=(x,y,w,h,r=8,c=white)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,txt=(x,y,t,size=14,c=ink,b=500)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${b}">${t}</text>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`,svg=(box,body,label)=>`<svg role="img" aria-label="${label}，介面示意，模擬資料" viewBox="${box}">${body}</svg>`
  const defs=`<defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#83c4ff" stop-opacity=".65"/><stop offset="1" stop-color="#daeeff" stop-opacity=".15"/></linearGradient><linearGradient id="silver" x2="0" y2="1"><stop stop-color="#f9fdff"/><stop offset=".45" stop-color="#bccbd6"/><stop offset="1" stop-color="#687c91"/></linearGradient><linearGradient id="rim"><stop stop-color="#8395a6"/><stop offset=".06" stop-color="#eefaff"/><stop offset=".92" stop-color="#d2e0ea"/><stop offset="1" stop-color="#677788"/></linearGradient><filter id="blur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="10"/></filter></defs>`
  const data=[66,47,58,31,39,16,40,52,30,36,18,27,9,21]
  function graph(w,h){
  let d='',points='',dx=w/13
  data.forEach((v,i)=>{let y=v*h/85,x=i*dx;d+=i?` C${x-dx/2} ${data[i-1]*h/85} ${x-dx/2} ${y} ${x} ${y}`:`M0 ${y}`;points+=dot(x,y,4,blue)+dot(x,y,2,white)})
  return rep(4,i=>rect(0,i*h/3,w,1,0,'#e5edf6')+txt(-26,i*h/3+4,[10,8,6,4][i],12,gray))+`<path fill="url(#area)" d="${d}V${h}H0Z"/><path fill="none" stroke="${blue}" stroke-width="3.5" d="${d}"/>`+points+rep(7,i=>txt(i*w/6-12,h+20,'5/'+(i*2+1),12,gray))}
  const uiTitle=(i,s,c)=>icon(i,16,13,20,c)+txt(43,29,s,16,ink,650)
  const dashboard=rect(0,0,680,425,0,'#f1f6fb')+rect(0,0,680,46,0)+'<image href="favicon.png" x="17" y="9" width="29" height="28"/>'+txt(52,31,'心域 Innera',19,'#31658d',700)+txt(173,30,'醫療端平台',14,gray)+dot(649,23,15,'#e3f0fb')+icon('person',639,13,20,blue)+rect(0,47,54,380,0)+rep(5,i=>(i?'':rect(8,61,38,38,10,'#e5f3ff'))+icon(['home','person','chart','pill','file'][i],17,70+i*51,20,i?gray:blue))+txt(76,83,'回診摘要',23,ink,700)+rect(485,57,175,32)+txt(500,78,'05/01  –  05/14',14)+icon('file',631,64,17,gray)+
  group(73,99,1,rect(0,0,587,167,12)+uiTitle('moon','睡眠趨勢',blue)+txt(484,28,'睡眠時數 (h)',12,gray)+group(48,51,1,graph(512,85)))+
  group(73,279,1,rect(0,0,287,130,12)+uiTitle('smile','情緒紀錄',green)+rep(14,i=>{let h=[29,37,48,32,54,44,31,42,60,50,37,53,64,55][i];return rect(21+i*18,102-h,10,h,4,i%4?'#82cdbb':'#b2e1d6')})+txt(20,120,'5/1',11,gray)+txt(239,120,'5/14',11,gray))+
  group(373,279,1,rect(0,0,287,130,12)+uiTitle('pill','用藥紀錄',purple)+rep(3,i=>txt(18,57+27*i,['早上','中午','睡前'][i],12,gray)+rep(14,j=>dot(64+15.5*j,53+i*27,5.3,(i+j*3)%8?['#8dbbea','#88cdbf','#b3a6ee'][i] :'#e2e9ef'))))
  function face(x,y,i){return group(x,y,1,dot(0,0,13,['#98b6e0','#aab5e3','#f7d28b','#82cdb2','#f4ae87'][i])+dot(-4,-2,1.3,ink)+dot(4,-2,1.3,ink)+`<path d="M-5 4Q0 ${i*3-2} 5 4" fill="none" stroke="${ink}" stroke-width="1.5"/>`)}
  const phone=rect(0,0,202,404,34,'url(#rim)')+rect(3,3,196,398,32,'#18232f')+rect(9,9,184,386,27,'#edf6ff')+rect(68,15,66,16,10,'#111923')+txt(25,28,'9:41',10,ink,700)+rect(161,21,14,7,2,ink)+rep(4,i=>rect(144+i*3,27-i*2,2,2+i*2,1,ink))+
  txt(22,65,'今天過得好嗎？',18,ink,700)+txt(23,86,'5 月 14 日　星期三',11,gray)+rect(17,101,168,80,12)+txt(27,123,'心情紀錄',13,ink,650)+rep(5,i=>face(39+i*31,151,i))+
  group(17,190,1,rect(0,0,168,95,12)+icon('moon',10,11,17,blue)+txt(32,25,'昨晚睡眠',13,ink,650)+txt(12,49,'7 小時 30 分',15,blue,650)+rep(22,i=>{let h=9+Math.sin(i*.8)*5+i%5*3;return rect(12+i*6.7,83-h,4.8,h,2,'#8abdf4')}))+
  rect(17,295,168,48,12)+icon('pill',28,309,19,purple)+txt(54,324,'用藥紀錄',13,ink,650)+dot(162,319,9,green)+txt(157,323,'✓',12,white)+rect(10,352,182,25,0)+rep(4,i=>icon(['home','chart','file','person'][i],30+i*41,357,17,i?gray:blue))+rect(70,385,62,4,2,ink)
  const laptop=rect(40,0,710,459,25,'url(#rim)')+rect(43,3,704,454,22,'#202d3a')+dot(395,10,3,'#53677c')+group(55,18,1,dashboard)+rect(0,452,790,16,4,'url(#silver)')+'<path fill="url(#silver)" d="M0 464H790L768 476H22Z"/>'+rect(336,452,118,7,4,'#95a6b4')
  $('.devices').innerHTML=svg('0 0 860 620',defs+'<g filter="url(#blur)" opacity=".23" fill="#224b6d"><ellipse cx="456" cy="531" rx="375" ry="13"/><ellipse cx="125" cy="573" rx="115" ry="12"/></g>'+group(69,53,1,laptop)+group(0,167,1,phone),'醫療端回診摘要與個人 App')
  const caption='<figcaption>介面示意・模擬資料</figcaption>'
  $('#app .preview').innerHTML=svg('-109 0 420 237',phone,'心域 App')+caption
  $('#clinic .preview').innerHTML=svg('0 0 680 384',dashboard,'醫療端平台')+caption
  $('.trend').innerHTML=svg('0 0 480 242',rect(0,0,480,242,14)+uiTitle('moon','睡眠趨勢',blue)+group(46,52,1,graph(410,94))+group(0,168,1,uiTitle('smile','情緒紀錄',green))+rep(7,i=>face(46+i*65,219,[2,1,3,2,3,4,3][i])),'睡眠和情緒趨勢')+caption
  $('.summary').innerHTML=svg('0 0 480 242',rect(0,0,480,242,14)+uiTitle('file','回診摘要',blue)+txt(345,29,'05/01 – 05/14',15,gray)+rep(4,i=>rect(20,46+i*48,440,1,0,'#e6edf3')+icon(['moon','smile','edit','pill'][i],22,60+i*48,20,[blue,green,'#d99454',purple][i])+txt(54,76+i*48,['睡眠趨勢','情緒變化','身體症狀','用藥歷程'][i],17)+txt(168,76+i*48,['後一週的睡眠時間較長','以平靜、愉快為主','5/06、5/09 記錄頭痛','5/08 記錄劑量調整'][i],17,gray)),'結構化回診摘要')+caption
})();
