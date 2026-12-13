# Game UX Lab · 游戏 UX 实战

[访问课程网站](https://wulinjun007.github.io/game-ux-lab/) · [组队演练](https://wulinjun007.github.io/game-ux-lab/#room) · [全球资料库](https://wulinjun007.github.io/game-ux-lab/#resources)

面向有 UI 基础、需要设计多人协作和系统交互的设计师。20 个专题围绕虚构的横屏 MOBA《星阵竞技》展开。课程提供自学材料、设计示例、练习与表格。演练模拟规则和事件顺序，所有交易均为教学模拟。

## 修改内容

直接编辑 content.js 的 chapters、refs 与 repos。每个专题使用稳定的 C 编号。更新 fields 时同步更新 templates 下的 CSV。浏览进度与自查项只存于当前浏览器。组队人物插画由 AI 辅助生成，A、B、C 为原创教学角色。旧版手柄素材保留在仓库中。外部项目与文章仅作索引和学习参考。

本地可直接打开 index.html。GitHub Pages 使用 main 分支根目录，无需安装依赖。

## 资料选择

2026-12-13 查询 [GitHub game-ui 原榜](https://api.github.com/search/repositories?q=topic%3Agame-ui%20archived%3Afalse%20fork%3Afalse&sort=stars&order=desc&per_page=20)，匹配 313 项。按 Star 降序保留前 20 项，通过 README 判断适用范围，未执行第三方代码。星数会变化，关注度不能替代对可用性和教学效果的验证。另选 20 条跨地区设计与技术资料。站内每条资料均标有发布者、阅读问题与相关课程。

## 评审工作台

[打开分步演示](https://wulinjun007.github.io/game-ux-lab/#studio)。studio.js 维护题目和交互，research.js 记录 20 个工具的版本与依据。工具选型与上方的游戏界面项目为两组资料。流程展示的是教学样题的建议组合，无真实模型连接。组队演练默认 A、C 准备且 B 未准备，独立判断题则假设所有人已准备。离开页面前可以导出操作记录。

2026-12-13 检索 topic:multi-agent、topic:workflow-engine、agent workflow human approval ollama、游戏 交互 测试用例 智能体，结合定向检索，按可复用环节人工筛选。选型分仅用于这道题。实测覆盖 LangGraph、Prefect、Workflows 的本地编排和模型调用。Prefect 事件服务报错，追踪未完全验证。远端单独完成也答对五项。未验证多人学习效果或真实生产恢复。


## 操作短片与课前判断

[短片入口](https://wulinjun007.github.io/game-ux-lab/#films) 提供组队、红点和商城三段无声演示。每一幕都由 Playwright 操作课程页面后记录，再添加讲解字幕和操作标记。时长用于阅读，不表示真实网络延迟。下载后可直接使用浏览器打开 index.html，也可使用支持 HTTP Range 的静态服务器播放视频。

studio.js 中的 questions 按 01 至 20 排列，每道题按题干、建议答案、另一种选择、反馈理由存储。页面会调整两个选项的顺序。课堂选项仅用于自查，不上传用户选择。
