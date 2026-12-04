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

主教材为 Jay Abramson 的《College Algebra 2e》（OpenStax，2021）。本示例选讲直线参数和数据建模。课程首页展开“本讲教学内容与教材对照”，可从知识点跳到对应讲义页。每讲末页可查原书出处。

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

两讲采用《数值计算方法》第一节理论课的视觉样式。第一页将本讲问题与直线图并置；授课页用教材主题标示位置，按内容展开推导、读图和随堂实验。放映时可用页面概览直接选题；下载的 PowerPoint 采用相同页序与图表数据。

在讲稿中调整正文、图表、算例与教材映射。每讲的 `coverage` 以确切页标题关联教材。正文公式用 `\( ... \)`，`equation` 和 `steps[].equation` 填裸 TeX。JSON 中的反斜杠须转义。作者机使用 Node.js、Python 的 `python-pptx`、`Pillow`、`lxml` 和 `playwright`、可启动的 Chrome，以及 Microsoft Office 提供的 MathML 转 OMML 样式表 `MML2OMML.XSL`。若样式表位置与 macOS Word 默认安装不同，设置 `COURSEWARE_MML2OMML` 指向实际文件。[本课讲稿](slides.json) · [作者环境与示例](https://github.com/interactive-courseware/courseware-skill/blob/main/references/lesson-presentations.md)

在相邻检出的技能仓库可用时，从本仓库运行生成器。

```sh
python3 ../courseware-skill/scripts/build_decks.py .
```

课堂实验的控件与计算逻辑保存在对应的 `activity.html` 和实验脚本中。生成器输出离线 KaTeX、MathML 和公式字体，下载的 13.6 × 8.5 英寸 PowerPoint 保留可编辑的 Office Math。将改好的讲稿、PPTX、原生页面、静态依赖和 `course.json` 一起提交。

验收时在 1512 × 982 与 1440 × 900 的桌面 CSS 视口检查 16:10 画布及翻页栏，在 390 × 844 检查手机单栏。点击课程首页的教材页名，展开推导，改变滑块并复算图上读数。分别提交错误和正确答案，下载 PPTX，核对公式、正文与图表的位置。

## 复制为新课程

将本仓库的已跟踪文件复制到新的空目录。在 Demo 仓库根目录执行，例如：

```sh
COURSE_ROOT="$(mktemp -d)/linear-models"
mkdir "$COURSE_ROOT"
git archive HEAD | tar -xf - -C "$COURSE_ROOT"
```

- 在 `course.json` 中填写新课程的 `slug`、标题、简介、描述、标签、封面及替代文本、真实署名和角色。改动作者、分组、章节或课时 ID 时同步更新引用。保留计划课时的 `planned` 状态，待内容齐备再提供入口。
- 编辑 `web/index.html` 中手写的标题、简介、课程目录及相对链接。更新 `slides.json` 的书目信息、课时键、正文、自测和教材映射。讲稿课时键须与清单中的已发布课时 ID 一致。
- 编辑各课时的 `activity.html` 和同目录脚本。实验的 `code/line-example.csv` 是源码和下载资源。移动课时或数据时同步修改清单入口、资源、白名单、首页与实验内相对链接，并删除旧路径的成品。
- 课时 `web/index.html`、课时 PPTX 和 `web/presentation/` 由生成器写入。课程首页只有 `textbook-readings` 区块是生成的。清单的课程信息由作者维护，生成器补入课时入口、PPTX、活动页及共享组件发布项，并更新 PPTX 资源记录。活动脚本、CSV、封面和首页依赖须被白名单覆盖。`slides.json`、README 和 Git 元数据留在发布范围外。

用同一套作者环境运行生成器。将 `SKILL_ROOT` 设置为已检出的课程制作 Skill 绝对路径。

```sh
python3 "$SKILL_ROOT/scripts/build_decks.py" "$COURSE_ROOT"
```

## 校验与接入

先按 `courseware-dev` 的说明初始化本地门户，再在该工作区根目录执行。使用待检查课程的绝对路径及本地已启用的管理员用户名。

```sh
python3 scripts/env-run.py apps/courseware-api uv run courseware validate "$COURSE_ROOT"
python3 scripts/env-run.py apps/courseware-api uv run courseware import-local "$COURSE_ROOT" --username admin --list
```

登录本地门户，打开导入课程的入口。使用门户返回的版本路径检查课程首页、课时、活动脚本和附件，确认链接在版本前缀下能访问。正式 Git 接入时提交课程成品，并在门户登记课程仓库的 HTTPS 地址、分支和与 `course.json` 一致的 slug。[课程仓库标准与 Schema](https://github.com/interactive-courseware/courseware-skill)

## 网页演示课件母版

《采样与混叠》包含封面、章节转场、概念、图表、可操作练习和总结。课程母版位于 `_template/`，可复制成独立课程。纯网页生成只需要 Python 3。

```sh
python3 scripts/build_web_course.py ../sampling-and-aliasing
cd ../sampling-and-aliasing
python3 -m http.server 8817 --bind 127.0.0.1
```

打开 <http://127.0.0.1:8817/web/index.html>。按 Tab 访问翻页、跳转和实验滑块。滑块可触控操作，也可用方向键逐步调整。用 12、18 和 19 Hz 核对折叠频率、临界采样和进入可区分范围三种状态。

从零制作时，先写下本讲的一个问题和一个可验证的学习目标。复制后在 `course.json` 更新标题、slug、真实署名、封面和课时元数据，再同步修改 `web/index.html` 的目录。课时目录位于 `lessons/lab/sampling/web/`。

| 文件 | 编辑内容 |
| --- | --- |
| `index.html` | 每个 `section` 对应一页。增删页面时同步更新跳转菜单的选项。封面提问题，章节页交代下一步，概念页给定义和边界，图表页写出读数，练习页给操作和反馈，总结页列出可迁移的判断方法。 |
| `deck.css` | 调整主题色、栅格和间距。桌面用 16:10 画布，手机用单栏，长内容保留自然文档滚动。 |
| `deck.js` | 保留同页导航，按讲授主题替换绘图和实验计算。每张图提供文字结论或可核对读数，动态反馈同步写入 `output`。 |

若移动文件或加入媒体，更新页面中的相对链接和 `publish.include`，白名单只列所需的学习者资源。按上面的“校验与接入”流程导入复制后的课程，从门户生成的版本地址检查目录、课时、CSS、脚本和封面。用 1440 × 900 与 390 × 844 检查布局和交互。修改母版源码后，可用同一命令写入另一个空目录复查产物。
