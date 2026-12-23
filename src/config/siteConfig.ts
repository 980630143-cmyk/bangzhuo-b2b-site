export interface SiteContactConfig {
  /** Set to false once official export email, WhatsApp, and domain are configured */
  isTestPlaceholder: boolean;
  brandName: string;
  materialBrand: string;
  companyNameEn: string;
  companyNameZh: string;
  foundedYear: number;
  locationEn: string;
  locationZh: string;
  /** Fill these in right before going live on your custom domain */
  email: string;
  whatsapp: string;
  wechat: string;
  phone: string;
  websiteDomain: string;
  /** Optional webhook / Formspree / API endpoint for direct RFQ submission later */
  rfqApiEndpoint: string;
}

/**
 * ============================================================================
 * CENTRALIZED SITE & CONTACT CONFIGURATION (集中联系方式与域名配置文件)
 * ----------------------------------------------------------------------------
 * 上线正式版前，只需修改下方 email / whatsapp / wechat / phone / websiteDomain，
 * 并将 isTestPlaceholder 改为 false，全站页头、页脚与询盘表单会自动同步生效。
 * ============================================================================
 */
export const siteConfig: SiteContactConfig = {
  isTestPlaceholder: true,
  brandName: 'BANGZHUO',
  materialBrand: 'BZ-Flex™',
  companyNameEn: 'Hanzhong Bangzhuo Technology Co., Ltd.',
  companyNameZh: '汉中邦卓科技有限公司',
  foundedYear: 2020,
  locationEn: 'Hanzhong, Shaanxi, China',
  locationZh: '中国 · 陕西省汉中市',
  email: '', // e.g. 'sales@yourdomain.com'
  whatsapp: '', // e.g. '+86 138 0000 0000'
  wechat: '', // e.g. 'BANGZHUO_EXPORT'
  phone: '', // e.g. '+86-xxx-xxxx-xxxx'
  websiteDomain: 'https://980630143-cmyk.github.io/bangzhuo-b2b-site/',
  rfqApiEndpoint: '', // Optional: attach your server API or Formspree/Cloud Run endpoint later
};
