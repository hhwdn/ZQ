# 自动赚钱工作台部署全指南

## 🚀 部署（所有方式，选一种）

> 本项目零依赖、无构建步骤，应用本体就是 `index.html`。静态部署只提供界面与本地数据；要自动采集/派单/生成等全功能，用方式 1 部署到 Muse。数据默认只存使用者浏览器 `localStorage`，换域名/换浏览器前先在应用内导出 JSON 备份。

| 方式 | 适合谁 | 要不要服务器 |
|---|---|---|
| 1 Muse | 想要全功能（自动任务） | 不要 |
| 2 本地双击 | 自己电脑用 | 不要 |
| 3 本地 Node/Python | 局域网/手机访问 | 不要 |
| 4 GitHub Pages | 免费公开网址 | 不要 |
| 5 Vercel / 6 Netlify / 7 Cloudflare Pages | 免费公开网址+自动更新 | 不要 |
| 8 Docker / 9 Docker Compose | 有 Docker 的机器/NAS | 要 |
| 10 VPS/云服务器 | 自己域名长期跑 | 要 |
| 11 Render/Railway/Fly.io 等 | 云平台一键 | 不要自备 |
| 12 对象存储/CDN | 已有云存储 | 不要 |

先克隆（方式 1、4 可不克隆）：

```bash
git clone https://github.com/hhwdn/ZQ.git
cd ZQ
```

### 1. 部署到 Muse（全功能，推荐新手）

1. 打开本仓库的 [`MUSE_PROMPT.md`](MUSE_PROMPT.md)，复制里面整段指令。
2. 粘贴发给自己的 Muse，等它建好工作台并配好定时任务。
3. 按它给的入口打开使用；首次让它跑一轮并核对结果。
4. 细节见 [`docs/MUSE_DEPLOY.md`](docs/MUSE_DEPLOY.md)、[`docs/AUTOMATION.md`](docs/AUTOMATION.md)。

### 2. 本地双击（最简单）

下载仓库 ZIP 解压，或克隆后直接双击 `index.html`。无需安装任何东西。

### 3. 本地服务器（Node 或 Python）

```bash
npm start                 # Node，访问 http://localhost:8080
node server.js 3000       # 指定端口
# 或不用 Node：
python3 -m http.server 8080
```

局域网手机访问：电脑和手机连同一 Wi-Fi，手机打开 `http://电脑局域网IP:8080`（查 IP：Windows `ipconfig`，Mac/Linux `ifconfig` 或 `ip a`）。

### 4. GitHub Pages（免费）

1. Fork 本仓库到自己账号。
2. 仓库 `Settings → Pages`，Source 选 `Deploy from a branch`，Branch 选 `main` / `(root)`，Save。
3. 等 1–2 分钟，打开 `https://你的用户名.github.io/ZQ/`。
4. 更新：往 `main` 推代码即自动更新。

### 5. Vercel（免费）

1. 打开 vercel.com，用 GitHub 登录，`Add New → Project`，导入本仓库（先 Fork）。
2. Framework Preset 选 `Other`，Build Command 留空，Output Directory 留空（根目录），Deploy。
3. 打开分配的 `*.vercel.app` 域名；之后每次 push 自动重新部署。
4. 也可用命令行：`npm i -g vercel && vercel --prod`。仓库已带 `vercel.json`。

### 6. Netlify（免费）

1. 打开 netlify.com，`Add new site → Import an existing project`，选 GitHub 仓库（先 Fork）。
2. Build command 留空，Publish directory 填 `.`，Deploy site。
3. 打开分配的 `*.netlify.app` 域名；push 自动更新。仓库已带 `netlify.toml`。
4. 不想连 Git：把整个文件夹拖到 Netlify 的手动部署区也能上线。

### 7. Cloudflare Pages（免费）

1. Cloudflare 控制台 `Workers & Pages → Create → Pages → Connect to Git`，选本仓库（先 Fork）。
2. Framework preset 选 `None`，Build command 留空，Build output directory 填 `/`，Save and Deploy。
3. 打开分配的 `*.pages.dev` 域名；push 自动更新。可在 Custom domains 绑自己域名。
4. 命令行：`npm i -g wrangler && wrangler pages deploy . --project-name=zq`。

### 8. Docker

```bash
docker build -t zq .
docker run -d --name zq -p 8080:8080 --restart unless-stopped zq
# 打开 http://localhost:8080
```

仓库已带 `Dockerfile`（Node 零依赖服务器）。

### 9. Docker Compose

```bash
docker compose up -d      # 打开 http://localhost:8080
docker compose down       # 停止
```

仓库已带 `docker-compose.yml`，改端口改文件里的 `8080:8080` 左边数字。

### 10. VPS / 云服务器

方式 A（Node + systemd 守护）：

```bash
git clone https://github.com/hhwdn/ZQ.git && cd ZQ
sudo tee /etc/systemd/system/zq.service >/dev/null <<EOF
[Unit]
Description=自动赚钱工作台
After=network.target
[Service]
WorkingDirectory=$PWD
ExecStart=/usr/bin/node server.js 8080
Restart=always
[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload && sudo systemctl enable --now zq
```

方式 B（Nginx 静态站）：把本目录文件放到 `/var/www/zq/`，Nginx 配置 `root /var/www/zq; index index.html;` 后 `sudo nginx -t && sudo systemctl reload nginx`。绑域名后用 `sudo certbot --nginx -d 你的域名` 开 HTTPS。记得云服务器安全组放行 80/443（或 8080）。

### 11. Render / Railway / Fly.io 等云平台

- Render：`New → Static Site` 连仓库，Build Command 留空，Publish Directory 填 `.`。
- Railway：`New Project → Deploy from GitHub repo`，启动命令 `npm start`（平台自动注入 `PORT`，`server.js` 已支持）。
- Fly.io：`fly launch` 后 `fly deploy`，内部端口填 `8080`。

### 12. 对象存储 / CDN 静态托管

把 `index.html` 等文件上传到阿里云 OSS / 腾讯云 COS / AWS S3 桶，开「静态网站托管」，默认首页设 `index.html`，用桶域名或绑 CDN 域名访问。

### 部署后检查

打开页面能看到界面、能新增一条、刷新后数据还在（localStorage 生效），即部署成功。换部署方式时先导出 JSON，再到新地址导入。

---
