# LanguageLab

**A Personal Language & Culture Laboratory**

通过法语与德语的主题对照阅读，逐步探索欧洲文学、哲学、历史、艺术与社会文化。建议每天学习约 30 分钟。

## V1.1 本轮更新

- 将原先压缩嵌入的单文件页面重构为模块化静态网站
- 14 天法语 × 德语同主题课程，每天两种语言并行阅读
- 逐句呈现原文与中文译文，点击词语查看词义、词性和语法提示
- 每课提供文化背景、理解检查、个人笔记与完成进度
- 学习记录保存在浏览器本地，支持 JSON 备份
- PWA manifest + Service Worker：首次在线访问后缓存核心课程，可离线重访
- GitHub Actions 校验课程数据与核心文件
- 原 V1 页面归档在 `legacy/v1-index.html`

## 部署

GitHub Pages：Settings → Pages → Deploy from a branch → `main` → `/(root)`。

网站：https://basicmi.github.io/LanguageLab/

## 本地预览

页面主体可通过本地 HTTP 服务预览。PWA、Service Worker 和离线缓存需要 HTTPS 或 localhost 环境。

## 目录结构

- `index.html`：应用入口
- `assets/css/app.css`：视觉样式
- `assets/js/app.js`：交互与本地状态
- `data/curriculum.json`：14 天双语课程数据
- `manifest.webmanifest`、`sw.js`：PWA 与离线缓存
- `tests/validate-curriculum.mjs`：课程结构检查
