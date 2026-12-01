# LanguageLab

**A Personal Language & Culture Laboratory**

通过法语与德语的主题对照阅读，逐步探索欧洲文学、哲学、历史、艺术与社会文化。建议每天学习约 30 分钟。

## V1.2 · Deep Reading Engine

- 法语与德语同主题并行阅读，逐句对应中文译文
- 每个句子可展开结构拆解：句型骨架、短语分块、成分角色与中文释义
- 逐句语法观察：主谓关系、V2 语序、从句语序、介词支配、情态动词、不定式和反身结构
- 点击已收录词语查看词元、词性、词义及词形信息（时态、人称、数、格、性等）
- 支持隐藏中文译文，进行沉浸式阅读
- 本地学习进度、个人笔记与 JSON 备份
- PWA 离线缓存版本升级至 V1.2
- GitHub Actions 检查课程、句子分析和词形数据完整性

## V1.1 基础能力
- 14 天法德并行课程，覆盖文学、哲学、历史、艺术、社会
- 文化背景、理解检查、学习进度和本地笔记
- 原始 V1 页面保存在 `legacy/v1-index.html`

## 部署
GitHub Pages：Settings → Pages → Deploy from a branch → `main` → `/(root)`。
网站：https://basicmi.github.io/LanguageLab/

## 本地预览
页面可通过本地 HTTP 服务预览。PWA、Service Worker 和离线缓存需要 HTTPS 或 localhost 环境。

## 目录
- `index.html`：应用入口
- `assets/css/app.css`：视觉样式
- `assets/js/app.js`：交互与本地状态
- `data/curriculum.json`：双语课程、句子结构与词形数据
- `manifest.webmanifest`、`sw.js`：PWA 与离线缓存
- `tests/`：课程及阅读引擎数据校验
