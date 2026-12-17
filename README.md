# 3D 星尘粒子生日贺卡 | 3D Stardust Birthday Greeting Card

基于 **Three.js + 自定义 GLSL 着色器 + Web Audio 水晶八音盒** 打造的独立 3D 粒子生日互动贺卡网页。支持中英双语（`中文` | `English`）界面切换、三步点亮许愿仪式、金色相框照片窗口与 `#g=...` 加密防剧透专属链接分享。

A standalone interactive **3D Particle Birthday Greeting Card** powered by **Three.js, custom GLSL shaders, and a Web Audio polyphonic celesta music box**. Features full bilingual (`zh` / `en`) support, a 3-step candle-lighting & wish ceremony, a golden-framed photo window with lightbox zoom, and serverless `#g=...` encrypted URL sharing.

- **在线体验预览 | Live Preview**: https://lijinzhu1993-commits.github.io/birthday-3d-card/
- **爱发电官方创作者主页 | Afdian Creator Homepage**: https://afdian.com/a/stardustxmas
- **定制同款生日贺卡（解锁专属制卡后台）| Create Your Own**: https://afdian.com/item/5750ee2cf94111f1982e525400c8052f

---

## 核心特性 | Highlights

- **3D 星尘三层生日蛋糕与摇曳烛火 | 3D Stardust Cake & Dancing Flame**
  万千星尘由宇宙星云螺旋汇聚为三层流光蛋糕与顶部发光蜡烛，轻触烛火即可触发许愿星火喷泉与八音盒星芒音效。
- **中英双语收卡体验 | Bilingual Recipient Experience (`中文` | `English`)**
  从开场点亮引导、许愿轻语提示、拆信按钮到信笺抬头与落款，全流程按所选语言动态呈现。
- **流金相框生日照片窗口 | Golden-Framed Photo Window**
  支持上传本地照片（浏览器端自动 Canvas 压缩并随链接加密编码）或粘贴外部图片链接；点击贺卡内照片即可全屏放大欣赏，无照片时自动隐藏相框。
- **私密制卡工作台 | Private Creator Studio (`?edit=1`)**
  仅在网址带 `?edit=1` 参数时开启定制台；生成的分享链接自动剥离编辑参数并对祝福文案与照片进行混淆编码，防止地址栏剧透。

---

## 本地运行与构建 | Local Development & Static Build

```bash
# 安装依赖 | Install dependencies
npm install

# 启动本地开发预览 (http://127.0.0.1:5174/) | Start dev server
npm run dev

# 构建纯静态产物至 dist/ | Build flat static bundle into dist/
npm run build
```

- **朋友收卡纯净视角 | Pure Recipient View**: `http://127.0.0.1:5174/`
- **私密定制工作台 | Private Creator Studio**: `http://127.0.0.1:5174/?edit=1`

---

## 静态部署 | Static Deployment (`dist/`)

执行 `npm run build` 后，`dist/` 目录包含纯相对路径（`./`）且零外部 CDN 依赖的静态文件（`index.html`、`index.css`、`app.js`、`three.js`）。可直接将 `dist/` 部署至任意静态托管服务（GitHub Pages / Cloudflare Pages / Vercel / Netlify / OSS / Nginx）：

- 部署后访问 `https://<your-domain>/?edit=1` 即可打开制卡工作台，定制中英文祝福语、上传纪念照片并一键复制专属加密分享链接发给朋友。
