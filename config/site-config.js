/* ==========================================================================
   BONZON · Central Site, Domain, RFQ & Analytics Configuration
   --------------------------------------------------------------------------
   1. Custom Domain Migration:
      Update `siteBaseUrl` below (e.g. 'https://bonzonarmor.com'), then run
      `node build.mjs` to regenerate all canonical URLs, Open Graph tags,
      JSON-LD structured data, sitemap.xml, and robots.txt automatically.
   2. Static RFQ Form Activation (GitHub Pages compatible):
      Register a free Formspree (https://formspree.io) or Web3Forms endpoint,
      paste the endpoint URL into `rfq.endpoint`, and set `rfq.enabled: true`.
      When `rfq.enabled` is false or `rfq.endpoint` is empty, the site NEVER
      fakes submission success—it clearly guides buyers to verified Email or
      WhatsApp dispatch with their pre-formatted RFQ payload.
   3. Analytics & Ad Tracking:
      Paste real GA4 (`G-XXXX`), GTM (`GTM-XXXX`), Meta Pixel, or Google
      Search Console verification codes below. Leave empty to avoid loading
      unused scripts or firing synthetic events.
   ========================================================================== */
(function (root) {
  const config = {
    siteBaseUrl: 'https://980630143-cmyk.github.io/bangzhuo-b2b-site',
    brandName: 'BONZON',
    materialBrand: 'FLEXCORE™',
    legalName: 'Hanzhong Bangzhuo Technology Co., Ltd.',
    legalNameZh: '汉中邦卓科技有限公司',
    foundedDate: '2020-07',
    location: 'Hanzhong, Shaanxi, China',
    houseBrands: ['Bonzon', 'Baiguan', 'DOUBLE WIN'],
    exportRegions: [
      'Europe',
      'North America',
      'South America',
      'Southeast Asia',
      'Northeast Asia',
      'Middle East'
    ],
    contact: {
      whatsappDisplay: '+86 137 7281 2549',
      whatsappNumber: '8613772812549',
      whatsappUrl: 'https://wa.me/8613772812549',
      email: 'jiruixuan77@gmail.com',
      wechat: 'Ji88688-'
    },
    rfq: {
      enabled: false,
      provider: 'formspree', // 'formspree' | 'web3forms' | 'custom'
      endpoint: '',          // e.g. 'https://formspree.io/f/yourFormId'
      web3formsAccessKey: '' // only used if provider === 'web3forms'
    },
    tracking: {
      ga4MeasurementId: '',  // e.g. 'G-XXXXXXXXXX'
      gtmContainerId: '',    // e.g. 'GTM-XXXXXXX'
      metaPixelId: '',       // e.g. '123456789012345'
      gscVerification: ''    // Google Search Console meta content token
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
  } else {
    root.BONZON_CONFIG = config;
  }
})(typeof window !== 'undefined' ? window : globalThis);
