# 自动赚钱工作台

作者：hhwdn

**新手先看：[一键部署](QUICKSTART.md) · [复制指令给 Muse](MUSE_PROMPT.md) · [新手教程](docs/TUTORIAL.md)**

赏金/赚钱任务池、状态流水线、执行日志与到账记账。原则：只做不交钱的任务。

## 功能
- 任务池按奖金排序，待做/进行中/等确认/已提交/已到账五态推进
- 奖池在途与已到账金额自动统计
- 执行日志随状态推进自动记录，也可手动记
- JSON 导入导出
- 安全原则：不付款、不充值、不押金；提交前先核实价格/日期/数据等事实

## 安装与部署

零依赖，两种跑法任选：

```bash
# 方式一：直接打开
open index.html        # 或双击 index.html

# 方式二：本地服务器（需要 Node.js）
npm start              # 然后访问 http://localhost:8080
# 或指定端口：node server.js 3000
```

部署到任意静态托管（GitHub Pages / Vercel / Netlify / 自己的服务器）：
把本目录文件全部上传即可，无构建步骤。

## 数据与隐私

- 所有数据只存在你自己浏览器的 `localStorage`，不上传任何服务器。
- 支持 JSON 导出/导入备份。
- 仓库内不含任何个人数据、账号或密钥；示例条目均为虚构示例。

## 目录结构

```
index.html    # 应用本体（HTML+CSS+JS 单文件）
server.js     # 零依赖静态服务器（可选）
package.json
LICENSE       # MIT
```

## 完整文档
- [功能全说明](docs/FEATURES.md)：数据模型、流水线、安全边界
- [部署到 Muse](docs/MUSE_DEPLOY.md)：把仓库给自己的 Muse 重建完整工作台的步骤与可复制指令
- [自动化实现说明](docs/AUTOMATION.md)：自动采集/派单/生成等平台能力的实现规格与提示词模板
- [config.example.json](config.example.json) / [.env.example](.env.example)：配置模板（真实账号密钥永不入库）

## License

MIT，见 [LICENSE](LICENSE)。
