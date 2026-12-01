# LanguageLab

**A Personal Language & Culture Laboratory**

通过法语与德语的主题对照阅读，逐步探索欧洲文学、哲学、历史、艺术与社会文化。建议每天学习约 30 分钟。

## V1.4 · Adaptive Reading\n\n- 每节法语 / 德语课程展示核心词汇准备度：新词、已收藏、已复习\n- 词汇状态直接标注在阅读原句中，减少在正文与词汇本之间来回切换\n- 一键收藏当前课程尚未收录的核心词汇，并保留课程来源和原句\n- 词汇准备度基于本课已收录的核心词条计算，不把它误称为 CEFR 等级或整体语言能力\n\n## V1.3 · Personal Vocabulary System

- 阅读中点击单词，收藏到个人词汇本；优先关联课程词条与词元
- 保存语言、词元、词义、词性、形态信息、来源课程和原句
- 法语 / 德语筛选，按单词、词元和释义搜索
- 支持手动添加课程外词汇及个人释义、记忆提示
- 间隔重复：重来（10 分钟）、困难（1 天起）、记住了、很容易
- 按掌握程度动态调整复习间隔与 ease factor
- 个人词汇、课程进度、阅读笔记统一 JSON 导出 / 导入合并
- 所有个人数据仅存于浏览器 localStorage，不上传服务器
- PWA 离线缓存升级至 V1.3

## V1.2 · Deep Reading Engine
- 14 天法德并行课程；56 句结构分析
- 句型骨架、短语分块、语法观察
- 112 个词条形态元数据
- 隐藏中文译文、逐句阅读与词形提示

## V1.1 基础能力
- 文化背景、理解检查、学习进度和本地笔记
- 原始 V1 页面保存在 `legacy/v1-index.html`

## 部署
GitHub Pages：Settings → Pages → Deploy from a branch → `main` → `/(root)`。
网站：https://basicmi.github.io/LanguageLab/

## 本地预览
使用本地 HTTP 服务预览。PWA、Service Worker 和离线缓存需要 HTTPS 或 localhost 环境。

## 目录
- `index.html`：应用入口
- `assets/css/app.css`：视觉样式
- `assets/js/app.js`：页面交互与本地状态
- `assets/js/vocabulary-core.js`：词汇卡片与间隔重复算法
- `data/curriculum.json`：双语课程、句子结构与词形数据
- `manifest.webmanifest`、`sw.js`：PWA 与离线缓存
- `tests/`：课程、阅读引擎和词汇系统校验
