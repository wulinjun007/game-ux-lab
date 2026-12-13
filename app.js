const {chapters:cs,refs,repos}=library
const $=s=>document.querySelector(s),main=$('main'), modal=$('dialog')
const route=()=>location.hash.slice(1)||'home'
const save=(k,v)=>{try{localStorage.setItem('gux.'+k,v)}catch{}}
const get=k=>{try{return localStorage.getItem('gux.'+k)||''}catch{return ''}}
const done=c=>get(c.id)==='done', count=()=>cs.filter(done).length
const titleMap={films:'操作短片',studio:'评审工作台',home:'游戏 UX 实战',courses:'课程目录',lab:'交互实验室',resources:'全球资料库',templates:'交付模板'}
const labs=[
 ['room','组队房间','掉线和主动离开，队长的身份会怎么变？',4,'组队与权限'],
 ['dot','红点提醒','看过了，为什么还有红点？',15,'提醒与聚合'],
 ['pay','商城支付','请求超时，还要再付一次吗？',8,'交易与恢复']]
const arrow='<span aria-hidden="true">↗</span>'
const link=(c,t)=>'<a href="#'+c.id+'">'+(t||c.id+'　'+c.title)+'</a>'
const label=c=>({L1:'基础',L2:'进阶',L3:'高阶'})[c.level]
const arr=(a,f)=>a.map(f).join('')
const clips={
 room:['队长走了，谁能点开始？',18,'A 主动退出。B 接任队长，B 和 C 都回到未准备。两人重新准备后，B 发起匹配。服务器接受后才进入匹配。'],
 dot:['为什么还剩一个红点？',12,'起初有两个提醒。阅读公告后还剩一个。打开登录奖励，数字不变。领取成功后数字消失。'],
 pay:['钱扣了，物品呢？',15,'模拟购买后请求超时。查询原订单，确认付款后等待发货。只有背包收到物品，购买才完成。']
}
function movie(id){
 const [title,seconds,script]=clips[id]
 return `<figure class="replay"><figcaption><h2>${title}</h2><small>${seconds} 秒 · 无声演示</small></figcaption>
 <video playsinline controls preload="none" width="1600" height="1000" src="media/${id}.mp4" poster="media/${id}.webp" aria-label="${title}" aria-describedby="text-${id}"></video>
 <details><summary>看文字步骤</summary><p id="text-${id}">${script}</p></details>
 <a href="media/${id}.mp4" download>下载短片 ↓</a></figure>`
}
function moment(id){
 if(id==='room')return '<div class="still cast" aria-hidden="true">'+arr(['A','B','C'],x=>'<div>'+face(x)+'<small>'+x+(x==='A'?'　队长':'　队员')+'</small></div>')+'</div>'
 if(id==='dot')return '<div class="still notice" aria-hidden="true"><div>活动中心 <b>1</b></div><span>赛季公告　　已读</span><span>登录奖励　　<strong>待领取</strong></span></div>'
 return '<div class="still purchase" aria-hidden="true"><small>星海涂装　/　订单 001</small><div>付款已确认</div><span>物品发放中</span></div>'
}
function cards(){return '<div class="cards">'+arr(labs,([id,t,q,n,k])=>`<a class="labcard" href="#${id}">${moment(id)}<small>${cs[n-1].id}　·　${k}</small><h3>${t} ${arrow}</h3><p>${q}</p></a>`)+'</div>'}
function films(){return page('<div class="reading">'+head('看一遍，再动手','三段短片都录自交互实验室。金色边框标出下一次操作。')+arr(labs,([id,t,,n])=>movie(id)+'<div class="section"><a class="pill" href="#'+id+'">试试'+t+'</a>'+link(cs[n-1],'读配套案例 ›')+'</div>')+'</div>')}
function head(h,txt){return '<div class="heading"><h1>'+h+'</h1><p>'+txt+'</p></div>'}
function page(x){return '<div class="wrap page">'+x+'</div>'}
function group(t,url,cta){return '<div class="section"><h2>'+t+'</h2><a href="#'+url+'">'+cta+' ›</a></div>'}
function home(){return `<div class="wrap hero"><div class="pitch"><strong>游戏 UX 实战　/　组队篇</strong><h1>队长走了，<br>谁能点开始？</h1><p>如果 A 退出房间，B 接任队长，<br>队友 C 的准备状态该保留吗？</p><div class="actions"><a href="#room" class="pill">进房间试试</a><a href="#courses">全部 20 节课　›</a></div><a class="watch" href="#films"><span class="play">▶</span> 看 18 秒组队演示</a></div>
<figure class="roster"><img src="media/team.webp" alt="左侧为队长 A，中间是最早加入的队员 B，右侧为队员 C" fetchpriority="high" width="1536" height="1024"><figcaption><span>A　队长</span><span>B　队员</span><span>C　队员</span></figcaption></figure></div>
<section class="band"><div class="wrap">${group('交互实验室','films','看三段短片')}${cards()}<a class="preview" href="#studio"><span>同一份房间规则，初稿漏看了两处。</span><b>看评审怎么改　›</b></a></div></section>
<div class="wrap block">${group('从大厅到团战','courses','全部 20 个专题')}${rows([cs[0],cs[5],cs[8],cs[15],cs[18]])}</div>
<section class="band"><div class="wrap">${group('全球资料库','resources','浏览 40 条资料')}${sources([refs[0],repos[3],refs[10]])}</div></section>`}
function rows(items){return arr(items,c=>`<a class="row" href="#${c.id}"><b>${c.id}</b><div><h3>${c.title}</h3><p>${c.output}</p></div><small>${done(c)?'✓ 已完成':label(c)}　${c.min} 分钟</small><i>›</i></a>`)}
function tabs(options,n){return '<div class="tabs">'+arr(options,(x,i)=>'<button aria-pressed="'+(i===n)+'" data-filter="'+i+'">'+x+'</button>')+'</div>'}
const groups=['全部','需求与大厅','组队与选将','商城与运营','社交与提醒','系统与交付','已完成']
const category=i=>i<=3?1:i<=7?2:i<=11?3:i<=15?4:5
let filter=0,rfilter=0,rel=0
function directory(){return page(head('课程目录','《星阵竞技》是本课虚构的 5v5 MOBA 项目。每个专题都提供案例、练习和交付模板。时长为建议教学安排。')+
'<div class="progress"><progress max="20" value="'+count()+'"></progress> 已完成 '+count()+' / 20　·　进度保存在本机</div>'+tabs(groups,filter)+(rows(cs.filter(c=>!filter||(filter===6?done(c):category(c.i)===filter)))||'<p>还没有完成的课程。学完后可在课程末尾标记。</p>'))}
function sources(items){return '<div class="sources">'+arr(items,r=>`<div class="source"><small>${r.n?'GitHub　·　'+r.by+'　★ '+r.stars:r.by}</small><a class="external" href="${r.url}" target="_blank" rel="noopener">${r.title} ${arrow}</a><p>${r.q}</p><div class="related">${arr(r.c,i=>link(cs[i-1],cs[i-1].id))}</div></div>`)+'</div>'}
function resources(){
 const pool=[refs.concat(repos),refs,repos][rfilter].filter(r=>!rel||r.c.includes(rel))
 return page(head('全球资料库','沿着每个问题读原始资料，再回到对应专题练习。项目介绍基于 README，星数仅反映检索时的关注度。')+
 '<div class="controls">'+tabs(['全部','国际资料','GitHub 项目'],rfilter)+'<select aria-label="按专题筛选" id="rel"><option value="0">全部专题</option>'+arr(cs,c=>'<option value="'+c.i+'" '+(c.i===rel?'selected':'')+'>'+c.id+' '+c.title+'</option>')+'</select></div>'+
 '<p class="note">'+pool.length+' 条结果　·　2026.12.13　·　<a target="_blank" rel="noopener" href="https://api.github.com/search/repositories?q=topic%3Agame-ui%20archived%3Afalse%20fork%3Afalse&sort=stars&order=desc&per_page=20">GitHub game-ui 主题按 Star 降序取前 20 项 ↗</a></p>'+(pool.length?sources(pool):'<p>当前专题在这个分类下没有资料。请选择「全部」。</p>'))}
function template(c){return '<div class="tpl"><small>T'+c.id.slice(1)+'</small><h3>'+c.output+'</h3><p>'+c.tip+'</p><details><summary>预览字段</summary>'+c.fields.join(' · ')+'</details><div class="section">'+link(c,'查看课程')+'<a href="templates/'+c.id+'.csv" download="'+c.id+'-'+c.output+'.csv" data-csv="'+c.i+'">下载 CSV ↓</a></div></div>'}
function templates(){return page(head('交付模板','每份模板都附填写提示。下载后可用 Numbers、Excel 或在线表格编辑。')+'<div class="sources">'+arr(cs,template)+'</div>')}
function lesson(c){
 const {i,d}=c, lab=labs.find(l=>l[3]===i),checks=d.Checklist.split('□').slice(1)
 const block=(t,body)=>'<section class="lesson"><h2>'+t+'</h2>'+body+'</section>'
 const line=(k,t=k)=>'<h3>'+t+'</h3><p>'+d[k]+'</p>'
 return page(`<div class="reading"><a href="#courses">‹ 课程目录</a><div class="heading"><strong>${c.id}　·　${label(c)}　·　${c.min} 分钟</strong><h1>${c.title}</h1><p>${d.课程标题}</p></div>
 ${trail(i)}
 <div class="intro"><b>这节课要交　${c.output}</b><p>${d.学习目标}</p><small>预备知识　${d.前置知识.replace(/C\d\d/g,m=>link(cs[+m.slice(1)-1],m))}</small></div>
 ${block('这次要解决什么',line('真实工作场景','项目任务')+line('用户问题','设计难点')+line('核心概念'))}
 ${block('案例拆解',line('案例','教学案例')+line('错误案例','哪里容易出错')+'<h3>设计示例</h3><p>'+c.sample+'</p><h3>设计流程</h3><ol>'+arr(d.设计流程.split('→'),x=>'<li>'+x+'</li>')+'</ol>'+(lab?'<a class="pill" href="#'+lab[0]+'">进入'+lab[1]+'演练 →</a>':''))}
 ${lab?movie(lab[0]):''}
 ${i===4?'<details class="sheet"><summary>课前阅读 · 12 条房间规则</summary>'+library.rules+'</details>':''}
 ${block('动手练习',line('练习')+line('作业')+template(c)+line('评分标准','评分标准 · 100 分')+'<p class="note">按每项权重的 0%、40%、70%、100% 计分，分别对应缺失、局部说明、主流程可执行、边界完整。关键缺陷使总分最高为 59 分，70 分达标。</p>')}
 ${block('交给开发前，逐项检查',arr(checks,(s,j)=>'<label><input type="checkbox" data-key="'+c.id+j+'" '+(get(c.id+j)?'checked':'')+'>'+s.replace(/[；。]/g,'')+'</label>')+line('课后任务'))}
 ${i===4?'<details class="sheet"><summary>参考答案 · 16 条转换和 13 条验收用例</summary>'+library.examples+library.usage+'</details>':''}
 ${block('延伸阅读',sources([...refs,...repos].filter(r=>r.c.includes(i)).slice(0,3))+'<button data-refs="'+i+'">查看本课全部资料 ›</button>')}
 <div class="section"><button id="finish" class="pill">${done(c)?'✓ 已完成 · 撤销':'标记已完成'}</button>${i<20?link(cs[i],'下一课 '+cs[i].id+' ›'):'<a href="#courses">返回目录 ›</a>'}</div></div>`)
}
function face(x){return '<span aria-hidden="true" class="face who'+x+'"></span>'}
function receipt(p){
 const phase=({edit:0,pending:1,sync:1,paid:2,match:3,fail:0})[p]
 return '<div class="order">'+arr(['提交订单','确认付款','发放物品'],(title,i)=>'<div><b>'+(phase>i?'✓':i+1)+'</b>'+title+'<small>'+(phase>i?'已完成':i===phase?(p==='sync'?'查询中':p==='fail'?'未扣款':p==='edit'?'待提交':'处理中'):'等待中')+'</small></div>')+'</div>'
}
let state
function reset(){state={team:['A','B','C'],ready:['A','C'],phase:'edit',log:[],news:true,gift:true}}
function button(key,txt,off=false){return '<button data-event="'+key+'" '+(off?'disabled':'')+'>'+txt+'</button>'}
function sim(id){
 let l=labs.find(x=>x[0]===id),s=state,p=s.phase,k=s.team[0],full=s.team.every(x=>s.ready.includes(x))
 let view='',actions='',reason=''
 if(id==='room'){
  view='<div class="team">'+arr(s.team,x=>{
   const off=p==='lost'&&x===k
   return '<div class="'+(off?'offline':'')+'">'+face(x)+'<b>'+x+'　'+(x===k?'队长':'队员')+'</b><small>'+(off?'已断线':s.ready.includes(x)?'✓ 已准备':'未准备')+'</small></div>'
  })+'</div>'
  reason=({edit:full?'所有成员已准备，队长可以开始匹配。':'等待 '+s.team.filter(x=>!s.ready.includes(x)).join('、')+' 准备。房间允许 1 至 5 人开始。',lost:'保留队长席位 10 秒。选择一种后续情况，模拟时间推进。',pending:'已发出请求，等待服务器确认。',sync:'正在查询原请求。结果明确前暂停重复操作。',closed:'无人在线，房间解散。',match:'已进入匹配，房间交互结束。'})[p]
  if(p==='edit'&&!s.log.length) reason+=' 试试让队长主动离开，留意 C 的状态。'
  if(p==='edit'&&s.lastAction==='leave') reason=k+' 接任队长。队伍成员变了，'+s.team.join('、')+' 都要重新准备。'
  if(p==='edit') actions=arr(s.team,x=>button(x,x+(s.ready.includes(x)?' 取消准备':' 准备')))+button('start',k+' 开始匹配',!full)+button('lost','模拟队长掉线')+button('leave','队长主动离开')
  if(p==='lost')actions=button('back','第 6 秒重连')+button('leave','10 秒后仍离线')
  if(p==='pending'||p==='sync')actions=button('match','服务器接受')+button('reject','服务器拒绝')+(p==='pending'?button('sync','5 秒无响应'):'')
 }else if(id==='dot'){
  let n=Number(s.news)+Number(s.gift)
  view='<h2>活动中心 '+(n?'<em>'+n+'</em>':'')+'</h2><div class="eventline">赛季公告<b>'+(s.news?'● 未读':'已读')+'</b></div><div class="eventline">登录奖励<b>'+(s.gift?'● 待领取':'已领取')+'</b></div>'
  reason=n?(s.gift?'公告读完就清除提醒。奖励呢？试试只看一眼，先别领。':'奖励已经领取。还有一条公告没读。'):'公告已读，奖励已领。活动中心的数字消失了。'
  actions=button('news','查看公告',!s.news)+button('look','查看奖励',!s.gift)+button('gift','领取奖励',!s.gift)
 }else{
  view='<h2>星海涂装</h2><p>教学订单 001 · 不会扣款</p>'+receipt(p)
  reason=({edit:'模拟一次购买，观察订单和库存如何分别更新。',pending:'付款已提交，尚未收到确认。',sync:'订单结果未知。查询原订单后才能继续。',paid:'付款已确认，物品发放中。',match:'物品已到账，可在背包查看。',fail:'已确认未扣款，可以重新提交。'})[p]
  actions=({edit:button('pending','模拟购买'),pending:button('sync','响应超时')+button('paid','确认已付款'),sync:button('paid','查询结果 · 已付款')+button('fail','查询结果 · 未扣款'),paid:button('match','确认发货'),fail:button('pending','重新提交')})[p]||''
 }
 return page('<div class="reading"><div class="export"><a href="#lab">‹ 交互实验室</a><a href="#films">看演示短片 ›</a></div>'+head(l[1],l[2])+'<div class="demo">'+view+'<p role="status">'+reason+'</p><div class="choices">'+actions+'</div></div><div class="section"><h3>操作记录</h3>'+button('reset','重新演练 ↻')+'</div><ol class="log">'+(arr(s.log,x=>'<li>'+x+'</li>')||'选择一个操作，查看规则如何改变界面。')+'</ol>'+(s.log.length?'<div class=export><button id=export>下载演练记录 ↓</button>'+(id==='room'?'<a href=#studio>查看评审流程 ›</a>':'')+'</div>':'')+link(cs[l[3]-1],'阅读配套专题 · '+l[4]+' ›')+'</div>')
}
function act(b){
 const s=state,k=b.dataset.event
 if(k==='reset')reset()
 else{
  let m=''
  if(s.team.includes(k))s.ready=s.ready.includes(k)?s.ready.filter(x=>x!==k):s.ready.concat(k)
  else if(k==='lost'){s.ready=s.ready.filter(x=>x!==s.team[0]);s.phase='lost';m='暂停开始，清除 '+s.team[0]+' 的准备'}
  else if(k==='back'){s.phase='edit';m=s.team[0]+' 保留队长身份，需要重新准备'}
  else if(k==='leave'){s.team.shift();s.ready=[];s.phase=s.team.length?'edit':'closed';m=s.team.length?s.team[0]+' 接任，队伍变了，请全员重新准备':'房间解散'}
  else if(k==='news'||k==='gift')s[k]=false
  else if(k==='look')m='奖励依然可领，保留提醒'
  else if(k==='reject'){s.phase='edit';m='服务器繁忙，已同步到可编辑房间'}
  else s.phase=k==='start'?'pending':k
  s.lastAction=k
  s.log.push(b.textContent+(m?'　'+m:'')+(route()==='room'?' ｜ 队长 '+(s.team[0]||'无')+' · 已准备 '+(s.ready.join('、')||'无')+' · '+phaseNames[s.phase]:' ｜ '+(route()==='dot'?'剩余提醒 '+(Number(s.news)+Number(s.gift)):({pending:'付款待确认',sync:'查询原订单',paid:'发放中',fail:'未扣款',match:'已到账'})[s.phase])))
 }
 main.innerHTML=sim(route())
 main.querySelector('.choices button:not(:disabled),[data-event=reset]')?.focus({preventScroll:true})
}
function resume(){
 const c=cs.find(c=>c.id===get('last'))
 $('#resume').href='#'+(c?.id||'C01')
 $('#resume').textContent=c?'继续学习':'开始学习'
}
function render(){
 let id=route(),c=cs.find(x=>x.id===id),isLab=labs.some(l=>l[0]===id)
 $('#nav').classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
 modal.close()
 if(c)save('last',id)
 resume()
 if(isLab)reset()
 main.innerHTML=c?lesson(c):isLab?sim(id):id==='films'?films():id==='studio'?studio():id==='courses'?directory():id==='lab'?page(head('交互实验室','选一个场景，试试掉线、只看不领或付款超时。结束前可以下载操作记录。')+cards()+'<a class=watch href=#films>看三段操作短片 ›</a>'):id==='resources'?resources():id==='templates'?templates():home()
 document.title=(c?.title||titleMap[id]||labs.find(l=>l[0]===id)?.[1]||'游戏 UX 实战')+' · Game UX Lab'
 document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(c?'courses':isLab||id==='films'?'lab':id)))
 main.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener'})
 main.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function search(){
 let q=$('dialog input').value.trim().toLowerCase()
 const workHits=q?research.filter(r=>[r.meta[0],r.flow,r.idea,'评审工作台'].join(' ').toLowerCase().includes(q)):[]
 const found=cs.filter(c=>JSON.stringify([c,questions[c.i-1],clips[labs.find(l=>l[3]===c.i)?.[0]]]).toLowerCase().includes(q))
 const extra=[...refs,...repos].filter(r=>[r.title,r.by,r.q].join(' ').toLowerCase().includes(q))
 const filmsHit=q&&('视频 短片 演示 录像 回放 组队演示 红点演示 商城演示'.includes(q)||Object.values(clips).some(x=>x.join(' ').includes(q)))
 $('#results').innerHTML=(filmsHit?'<a href="#films" class="row">看三段操作短片 ›</a>':'')+(found.length?rows(found):'')+(q&&extra.length?sources(extra):'')+arr(workHits,r=>'<a class="row" href="#studio" data-index="'+research.indexOf(r)+'">'+r.meta[0]+' · '+r.flow+'</a>')||'<p>暂时没有找到，试试「组队」或「商城」。</p>'
}
$('#find').onclick=()=>{modal.showModal();$('dialog input').value='';search();$('dialog input').focus()}
$('dialog input').oninput=search
$('#close').onclick=()=>modal.close()
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();$('#find').click()}if(e.key==='Escape'){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}})
document.addEventListener('change',e=>{
 if(e.target.dataset.key)save(e.target.dataset.key,e.target.checked?'1':'')
 if(e.target.id==='rel'){rel=+e.target.value;main.innerHTML=resources()}
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('button')
 if(a&&a.hash&&a.hash===location.hash&&!a.target){e.preventDefault();render()}
 if(!b)return
 let d=b.dataset
 
 if(d.event)act(b)
 if(d.refs){rel=+d.refs;rfilter=0;location.hash='resources'}
 if(d.filter!==undefined){
  if(route()==='courses'){filter=+d.filter;main.innerHTML=directory()}
  else {rfilter=+d.filter;main.innerHTML=resources()}
  main.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 if(b.id==='finish'){const c=cs.find(c=>c.id===route());save(c.id,done(c)?'':'done');b.textContent=done(c)?'✓ 已完成 · 撤销':'标记已完成'}
})
window.onhashchange=render
render()

document.addEventListener('play',e=>{
 if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})
},true)
