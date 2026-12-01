# week7-page

第 7 周作业：用 React + Vite 做一个静态页面，构建后发布到 GitHub Pages。

- 在线地址：https://yxl070617.github.io/week7-page/
- 本地开发：`npm run dev`（http://127.0.0.1:5173）
- 构建：`npm run build` → `dist/`
- 手动发布：Actions 里跑 `Deploy to GitHub Pages`，或直接 push 到 `main`

页面内容在 `src/App.jsx`，样式在 `src/App.css`。`vite.config.js` 里设置了 `base: './'`，
这样部署在 `/<仓库名>/` 子路径下时，JS/CSS 也能正常加载。
