const phaseNames={edit:'可编辑',lost:'断线',closed:'已解散',pending:'提交中',sync:'同步中',match:'匹配中'}
const questions=[
 [
  "想知道回流玩家能不能快速找到队友，计时该停在哪一步？",
  "邀请发出时",
  "队友同意时",
  "队友可能正在忙。把等待回复的时间单独记下来，才能看出大厅入口是否好找。"
 ],
 [
  "玩家从活动第 3 页去试穿，返回时活动已结束。送他去哪儿？",
  "回活动列表，说明结束时间",
  "恢复第 3 页原来的内容",
  "返回位置要先检查是否还有效。把人送回失效的详情页，他下一步就走不通了。"
 ],
 [
  "好友邀请还剩 8 秒，赛季宣传也要弹出。先让玩家看什么？",
  "保留邀请，宣传晚些再看",
  "宣传照常弹出，关闭后再处理邀请",
  "宣传晚点看没有损失，错过邀请却得让队友再发一次。"
 ],
 [
  "A 离开，B 接任。C 刚刚点过准备，现在 B 能直接开始吗？",
  "不能，B 和 C 都要重新准备",
  "能，队长自动继承开始权限",
  "R05 决定谁是队长，R03 规定成员变化后所有人都要重新确认。先准备再开始。"
 ],
 [
  "玩家点了取消排队，服务器却先确认找到了对局。这时显示什么？",
  "进入对局确认页",
  "回到大厅并提示已取消",
  "玩家发出了请求，服务器还没同意取消。旧排队通知也不能把确认页关掉。"
 ],
 [
  "第 5 轮已经开始，第 4 轮锁定回包才到。能用它替当前玩家锁定吗？",
  "只补记第 4 轮结果",
  "把这次锁定用在第 5 轮",
  "结果属于上一轮。先核对轮次和版本，再更新对应记录，避免替下一位玩家做决定。"
 ],
 [
  "你正要确认英雄，队友抢先锁定了同一位。界面该怎么办？",
  "保留筛选，指出下一位可用英雄",
  "清空筛选，从第一位重新选",
  "原来的位置和筛选还能帮玩家缩小范围。说明冲突原因后，让他就地继续选。"
 ],
 [
  "平台已确认扣款，背包却没有新物品。商城主按钮写什么？",
  "查看发放进度",
  "再买一次",
  "平台收款和物品到账是两次确认。保留订单号，避免玩家为同一件商品付两次钱。"
 ],
 [
  "五个礼包中有一个已过期，另外四个已成功打开。怎么写结果？",
  "已打开 4 个，另 1 个已过期",
  "操作失败，请重试",
  "实际发放了四份奖励。列出所得和失败原因，再刷新数量，玩家才能对上账。"
 ],
 [
  "按任务发生时间判定资格。周日达标，周一才收到进度。怎么办？",
  "先显示结算中，再按周日的资格处理",
  "直接提示本周任务已过期",
  "事件发生时间决定资格。网络延迟不应抹去玩家在截止前完成的任务。"
 ],
 [
  "18 级玩家刚买了高级通行证，奖励页先展示什么？",
  "可补领的 1 至 18 级奖励",
  "把后续等级奖励全部标成可领取",
  "购买改变了权益，等级仍是 18。把可补领与仍需升级的奖励分开。"
 ],
 [
  "好友在线，隐私设置不允许加入。给申请人显示什么？",
  "暂时无法加入",
  "对方已限制你加入他的队伍",
  "可以说明这次不能加入。具体的私人关系不必透露给申请人。"
 ],
 [
  "管理员打开移除确认框后被降级。确认按钮已经按下，接下来呢？",
  "重新核对权限，拒绝移除并刷新名单",
  "沿用打开弹窗时的权限",
  "弹窗里的权限已经过时。提交时重新校验，才能保护仍在队里的成员。"
 ],
 [
  "队伍消息发送失败，玩家切到了全局频道，原队伍随后解散。怎么办？",
  "只允许复制原文",
  "自动改发到全局频道",
  "换频道不代表同意公开。重发只能回原频道，原频道失效就保留文本。"
 ],
 [
  "一条公告已读，另一份奖励只打开看过。活动入口还剩几个提醒？",
  "一个，奖励仍可领取",
  "零个，页面都打开过了",
  "阅读能清除公告提醒。奖励要等领取确认或资格失效后再清除。"
 ],
 [
  "所有人都准备好了，但上次开始请求没有结果。按钮能开放吗？",
  "保持禁用并查原请求",
  "允许再次点击开始",
  "全员准备只满足了部分条件。上次请求仍有可能成功，重复发送会造成冲突。"
 ],
 [
  "第 2 轮掉线，回来时服务器已到第 4 轮。恢复哪个倒计时？",
  "应用第 4 轮快照后再恢复可用操作",
  "继续本机第 2 轮倒计时",
  "先停止旧操作，再按服务器当前轮次和权限恢复。旧计时会让玩家误以为还能提交。"
 ],
 [
  "长玩家名挤掉了重连按钮。优先改哪一处？",
  "保留重连按钮，姓名截断可展开",
  "缩小按钮文字，保留姓名全长",
  "断线时最急的是恢复连接。保住操作文字，再用长译文和大字号复查。"
 ],
 [
  "玩家撤退时技能冷却结束，又收到危险信号。谁需要更突出？",
  "危险信号保留方向，技能图标恢复可用",
  "技能就绪用全屏动效强调",
  "玩家还在移动，需要先判断危险来自哪里。技能图标本身已能表达就绪。"
 ],
 [
  "策划改了成员变化清空准备的规则。交付前要查什么？",
  "一起核对状态表、画面与验收用例",
  "只更新按钮旁的文案",
  "沿着 R03 找到 S06 和 A06。规则变动会改变按钮是否可点，以及 QA 应当观察到的结果。"
 ]
]
function trail(i){
 const [q,a,b]=questions[i-1]
 const options=[a,b]
 if('01100101001101001101'[i-1]==='1')options.reverse()
 return `<section class="exercise" aria-labelledby="question"><small>先想一想</small><h2 id="question">${q}</h2>
 <div>${arr(options,x=>'<button class="reveal" data-choice="'+i+'" aria-pressed="false">'+x+'</button>')}</div>
 <p role="status" id="why"></p></section>`
}
const steps={
 input:['输入','掉线 6 秒，回来还能直接开局吗？','假设 A 是队长，B 比 C 先加入，三人都已准备。下面五项分别判断，每次都从这个房间开始。'],
 draft:['本地','先封存原始回答','草稿说，A 重连后不用再准备，B 接任后能立刻开始。先保存这份回答，看看哪条规则被漏掉了。'],
 review:['远端','复算每条判断','A 断线时准备已清除。B 虽然接任了队长，也得等所有人重新准备。前两项改判，后三项保持原样。'],
 timeout:['超时','保留初稿，暂停交付','模拟在发出复核前超时。只重试复核。如果请求已发出且结果未知，须先查原请求。'],
 reject:['退回','请补上 B 的权限依据','审核人退回复核意见。保留草稿和第一版意见，下一步只补证据，不重新生成草稿。'],
 revise:['补证','接任后仍要重新准备','R05 决定队长，R03 清除准备。两条规则同时生效，所以 B 暂时无法开始。'],
 pass:['验收','五项与答案一致','逐项核对 R07、R03、R10、R11、R05。保留初稿与修订差异，交给设计师确认可否用于项目。']
}
const paths=[['input','draft','review','pass'],['input','draft','timeout','review','pass'],['input','draft','review','reject','revise','pass']]
let pathId=0,pos=0,selected=0
function walk(){
 const path=paths[pathId],now=path[pos],v=steps[now]
 return '<div class="switch">'+arr(['正常执行','模型超时','人工退回'],(t,j)=>'<button data-path="'+j+'" aria-pressed="'+(j===pathId)+'">'+t+'</button>')+'</div><ol class="track">'+arr(path,(k,j)=>'<li class="'+(j<=pos?'reached':'')+'"><button data-step="'+j+'" '+(j===pos?'aria-current="step"':'')+'><i>'+(j<pos?'✓':j+1)+'</i>'+steps[k][0]+'</button></li>')+'</ol><div class="frame" aria-live="polite"><div><small>步骤 '+(pos+1)+' / '+path.length+'　·　草稿生成 '+(pos?1:0)+' 次</small><h2>'+v[1]+'</h2><p>'+v[2]+'</p></div><div class="answer">'+arr(['A 重连后需要重新准备','B 接任就能立即开局','超时未确认可以重新发起','旧版本能覆盖新版本','A 离开后由 B 接任'],(k,j)=>'<span>'+k+'<b>'+(pos===0?'–':(pos<path.indexOf('review')?'01001':'10001')[j]==='1'?'是':'否')+'</b></span>')+'</div></div><div class="export"><button id="prev" '+(!pos?'disabled':'')+'>‹ 上一步</button><button class="pill" id="next">'+(pos===path.length-1?'从头演练 ↻':'下一步　→')+'</button></div>'
}
function detail(i){
 const r=research[i],m=r.meta
 return '<article class="proof"><small>'+r.status+'　·　'+r.mode+'　·　'+r.total+' 分</small><h3>'+m[0]+'</h3><div class="chain">'+arr(r.flow.split('→'),x=>'<b>'+x+'</b>')+'</div><p>'+r.idea+'。</p><p>试验建议　'+r.tryout+'。</p><p>运行与存储　'+r.store+'。'+(i<3?'本机 Ollama 起草，远端 Codex 复核。':'推理位置取决于模型端点，跨端调用未实测。')+'</p><small>适配 / 协同 / 恢复 / 维护　'+r.scores.join(' / ')+'　·　'+m[4].slice(0,8)+'　·　'+(m[3]==='NOASSERTION'?'需查许可':m[3])+'</small><div class="prooflinks">'+arr(r.paths.slice(0,2),(p,j)=>'<a href="'+r.base+p+'" target="_blank" rel="noopener">证据 '+(j+1)+' ↗</a>')+(r.img?'<a href="'+r.base+r.paths[2]+'" target="_blank" rel="noopener">仓库原图 ↗</a>':'')+'</div></article>'
}
function studio(){
 return page(head('评审工作台','队长换了，为什么还不能开局？沿着一份错误草稿，看看哪些步骤需要重做。')+
 '<section class="player" id="walk">'+walk()+'</section><p class="note">教学模拟，点选节点可跳转。仅重现流程，不发送数据。演示根据试跑改编。组队练习开始时 B 还没准备，这里假设三人都准备好了。　<a href="#room">亲自操作房间 ›</a></p>'+
 '<section class="findings"><h2>同一道题，谁答对了？</h2><p>本地 qwen3:4b 答对 3 项。远端单独复算与三套串联流程均答对 5 项。一次试验无法说明哪套模型更强。保留初稿，才能看清错误发生在哪一步。</p><a href="#C04">核对 12 条房间规则 ›</a></section>'+
 '<h2 id="projects">20 个工作流项目</h2><p class="note">2026.12.13　按本题业务适配 40、本地与远端协同 30、追踪恢复 20、维护许可 10 评估。分数为选型判断，同分时参考星数。流程图是建议接法。</p><div class="catalog"><div class="tools">'+arr(research,(r,j)=>'<button data-tool="'+j+'" aria-pressed="'+(j===selected)+'">'+String(j+1).padStart(2,'0')+'　'+r.meta[0].split('/')[1]+'</button>')+'</div><div id="proof" aria-live="polite">'+detail(selected)+'</div></div>')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 if(d.choice){
  const [,right,,reason]=questions[Number(d.choice)-1]
  document.querySelectorAll('[data-choice]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  const ok=b.textContent===right
  $('#why').textContent=(ok?'选对了。':'再看一个条件。')+reason
  $('#why').dataset.ok=String(ok)
 }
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
