# courseware-demo · 把变化画出来

符合 `courseware-skill` v1.0 的静态示范课程。学生在原生课堂页选择文字和公式，逐步展开推导，通过“课堂实验”在同页操作模型与核对数据，并在“随堂自测”提交数值、获得即时反馈。工具栏也可下载可编辑 PowerPoint。

## 内容

- 2 个章节：认识直线与参数、观察变化与验证。
- 2 个教学分组：理解概念、动手实验。
- 2 个已发布课时、1 个计划课时，已知教学时长 35 分钟。
- 实验课同时关联两个章节，只计为一个课时。
- `course.json` 包含课程名、封面、示例项目署名、标签、目录、课时和下载资源。

“Courseware 示例项目”是此规范演示的项目署名，不代表虚构的个人教师，也不对应平台账号。

## 教材与两讲安排

主教材为 Jay Abramson 的《College Algebra 2e》（OpenStax，2021）。课程首页和每讲末页列出对应的教材范围。

| 课时 | 教材 | 课堂任务 |
| --- | --- | --- |
| 一条直线里的两个参数 | §4.1 *Linear Functions* | 根据里程与车费算出斜率和截距，用另一组观测核对同一条直线。[讲授预览](lessons/theory/introduction/web/index.html) · [教材](https://openstax.org/books/college-algebra-2e/pages/4-1-linear-functions) |
| 亲手改变一条直线 | §4.1、§4.2 *Modeling with Linear Functions* | 分别固定斜率或截距，对照图像和 CSV 读数，再检查建模结果在哪个区间内有意义。[讲授预览](lessons/lab/experiment/web/index.html) · [教材](https://openstax.org/books/college-algebra-2e/pages/4-2-modeling-with-linear-functions) |

计划课时“从直线到曲线”在目录标为计划中。两份 PPTX 和实验 CSV 均可从门户下载。

## 本地预览

```bash
python3 -m http.server 8817 --bind 127.0.0.1
```

打开 `http://127.0.0.1:8817/web/index.html`。这是本地静态开发预览，不提供登录；对外发布应由课程平台统一鉴权。

课程运行不调用服务器 API，也不依赖在线字体或脚本。所有资源采用相对路径，可整体挂载到任意多层发布前缀。计划课时不提供空入口，不把练习状态冒充平台个人学习进度。

## 更新讲稿和课堂页

修改本仓库根目录的 [slides.json](slides.json) 来调整逐页讲稿、算例、图表数据和阅读章目。两讲使用技能仓库的 `assets/lecture-template.pptx`。在作者机准备 `python-pptx`、`Pillow` 和用于提取活动的 `lxml`，从本仓库运行以下命令。

```sh
python3 ../courseware-skill/scripts/build_decks.py .
```

核对两讲的目录跳页、推导、PPTX 下载、课堂实验和自测后，将生成的 PPTX、原生课堂页面、脚本及更新的 `course.json` 一起提交。课堂讲解改在讲稿中，操作环节改在对应的 `activity.html` 及实验脚本中。浏览时只需要课程包内的静态文件。

## 校验与接入

在 `courseware-dev` 工作区执行：

```bash
python3 scripts/env-run.py apps/courseware-api uv run courseware validate ../courseware-demo
python3 scripts/env-run.py apps/courseware-api uv run courseware import-local ../courseware-demo --username admin --list
```

正式 Git 接入时提交课程成品，并在门户管理页登记本仓库的 HTTPS 地址、分支和 slug `courseware-demo`。保持 `course.json` 与页面目录一致。

规则以 `courseware-skill` 的 Schema 与标准为准，不在此仓库复制规范。完整平台浏览器测试已覆盖本课程的版本路径、Canvas 交互、下载和鉴权；本地封面是代码绘制的坐标示意图。
