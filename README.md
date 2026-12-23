# BANGZHUO Impact Armor — B2B Foreign-Trade Export Website (Online Staging)

汉中邦卓科技有限公司（**BANGZHUO**）B2B 外贸独立站（中英文双语线上测试版），面向全球摩托车骑行装备品牌商、成衣厂 OEM/ODM 客户及运动护具分销商。

## 核心亮点

- **全站合规材料定位**：采用自主技术命名 **`BZ-Flex™`**（Non-Newtonian Viscoelastic PU Impact Polymer / 非牛顿流体慢回弹吸能材质），彻底规避 `D3O®` 商标侵权风险，并诚实披露 CE EN 1621-1 / EN 1621-2 设计目标与 OEM 送检支持。
- **13 款真实主力产品库**：覆盖 4 大出口类目（骑行护甲服/防摔裤、慢回弹护甲内胆、成人运动护膝护肘、儿童平衡车/轮滑软护具），支持多维筛选、搜索、公英制（`mm / g / °C` ↔ `in / oz / °F`）切换以及**一键下载单品工程规格书**。
- **B2B 询盘篮（Quote List）+ 标准化 RFQ 流程**：支持多款产品加入询盘篮、调整预估数量并自动带入询盘表单，提交后生成带编号的标准化 RFQ 汇总单。
- **中英文双语切换**：默认英文面向海外采购商，顶部一键切换中文。
- **性能与国际 SEO/GEO**：Vite + React + TypeScript 静态构建，CSS 仅 `~5.9 KB` (gzip)、JS 仅 `~100 KB` (gzip)、全部商业级 WebP 图打包优化，内置 Schema.org JSON-LD、`robots.txt`（放行 Google / ChatGPT / Perplexity / Claude 搜索爬虫）与 `sitemap.xml`。

## 正式上线前如何添加联系方式（仅改 1 个文件）

打开 [`src/config/siteConfig.ts`](./src/config/siteConfig.ts)，填入你的正式信息并将 `isTestPlaceholder` 改为 `false`：

```ts
export const siteConfig = {
  isTestPlaceholder: false,
  email: 'sales@yourdomain.com',
  whatsapp: '+86 138 0000 0000',
  wechat: 'BANGZHUO_EXPORT',
  phone: '+86-xxx-xxxx-xxxx',
  websiteDomain: 'https://yourdomain.com/',
  rfqApiEndpoint: '', // 可选：接入表单接收服务（如 Formspree / Resend / 自建后端）
};
```

同时把 `public/robots.txt`、`public/sitemap.xml` 和 `index.html` 中的测试域名替换为你的正式域名即可。

## 本地开发与构建迁移到自有服务器

```bash
npm install
npm run dev      # 本地开发预览
npm run build    # 生成纯静态 dist/ 目录，可直接部署至任意 Nginx / Cloudflare Pages / Vercel / 阿里云 OSS
```
