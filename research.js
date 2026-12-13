const research=[
 {
  "k": "langgraph",
  "meta": [
   "langchain-ai/langgraph",
   46259,
   "2026-12-13",
   "MIT",
   "288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db",
   "README.md",
   714
  ],
  "paths": [
   "libs/checkpoint/README.md",
   "examples/human_in_the_loop/wait-user-input.ipynb",
   "libs/cli/js-examples/static/studio.png"
  ],
  "img": "https://raw.githubusercontent.com/langchain-ai/langgraph/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/libs/cli/js-examples/static/studio.png",
  "mode": "协作",
  "flow": "本地起草→interrupt 暂停→远端复核",
  "store": "Python／SQLite 与 JSON",
  "idea": "用 thread_id 取回同一次评审，副作用放在暂停之前的独立节点",
  "tryout": "关库重开再退回，同一线程只生成一份草稿",
  "scores": [
   39,
   28,
   19,
   10
  ],
  "status": "实测通过",
  "base": "https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/",
  "total": 96
 },
 {
  "k": "prefect",
  "meta": [
   "PrefectHQ/prefect",
   24324,
   "2026-12-13",
   "Apache-2.0",
   "d405dd930d6754b3983cc2fdbfd779b2dc6e736b",
   "README.md",
   5561
  ],
  "paths": [
   "docs/v3/how-to-guides/workflows/cache-workflow-steps.mdx",
   "integration-tests/test_flow_pauses.py",
   "docs/v3/img/ui/flow-run-diagram.png"
  ],
  "img": "https://raw.githubusercontent.com/PrefectHQ/prefect/d405dd930d6754b3983cc2fdbfd779b2dc6e736b/docs/v3/img/ui/flow-run-diagram.png",
  "mode": "路由",
  "flow": "写入草稿→Task 超时→仅重试复核",
  "store": "Python／本地服务与结果目录",
  "idea": "将草稿与复核拆为两项任务，监控事件另验",
  "tryout": "复核前抛 TimeoutError，原稿哈希不变，检查 heartbeat",
  "scores": [
   37,
   26,
   20,
   10
  ],
  "status": "实测受限 · 心跳异常",
  "base": "https://github.com/PrefectHQ/prefect/blob/d405dd930d6754b3983cc2fdbfd779b2dc6e736b/",
  "total": 93
 },
 {
  "k": "workflows-py",
  "meta": [
   "run-llama/workflows-py",
   474,
   "2026-12-11",
   "MIT",
   "996c99429fed0e52b4e947c6f619eb30c1d6431f",
   "README.md",
   851
  ],
  "paths": [
   "examples/client/human_in_the_loop/workflow_server_hitl.py",
   "packages/llama-index-workflows/tests/context/test_state_checkpoint.py",
   "docs/src/content/docs/llamaagents/workflows/assets/ui_sample.png"
  ],
  "img": "https://raw.githubusercontent.com/run-llama/workflows-py/996c99429fed0e52b4e947c6f619eb30c1d6431f/docs/src/content/docs/llamaagents/workflows/assets/ui_sample.png",
  "mode": "协作",
  "flow": "起草步骤→Draft 事件→复核步骤",
  "store": "Python／内存事件与外置 JSON",
  "idea": "事件载荷绑定同一草稿，重跑时显式读取",
  "tryout": "第一次退回，第二次运行复用文件并逐项比对",
  "scores": [
   37,
   27,
   17,
   9
  ],
  "status": "实测通过",
  "base": "https://github.com/run-llama/workflows-py/blob/996c99429fed0e52b4e947c6f619eb30c1d6431f/",
  "total": 90
 },
 {
  "k": "Flowise",
  "meta": [
   "FlowiseAI/Flowise",
   55614,
   "2026-08-13",
   "NOASSERTION",
   "9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb",
   "README.md",
   2450
  ],
  "paths": [
   "packages/components/nodes/agentflow/HumanInput/HumanInput.ts",
   "packages/components/nodes/chatmodels/ChatOllama/ChatOllama.ts",
   "images/flowise_agentflow.gif"
  ],
  "img": "https://raw.githubusercontent.com/FlowiseAI/Flowise/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/images/flowise_agentflow.gif",
  "mode": "协作",
  "flow": "ChatOllama→Human Input→评审节点",
  "store": "自托管 Web／实例数据库",
  "idea": "在 Agentflow 画出退回分支，给修改意见独立字段",
  "tryout": "将 b 打回，跟踪原文与意见是否都传到复审",
  "scores": [
   36,
   29,
   16,
   7
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/",
  "total": 88
 },
 {
  "k": "crewAI",
  "meta": [
   "crewAIInc/crewAI",
   61814,
   "2026-12-12",
   "MIT",
   "a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150",
   "README.md",
   54651
  ],
  "paths": [
   "docs/edge/en/concepts/checkpointing.mdx",
   "lib/crewai/tests/test_checkpoint.py",
   "docs/images/checkpoint-tui-detail-tasks.png"
  ],
  "img": "https://raw.githubusercontent.com/crewAIInc/crewAI/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/docs/images/checkpoint-tui-detail-tasks.png",
  "mode": "协作",
  "flow": "编写者→Checkpoint→质检员",
  "store": "Python／配置的检查点存储",
  "idea": "将角色交付指定为五键对象，检查任务视图",
  "tryout": "在第一个 Task 后恢复，检查已完成任务没有重算",
  "scores": [
   36,
   26,
   16,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/",
  "total": 87
 },
 {
  "k": "haystack",
  "meta": [
   "deepset-ai/haystack",
   27215,
   "2026-12-11",
   "Apache-2.0",
   "ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72",
   "README.md",
   14428
  ],
  "paths": [
   "docs-website/docs/concepts/pipelines/pipeline-breakpoints.mdx",
   "docs-website/docs/pipeline-components/agents-1/human-in-the-loop.mdx",
   "docs-website/static/img/jaeger-trace-timeline.png"
  ],
  "img": "https://raw.githubusercontent.com/deepset-ai/haystack/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/docs-website/static/img/jaeger-trace-timeline.png",
  "mode": "路由",
  "flow": "规则检索→Breakpoint→管线恢复",
  "store": "Python／快照文件",
  "idea": "把检索结果固化，审查器只能引用命中规则",
  "tryout": "在生成前暂停，替换复核组件，核对规则仍为同版",
  "scores": [
   35,
   26,
   16,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/",
  "total": 86
 },
 {
  "k": "adk-python",
  "meta": [
   "google/adk-python",
   22641,
   "2026-12-13",
   "Apache-2.0",
   "ca937f769cd52d42bbdb5ee87c51d3014f79171b",
   "README.md",
   3121
  ],
  "paths": [
   "contributing/samples/hitl/human_in_loop/agent.py",
   "tests/unittests/models/test_litellm.py",
   "assets/adk-web-dev-ui-function-call.png"
  ],
  "img": "https://raw.githubusercontent.com/google/adk-python/ca937f769cd52d42bbdb5ee87c51d3014f79171b/assets/adk-web-dev-ui-function-call.png",
  "mode": "协作",
  "flow": "本地代理→工具确认→复核代理",
  "store": "adk web 或 Python／SessionService",
  "idea": "把人工确认做成事件，给不同代理配置模型",
  "tryout": "拒绝交付工具，检查会话无发布动作",
  "scores": [
   35,
   26,
   15,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/google/adk-python/blob/ca937f769cd52d42bbdb5ee87c51d3014f79171b/",
  "total": 85
 },
 {
  "k": "agent-framework",
  "meta": [
   "microsoft/agent-framework",
   318,
   "2026-12-13",
   "MIT",
   "b9385bb774ec1d3a19d736606c38618cc4c75f21",
   "README.md",
   5786
  ],
  "paths": [
   "docs/decisions/0006-userapproval.md",
   "python/packages/ollama/AGENTS.md",
   "python/samples/04-hosting/foundry-hosted-agents/responses/files/resources/session-started.png"
  ],
  "img": "https://raw.githubusercontent.com/microsoft/agent-framework/b9385bb774ec1d3a19d736606c38618cc4c75f21/python/samples/04-hosting/foundry-hosted-agents/responses/files/resources/session-started.png",
  "mode": "协作",
  "flow": "本地执行器→User Approval→远端执行器",
  "store": "本地 SDK／工作流状态存储需配置",
  "idea": "将批准请求与回复绑定，拒绝时结束当前分支",
  "tryout": "接入 Ollama，拒绝一次调用，检查后续执行器未启动",
  "scores": [
   34,
   26,
   15,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/",
  "total": 84
 },
 {
  "k": "n8n",
  "meta": [
   "n8n-io/n8n",
   214005,
   "2026-12-13",
   "NOASSERTION",
   "62f9362faa80d5e1bc160641f6c78eebc75050ef",
   "README.md",
   0
  ],
  "paths": [
   "packages/@n8n/agents/docs/ollama.md",
   "packages/nodes-base/nodes/Wait/Wait.node.ts",
   "assets/n8n-screenshot-readme.png"
  ],
  "img": "https://raw.githubusercontent.com/n8n-io/n8n/62f9362faa80d5e1bc160641f6c78eebc75050ef/assets/n8n-screenshot-readme.png",
  "mode": "路由",
  "flow": "本地模型→Wait→恢复后复核",
  "store": "自托管 Web／执行数据库",
  "idea": "把恢复地址和任务编号绑定，等待人工给出差异",
  "tryout": "暂停后只提交 b 的批注，核查执行历史与恢复次数",
  "scores": [
   34,
   27,
   16,
   6
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/",
  "total": 83
 },
 {
  "k": "pydantic-ai",
  "meta": [
   "pydantic/pydantic-ai",
   21672,
   "2026-12-13",
   "MIT",
   "a710693104df41d7b9ba1459b243667735b9641b",
   null,
   7854
  ],
  "paths": [
   "docs/persistence.md",
   "docs/models/ollama.md",
   "docs/img/logfire-evals-case-trace.png"
  ],
  "img": "https://raw.githubusercontent.com/pydantic/pydantic-ai/a710693104df41d7b9ba1459b243667735b9641b/docs/img/logfire-evals-case-trace.png",
  "mode": "路由",
  "flow": "Ollama→类型校验→持久执行",
  "store": "Python／所选持久执行后端",
  "idea": "要求五个整数且禁止多余字段，分开处理格式错与判断错",
  "tryout": "删掉 e 验证拒收，恢复后对照原始题",
  "scores": [
   34,
   24,
   15,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/pydantic/pydantic-ai/blob/a710693104df41d7b9ba1459b243667735b9641b/",
  "total": 82
 },
 {
  "k": "langflow",
  "meta": [
   "langflow-ai/langflow",
   157246,
   "2026-12-13",
   "MIT",
   "cd11f71272941a78ba40f7139026988d90a47eaf",
   "README.md",
   13338
  ],
  "paths": [
   "docs/docs/Components/human-input.mdx",
   "docs/docs/Components/decision-model.mdx",
   "docs/static/img/component-ollama-model.png"
  ],
  "img": "https://raw.githubusercontent.com/langflow-ai/langflow/cd11f71272941a78ba40f7139026988d90a47eaf/docs/static/img/component-ollama-model.png",
  "mode": "路由",
  "flow": "Human Input→Decision→模型分支",
  "store": "自托管 Web／会话及流数据库",
  "idea": "在画布上分离理由缺失与结论冲突",
  "tryout": "送入缺少 b 的草稿，检查仅纠错分支被触发",
  "scores": [
   33,
   26,
   13,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/",
  "total": 81
 },
 {
  "k": "dify",
  "meta": [
   "langgenius/dify",
   162954,
   "2026-12-13",
   "NOASSERTION",
   "1e17da8bd1b4d160431a9d9cee933c7acf0b91d5",
   "README.md",
   19332
  ],
  "paths": [
   "api/models/human_input.py",
   "api/controllers/console/app/workflow_human_input_v2.py",
   "images/describe.png"
  ],
  "img": "https://raw.githubusercontent.com/langgenius/dify/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/images/describe.png",
  "mode": "路由",
  "flow": "草稿节点→人工输入→条件分支",
  "store": "自托管 Web／应用数据库和文件卷",
  "idea": "表单分为通过与退回，禁止隐式通过",
  "tryout": "不填意见时挂起，填入复核 b 后才允许续跑",
  "scores": [
   34,
   25,
   15,
   6
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/",
  "total": 80
 },
 {
  "k": "agentscope",
  "meta": [
   "agentscope-ai/agentscope",
   37497,
   "2026-12-10",
   "Apache-2.0",
   "64e1ac65338a71e6f115461d03938d3eca522dbf",
   "README.md",
   1405
  ],
  "paths": [
   "tests/service_inbox_handoff_test.py",
   "tests/agent_interrupt_test.py",
   "assets/images/team.gif"
  ],
  "img": "https://raw.githubusercontent.com/agentscope-ai/agentscope/64e1ac65338a71e6f115461d03938d3eca522dbf/assets/images/team.gif",
  "mode": "协作",
  "flow": "起草代理→Inbox→接手代理",
  "store": "Python／消息内存，另配会话存储",
  "idea": "用交接消息携带任务 ID 与规则版本",
  "tryout": "打断第一轮，检查接手方收到同一个样本编号",
  "scores": [
   32,
   25,
   13,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/agentscope-ai/agentscope/blob/64e1ac65338a71e6f115461d03938d3eca522dbf/",
  "total": 79
 },
 {
  "k": "sdk-python",
  "meta": [
   "temporalio/sdk-python",
   1269,
   "2026-12-13",
   "MIT",
   "4cfe7c3f7700b0b5054db69fe7cb52812a624402",
   "README.md",
   776
  ],
  "paths": [
   "temporalio/worker/_replayer.py",
   "tests/test_workflow.py"
  ],
  "mode": "路由",
  "flow": "Activity→事件历史→Replay",
  "store": "Python Worker／Temporal 服务历史",
  "idea": "推理留在 Activity 内，恢复时回放工作流决策",
  "tryout": "导出历史后用 Replayer 回放，检查模型调用计数不增",
  "scores": [
   30,
   21,
   20,
   8
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/temporalio/sdk-python/blob/4cfe7c3f7700b0b5054db69fe7cb52812a624402/",
  "total": 79
 },
 {
  "k": "deer-flow",
  "meta": [
   "bytedance/deer-flow",
   86405,
   "2026-12-13",
   "MIT",
   "dd044ca27b1f2b2642ff761e95291085b9755acd",
   "README.md",
   4942
  ],
  "paths": [
   "backend/tests/test_checkpointer.py",
   "scripts/wizard/providers.py",
   "examples/deerflow-extension-knowledge-center/screenshots/en-desktop.png"
  ],
  "img": "https://raw.githubusercontent.com/bytedance/deer-flow/dd044ca27b1f2b2642ff761e95291085b9755acd/examples/deerflow-extension-knowledge-center/screenshots/en-desktop.png",
  "mode": "协作",
  "flow": "主代理→子任务→检查点",
  "store": "自托管 Web／后端检查点与工作区",
  "idea": "只给子任务分配一个反例，限制输出范围",
  "tryout": "单独审查 d，重开线程核对版本与证据文件",
  "scores": [
   30,
   25,
   14,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/bytedance/deer-flow/blob/dd044ca27b1f2b2642ff761e95291085b9755acd/",
  "total": 78
 },
 {
  "k": "AionUi",
  "meta": [
   "iOfficeAI/AionUi",
   34833,
   "2026-11-05",
   "Apache-2.0",
   "e108b6b56b1a6eb99a00904878d0582f657b2908",
   "readme.md",
   2347
  ],
  "paths": [
   "README.md",
   "packages/desktop/src/common/chat/approval/index.ts",
   "resources/llm_newapi.png"
  ],
  "img": "https://raw.githubusercontent.com/iOfficeAI/AionUi/e108b6b56b1a6eb99a00904878d0582f657b2908/resources/llm_newapi.png",
  "mode": "手动",
  "flow": "桌面选模型→对话草稿→Approval",
  "store": "桌面／本地会话与工作区",
  "idea": "以项目目录隔离样本，人工决定第二次调用",
  "tryout": "选择本地模型产稿，再人工切到远端，拒绝写文件",
  "scores": [
   29,
   27,
   12,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/iOfficeAI/AionUi/blob/e108b6b56b1a6eb99a00904878d0582f657b2908/",
  "total": 77
 },
 {
  "k": "windmill",
  "meta": [
   "windmill-labs/windmill",
   19083,
   "2026-12-13",
   "NOASSERTION",
   "4f485bc71e6ae6e6deed63f9152c91603b70130c",
   "README.md",
   12047
  ],
  "paths": [
   "backend/tests/suspend_resume.rs",
   "backend/windmill-ai/src/ai_providers.rs",
   "imgs/windmill-flow.png"
  ],
  "img": "https://raw.githubusercontent.com/windmill-labs/windmill/4f485bc71e6ae6e6deed63f9152c91603b70130c/imgs/windmill-flow.png",
  "mode": "路由",
  "flow": "脚本→Suspend→Resume",
  "store": "自托管 Web 与 Worker／服务数据库",
  "idea": "独立脚本输出 JSON，人工确认放在步骤之间",
  "tryout": "暂停后拒绝，核对下游交付脚本没有执行",
  "scores": [
   30,
   21,
   18,
   6
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/windmill-labs/windmill/blob/4f485bc71e6ae6e6deed63f9152c91603b70130c/",
  "total": 75
 },
 {
  "k": "autogen",
  "meta": [
   "microsoft/autogen",
   61996,
   "2026-11-12",
   "CC-BY-4.0",
   "8390985108cb1e3881f5f7297765758d8ad2540c",
   "README.md",
   1837
  ],
  "paths": [
   "python/samples/core_async_human_in_the_loop/main.py",
   "python/samples/core_streaming_handoffs_fastapi/app.py",
   "python/docs/src/user-guide/agentchat-user-guide/jaeger.png"
  ],
  "img": "https://raw.githubusercontent.com/microsoft/autogen/8390985108cb1e3881f5f7297765758d8ad2540c/python/docs/src/user-guide/agentchat-user-guide/jaeger.png",
  "mode": "协作",
  "flow": "编写代理→Handoff→人工代表",
  "store": "Python／内存消息，显式导出状态",
  "idea": "将人工代表设为停止条件，避免代理循环",
  "tryout": "把 b 交给用户代理，检查停止信号和消息数",
  "scores": [
   30,
   23,
   13,
   8
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/",
  "total": 74
 },
 {
  "k": "promptfoo",
  "meta": [
   "promptfoo/promptfoo",
   28307,
   "2026-12-13",
   "MIT",
   "b6605ddad940b7768fcfae9a18258ca550fbaf2a",
   "README.md",
   5859
  ],
  "paths": [
   "test/smoke/resume.test.ts",
   "src/providers/env.ts",
   "site/static/img/claude-vs-gpt-example@2x.png"
  ],
  "img": "https://raw.githubusercontent.com/promptfoo/promptfoo/b6605ddad940b7768fcfae9a18258ca550fbaf2a/site/static/img/claude-vs-gpt-example@2x.png",
  "mode": "路由",
  "flow": "样题→多 Provider 对照→断言",
  "store": "本地 CLI 或 Web／本机评测库",
  "idea": "将五个断言分列，按失败项决定是否复跑",
  "tryout": "配置同题两模型与五项 JS 断言，查看差异列和恢复结果",
  "scores": [
   33,
   23,
   10,
   7
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/promptfoo/promptfoo/blob/b6605ddad940b7768fcfae9a18258ca550fbaf2a/",
  "total": 73
 },
 {
  "k": "browser-use",
  "meta": [
   "browser-use/browser-use",
   123344,
   "2026-12-12",
   "MIT",
   "b9e14693e63f32154d30ba1959d7f83ac35800ab",
   "README.md",
   148
  ],
  "paths": [
   "browser_use/agent/loop.py",
   "browser_use/agent/judge.py"
  ],
  "mode": "手动",
  "flow": "浏览器执行→历史记录→Judge",
  "store": "本地浏览器与 Python／历史需导出",
  "idea": "将可点性记录交给规则判定器，隔离浏览器环境",
  "tryout": "仅在教学页点两次离开，核对 C 接任且未准备",
  "scores": [
   31,
   22,
   10,
   9
  ],
  "status": "源码或文档可见",
  "base": "https://github.com/browser-use/browser-use/blob/b9e14693e63f32154d30ba1959d7f83ac35800ab/",
  "total": 72
 }
]