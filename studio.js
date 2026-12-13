const phaseNames={edit:'可编辑',lost:'断线',closed:'已解散',pending:'提交中',sync:'同步中',match:'匹配中'}
const cases=[
'回流找队友|邀请成功发出|另计对方等待',
'试穿后返回|活动已结束|回到列表说明',
'邀请还剩 8 秒|宣传可延后|保留接受与拒绝',
'A 离开|B 接任，准备清零|先准备再开始',
'请求取消|已进入确认阶段|移除取消等待层',
'第 4 轮回包迟到|当前第 5 轮|只更新历史',
'确认前队友锁定|英雄不可用|保留筛选重选',
'平台已扣款|库存尚未刷新|查发放进度',
'批量开启 5 个|其中 1 个过期|展示 4 份所得',
'跨日收到进度|按事件时间结算|确认后可领',
'18 级购买通行证|只变权益|列出可补领项',
'申请加入好友|受隐私设置限制|暂时无法加入',
'管理员确认移除|提交时已降级|保留成员并提示',
'切频道后重发|原队伍已解散|只允许复制',
'查看未领奖励|领取尚未确认|保留一个提醒',
'全员已准备|上次请求未决|禁用开始',
'第 2 轮断线|重连已到第 4 轮|弃用旧倒计时',
'玩家名过长|重连优先显示|截断姓名可展开',
'技能就绪与警示|危险信号优先|保留方向提示',
'修改 R03|关联 S06 与 A06|同步画面和用例']
function rail(a){return '<div class="rail">'+arr(a,(x,j)=>'<div><small>'+['操作或事件','关键判断','界面反馈'][j]+'</small><b>'+x+'</b></div>')+'</div>'}
function trail(i){return '<figure class="strip"><figcaption>判断练习　·　先预测结果，再揭晓</figcaption>'+rail(cases[i-1].split('|').map((x,j)=>j===2?'<button class="reveal" data-answer="'+x+'">查看结果　＋</button>':x))+'</figure>'}
const steps={
 input:['输入','C04 · 五项判断','A 断线 6 秒后回来，还需要准备吗？检查重连、接任、重复提交、旧版本和操作权限。'],
 draft:['本地','先封存原始回答','保存 D1。草稿把重连后的准备状态和新队长的开始权限都判错了。原始答案 0 1 0 0 1。'],
 review:['远端','复算每条判断','只提交虚构规则与草稿。复核建议改 a 和 b，保留其余三项。复核结果 1 0 0 0 1。'],
 timeout:['超时','保留 D1，暂停交付','模拟在发出复核前超时。只重试复核。如果请求已发出且结果未知，须先查原请求。'],
 reject:['退回','请补上 B 的权限依据','审核人退回复核意见。保留草稿和第一版意见，下一步只补证据，不重新生成草稿。'],
 revise:['补证','接任后仍要重新准备','R05 决定队长，R03 清除准备。两条规则同时生效，所以 B 暂时无法开始。'],
 pass:['验收','五项与答案一致','逐项核对 R07、R03、R10、R11、R05。保留初稿与修订差异，交给设计师确认可否用于项目。']
}
const paths=[['input','draft','review','pass'],['input','draft','timeout','review','pass'],['input','draft','review','reject','revise','pass']]
let pathId=0,pos=0,selected=0
function walk(){
 const path=paths[pathId],now=path[pos],v=steps[now]
 return '<div class="switch">'+arr(['正常执行','模型超时','人工退回'],(t,j)=>'<button data-path="'+j+'" aria-pressed="'+(j===pathId)+'">'+t+'</button>')+'</div><ol class="track">'+arr(path,(k,j)=>'<li class="'+(j<=pos?'reached':'')+'"><button data-step="'+j+'" '+(j===pos?'aria-current="step"':'')+'><i>'+(j<pos?'✓':j+1)+'</i>'+steps[k][0]+'</button></li>')+'</ol><div class="frame" aria-live="polite"><div><small>步骤 '+(pos+1)+' / '+path.length+'　·　草稿生成 '+(pos?1:0)+' 次</small><h2>'+v[1]+'</h2><p>'+v[2]+'</p></div><div class="answer">'+arr(['a','b','c','d','e'],(k,j)=>'<span>'+k+'<b>'+(pos===0?'–':(pos<path.indexOf('review')?'01001':'10001')[j])+'</b></span>')+'</div></div><div class="export"><button id="prev" '+(!pos?'disabled':'')+'>‹ 上一步</button><button class="pill" id="next">'+(pos===path.length-1?'从头演练 ↻':'下一步　→')+'</button></div>'
}
function detail(i){
 const r=research[i],m=r.meta
 return '<article class="proof"><small>'+r.status+'　·　'+r.mode+'　·　'+r.total+' 分</small><h3>'+m[0]+'</h3><div class="chain">'+arr(r.flow.split('→'),x=>'<b>'+x+'</b>')+'</div><p>'+r.idea+'。</p><p>试验建议　'+r.tryout+'。</p><p>运行与存储　'+r.store+'。'+(i<3?'本机 Ollama 起草，远端 Codex 复核。':'推理位置取决于模型端点，跨端调用未实测。')+'</p><small>适配 / 协同 / 恢复 / 维护　'+r.scores.join(' / ')+'　·　'+m[4].slice(0,8)+'　·　'+(m[3]==='NOASSERTION'?'需查许可':m[3])+'</small><div class="prooflinks">'+arr(r.paths.slice(0,2),(p,j)=>'<a href="'+r.base+p+'" target="_blank" rel="noopener">证据 '+(j+1)+' ↗</a>')+(r.img?'<a href="'+r.base+r.paths[2]+'" target="_blank" rel="noopener">仓库原图 ↗</a>':'')+'</div></article>'
}
function studio(){
 return page(head('评审工作台','队长换了，为什么还不能开局？沿着一份错误草稿，看看哪些步骤需要重做。')+
 '<section class="player" id="walk">'+walk()+'</section><p class="note">教学模拟，点选节点可跳转。仅重现流程，不发送数据。正常与异常路径根据试跑改编，补证环节为示例。　<a href="#room">亲自操作房间 ›</a></p>'+
 '<section class="findings"><h2>同一道题，谁答对了？</h2><p>本地 qwen3:4b 答对 3 项。远端单独复算与三套串联流程均答对 5 项。一次试验无法说明哪套模型更强。保留初稿，才能看清错误发生在哪一步。</p><a href="#C04">核对 12 条房间规则 ›</a></section>'+
 '<h2 id="projects">20 个工作流项目</h2><p class="note">2026.12.13　按本题业务适配 40、本地与远端协同 30、追踪恢复 20、维护许可 10 评估。分数为选型判断，星数仅破同分。流程图是建议接法。</p><div class="catalog"><div class="tools">'+arr(research,(r,j)=>'<button data-tool="'+j+'" aria-pressed="'+(j===selected)+'">'+String(j+1).padStart(2,'0')+'　'+r.meta[0].split('/')[1]+'</button>')+'</div><div id="proof" aria-live="polite">'+detail(selected)+'</div></div>')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(d.answer){b.textContent=d.answer;b.disabled=true}
 if(b.id==='export'){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([document.title+'\n'+state.log.join('\n')],{type:'text/plain;charset=utf-8'}));a.download=route()+'-记录.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 if(d.index!==undefined){selected=+d.index;setTimeout(()=>$('#projects')?.scrollIntoView(),100)}
 if(d.tool!==undefined){
  selected=+d.tool
  document.querySelectorAll('[data-tool]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  $('#proof').innerHTML=detail(selected)
 }
 if(d.path!==undefined){pathId=+d.path;pos=0}
 else if(d.step!==undefined)pos=+d.step
 else if(b.id==='next')pos=(pos+1)%paths[pathId].length
 else if(b.id==='prev')pos=Math.max(pos-1,0)
 else return
 $('#walk').innerHTML=walk()
 const focus=d.path!==undefined?'[data-path][aria-pressed=true]':d.step!==undefined?'[aria-current=step]':b.id==='prev'&&pos?'#prev':'#next'
 $(focus).focus({preventScroll:true})
})
