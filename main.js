'use strict'
const paths={
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
road:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18M8 14h1m5 0h1m-7 3h1"/>',
cards:'<rect x="8" y="7" width="13" height="15" rx="2" transform="rotate(8 15 14)"/><path d="m5 17-2-1L5 3q0-1 2-1l10 1v2M12 12l5 .6m-5 3 3 .4"/>',
book:'<path d="M12 6C9 3 5 4 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4 0-7-1-10 2v14Z"/>',
errors:'<rect x="5" y="3" width="15" height="18" rx="2.5"/><path d="M3 7h4m-4 5h4m-4 5h4m6-10v6m0 3h.1"/>',
doc:'<path d="M14 3H5v18h14V8l-5-5v5h5m-10 5h6m-6 4h4"/>',
gear:'<path d="m10 3 .4-1h3.2l.6 2.2 2.8 1.2 2.1-1.1 2.2 2.4-1.2 2.2 1.1 2.4 1.5.6v2.6l-2.1.8-1.2 2.3.8 1.7-2.4 2-2-.9-2.5 1-.6 1.6H9.6L9 21l-2.7-1.4-1.6.6-2-2.2 1-2.1-1.1-2.2L1 13v-2.8l2.3-.8 1.3-2.5-.7-1.8 2.4-2 1.9 1Z" transform="scale(.93) translate(.8 .4)"/><circle cx="12" cy="12" r="3.8"/>',

time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
play:'<path d="M6 4v16l14-8Z" fill="currentColor" stroke-width="1.5"/>',
fire:'<path fill="#ff792e" stroke="none" d="M13 1c1 6-5 7-3 11 2-1 2-4 2-4s9 3 8.5 10c-1 8-17 8-17-2 0-4 2-6 3.5-8-.2 2 .4 2.8.9 3C7 7 12 6 13 1Z"/><path fill="#ffcc4d" stroke="none" d="M12 13c0 3-3.5 3.5-3.5 6.2 0 4 7 4 7 0 0-2-1.6-4.3-3.5-6.2Z"/>',
list:'<path d="M9 6H5v15h14V6h-4"/><rect x="9" y="3" width="6" height="5" rx="1"/><path d="m9 14 2.2 2.2 4.5-5"/>',

bookmark:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4Z"/>',
left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',check:'<path d="M4 12l5 5L20 6"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
chart:'<path d="M4 19v-5m8 5V5m8 14V9" stroke-width="3"/>',
light:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
again:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7"/>',
flag:'<path d="M5 21V4c4-5 8 4 15 0v10c-7 4-11-5-15 0"/>',
stack:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
plane:'<path fill="currentColor" d="m21 3-2.5.6L13 9 5 7l-2 2 7 4-4 4H3l-1 1 3 1 1 3 1-1v-3l4-4 4 7 2-2-2-8 5.4-5.5Z"/>',
folder:'<path d="M2 5c0-1 1-1 2-1h6l3 3h7q2 0 2 2v10H2V5Z"/>',
}
const ic=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]}</svg>`
const $=id=>document.getElementById(id), E=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"), pad=n=>('0'+n).slice(-2)
const key='gate550.reading.v2',previousKey='gate550.v1', initial=()=>({day:1,a:{},voc:{},rated:{},pins:{},complete:{},visits:{},fixed:{},plans:{},tests:{},saved:0,adapt:{},lex:{},collected:{},seen:{},aim:550})
let S=initial(), okStore=true
let oldProgress=null
try{
 const current=localStorage.getItem(key)
 if(current) S=Object.assign(S,JSON.parse(current))
 else oldProgress=localStorage.getItem(previousKey)
}catch{okStore=false}
const groups={},items={},vocab={},allWords=[],allQ=[]
days.forEach(day=>{
 day.groups.forEach(g=>{
  groups[g.id]=g;g.day=day.d;g.keys=g.qs.map((q,i)=>{
   const id=g.id+'-'+i
   items[id]={g,i,q,id,d:day.d};allQ.push(id);return id
  })
 })
 day.words.forEach((v,i)=>{const id=`${day.d}-${i}`;vocab[id]={id,v,d:day.d,i};allWords.push(id)})
})
const weekNames=['Bắt đầu với dịch vụ hằng ngày','Giao tiếp tại văn phòng','Mua bán và giao nhận','Sân bay và khách sạn','Tuyển dụng và đào tạo','Bán hàng và chăm sóc khách','Điều phối công việc','Hội nghị và sự kiện','Bốn ngày tổng ôn']
const aims=['Tìm người, việc, nơi chốn và giờ. Học cụm từ trong từng câu ngắn.','Đọc email và lời mời. Xác định người gửi, thời hạn và việc cần làm tiếp theo.','Hiểu điều kiện, số tiền và thời hạn. Nhận ra câu bị động và phản hồi gián tiếp.','Ghi lại thay đổi giờ giấc. Đối chiếu thông báo với lịch trình để tìm thông tin mới nhất.','Tìm mục đích của thư và bước tiếp theo. Kiểm tra từng điều kiện trong tin tuyển dụng.','Làm quen cách diễn đạt lại, lý do và kết quả. Đọc số liệu đúng phạm vi.','Ghép nhiều nguồn thông tin. Phân biệt dự định, việc đã làm và ngoại lệ.','Làm một lượt rồi mới tra từ. Kiểm tra vai trò, mốc giờ và yêu cầu ở từng văn bản.','Đọc có bấm giờ, làm hết bài trước khi tra từ. So sánh ba Part để chọn dạng bài cần ôn thêm.']
const pNames=['','','','','','Hoàn thành câu','Hoàn thành đoạn văn','Đọc hiểu']
const week=d=>Math.floor((d-1)/7), dayAt=d=>days[+d-1]||days[0], now=()=>dayAt(S.day)
const route=()=>location.hash.slice(1).split('/'), go=x=>{if(location.hash==='#'+x)render();else location.hash=x}
const dateKey=(delta=0)=>{const d=new Date();d.setDate(d.getDate()+delta);return d.getFullYear()+'-'+pad(1+d.getMonth())+'-'+pad(d.getDate())}
function streak(){let j=S.visits[dateKey()]?0:-1,n=0;while(S.visits[dateKey(j)]){n++;j--}return n}
let timer
function toast(t){$('toast').textContent=t;$('toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('visible'),3500)}
function save(activity=false){
 if(activity)S.visits[dateKey()]=1
 S.saved=Date.now()
 try{localStorage.setItem(key,JSON.stringify(S));okStore=true}catch{okStore=false;toast('Trình duyệt đang chặn lưu. Hãy sao lưu trong Cài đặt.')}
}
const finished=()=>Object.keys(S.complete).length
const state=g=>S.a[g.id]||{pick:{},flag:{},done:false}
const edit=g=>S.a[g.id]??={pick:{},flag:{},done:false}
const marked=id=>!!state(items[id].g).flag[id]
const right=id=>state(items[id].g).pick[id]===items[id].q[2]
const graded=id=>!!state(items[id].g).done
const gradedQs=()=>allQ.filter(graded)
const needs=id=>graded(id)&&(!right(id)||marked(id))
const errors=()=>allQ.filter(needs)
const totalQ=gs=>gs.reduce((a,g)=>a+g.qs.length,0)
const dayQs=day=>day.groups.flatMap(g=>g.keys)
const rangeOf=w=>days.slice(w*7,w*7+7)
const statusDay=d=>S.complete[d]?'done':(S.voc[d]||dayAt(d).groups.some(g=>S.a[g.id]))?'partial':''
const txtBtn=(txt,action,style='primary',more='')=>`<button class="${style}" onclick="${action}" ${more}>${txt}</button>`
const icoBtn=(k,label,action,c='')=>txtBtn(ic(k),action,'iconBtn '+c,`aria-label="${E(label)}" title="${E(label)}"`)
const bar=(n,total)=>`<div class="meter" role="progressbar" aria-label="Tiến độ" aria-valuenow="${n}" aria-valuemax="${total}"><i style="width:${100*n/(total||1)}%"></i></div>`
const chip=(s,c='')=>`<span class="chip ${c}">${s}</span>`
const stamp=(k,c)=>`<span class="stamp ${c}">${ic(k,24)}</span>`
const back=(txt,href='home')=>`<a class="back" href="#${href}">${ic('left',17)}${txt}</a>`
const tit=(k,t,sub,extra='')=>`<div class="sectionTitle"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p>${sub}</p></div>${extra}</div>`
function choose(d){if(!openDay(d))return toast(lockedMsg());S.day=d;save();peek=0;shownWeek=week(d);go('home')}
if((!location.hash||location.hash==='#home')&&S.complete[S.day]&&new Date(S.complete[S.day]).toDateString()!==new Date().toDateString()){
 S.day=(days.find(x=>x.d>S.day&&!S.complete[x.d])||days.find(x=>!S.complete[x.d]))?.d||S.day
 save()
}
let shownWeek=week(S.day),peek=0,vweek=0,vfilter='all',search='',bookPart=0,bookFilter='open',partFilter=0
function appHeader(page){
 const links=[['home','home','Hôm nay'],['road','road','Lộ trình'],['words','cards','Từ vựng'],['errors','errors','Sổ lỗi'],['sources','doc','Đề mẫu']]
 const active=({study:'home',summary:'home',deck:'words',recall:'words',retry:'errors',drill:'sources',test:'sources'})[page]||page
 $('nav').innerHTML=links.map(([to,k,label])=>`<a href="#${to}" ${active===to?'aria-current="page"':''}>${ic(k,19)}<span>${label}</span></a>`).join('')
 $('tools').innerHTML=txtBtn(`${ic('fire',22)} ${streak()} ngày`,'stats()','streak','aria-label="Xem chuỗi ngày học và thống kê"')+icoBtn('gear','Cài đặt và sao lưu','settings()')
}

const original=days.map(x=>x.groups.slice())
const vault=new Map(reserve.map(g=>[g.id,g]))
const introduced=new Set()
function indexGroup(g,d=0){
 groups[g.id]=g;g.day=d
 g.keys=g.qs.map((q,i)=>{
  const id=g.id+'-'+i
  items[id]={g,i,q,id,d};allQ.push(id);return id
 })
}
reserve.forEach(g=>indexGroup(g))
const sourceIds=allQ.slice(), bankCounts=Array.from({length:8},(_,p)=>sourceIds.filter(k=>items[k].g.p===p).length)
function mixGroup(d,x){
 const base=original[d-1][0]
 return {id:'m'+d,p:5,day:d,qs:base.qs.concat(x.more.map(id=>vault.get(id).qs[0])),
  levels:base.qs.map(()=>difficulty(d)).concat(x.more.map(id=>vault.get(id).level))}
}
const difficulty=d=>d<=18?1:d<=40?2:3
function attachPlan(d,x){
 const day=dayAt(d)
 for(const [slot,id] of Object.entries(x.slots)){
  const g=vault.get(id)
  if(!g)continue
  day.groups[+slot]=g
  introduced.add(id);g.day=d
  g.keys.forEach(k=>items[k].d=d)
 }
 if(x.more.length){
  x.more.forEach(id=>introduced.add(id))
  const m=mixGroup(d,x)
  indexGroup(m,d)
  day.groups[0]=m
 }
}
function reloadPapers(){
 for(const id of allQ.slice(sourceIds.length))delete items[id]
 allQ.length=sourceIds.length
 introduced.clear()
 days.forEach((day,j)=>{day.groups=original[j].slice();delete groups['m'+day.d]})
 reserve.forEach(g=>{g.day=0;g.keys.forEach(k=>items[k].d=0)})
 Object.entries(S.adapt).forEach(([d,x])=>attachPlan(+d,x))
}
const currentDay=()=>days.find(t=>!S.complete[t.d])?.d||60
const openDay=d=>Number.isInteger(d)&&d>=1&&d<=60&&(!!S.complete[d]||d===currentDay())
const lockedMsg=()=>`Hoàn thành ngày ${pad(currentDay())} để học tiếp.`
const testOpen=j=>!!sets[j]&&(!!S.tests[j]||days.slice(0,sets[j].end).every(t=>S.complete[t.d]))
const validLesson=g=>g&&openDay(g.day)&&dayAt(g.day).groups.includes(g)
const partLabel=p=>'Part '+p
function topic(q){
 const t=q[4].toLowerCase()
 const families=[
 [/chèn|nối ý|liên kết|điền câu|chọn câu/,'Nối ý'],
 [/giới từ|mạo từ/,'Giới từ và mạo từ'],
 [/từ nối|liên từ|liên kết câu/,'Từ nối'],
 [/đại từ|quan hệ|sở hữu|phản thân/,'Đại từ'],
 [/bị động/,'Câu bị động'],
 [/cụm động|kết hợp từ|cụm từ|kết hợp|thành ngữ|cụm danh/,'Cụm từ'],
 [/danh từ|từ loại|tính từ|trạng từ|loại từ/,'Từ loại'],
 [/động từ|hiện tại|chia thì|quá khứ|thì |phân từ|tương lai|nguyên mẫu|chủ ngữ|hòa hợp/,'Dạng động từ'],
 [/nghĩa|từ vựng|chọn từ|ngữ cảnh/,'Từ theo ngữ cảnh'],
 [/diễn đạt|đồng nghĩa|viết lại/,'Diễn đạt lại'],
 [/chi phí|mức giá|số lượng|số liệu|hỏi giá|tính toán|con số|giá tiền/,'Số liệu'],
 [/ghép|kết nối|đối chiếu|tổng hợp|liên hệ/,'Ghép thông tin'],
 [/hạn|thời|mốc|giờ|ngày|tần suất|lịch/,'Thời gian'],
 [/địa điểm|vị trí|nơi |địa chỉ|phương hướng/,'Địa điểm'],
 [/phân công|đối tượng|người|vai trò|nhân vật|nghề/,'Người và vai trò'],
 [/mục đích|ý chính|chủ đề|bối cảnh|nội dung chính/,'Ý chính'],
 [/lý do|nguyên nhân|vấn đề|lí do/,'Lý do'],
 [/suy luận|hàm ý|ẩn ý|ngụ ý|ý định/,'Suy luận'],
 [/yêu cầu|hành động|tiếp theo|việc cần|bước|hướng dẫn|nhờ|đề nghị/,'Việc cần làm'],
 [/phản hồi|gián tiếp/,'Phản hồi gián tiếp'],
 [/chi tiết|thông tin/,'Chi tiết']]
 return families.find(([re])=>re.test(t))?.[1]||q[4]
}
const tags=new WeakMap()
function concept(q){if(!tags.has(q))tags.set(q,topic(q));return tags.get(q)}
const limit=(n,a,b)=>Math.max(a,Math.min(n,b))
// Preserve raw first-attempt marks. Estimate practice needs from each individual answer.
function evidence(id){
 const {g,i,d}=items[id],a=state(g),level=g.levels?.[i]||g.level||difficulty(d)
 const support=marked(id)?.43:1

 const y=right(id)?support:0
 const weight=(1+(level-2)*(y-.5)*.32)/(1+.19*(g.keys.length-1)*(g.p===5?0:1))
 return {y,weight,level}
}
function model(d){
 const parts=pNames.map((name,p)=>({p,name,n:0,correct:0,assist:0,w:0,ok:0,last:0,dates:new Set(),sub:new Map()}))
 for(const day of days){
  if(day.d>=d)continue
  for(const id of dayQs(day)){
   if(!graded(id))continue
   const {g,q}=items[id], part=parts[g.p], tag=concept(q)
   if(!part.sub.has(tag))part.sub.set(tag,{tag,w:0,ok:0,n:0,correct:0,dates:new Set(),last:0,miss:0})
   const item=part.sub.get(tag),obs=evidence(id)
   const gap=d-day.d-1
   for(const a of [part,item]){
    const w=obs.weight*Math.pow(.5,gap/(a===part?12:8))
    a.n++;a.correct+=+right(id);a.w+=w;a.ok+=w*obs.y;a.dates.add(day.d);a.last=Math.max(day.d,a.last)
    if(a===item)a.miss+=w*(1-obs.y)*(S.fixed[id] ? .74 : 1)
   }
   if(right(id)&&obs.y<.98)part.assist++
  }
 }
 const target=S.aim===650?.83:.765
 for(const a of parts){
  a.skill=(a.ok+3*.67)/(a.w+3)
  a.confidence=a.w/(a.w+3)*a.dates.size/(a.dates.size+1)
  for(const t of a.sub.values()){
   t.skill=(t.ok+2*a.skill)/(t.w+2)
   t.need=(Math.max(0,target-t.skill)*t.w/(t.w+1.4)+.115*t.miss/(t.w+1.1))*Math.pow(.5,(d-t.last-1)/14)
  }
  a.gaps=[...a.sub.values()].filter(t=>t.miss>.08).sort((x,y)=>y.need-x.need)
  a.priority=Math.max(0,target-a.skill)*a.confidence+.53*(a.gaps[0]?.need||0)+.08*Math.min(a.confidence,1)*Math.max(0,(d-a.last-2)/4)
  a.ready=a.dates.size>=2&&a.w>=1.65
  a.maintain=a.ready&&a.skill>=target&&a.w>=3
 }
 return parts
}
function fit(g,d,part){
 const level=limit(1+.72*(d-1)/59+(part.skill-.5)*2.7+(S.aim===650?.28:0),1,3)
 const tagScore=g.qs.reduce((s,q)=>s+(part.sub.get(concept(q))?.need||0),0)/Math.sqrt(g.qs.length)

 return 2.4*tagScore-.19*Math.abs(level-g.level)-(S.seen[g.id]?1.5:0)
}
function planNext(d){
 if(d<2||d>60||!openDay(d)||S.complete[d]||S.adapt[d]||S.plans[d]||S.voc[d]||original[d-1].some(g=>S.a[g.id]))return
 const m=model(d),base=original[d-1],x={slots:{},more:[],focus:[],from:d-1}
 const candidates=p=>reserve.filter(g=>g.p===p&&!introduced.has(g.id)&&!x.more.includes(g.id)&&!Object.values(x.slots).includes(g.id))
 const best=(p,discount=[])=>candidates(p).map(g=>({g,v:fit(g,d,m[p])-(discount.includes(concept(g.qs[0]))?.16:0)})).sort((a,b)=>b.v-a.v)[0]?.g

 // Keep reading passages intact. Compare each candidate against the scheduled passage.
 const scheduled=base[1],existing=m[scheduled.p]
 const ranked=[]
 for(const p of [6,7]){
  const a=m[p]
  if(!a.ready||!a.gaps.length||a.priority<.064||a.maintain)continue
  const g=best(p)
  if(!g)continue
  const match=g.qs.some(q=>a.sub.get(concept(q))?.need>.065)
  const replace=p!==scheduled.p
  if(replace){
   if(d-existing.last>=4||!existing.ready||a.priority<=existing.priority+.045||(!existing.maintain&&existing.skill-a.skill<.05))continue
   // Part 7 already occupies two of every three base days, so it needs a different cap.
   const recent=days.slice(Math.max(0,d-4),d-1).filter(day=>day.groups[1].p===p).length
   if(recent>=(p===7?3:2))continue
  }else{
   const affinity=z=>z.qs.reduce((s,q)=>s+(a.sub.get(concept(q))?.need||0),0)
   if(!match||affinity(g)-affinity(scheduled)<.025)continue
  }
  const cost=replace?existing.priority*.78+(existing.maintain?0:.04):0
  const score=a.priority+(match?.042:0)+(replace?.025:0)-cost
  if(score>.055)ranked.push({score,p,g})
 }
 const top=ranked.sort((a,b)=>b.score-a.score)[0]
 if(top){x.slots[1]=top.g.id;x.focus.push(top.p)}
 const a=m[5]

 if(a.gaps.length&&a.priority>.047&&!a.maintain){
  const n=a.ready&&a.priority>.19?2:1
  for(let i=0;i<n;i++){
   const g=best(5,x.more.map(id=>concept(vault.get(id).qs[0])))
   if(!g||!(a.sub.get(concept(g.qs[0]))?.miss>.07))break
   x.more.push(g.id)
  }
  if(x.more.length)x.focus.push(5)
 }
 if(S.aim===650&&a.maintain&&!x.more.length&&d>=5){
  const challenge=candidates(5).find(g=>g.level===3&&!S.seen[g.id])
  if(challenge){x.more.push(challenge.id);x.challenge=true;x.focus.push(5)}
 }
 S.adapt[d]=x
 attachPlan(d,x)
}

const normalize=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').replaceAll('’',"'").trim()
moreWords.forEach((v,i)=>{
 const id='w'+i
 vocab[id]={id,v,d:0,i:i+12};allWords.push(id)
})
const kWord=s=>s.toLowerCase().replaceAll('’',"'").trim()
const wordLinks=new Map(allWords.map(id=>[kWord(vocab[id].v[0]),id]))
const singleCount=allWords.filter(id=>!vocab[id].v[0].includes(' ')).length
const basics=`because Monday Tuesday Wednesday Thursday Friday Saturday Sunday today tomorrow yesterday weekend morning afternoon evening night day week month year who where when why what how which before after by at on in until since during within between from to for of with and or but if although unless so than then now next last previous first second third fourth fifth sixth seventh eighth ninth tenth once twice often usually never always early late later yet still already again almost also only most each every any some many much few little more less another other both all half quarter noon midnight January February March April May June July August September October November December soon near far right left under above behind across through along beside around into up down out over off inside outside here there this that these those please must can could will would need want may should might has have do did does is am are was were be been being go come take make bring get keep let put leave send call meet start stop wait find check open close buy pay give read see use tell ask show help know now sorry thank welcome yes no not a an the I me my mine we our you your he his him she her they their them it its one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million zero`.split(' ')
const basicsIds=[...new Set(basics.map(x=>wordLinks.get(kWord(x))).filter(Boolean))]
const basicSet=new Set(basicsIds)
const orderWords=basicsIds.concat(allWords.filter(id=>!basicSet.has(id)))
for(const id of allWords)vocab[id].search=normalize(vocab[id].v.join(' '))
const wordLabel=id=>{const w=vocab[id];return w.d?'Ngày '+pad(w.d)+' · '+(w.i<6?'Từ chính':'Mở rộng'):basicSet.has(id)?'Nền tảng':'Kho bổ sung'}
const four=n=>n.toLocaleString('vi-VN')
function dueWords(d=currentDay()){
 const score=id=>{const t=S.lex[id];return Math.log2(1+d-t.due)+(t.reason==='review'?0:8)+Math.min(t.miss,4)*.48+(t.reason==='manual'?4:t.reason==='quiz'?1.9:t.reason==='card'?1.4:t.reason==='question'?1:0)-t.box*.09}
 return Object.keys(S.lex).filter(id=>vocab[id]&&S.lex[id].due<=d).sort((a,b)=>score(b)-score(a)||S.lex[a].due-S.lex[b].due)
}
function reviewTerm(id,d,reason){
 const t=S.lex[id]||{box:0,miss:0}
 const due=Math.min(60,d)
 if(t.due<=due&&(t.reason==='manual'||t.reason==='card'||t.reason==='quiz'))return
 S.lex[id]={...t,box:0,due:Math.min(t.due||61,due),reason}
}
function remember(id,yes,d,source='card'){
 const t=S.lex[id]||{box:0,miss:0}
 const box=yes?Math.min(5,t.box+Number(t.last!==d||t.box===0)):0
 const gap=[1,1,3,7,14,30][box]
 S.lex[id]={box,due:d+gap,miss:t.miss+Number(!yes),last:d,reason:yes?'review':source}
 S.rated[id]={level:yes?1:0,last:Date.now()}
}
function deckFor(day){
 const d=day.d
 if(S.plans[d])return S.plans[d]
 const core=day.words.slice(0,6).map((_,i)=>d+'-'+i)
 const pending=dueWords(d).filter(id=>!core.includes(id))
 const due=pending.slice(0,4)
 const justMissed=pending.find(id=>S.lex[id].due===d&&['card','quiz','manual'].includes(S.lex[id].reason))
 if(justMissed&&!due.includes(justMissed))due[3]=justMissed
 const fresh=[]
 for(const id of orderWords){
  if(!S.rated[id]&&!core.includes(id)&&!due.includes(id)&&(!vocab[id].d||vocab[id].d<d))fresh.push(id)
  if(fresh.length===2)break
 }
 return [...new Set([...due,...core,...fresh])]
}
const ignoreTerm=new Set('the a an i you we your they he his she her it our us that this an is am its are and of with do does be was has would could will can have did those to me been on in at how what when why who where which not for from then so'.split(' '))
function linkedTerms(id){
 const {g,q}=items[id],hits=new Map(),key=q[1][q[2]]
 const scan=(text,value,all=false)=>{
  const tokens=kWord(text).match(/[a-z]+(?:[-'][a-z]+)*/g)||[]
  for(let i=0;i<tokens.length;i++)for(let n=1;n<=4&&i+n<=tokens.length;n++){
   const term=tokens.slice(i,i+n).join(' '),uid=wordLinks.get(term)
   if(!uid||(ignoreTerm.has(term)&&!(all&&term===kWord(key))))continue
   const score=value+(n-1)*1.6+(term===kWord(key)?5:0)+Math.min(9,term.length)/11+(q[3].toLowerCase().includes(term)?1:0)-(S.lex[uid]?.box||0)*.5
   hits.set(uid,Math.max(hits.get(uid)||0,score))
  }
 }
 scan(key,6,true)
 if(g.p!==6)scan(q[0],4)

 if(g.p>=6)scan(g.docs.map(x=>x[1]).join(' '),1)
 return [...hits.keys()].sort((a,b)=>hits.get(b)-hits.get(a)).slice(0,3)
}
function assignWords(day){
 const used=new Set()
 const weak=dayQs(day).filter(needs).sort((a,b)=>+right(a)-+right(b))
 for(const id of weak){
  const term=linkedTerms(id).find(k=>!used.has(k))
  if(!term)continue
  reviewTerm(term,day.d+1,'question')
  used.add(term)
  if(used.size>=3)break
 }
 return [...used]
}
function addTerm(id,btn){
 reviewTerm(id,Math.min(60,currentDay()+(statusDay(currentDay())==='partial'||S.plans[currentDay()]?1:0)),'manual')
 S.pins[id]=true;save(true)
 btn.textContent='Đã thêm · '+vocab[id].v[0];btn.disabled=true
 toast(vocab[id].v[0]+' · '+vocab[id].v[1])
}
function termButtons(id){
 const arr=linkedTerms(id)
 return arr.length?`<div class="termRow"><small>Thêm vào lượt ôn</small>${arr.map(k=>txtBtn('+ '+E(vocab[k].v[0]),`addTerm('${k}',this)`,'termChip',`title="${E(vocab[k].v[1])}"`)).join('')}</div>`:''
}

let checkWords=null
function quizWords(d=0){
 const ids=d&&openDay(d)?deckFor(dayAt(d)):matchingWords()
 if(!ids.length)return toast('Hãy chọn nhóm từ trước.')
 const due=new Set(dueWords())
 const ranked=ids.map(id=>[id,(due.has(id)?5:!S.rated[id]?2:S.rated[id].level===0?3:0)+Math.random()])
 const queue=ranked.sort((a,b)=>b[1]-a[1]).slice(0,d?12:10).map(([id])=>{
  const options=[id],en=vocab[id].v[0],mean=vocab[id].v[1]
  const terms=new Set(normalize(mean).split(/[^a-z]+/).filter(s=>s.length>2))
  for(let z=0;z<150&&options.length<4;z++){
   const k=allWords[Math.floor(Math.random()*allWords.length)],v=vocab[k].v
   if(!options.includes(k)&&!normalize(v[1]).split(/[^a-z]+/).some(s=>terms.has(s))&&!normalize(v[2]).includes(' '+normalize(en)+' ')&&!options.some(k2=>vocab[k2].v[1]===v[1]))options.push(k)
  }
  for(let j=options.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[options[k],options[j]]=[options[j],options[k]]}
  return {id,options}
 })
 checkWords={queue,index:0,d};go('recall')
}
function recallPick(k){
 const q=checkWords.queue[checkWords.index]
 if(q.pick)return
 q.pick=k;remember(q.id,q.id===k,currentDay(),'quiz');save(true);render(true)
}
function recall(){
 if(!checkWords)return back('Về kho từ','words')+'Mở lại bài kiểm tra trong kho từ.'
 const {index,queue,d}=checkWords,q=queue[index],head=d?back('Bài hôm nay'):back('Về kho từ','words')
 if(!q){
  const missed=queue.filter(o=>o.pick!==o.id)
  return `<div class="study">${head}<section class="panel report"><h2>Nhớ đúng ${queue.length-missed.length}/${queue.length} mục</h2><p>${missed.length?'Các mục dưới đây sẽ được ưu tiên ôn lại.':'Bạn đã nhớ đúng cả lượt.'}</p>${missed.map(o=>`<p><b lang="en">${E(vocab[o.id].v[0])}</b> · ${E(vocab[o.id].v[1])}</p>`).join('')}<div class="actions">${d?txtBtn('Ôn lại từ',`quizWords(${d})`,'outline')+txtBtn('Sang Part 5',`lesson(${d},3)`):txtBtn('Về kho từ',`go('words')`,'outline')+txtBtn('Luyện tiếp','quizWords()')}</div></section></div>`
 }
 const [w,vi,eg]=vocab[q.id].v
 return `<div class="study">${head}<section class="panel reviewQuiz"><div class="row between">${chip('Chọn nghĩa theo câu','light')}<b>${index+1} / ${queue.length}</b></div>${bar(index+1,queue.length)}<div class="row"><h1 lang="en">${E(w)}</h1>${pinBtn(q.id)}</div><p lang="en">${E(eg)}</p><div class="choices">${q.options.map((id,i)=>txtBtn(`<b>${'ABCD'[i]}</b> <span>${E(vocab[id].v[1])}</span>`,`recallPick('${id}')`,'option '+(q.pick?q.id===id?'correct':q.pick===id?'wrong':'':''),q.pick?'disabled':'')).join('')}</div>${q.pick?`<div class="explain"><strong>${q.pick===q.id?'Đúng':'Cần ôn lại'}</strong><p>${E(w)} · ${E(vi)}</p></div><div class="actions">${txtBtn(index===queue.length-1?'Xem kết quả':'Từ tiếp theo','checkWords.index++;render()')}</div>`:''}</section></div>`
}

function reviseWords(){
 if(!S.lex)S.lex={}
 for(const [key,record] of Object.entries(S.rated))if(!S.lex[key]&&vocab[key]){
  const last=days.filter(day=>S.voc[day.d]?.[key]!==undefined).at(-1)?.d||currentDay()
  S.lex[key]={due:last+1,miss:record.level?0:1,box:record.level?1:0,last,reason:record.level?'review':'card'}
 }
}
function initializeCourse(){
 S={...initial(),...S}
 reloadPapers()
 const d=currentDay()
 if(!openDay(S.day))S.day=d
 reviseWords()
 if(d>1&&!S.complete[d]&&!S.adapt[d]&&!S.plans[d]){
  if(!S.collected[d-1])S.collected[d-1]=assignWords(dayAt(d-1))
  planNext(d)
  save()
 }
}
function finishAndPlan(d){
 if(!openDay(d))return
 const day=dayAt(d)
 if(!vocDone(day)||day.groups.some(g=>!state(g).done)){lesson(d,resume(day));return}
 if(!S.complete[d]){
  S.complete[d]=Date.now()
  S.collected[d]=assignWords(day)
  const next=currentDay()
  if(!S.complete[next]){
   planNext(next)
   if(!S.plans[next])S.plans[next]=deckFor(dayAt(next))
  }
 }
 save(true);render();toast('Đã hoàn thành ngày '+pad(d))
}
function groupHints(d){
 const x=S.adapt[d]
 if(!x)return []
 const entries=[]
 for(const [k,id] of Object.entries(x.slots)){
  const g=vault.get(id),was=original[d-1][k].p
  entries.push(was===g.p?'Đổi bài Part '+g.p+' để ôn đúng dạng còn vướng':`Thay ${original[d-1][k].qs.length} câu Part ${was} bằng ${g.qs.length} câu Part ${g.p}`)
 }
 if(x.more.length)entries.push(x.challenge?"Thử sức với một câu Part 5 nâng cao":`Thêm ${x.more.length} câu Part 5`)
 return entries
}
function advice(d,report=false){
 if(!d)return ''
 const x=S.adapt[d],changes=groupHints(d),focus=x?.focus||[],memo=S.collected[d-1]||[]
 const m=focus.length?model(d):null
 const heading=d===1?'Làm quen với đề đầu tiên':changes.length?`Ngày ${pad(d)} · ${focus.map(partLabel).join(', ')}`:`Ngày ${pad(d)} · Giữ đề theo lịch`
 const detail=d===1?'Làm theo sức mình. Nếu chưa chắc, bấm “Đoán” để web biết dạng nào cần luyện thêm.':changes.length?changes.join('. ')+'.':x?'Chưa cần đổi nhóm câu. Tiếp tục theo lộ trình và ôn lại những từ còn vướng.':'Bài đã mở được giữ nguyên để bạn học tiếp.'
 const details=focus.map(p=>{
  if(p===5&&x.challenge)return ''
  const included=[...Object.values(x.slots),...x.more].map(id=>vault.get(id)).filter(g=>g.p===p).flatMap(g=>g.qs.map(concept))
  const t=m[p].gaps.find(t=>included.includes(t.tag))||m[p].gaps[0]
  return t?`<li><b>Part ${p} · ${E(t.tag)}</b> · ${t.correct}/${t.n} đúng lần đầu${t.n===t.correct?' nhưng có câu đoán':''}.</li>`:''
 }).join('')
 const terms=deckFor(dayAt(d)).filter(id=>memo.includes(id))
 return `<section class="tutor ${report?'nextPlan':''}"><div class="stamp blue">${ic('target',23)}</div><div class="grow"><div class="eyebrow">${report?'Đề kế tiếp':'Gia sư tự điều chỉnh'}</div><strong>${heading}</strong><p>${detail}</p>${details?`<ul>${details}</ul>`:''}${terms.length?`<p><b>Từ trong câu chưa chắc</b> · ${terms.map(id=>E(vocab[id].v[0])).join(', ')}</p>`:''}<button class="textLink" onclick="stats()">Xem phân tích từng Part ${ic('right',15)}</button></div></section>`
}
function showModel(){
 const ids=gradedQs(),d=currentDay()
 const profile=model(Math.min(61,d+1)),done=finished()
 const parts=profile.slice(5),strong=parts.filter(x=>x.maintain)
 const weak=parts.filter(x=>x.gaps.length&&!x.maintain&&x.ready).sort((a,b)=>b.priority-a.priority)
 popup('Phân tích từng Part',`<div class="counts"><div><b>${done}/60</b>Ngày xong</div><div><b>${streak()}</b>Ngày liên tiếp</div><div><b>${ids.filter(right).length}/${ids.length}</b>Câu đúng</div><div><b>${Object.keys(S.rated).length}</b>Thẻ đã ôn</div></div>
 <section class="focusBlurb"><b>${weak.length?'Ưu tiên '+weak.slice(0,2).map(x=>partLabel(x.p)).join(', '):done===60?'Bạn đã đi hết 60 ngày':'Đang theo dõi từng dạng câu'}</b>
 <p>${strong.length?`Duy trì ${strong.map(a=>partLabel(a.p)).join(', ')}. `:''}Mỗi câu được tính một lần. Số bên phải là kết quả thực, kể cả câu đoán đúng.</p></section>`+
 parts.map(a=>{
  const t=a.gaps[0]
  return `<div class="stat"><div class="row between"><b>Part ${a.p} · ${a.name}</b><span>${a.n?a.correct+'/'+a.n+' · '+Math.round(a.correct/a.n*100)+'%':'Chưa làm'}</span></div>${bar(a.correct,a.n)}
  ${a.n?`<small>${!a.ready?'Đang lấy mẫu':a.maintain?'Duy trì':weak.slice(0,2).includes(a)?'Ưu tiên luyện':'Theo lịch'} · ${a.dates.size} buổi${a.assist?' · '+a.assist+' câu đoán đúng':''}</small>`:''}
  ${t?`<details class="weakTags"><summary>${E(t.tag)} · ${t.correct}/${t.n} đúng</summary>${a.gaps.map(t=>`<p>${E(t.tag)} · đúng ${t.correct}/${t.n} lần</p>`).join('')}${txtBtn('Luyện Part '+a.p,`$('modal').close();startTrial('part',${a.p})`,'textLink')}</details>`:''}</div>`}).join('')+
 `<details class="learnHelp"><summary>Web chọn đề thế nào?</summary><p>Web xem từng câu, dạng bài, độ khó và kết quả gần đây. Câu đánh dấu “Đoán” vẫn được tính điểm khi đúng. Web sẽ kiểm tra lại dạng đó sớm hơn. Các câu chung một đoạn có trọng số nhỏ hơn các câu độc lập.</p><p>Part cần có dữ liệu qua ít nhất hai buổi mới được đổi lịch so với Part khác. Từ vựng và câu ngữ pháp có thể được ôn ngay buổi sau. Làm lại trong Sổ lỗi giúp giảm ưu tiên mà vẫn giữ kết quả ban đầu.</p><p>Mốc ${S.aim} là mục tiêu tổng điểm của bạn. Gate 550 chỉ theo dõi kết quả Reading. Tỉ lệ đúng ở từng Part không quy đổi thành điểm TOEIC. Đây là cách chọn đề của Gate 550, chưa được hiệu chuẩn với kết quả thi thật.</p></details>`)
}
function validateExtras(x,r){
 if(x.aim===650)r.aim=650
 const valid=k=>/^(?:[1-9]|[1-5][0-9]|60)$/.test(k)
 const used=new Set(),mix={}
 for(const [day,xp] of Object.entries(x.adapt||{})){
  if(!valid(day)||+day===1||!xp||!Array.isArray(xp.more)||xp.more.length>2||typeof xp.slots!=='object')throw Error()
  const m={slots:{},more:[],focus:[],from:+day-1,challenge:xp.challenge===true}

  for(const [slot,id] of Object.entries(xp.slots)){
   const g=vault.get(id)
   if(!g||used.has(id)||slot!=='1'||g.p<6)throw Error()

   used.add(id);m.slots[slot]=id;m.focus.push(g.p)
  }
  for(const id of xp.more){
   if(vault.get(id)?.p!==5||used.has(id))throw Error()
   used.add(id);m.more.push(id)
  }
  if(m.more.length){
   m.focus.push(5)
   const g=mixGroup(+day,m);g.keys=g.qs.map((_,i)=>g.id+'-'+i);mix[g.id]=g
  }
  r.adapt[day]=m
 }
 for(const [day,arr] of Object.entries(x.collected||{}))if(valid(day)&&Array.isArray(arr))r.collected[day]=arr.filter(id=>typeof id==='string'&&Object.hasOwn(vocab,id)).slice(0,3)
 for(const id of Object.keys(x.seen||{}))if(vault.has(id))r.seen[id]=true
 for(const [id,v] of Object.entries(x.lex||{})){
  if(!Object.hasOwn(vocab,id)||!v||!Number.isInteger(v.due)||v.due<1||v.due>90||!Number.isInteger(v.box)||v.box<0||v.box>5||!Number.isInteger(v.miss)||v.miss<0)continue
  r.lex[id]={due:v.due,box:v.box,miss:v.miss,last:Number.isInteger(v.last)?v.last:0,reason:['card','quiz','question','manual','review'].includes(v.reason)?v.reason:'review'}
 }
 return {mix,used}
}

const partsList=gs=>[...new Set(gs.map(g=>g.p))].map(n=>'Part '+n).join(', ')
const nRated=day=>deckFor(day).filter(id=>S.voc[day.d]?.[id]!==undefined).length
const vocDone=day=>nRated(day)===deckFor(day).length

function blocks(day){
 const d=day.d,[short,text]=day.groups,n=deckFor(day).length
 return [
 ['cards','orange','Từ vựng',`${n} thẻ · Nhớ mặt chữ và nghĩa`,5,vocDone(day),'v'],
 ['doc','purple','Hoàn thành câu',`Part 5 · ${short.qs.length} câu`,short.qs.length+2,state(short).done,3],
 ['book','blue',pNames[text.p],`Part ${text.p} · ${text.qs.length} câu · ${text.docs.length} văn bản`,text.docs.length>1?10:8,state(text).done,4],
 ['list','green','Chữa bài','Xem lời giải và ôn lại câu chưa chắc',4,!!S.complete[d],'end']]
}

function resume(day){return blocks(day).find(x=>!x[5])?.[6]??'end'}
function lesson(d,i){if(!openDay(d))return toast(lockedMsg());S.day=d;shownWeek=week(d);save();go(i==='end'?`summary/${d}`:`study/${d}/${i}`)}
function weekSwitcher(w,fn){return `<div class="row gap6">${txtBtn(ic('left',17),`${fn}(${w-1})`,'mini',`aria-label="Tuần trước" ${w===0?'disabled':''}`)}${txtBtn(ic('right',17),`${fn}(${w+1})`,'mini',`aria-label="Tuần sau" ${w===8?'disabled':''}`)}</div>`}
function shiftWeek(i){shownWeek=i;render(true)}
function timeline(day){
 const w=shownWeek,ds=rangeOf(w)
 return `<div class="row between"><strong>${w<8?'Tuần '+(w+1):'Tổng ôn'}</strong>${weekSwitcher(w,'shiftWeek')}</div><div class="dates">${ds.map(x=>`<button title="Ngày ${x.d} · ${E(x.title)}" aria-label="Ngày ${x.d} ${E(x.title)}" ${openDay(x.d)?`onclick="choose(${x.d})"`:`disabled aria-disabled="true"`} class="${statusDay(x.d)} ${day.d===x.d?'current':''}">${S.complete[x.d]?ic('check',17):openDay(x.d)?pad(x.d):pad(x.d)+ic('lock',11)}</button>`).join('')}</div>`
}
function pinBtn(id){return icoBtn('bookmark',S.pins[id]?'Bỏ lưu từ':'Lưu từ',`pin('${id}',this)`,S.pins[id]?'pinned':'')}
function pin(id,b){S.pins[id]=!S.pins[id];save();b.classList.toggle('pinned',S.pins[id]);b.ariaLabel=b.title=S.pins[id]?'Bỏ lưu từ':'Lưu từ';toast(S.pins[id]?'Đã thêm vào từ đã lưu':'Đã bỏ lưu từ');if(route()[0]==='words')filterWords()}

function turnWord(v){peek=(peek+v+12)%12;render(true)}
function quickWord(day){
 const id=day.d+'-'+peek,[word,vi,example]=day.words[peek]
 return `<div class="panel wordDaily"><div class="row between"><h2>Từ trong ngày</h2>${pinBtn(id)}</div>
 <div class="peek"><div class="row"><h3 lang="en">${E(word)}</h3></div><div>${E(vi)}</div><p lang="en">${E(example)}</p></div>
 <div class="row between"><span class="muted">${peek+1} / 12</span><div class="row gap6">${icoBtn('left','Từ trước','turnWord(-1)')}${icoBtn('right','Từ tiếp','turnWord(1)')}</div></div></div>`
}
function home(){
 const day=now(),d=day.d, bs=blocks(day),n=finished(),q=bs.filter(b=>b[5]).length
 const done=S.complete[d],weekTxt=d>56?'Tổng ôn':`Tuần ${week(d)+1}`
 const name=day.title.replace(/^.*? · /,'')
 return `<div class="dashboard"><div><section class="hero">
 <div class="row heroTop">${chip('NGÀY '+pad(d)+' / 60','onBlue')}<span>${weekTxt}</span></div>
 <h1 class="${name.length>20?'long':''}">${E(name)}</h1>
 <div class="heroMeta row"><span>${ic('time',18)}${bs.reduce((a,b)=>a+b[4],0)} phút</span><i></i><span>${ic('stack',18)}${totalQ(day.groups)} câu hỏi</span></div>
 ${txtBtn(ic(done?'list':'play',19)+(done?'Xem kết quả':statusDay(d)?'Tiếp tục học':'Bắt đầu học'),`lesson(${d},'${resume(day)}')`,'heroBtn')}</section>
 <div class="homeHead row between"><h2>Bài học hôm nay</h2><span>${q}/4 phần hoàn thành</span></div>
 <section class="panel courseList">${bs.map(([k,c,t,txt,time,completed,i])=>`<button class="lessonItem" onclick="lesson(${d},'${i}')">${stamp(k,c)}<span class="grow"><strong>${t}</strong><small>${txt}</small></span>${completed?chip(ic('check',15)+' Xong','passed'):`<span class="duration">${time} phút</span>`}${ic('right',19)}</button>`).join('')}</section>
 ${done&&finished()<60?`<div class="actions">${txtBtn("Học tiếp ngày "+pad(currentDay()),`choose(${currentDay()})`)}</div>`:advice(d)}<div class="tip">${ic('light',21)}<div><strong>Mẹo hôm nay</strong><p>${passageTip(day)}</p></div></div></div>
 <aside><section class="panel progressBox"><div class="row between"><h2>Tiến độ học</h2>${icoBtn('chart','Thống kê từng Part','stats()','blueBtn')}</div>
 <div class="track"><div class="ring" style="--pct:${n*6}deg"><div><b>${Math.round(n*100/60)}%</b></div></div><div><div class="big"><strong>${n}</strong> / 60 ngày</div><span class="muted">Đã hoàn thành</span></div></div>
 <div class="goal">${ic('target',20)}Mục tiêu <strong>TOEIC ${S.aim}</strong></div>
 <div class="calendar">${timeline(day)}<a href="#road" class="textLink">Xem toàn bộ lộ trình</a></div></section>${quickWord(day)}
 </aside></div>`
}
function roadmap(){
 return tit('60 ngày · 20–30 phút mỗi ngày','Lộ trình học',`Đã hoàn thành ${finished()} ngày. Xong một ngày, bấm “Hoàn thành” trong Chữa bài để mở ngày kế tiếp. Có thể học bù bất cứ lúc nào.`,txtBtn(ic('chart')+' Xem thống kê','stats()','outline'))+
 `<section class="panel roadIntro"><h3>Reading và từ vựng</h3><p>Mỗi ngày ôn thẻ từ, luyện Part 5 rồi làm một bài Part 6 hoặc Part 7. Bấm “Đoán” ở câu chưa chắc để ôn lại đúng chỗ. Sau khi hoàn thành, bài kế tiếp sẽ được điều chỉnh theo kết quả đọc của bạn.</p></section>`+
 weekNames.map((name,w)=>`<details class="panel roadmap" ${w===week(S.day)?'open':''}><summary><div class="grow"><div class="eyebrow">${w===8?'Tổng ôn':'Tuần '+(w+1)} · Ngày ${pad(w*7+1)}–${Math.min(60,w*7+7)}</div><h2>${name}</h2></div><span class="muted">${rangeOf(w).filter(x=>S.complete[x.d]).length}/${rangeOf(w).length} ngày</span>${ic('right')}</summary>
 <p>${aims[w]}</p>${rangeOf(w).map(day=>`<button class="dayLine ${S.day===day.d?'active':''}" ${openDay(day.d)?`onclick="choose(${day.d})"`:'disabled'}><span class="dayNo ${statusDay(day.d)}">${pad(day.d)}</span><div class="grow"><strong>${day.title}</strong><small>${partsList(day.groups)} · ${dayQs(day).length} câu</small><small>${passageTip(day)}</small></div>${S.complete[day.d]?stamp('check','green'):openDay(day.d)?ic('right'):ic('lock',18)}</button>`).join('')}</details>`).join('')
}

function studyHead(day,tx,stage){
 const w=day.d>56?'Tổng ôn':`Tuần ${week(day.d)+1}`
 return `<div class="studyhead">${back('Bài hôm nay')}<div class="row between"><div><div class="eyebrow">${w} · Ngày ${pad(day.d)}</div><h1>${E(tx)}</h1></div><div class="tabs">${blocks(day).map((b,i)=>txtBtn((b[5]?ic('check',14):'')+['Từ','Part 5','Part '+day.groups[1].p,'Chữa'][i],`lesson(${day.d},'${b[6]}')`,i===stage?'active':'')).join('')}</div></div></div>`
}
let flip=false,deck=[],cursor=0,deckCompleted=false,deckRoute=''
function initDeck(day,custom=false){
 if(!custom){
  if(!S.plans[day.d]){S.plans[day.d]=deckFor(day);save()}
  deck=S.plans[day.d].slice()
  const first=deck.findIndex(id=>S.voc[day.d]?.[id]===undefined)
  cursor=first<0?0:first
 }else{cursor=0;if(!deck.length)deck=allWords.slice(0,12)}
 flip=false;deckCompleted=false
}
function flipNow(){flip=!flip;render(true)}
function rate(level){
 const id=deck[cursor], day=dayAt(route()[1]), custom=route()[0]==='deck'
 remember(id,!!level,currentDay())
 if(!custom){S.voc[day.d]??={};S.voc[day.d][id]=level}
 save(true);flip=false
 if(cursor+1<deck.length)cursor++
 else deckCompleted=true
 render()
}
function deckAgain(){cursor=0;deckCompleted=false;flip=false;render()}
function flash(day,custom=false){
 const head=custom?`${back('Kho từ vựng','words')}<h1>Ôn bằng thẻ</h1>`:studyHead(day,'Từ vựng',0)
 if(deckCompleted)return `<div class="study">${head}<div class="panel center bigCard">${stamp('check','green')}<h2>Đã ôn ${deck.length} thẻ</h2><p>${deck.filter(id=>S.rated[id]?.level===1).length} thẻ đã nhớ · ${deck.filter(id=>S.rated[id]?.level===0).length} thẻ cần ôn lại.</p><div class="actions">${txtBtn('Ôn lại tập thẻ','deckAgain()','outline')}${custom?txtBtn('Về kho từ',`go('words')`):txtBtn('Kiểm tra mặt chữ',`quizWords(${day.d})`,'outline')+txtBtn('Sang Part 5',`lesson(${day.d},3)`)}</div></div></div>`
 const id=deck[cursor],w=vocab[id],[word,vi,example]=w.v
 return `<div class="study">${head}<div class="panel flash"><div class="row between">${chip(wordLabel(id)+(!custom&&S.lex[id]&&S.lex[id].due<=day.d?' · Ôn lại':''),'light')}<b>${cursor+1} / ${deck.length}</b></div>${bar(cursor+1,deck.length)}
 <div class="flashBody"><div class="row centered"><h2 lang="en">${E(word)}</h2>${pinBtn(id)}</div>
 <p lang="en">${E(example)}</p>${flip?`<div class="translation">${E(vi)}</div>`:'<p class="muted">Thử tự nhớ nghĩa trước khi lật thẻ.</p>'}</div>
 <div class="actions">${flip?txtBtn('Cần ôn lại','rate(0)','outline')+txtBtn(ic('check')+' Đã nhớ','rate(1)'):txtBtn(ic('cards')+' Lật thẻ','flipNow()')}</div>
 </div><div class="tip">${ic('light')}<p>${custom?'Tự đặt một câu với từ đang học. Những từ được đánh dấu “Cần ôn lại” nằm trong kho từ.':'Mỗi buổi có 6 từ chính và tối đa 2 từ nền. Từ quên được ưu tiên vào buổi kế tiếp. Khi nhớ đúng, khoảng cách ôn tăng dần 1, 3, 7, 14 và 30 buổi. Mỗi ngày chọn tối đa 4 thẻ đến hạn.'}</p></div></div>`
}
function addGuess(id,b){
 const g=items[id].g
 if(!validLesson(g)||state(g).done)return
 const a=edit(g);a.flag[id]=!a.flag[id];save(true)
 b.classList.toggle('flagged',a.flag[id]);b.setAttribute('aria-pressed',!!a.flag[id])
}
function answer(id,i,practice){
 let g=items[id].g
 if(practice){if(practice.scored)return;practice.pick[id]=i}
 else {if(!validLesson(g)||state(g).done)return;const a=edit(g);a.pick[id]=i;save(true)}
}
function grade(gid,isPractice){
 const g=groups[gid];if(!isPractice&&(!validLesson(g)||state(g).done))return
 const a=isPractice?attempt:edit(g)
 const ids=isPractice?attempt.ids:g.keys
 let missing=ids.find(id=>a.pick[id]===undefined)
 if(missing){toast('Chọn đủ đáp án. Nếu chưa chắc, hãy đánh dấu câu đoán.');$('q'+missing)?.scrollIntoView({block:'center'});return}
 if(isPractice){
  a.scored=true;if(vault.has(gid))S.seen[gid]=true
  ids.forEach(id=>{if(needs(id))S.fixed[id]=a.pick[id]===items[id].q[2]})
 }else{a.done=true;a.at=Date.now()}
 save(true)
 render()
 $(`q${ids.find(id=>a.pick[id]!==items[id].q[2])||ids[0]}`)?.scrollIntoView({block:'center'})
}
function question(id,a,num,checked,practice=false,testId=-1){
 const {g,q}=items[id],chosen=a.pick[id],good=chosen===q[2],intro=q[0]

 const options=q[1].map((o,k)=>{
  const label='ABCD'[k]
  const c=checked?k===q[2]?'correct':chosen===k?'wrong':'':''
  return `<label class="option ${c}"><input type="radio" aria-label="Đáp án ${label}, ${E(o)}" name="${id}" ${chosen===k?'checked':''} ${checked?'disabled':''} onchange="${testId>=0?`testSelect(${testId},'${id}',${k})`:`answer('${id}',${k},${practice?'attempt':'null'})`}"><b>${label}</b><span lang="en">${E(o)}</span>${c?ic(c==='wrong'?'x':'check',18):''}</label>`
 }).join('')
 const guess=practice?'':checked?a.flag[id]?chip('Đã đoán','amber'):'':txtBtn(ic('flag',16)+' Đoán',`addGuess('${id}',this)`,'flag '+(a.flag[id]?'flagged':''),`aria-pressed="${!!a.flag[id]}"`)
 return `<div class="question" id="q${id}"><div class="row between"><div class="row"><strong>Câu ${num}</strong>${checked?chip(good?'Đúng':chosen===undefined?'Bỏ trống':'Sai',good?'passed':'rose'):''}</div>${guess}</div>
 <div class="stem" lang="en">${E(intro).replace('______','<span class="gap">_______</span>')}</div>

 <div class="choices">${options}</div>
 ${checked?`<div class="explain"><strong>${'ABCD'[q[2]]} · ${E(q[4])}</strong><p>${E(q[3])}</p>${termButtons(id)}</div>`:''}</div>`
}
function material(g,checked){

 const docs=g.docs?.map(([name,s])=>`<div class="doc" lang="en"><h3>${E(name)}</h3><div>${E(s).replace(/\[([1-4])\]/g,(m,n)=>g.p===7?`<mark>${m}</mark>`:`<mark>${checked?E(g.qs[n-1][1][g.qs[n-1][2]]):m+' ______'}</mark>`)}</div></div>`).join('')||''
 return docs
}
function groupUI(g,attemptData=null){
 const isTrial=!!attemptData, a=attemptData||state(g),checked=isTrial?a.scored:a.done,ids=isTrial?a.ids:g.keys
 const idx=dayAt(g.day).groups.indexOf(g)
 const bottom= !checked?txtBtn(ic('list')+' Chấm bài',`grade('${g.id}',${isTrial})`):isTrial?txtBtn('Luyện lại','repeatTrial()','outline')+txtBtn(trialPos+1<trialQueue.length?'Câu tiếp theo':'Xong',`nextTrial()`):txtBtn(idx===1?'Xem kết quả':'Sang Part '+dayAt(g.day).groups[1].p,`lesson(${g.day},'${idx===1?'end':4}')`)
 return `<div class="quizWrap ${g.p===5?'simple':''}">${g.p===5?'':`<section class="panel paper">${material(g,checked,isTrial)}</section>`}
 <section class="panel questions">${ids.map((id,j)=>question(id,a,isTrial?j+1:1+j+totalQ(dayAt(g.day).groups.slice(0,idx)),checked,isTrial)).join('')}
 <div class="row between endButtons"><span>${checked?'<strong>'+ids.filter(id=>items[id].q[2]===a.pick[id]).length+'/'+ids.length+' đúng</strong>':`${ids.length} câu`}</span><div class="row">${bottom}</div></div></section></div>`
}

function groupPage(day,idx){
 const g=day.groups[idx]
 return `${studyHead(day,'Luyện đọc · '+day.title.split(' · ').at(-1),idx+1)}
 <div class="row quizHead between"><h2>Part ${g.p} · ${pNames[g.p]}</h2>${chip(g.qs.length+' câu','light')}</div>
 ${groupUI(g)}<div class="tip">${ic('light')}<p>${passageTip(day)}</p></div>`
}
function passageTip(day){
 const g=day.groups[1]
 if(!g.id.startsWith('x'))return day.tip
 return g.p===6?'Đọc cả câu trước và câu sau chỗ trống. Với câu cần chèn, tìm chi tiết nối hai ý.':'Xem tiêu đề và người gửi trước. Đối chiếu từng đáp án với thông tin cụ thể trong bài.'
}

function doneDay(d){finishAndPlan(d)}
function summary(day){
 const d=day.d, qs=dayQs(day), rated=qs.filter(graded), redo=qs.filter(needs), cert=rated.filter(id=>right(id)&&!marked(id)),full=rated.length===qs.length&&vocDone(day), done=S.complete[d]
 const next=days.find(day=>!S.complete[day.d])
 return `<div class="study">${studyHead(day,'Chữa bài',3)}
 <div class="panel report"><div class="row between"><h2>${done?'Đã hoàn thành':full?'Kết quả lần đầu':'Đang học'} · Ngày ${pad(d)}</h2>${chip(`${rated.length}/${qs.length} câu đã chấm`,'light')}</div>
 <div class="counts">${[[rated.filter(right).length,'Câu đúng'],[rated.length-rated.filter(right).length,'Câu sai'],[rated.filter(marked).length,'Đánh dấu đoán'],[cert.length,'Đúng không đoán']].map(e=>`<div><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div>
 <p class="muted">Chọn từng phần để xem đáp án và lời giải. Dấu đoán có thể trùng với câu đúng hoặc sai.</p>
 <button class="scoreLine" onclick="lesson(${d},'v')"><b>Từ vựng</b><span>${nRated(day)}/${deckFor(day).length} thẻ</span>${ic('right',18)}</button>
 ${day.groups.map((g,i)=>`<button class="scoreLine" onclick="lesson(${d},${i+3})"><b>Part ${g.p} · ${pNames[g.p]}</b><span>${state(g).done?g.keys.filter(right).length+'/'+g.qs.length+' đúng':'Chưa chấm'}</span>${ic('right',18)}</button>`).join('')}
 ${redo.length?`<div class="tip">${ic('again')}<div><strong>${redo.length} câu sai hoặc đoán</strong><p>${E([...new Set(redo.map(id=>items[id].q[4]))].slice(0,5).join(' · '))}</p></div></div>`:''}
 ${done&&next?advice(next.d,true):""}
 ${done&&[14,28,42,60].includes(day.d)?'<div class="tip">'+ic('time')+'<div>Đã hết chặng. Khi có thêm 15 phút, vào <a class="textLink" href="#sources">Đề mẫu</a> để tự kiểm tra.</div></div>':''}
 <div class="actions">${redo.length?txtBtn('Làm lại '+redo.length+' câu',`startTrial('day',${d})`,'outline'):''}${done?(next?txtBtn('Mở ngày '+pad(next.d),`choose(${next.d})`):txtBtn('Xem tổng kết','stats()')):txtBtn(full?'Hoàn thành ngày '+pad(d):'Học phần còn thiếu',`doneDay(${d})`)}</div></div></div>`
}

function matchingWords(){
 const t=normalize(search),due=new Set(dueWords())
 const matches=orderWords.filter(id=>{
  const w=vocab[id]
  return (!vweek||w.d===vweek||S.plans[vweek]?.includes(id))&&(vfilter==='all'||(vfilter==='pins'&&S.pins[id])||(vfilter==='weak'&&(S.rated[id]?.level===0||S.lex[id]?.reason==='question'))||(vfilter==='core'&&w.i<6)||(vfilter==='plus'&&w.i>=6)||(vfilter==='basics'&&basicSet.has(id))||(vfilter==='due'&&due.has(id))||(vfilter==='new'&&!S.rated[id]))&&w.search.includes(t)
 })
 if(!t)return matches
 const rank=id=>{const k=normalize(vocab[id].v[0]);return k===t?0:k.startsWith(t)?1:k.includes(t)?2:normalize(vocab[id].v[1]).includes(t)?3:4}
 return matches.sort((a,b)=>rank(a)-rank(b))
}

let showLimit=24
function filterWords(more=false){
 if(more)showLimit+=36;else showLimit=24
 const ids=matchingWords()
 $('vtotal').textContent=ids.length+' mục'
 $('rows').innerHTML=(ids.slice(0,showLimit).map(id=>{
 const {v:[w,vi,eg],d,i}=vocab[id]
 return `<article class="wordRow"><div class="grow"><div class="row"><b lang="en">${E(w)}</b></div><p>${E(vi)}</p><p lang="en" class="example">${E(eg)}</p><small>${wordLabel(id)}${S.rated[id]?(S.rated[id].level?' · Đã nhớ':' · Cần ôn'):''}${S.lex[id]?.due<=60?' · Hẹn ôn '+pad(S.lex[id].due):''}</small></div>${pinBtn(id)}</article>`
 }).join('')||'<div class="empty">Chưa có từ phù hợp. Thử đổi bộ lọc hoặc tìm từ khác.</div>')+(ids.length>showLimit?txtBtn('Hiện thêm','filterWords(true)','outline more'):'')
}
function practiceWords(){
 let ids=matchingWords()
 if(!ids.length){toast('Chọn nhóm có từ để ôn.');return}
 const due=new Set(dueWords());const rank=id=>due.has(id)?0:!S.rated[id]?1:S.rated[id].level?3:2
 deck=ids.sort((a,b)=>rank(a)-rank(b)).slice(0,12)
 deckRoute='';go('deck')
}
function words(){
 return tit(four(allWords.length)+' mục · '+four(singleCount)+' từ viết liền và '+four(allWords.length-singleCount)+' cụm từ','Kho từ vựng','Chọn bộ lọc để ôn tối đa 12 thẻ hoặc kiểm tra nghĩa qua 10 câu. Từ cần ôn sẽ quay lại theo kết quả của bạn.',`<div class="row gap6">${txtBtn(ic('cards')+' Ôn thẻ','practiceWords()','outline')}${txtBtn(ic('list')+' Kiểm tra','quizWords()')}</div>`)+
`<section class="panel"><div class="filters"><label class="search">${ic('search')}<input type="search" aria-label="Tìm từ" value="${E(search)}" oninput="search=this.value;filterWords()" placeholder="Tìm từ, nghĩa hoặc ví dụ"></label>
 <select aria-label="Ngày" onchange="vweek=Number(this.value);filterWords()"><option value="0">Tất cả ngày</option>${days.map(x=>`<option value="${x.d}" ${vweek===x.d?'selected':''}>Ngày ${pad(x.d)} · ${E(x.title)}</option>`).join('')}</select>
 <select aria-label="Loại từ" onchange="vfilter=this.value;filterWords()">${Object.entries({all:'Tất cả từ',basics:'Nền tảng',due:'Đến hạn ('+dueWords().length+')',new:'Chưa học',core:'Từ chính',plus:'Mở rộng',pins:'Đã lưu',weak:'Cần ôn lại'}).map(([k,name])=>`<option ${k===vfilter?'selected':''} value="${k}">${name}</option>`).join('')}</select></div><div id="vtotal" class="muted"></div>
 <div id="rows" class="wordList"></div></section>`
}
let trialQueue=[],trialPos=0,attempt=null,trialBack=''
function errorIds(){return errors().filter(id=>(!bookPart||items[id].g.p===bookPart)&&(bookFilter==='all'||(bookFilter==='open'&&!S.fixed[id])||(bookFilter==='guess'&&marked(id))||(bookFilter==='wrong'&&!right(id))||(bookFilter==='fixed'&&S.fixed[id])))}
function startTrial(from,ref){
 let ids=[]
 if(from==='day'&&openDay(ref))ids=dayQs(dayAt(ref)).filter(needs)
 if(from==='part'){
  let bundles=Object.values(groups).filter(g=>g.p===ref&&(vault.has(g.id)&&!introduced.has(g.id)||validLesson(g)&&state(g).done))
  const suffle=gs=>gs.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
  ids=[...suffle(bundles.filter(g=>!state(g).done&&!S.seen[g.id])),...suffle(bundles.filter(g=>state(g).done||S.seen[g.id]))].slice(0,ref<3?5:ref===5?6:2).flatMap(g=>g.keys)
 }
 if(from==='id'&&items[ref]&&graded(ref))ids=[ref]
 if(from==='book')ids=errorIds().slice(0,12)
 if(!ids.length){toast('Chưa có câu phù hợp.');return}
 trialQueue=ids.map(id=>items[id].g).filter((g,j,all)=>all.indexOf(g)===j).map(g=>({g,ids:g.keys.filter(id=>ids.includes(id))}))
 trialBack=location.hash.slice(1)||'home';trialPos=0;attempt=null;go(from==='part'?'drill':'retry')
}
function repeatTrial(){attempt=null;render()}
function nextTrial(){trialPos++;attempt=null;if(trialPos===trialQueue.length){toast('Đã luyện xong. Kết quả lần đầu được giữ nguyên.');go(trialBack);return}render()}
function trialPage(){
 if(!trialQueue[trialPos])return `<div class="panel">${back('Về bài học')}Hãy chọn lại nhóm câu trong Sổ lỗi hoặc Đề mẫu.</div>`
 const {g,ids}=trialQueue[trialPos]
 if(!attempt)attempt={pick:{},scored:false,ids}
 return back('Kết thúc lượt luyện',trialBack)+tit(`Luyện riêng · Nhóm ${trialPos+1}/${trialQueue.length}`,`Part ${g.p} · ${pNames[g.p]}`,'Lượt luyện này giữ nguyên kết quả lần đầu và tiến độ học.')+groupUI(g,attempt)
}
function partSelect(handler,val){return `<select aria-label="Chọn Part" onchange="${handler}=Number(this.value);render(true)"><option value="0">Tất cả Part</option>${pNames.slice(5).map((x,i)=>`<option value="${i+5}" ${val===i+5?'selected':''}>Part ${i+5} · ${x}</option>`).join('')}</select>`}
function errorBook(){
 const ids=errorIds(),n=errors().length
 return tit('Ôn lại theo từng câu','Sổ lỗi',`${n} câu sai hoặc đã đánh dấu đoán. Làm đúng lần sau sẽ chuyển câu sang nhóm đã sửa.`,ids.length?txtBtn(ic('again')+` Luyện ${Math.min(12,ids.length)} câu`,`startTrial('book')`):'')+
 `<section class="panel"><div class="filters">${partSelect('bookPart',bookPart)}<select aria-label="Lọc lỗi" onchange="bookFilter=this.value;render(true)">${Object.entries({open:'Cần làm lại',all:'Toàn bộ',guess:'Đánh dấu đoán',wrong:'Từng sai',fixed:'Đã sửa'}).map(([k,l])=>`<option value="${k}" ${bookFilter===k?'selected':''}>${l}</option>`).join('')}</select><span>${ids.length} câu</span></div>
 ${ids.length?ids.map(id=>{
 const {d,g,q,i}=items[id]
 return `<button class="dayLine" onclick="startTrial('id','${id}')">${stamp('book','blue')}<div class="grow"><small>Ngày ${pad(d)} · Part ${g.p} · ${E(q[4])}${marked(id)?' · Đã đoán':''}</small><strong>${E(g.p===6?g.docs[0][0]+' · '+(i+1):q[0])}</strong></div>${chip(S.fixed[id]?'Đã sửa':right(id)?'Đúng':'Sai',S.fixed[id]?'passed':right(id)?'amber':'rose')}${ic('right')}</button>`
 }).join(''):`<div class="empty">${stamp('list','green')}<h2>${n?'Không có câu trong nhóm này':'Sổ lỗi đang trống'}</h2><p>${n?'Thử đổi bộ lọc hoặc luyện thêm một bài mới.':'Khi làm bài, đánh dấu “Đoán” nếu chưa chắc. Sau khi chấm, các câu đó và câu sai sẽ tự vào đây.'}</p>${txtBtn('Về bài hôm nay',`go('home')`)}</div>`}</section>`
}
const ext=(url,t)=>`<a class="textLink" href="${url}" target="_blank" rel="noopener noreferrer">${t}</a>`

function sources(){
 const pdf='https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf'
 const iibc='https://www.iibc-global.org/toeic/test/lr/about/format/sample0'
 return tit('Part 5 · Part 6 · Part 7','Đề mẫu và luyện đọc',`Kho ${four(sourceIds.length)} câu Reading có giải thích bằng tiếng Việt. Luyện riêng ưu tiên câu chưa gặp và giữ nguyên điểm bài chính.`)+
 `<div class="row between homeHead"><h2>Luyện theo từng Part</h2>${partSelect('partFilter',partFilter)}</div>
 <section class="panel">${[5,6,7].filter(i=>!partFilter||partFilter===i).map(i=>`<div class="sourceItem">${stamp('book','blue')}<div class="grow"><strong>Part ${i} · ${pNames[i]}</strong><small>${bankCounts[i]} câu tự luyện</small><div class="row">${(i===7?[1,2,3,4]:[0]).map(j=>ext(iibc+i+(j?'_0'+j:'')+'.html','Mẫu IIBC'+(j?' '+j:''))).join('')}</div></div>${txtBtn('Luyện riêng',`startTrial('part',${i})`,'outline')}</div>`).join('')}</section>
 ${checkpointCards()}
 <div class="homeHead"><h2>Tài liệu chính thức</h2></div><section class="panel">
 <div class="row between"><div class="grow"><h3>Đề mẫu ETS</h3><p class="readingNote">Mở phần Reading trong PDF, làm thử rồi kiểm tra đáp án ở cuối tài liệu.</p></div>${ext(pdf,'Mở PDF của ETS')}</div><div class="row sourceLinks">${ext('https://www.ets.org/toeic/test-takers/prepare.html','Học liệu ETS')}${ext('https://iigvietnam.com/vi/bai-thi/bai-thi-toeic','Hướng dẫn của IIG Việt Nam')}${ext('https://www.ets.org/toeic/about/listening-reading.html','Cấu trúc bài thi')}</div>
 <details class="sourceRef"><summary>Muốn luyện nghe riêng trên trang IIBC?</summary>
 <p class="muted">Mở bài mẫu ở tab mới và bấm nút phát ngay tại câu hỏi. Trên trang tiếng Nhật, 正解 là đúng và 不正解 là sai. Bài ngoài trang không ảnh hưởng điểm hay mở khóa ngày học.</p>
 <div class="sourceLinks">${['Mô tả ảnh','Hỏi đáp','Hội thoại','Bài nói ngắn'].map((title,j)=>ext(iibc+(j+1)+'.html',`Part ${j+1} · ${title} ${ic('right',16)}`)).join('')}</div></details></section>
 <div class="tip">${ic('light')}<p>Các bài luyện trong Gate 550 được biên soạn riêng. Tỉ lệ đúng ở đây chỉ phản ánh kết quả luyện đọc.</p></div>`
}

function popup(title,body){
 const el=$('modal');el.innerHTML=`<div class="row between"><h2>${title}</h2>${icoBtn('x','Đóng',`$('modal').close()`)}</div>${body}`;if(!el.open)el.showModal()
}
function stats(){showModel()}
function settings(){
 popup('Cài đặt và sao lưu',`<p>Tiến độ lưu ${okStore?'trên trình duyệt này':'không khả dụng trên trình duyệt này'}. Tải bản sao trước khi xóa dữ liệu hoặc chuyển thiết bị.</p><div class="row">${txtBtn('Tải bản sao','backup()')}${txtBtn('Khôi phục từ tệp',`$('restore').click()`,'outline')}</div>
 <h3 style="margin-top:24px">Mục tiêu luyện tập</h3><select aria-label="Mục tiêu" onchange="S.aim=Number(this.value);save();render(true)"><option value="550" ${S.aim===550?'selected':''}>550 · Nền tảng</option><option value="650" ${S.aim===650?'selected':''}>650 · Thử sức</option></select><p class="muted">Mức thử sức ưu tiên câu khó hơn trong phần bổ sung kể từ lần ghép đề tới. Đề đã mở vẫn giữ nguyên.</p>

 <p>Một ngày được tính vào chuỗi khi bạn ôn thẻ hoặc làm bài. Để đánh dấu đã hoàn thành buổi học, vào Chữa bài và bấm Hoàn thành ngày.</p><p class="muted">Phân tích ngay trên trình duyệt. Không cần khóa API. Không gửi đáp án vào cuộc trò chuyện.<br>Gate 550 · Bộ luyện tập độc lập, không liên kết với ETS.</p>`)
}
function backup(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,course:'Gate550',data:S})],{type:'application/json'}))
 a.download='Gate550-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

function fromPrevious(x){
 // Keep the earlier copy intact under its original key.
 for(const k of Object.keys(x.a||{}))if(/^(?:\d+-[1-4](?:-|$)|x[1-4]-)/.test(k))delete x.a[k]
 for(const xp of Object.values(x.adapt||{})){
  const passage=xp.slots?.['4']
  xp.slots=passage?{1:passage}:{}
 }
 for(const t of sets){
  const test=x.tests?.[t.j]
  if(!test)continue
  const chosen=t.ids.filter(id=>Number.isInteger(test.pick?.[id]))
  if(!chosen.length){delete x.tests[t.j];continue}
  test.pos=limit((Number(test.pos)||0)-10,0,t.sections.length-1)
  if(!test.done)test.until=Math.min(test.until,Date.now()+900000)
 }
 return x
}

function restoreData(raw){
 const {course,version,data}=JSON.parse(raw)
 if(course!=='Gate550'||![1,2].includes(version)||!data||!Number.isInteger(data.day)||data.day<1||data.day>60)throw Error()
 const x=version===1?fromPrevious(data):data

 const r=initial(),has=(v,id)=>Object.hasOwn(v,id),valid=d=>/^[1-9][0-9]?$/.test(d)&&Number(d)<=60
 r.day=x.day
 const {mix,used}=validateExtras(x,r)

 for(const [key,a] of Object.entries(x.a)){
  if(!has(mix,key)&&(!has(groups,key)||key.startsWith('m')||vault.has(key)&&!used.has(key)))throw Error()
  const g=mix[key]||groups[key],y={pick:{},flag:{},done:a.done===true}

  if(Number.isFinite(a.at))y.at=a.at
  for(const id of g.keys){
   if(has(a.pick,id)&&Number.isInteger(a.pick[id])&&g.qs[g.keys.indexOf(id)][1][a.pick[id]]!==undefined)y.pick[id]=a.pick[id]
   else if(a.done)throw Error()
   if(a.flag[id])y.flag[id]=true
  }
  r.a[key]=y
 }
 for(const [k,a] of Object.entries(x.plans)){if(!valid(k)||!Array.isArray(a)||a.length<6||a.length>12||new Set(a).size!==a.length||a.some(id=>typeof id!=='string'||!has(vocab,id)))throw Error();r.plans[k]=a}
 for(const [k,a] of Object.entries(x.voc)){
  if(!valid(k))throw Error()
  r.voc[k]={}
  for(const [id,n] of Object.entries(a))if(has(vocab,id)&&[0,1].includes(n))r.voc[k][id]=n
 }
 for(const [k,v] of Object.entries(x.rated))if(has(vocab,k)&&[0,1].includes(v.level)&&Number.isFinite(v.last))r.rated[k]={level:v.level,last:v.last}
 for(const [k,v] of Object.entries(x.complete))if(valid(k)&&Number.isFinite(v))r.complete[k]=v
 for(const k of Object.keys(x.visits))if(/^\d{4}-\d\d-\d\d$/.test(k))r.visits[k]=1
 for(const k of Object.keys(x.pins))if(has(vocab,k)&&x.pins[k])r.pins[k]=true
 for(const k of Object.keys(x.fixed))if((has(items,k)||Object.values(mix).some(g=>g.keys.includes(k)))&&x.fixed[k])r.fixed[k]=true
 for(const set of sets){
  const test=x.tests?.[set.j]
  if(!test||!Number.isFinite(test.until)||!Number.isInteger(test.pos)||!set.sections[test.pos])continue
  const saved={pick:{},flag:{},done:!!test.done,until:test.until,pos:test.pos}
  for(const id of set.ids)if(Number.isInteger(test.pick[id])&&items[id].q[1][test.pick[id]]!==undefined)saved.pick[id]=test.pick[id]
  r.tests[set.j]=saved
 }
 return r
}
$('restore').onchange=async e=>{
 try{
 const f=e.target.files[0];if(!f)return
 if(f.size>3000000)throw Error()
 const r=restoreData(await f.text())
 if(!confirm('Thay tiến độ trên trình duyệt này bằng bản sao đã chọn?'))return
 S=r;initializeCourse();save();$('modal').close();deckRoute='';shownWeek=week(S.day);checkWords=null;trialQueue=[];attempt=null;go('home');toast('Đã khôi phục tiến độ.')
 }catch{alert('Tệp chưa đúng. Hãy chọn bản sao JSON tải từ Gate 550.')}finally{e.target.value=''}
}

const sets=[[1,14],[15,28],[29,42],[43,60]].map(([start,end],j)=>{
 const all=days.slice(start-1,end).flatMap(d=>d.groups),sections=[]
 for(let p=5;p<=7;p++){
  const pool=all.filter(g=>g.p===p),n=[2,1,4][p-5]
  for(let k=0;k<n;k++){
   const g=pool[Math.ceil((k+1)*pool.length/n)-1]
   sections.push({g,ids:g.keys.slice(0,p===7&&k>=2?2:undefined)})
  }
 }
 const ids=sections.flatMap(x=>x.ids)
 return {j,sections,start,end,ids}
})
let clock
const mins=t=>pad(Math.floor(t/60))+':'+pad(t%60)
const remaining=a=>Math.max(0,Math.min(900,Math.ceil((a.until-Date.now())/1000)))
function closedTest(a){return a?.done||a&&remaining(a)===0}
function checkpointCards(){
 return `<div class="homeHead"><h2>4 bài kiểm tra theo chặng</h2></div><div class="panel exams"><p class="muted">Mỗi chặng có 20 câu Reading, gồm 6 câu Part 5, 4 câu Part 6 và 10 câu Part 7. Đồng hồ 15 phút vẫn chạy nếu rời trang. Xem đáp án sau khi nộp.</p><div class="examList">${sets.map(({j,start,end,ids})=>{
 const a=S.tests[j]
 return `<div><div class="row between"><b>Chặng ${j+1}</b>${chip('15 phút','light')}</div><p>Ngày ${pad(start)}–${pad(end)}</p><small>${!a?'20 câu · 3 Part':closedTest(a)?'Đúng '+ids.filter(id=>a.pick[id]===items[id].q[2]).length+'/20 câu':'Đã chọn '+Object.keys(a.pick).length+'/20 câu'}</small>${testOpen(j)?txtBtn(a?(closedTest(a)?'Xem kết quả':'Tiếp tục'):'Bắt đầu',a?`go('test/${j}')`:`startTest(${j})`,'outline'):txtBtn(ic('lock',16)+' Sau ngày '+end,'','outline','disabled')}</div>`
 }).join('')}</div></div>`
}
function startTest(j){
 if(!testOpen(j))return toast(lockedMsg())
 S.tests[j]={pick:{},flag:{},pos:0,until:Date.now()+900000,done:false}
 save(true);go('test/'+j)
}
function testSelect(j,id,i){
 const a=S.tests[j]
 if(!a||closedTest(a))return
 a.pick[id]=i;save(true)
 $('answered').textContent=Object.keys(a.pick).length+' / 20 câu đã chọn'
}
function toGroup(j,k){
 const a=S.tests[j]
 if(a&&sets[j]?.sections[k]){a.pos=k;save();go('test/'+j+'/group')}
}
function finishTest(j,auto=false){
 if(!auto&&!confirm('Nộp bài ngay? Những câu chưa trả lời sẽ tính là chưa đúng.'))return
 S.tests[j].done=true;save(!auto);go('test/'+j)
 if(auto)toast('Đã hết 15 phút. Kết quả được lưu.')
}
function testUI(j,sub){
 const t=sets[j],a=S.tests[j]
 if(!a||!t||!testOpen(j))return sources()
 if(closedTest(a)&&!a.done){a.done=true;save()}
 let start=back('Đề mẫu','sources')
 if(a.done&&sub!=='group'){
  let used=t.ids.filter(id=>a.pick[id]!==undefined)
  const good=t.ids.filter(id=>a.pick[id]===items[id].q[2])
  return `<div class="study">${start}${tit('Chặng '+(j+1)+' · Kết quả luyện lại','Đúng '+good.length+'/20 câu',`Đã chọn ${used.length} câu, bỏ trống ${20-used.length} câu. Kết quả này được tính riêng với điểm bài hằng ngày.`)}
  <section class="panel"><div class="row between">${[5,6,7].map(p=>{const part=t.ids.filter(id=>items[id].g.p===p);return chip('Part '+p+' · '+part.filter(id=>good.includes(id)).length+'/'+part.length,'light')}).join('')}</div>
  ${t.sections.map(({g,ids},k)=>`<button class="scoreLine" onclick="toGroup(${j},${k})"><b>${pad(k+1)} · Part ${g.p} · ${pNames[g.p]}</b><span>${ids.filter(id=>good.includes(id)).length}/${ids.length} đúng</span>${ic('right',18)}</button>`).join('')}
  <div class="actions">${txtBtn('Làm lại chặng này',`if(confirm('Bắt đầu 15 phút mới và thay kết quả cũ của chặng này?'))startTest(${j})`,'outline')}</div></section></div>`
 }
 const {g,ids}=t.sections[a.pos],k=a.pos
 const first=t.sections.slice(0,k).reduce((n,s)=>n+s.ids.length,0)
 if(!a.done)clock=setInterval(()=>{
  if(!$('leftTime'))return
  const rem=remaining(a)
  $('leftTime').textContent=mins(rem)
  if(rem<=0){clearInterval(clock);finishTest(j,true)}
 },400)
 const next=k<t.sections.length-1
 const change=txtBtn('Cụm trước',`toGroup(${j},${k-1})`,'outline',k===0?'disabled':'')+(next?txtBtn('Cụm sau',`toGroup(${j},${k+1})`):a.done?txtBtn('Xem kết quả',`go('test/${j}')`):txtBtn('Nộp bài',`finishTest(${j})`))
 return `${a.done?back('Kết quả chặng '+(j+1),'test/'+j):start}
 <div class="panel testNav"><div class="row between"><h2>Chặng ${j+1} · Part ${g.p}</h2><div class="row"><span id="answered">${Object.keys(a.pick).length} / 20 câu đã chọn</span>${a.done?'Đã chấm':`<strong id="leftTime">${mins(remaining(a))}</strong>`}</div></div>
 <div class="row gap6">${t.sections.map((s,n)=>txtBtn(pad(n+1),`toGroup(${j},${n})`,'mini '+(n===k?'chosen':s.ids.every(id=>a.pick[id]!==undefined)?'green':''),`title="Cụm ${n+1} · Part ${s.g.p}"`)).join('')}</div><small>Cụm ${k+1} / ${t.sections.length} · ${pNames[g.p]} · ${a.done?'Xem lại lời giải':'Tự nộp khi hết giờ. Có thể quay lại câu đã làm.'}</small></div>
 <div class="quizWrap ${g.p===5?'simple':''}">${g.p===5?'':`<div class="panel paper">${material(g,a.done)}</div>`}
 <div class="panel questions">${ids.map((id,i)=>question(id,a,i+1+first,a.done,true,j)).join('')}
 <div class="actions">${change}</div></div></div>
 ${!a.done&&next?`<div class="actions">${txtBtn('Nộp bài trước giờ',`finishTest(${j})`,'outline')}</div>`:''}`
}

function render(keep=false){
 clearInterval(clock)

 let [page,n,i]=route()
 page=page||'home'
 if(['study','summary'].includes(page)&&!openDay(Number(n))){page='home';history.replaceState(null,'','#home');toast(lockedMsg())}
 const day=dayAt(n)
 if(['study','summary'].includes(page)&&S.day!==day.d){S.day=day.d;shownWeek=week(day.d);save()}
 appHeader(page)
 if(page==='study'&&i==='v'||page==='deck'){
  if(deckRoute!==location.hash)initDeck(day,page==='deck')
  deckRoute=location.hash
 }else deckRoute=''
 let html=''
 switch(page){
  case 'study':html=i==='v'?flash(day):groupPage(day,+i===4?1:0);break
  case 'deck':html=flash(day,true);break
  case 'summary':html=summary(day);break
  case 'road':html=roadmap();break
  case 'words':html=words();break
  case 'recall':html=recall();break
  case 'errors':html=errorBook();break
  case 'retry':case 'drill':html=trialPage();break
  case 'test':html=testUI(+n,i);break
  case 'sources':html=sources();break
  default:html=home()
 }
 $('main').innerHTML=(!okStore?'<p class="warn">Trình duyệt chưa cho lưu tiến độ. Hãy tải bản sao trong Cài đặt.</p>':'')+html
 if(page==='words')filterWords()

 if(!keep)window.scrollTo(0,0)
}
window.addEventListener('hashchange',()=>render())
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){try{const value=JSON.parse(e.newValue);if(value.saved<=S.saved)return;S=value;initializeCourse();deckRoute="";render(true)}catch{toast('Tiến độ thay đổi ở tab khác. Tải lại trang để đồng bộ.')}}})

if(oldProgress){
 try{
  S=restoreData(JSON.stringify({course:'Gate550',version:1,data:JSON.parse(oldProgress)}))
  save()
 }catch{
  okStore=false
  toast('Chưa đọc được tiến độ cũ. Bản cũ vẫn được giữ trên trình duyệt.')
 }
}
initializeCourse()

shownWeek=week(S.day)
render()
