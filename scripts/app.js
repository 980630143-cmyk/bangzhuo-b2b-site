/* ==========================================================================
   BONZON · Official Website Interactive Controller
   Bilingual (EN / ZH-CN), Clean Routing, Studio Gallery, Native Product Sheet
   ========================================================================== */
(function () {
  'use strict';

  const PRODUCTS = Array.isArray(window.BONZON_PRODUCTS) ? window.BONZON_PRODUCTS : [];
  const WHATSAPP_NUM = '8613772812549';
  const EMAIL_ADDR = 'jiruixuan77@gmail.com';
  const WECHAT_ID = 'Ji88688-';

  const ROUTES = ['home', 'products', 'technology', 'oem', 'factory', 'contact'];
  const LIGHT_HEADER_ROUTES = new Set(['products', 'contact']);

  // Six curated representative real SKUs displayed on the Flagship Homepage
  const FLAGSHIP_IDS = [
    'bz',
    'new-mwhbngjo-0',
    'bz121',
    'new-knee-guard-sleeve',
    'bz101',
    'bz119'
  ];

  // Exact 4 detail gallery images with dark/non-white backgrounds where multiply should be off
  const NON_WHITE_GALLERY = new Set([
    'assets/fill-detail/up-bz005-gal3.jpg',
    'assets/fill-detail/up-bg109-gal3.jpg',
    'assets/fill-detail/up-new-knee-guard-sleeve-gal3.jpg',
    'assets/fill-detail/up-new-armor-plate-gal5.jpg'
  ]);

  /* ------------------------------------------------------------------------
     Bilingual Dictionary (Natural Industrial Brand Copy — EN & Simplified ZH)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      pageTitle: 'BONZON — Slow-Rebound PU Impact Armor & OEM Protective Gear',
      langSwitch: '中文',
      nav: {
        home: 'Home',
        products: 'Products',
        technology: 'Material',
        oem: 'OEM / ODM',
        factory: 'Factory',
        contact: 'Contact'
      },
      common: {
        emailUs: 'Email',
        copyWechat: 'WeChat: Ji88688-',
        clear: 'Clear',
        chat: 'Chat',
        write: 'Write',
        copy: 'Copy',
        copiedWechat: 'WeChat ID copied: Ji88688-',
        copiedSummary: 'Inquiry summary copied for WeChat',
        patent: 'Design patent',
        addedToList: 'Added to inquiry list',
        removedFromList: 'Removed from inquiry list'
      },
      home: {
        heroLocator: 'BONZON · HANZHONG DIRECT MANUFACTURING',
        heroTitle: 'Impact protection, engineered to disappear.',
        heroSub: 'Slow-rebound PU armor inserts, protective gear sets, and custom riding garments manufactured directly in Hanzhong, China for global motorcycle and sport brands.',
        ctaProducts: 'Explore Products',
        ctaOem: 'OEM / ODM',
        l1K: 'CORE MATERIAL',
        l1V: 'FLEXCORE™ Slow-Rebound PU',
        l2K: 'COLD STABILITY',
        l2V: 'Pliable after sub-zero freezing',
        l3K: 'OEM SAMPLING',
        l3V: 'Approx. 15 days · From 1 pc trial',
        l4K: 'FACTORY ORIGIN',
        l4V: 'Hanzhong, China · Est. 2020',
        matFig: 'FIG. 01 — FLEXCORE™ perforated hexagonal slow-rebound PU core',
        matTitle: 'Pliable in motion. Instant resistance on impact.',
        matLead: 'FLEXCORE™ slow-rebound PU adapts continuously to body contours during long rides and hard movement, while dissipating shock on sudden impact—even in sub-zero cold.',
        matSpec1K: 'Behavior',
        matSpec1V: 'Rate-sensitive slow-rebound PU',
        matSpec2K: 'Cold Stability',
        matSpec2V: 'Remains flexible after freezing',
        matSpec3K: 'Integration',
        matSpec3V: 'Inserts, sleeves & tailored garments',
        vidBtnTitle: 'Watch unedited freezer bend test',
        vidBtnSub: 'Raw workshop clip · Sub-zero flexibility check',
        fieldTitle: 'Built for riding and action-sport brands.',
        fieldLead: 'From drop-in jacket armor sets to private-label protective apparel engineered around your patterns.',
        fieldCta: 'OEM Partnership',
        d1T: 'Motorcycle & Track',
        d1D: '7/11-piece suit inserts, jacket armor pockets, and complete armored riding garments.',
        d2T: 'Off-Road & Enduro',
        d2D: 'Articulated compression knee/elbow sleeves built for long-travel joint mobility.',
        d3T: 'Youth & Urban Action',
        d3D: 'Soft-core open pads and slip-on sets tailored for balance bikes, cycling, and skating.',
        d4T: 'All-Season & Winter',
        d4D: 'Sub-zero pliable PU formulation that stays comfortable without stiffening in freezing air.',
        sysTitle: 'Five core product systems.',
        sysLead: '19 factory-direct models across armor inserts, limb guard sets, youth protection, custom riding apparel, and modular plates.',
        sysCta: 'Browse all 19 products',
        stageDefaultMeta: '11 models · From 1 pc trial',
        stageMeta: {
          inserts: '11 models · From 1 pc trial',
          sets: '3 models · S / M / L / XL sleeves & pads',
          kids: '2 models · Slip-on & open strap sets',
          garments: '2 models · In-house cutting & sewing',
          plates: '1 model · Contoured modular shell'
        },
        flagTitle: 'Selected production models.',
        flagLead: 'Six representative factory-direct SKUs ready for immediate sample orders or custom private-label adaptation.',
        flagLink: 'View complete 19-model catalog',
        facTitle: 'Direct from Hanzhong, supplied worldwide.',
        facLead: 'Founded in July 2020, Hanzhong Bangzhuo Technology unites PU material moulding, garment pattern cutting, and industrial sewing under one roof—supporting small trial runs through scaled private-label programs.',
        cap1: 'Custom aluminum mold geometry',
        cap2: 'Tuned hardness & thickness',
        cap3: 'Embossed logo & retail packing',
        cap4: 'In-house cutting & garment sewing',
        facCtaQuote: 'Start an Inquiry',
        facCtaTour: 'Tour the Factory',
        m1: 'Founded in Hanzhong, Shaanxi',
        m2v: '15 Days',
        m2: 'Typical OEM sample cycle',
        m3: 'Stock & custom product models',
        m4: 'Global export regions served',
        wsTitle: 'Inside our Hanzhong manufacturing floor',
        wsLink: 'Factory profile & live video tour'
      },
      cat: {
        all: 'All',
        inserts: 'Armor Inserts',
        sets: 'Knee & Elbow Sets',
        kids: 'Kids Gear',
        garments: 'Riding Garments',
        plates: 'Armor Plates'
      },
      catDesc: {
        inserts: 'Back, shoulder, elbow, knee, chest, hip & tailbone',
        sets: 'Compression sleeves and ergonomic strap guards',
        kids: 'Soft-core protection sized for balance bikes & skating',
        garments: 'Armored jackets and one-piece suits cut and sewn in-house',
        plates: 'Contoured lightweight shells and modular guard plates'
      },
      products: {
        title: 'Products',
        sub: 'Factory-direct armor inserts, protective sets, youth gear, and custom riding garments available for trial orders and private-label OEM.',
        patentOnly: 'Patented',
        searchPlaceholder: 'Search model or spec...',
        complianceShort: 'D3O-style slow-rebound PU core · Not D3O® branded',
        showing: (n, total) => `Showing ${n} of ${total} models`,
        empty: 'No matching products found.',
        reset: 'Show all products',
        related: 'Related models',
        colorLabel: 'Color',
        sizeLabel: 'Size',
        addToBasket: 'Add to Inquiry List',
        inBasket: 'In Inquiry List',
        quickInquire: '+ Inquire',
        quickAdded: 'Added',
        oemChips: ['Custom Color', 'Mold Logo', 'Custom Size', 'Private Pack']
      },
      tech: {
        title: 'Slow-rebound elastomer architecture.',
        sub: 'Engineered to stay soft and breathable during hours of riding, while absorbing shock on sudden impact across warm and sub-zero climates.',
        platTitle: 'Three material platforms.',
        p1Title: 'Slow-rebound impact core',
        p1Desc: 'Formulated polyurethane elastomer molded into vented hexagonal and contoured geometries for back, shoulder, elbow, knee, chest, hip, and tailbone pockets.',
        p2Title: 'Ergonomic sleeve & strap systems',
        p2Desc: 'Four-way stretch knit sleeves and open-strap youth and adult guard shells that lock pads cleanly over moving joints without chafing.',
        p3Title: 'Pattern-integrated riding apparel',
        p3Desc: 'In-house cutting and industrial sewing aligning armor pockets directly to jacket and one-piece suit articulation zones.',
        stateTitle: 'How the core responds.',
        s1Title: 'Conform in motion',
        s1Desc: 'Under normal body heat and slow flexion, the perforated PU matrix bends naturally with elbows, knees, and spine—avoiding rigid shell bulk.',
        s2Title: 'Disperse sudden impact',
        s2Desc: 'Under high-velocity impact, the rate-sensitive elastomer increases resistance immediately, spreading force across the geometry rather than concentrating it at one point.',
        s3Title: 'Return without permanent set',
        s3Desc: 'Slow-rebound recovery restores the pad\'s original profile after compression, ready for repeated daily use across seasons.',
        vidCaption: 'Unedited factory footage · Freezer flexibility check',
        vidTitle: 'Sub-zero flexibility, filmed unedited.',
        vidLead: 'Conventional foams stiffen into brittle plastic in winter riding conditions. This raw workshop clip demonstrates a BONZON slow-rebound PU insert removed straight from freezing storage and bent by hand without cracking.',
        vidCta: 'Request material sample'
      },
      oem: {
        title: 'OEM & ODM customization built for scale.',
        sub: 'Custom mold geometry, tuned hardness, color matching, private-label embossing, packaging, and complete armored riding garments.',
        flowTitle: 'Five-stage development process.',
        f1T: 'Specification & Drawings',
        f1D: 'Share target dimensions, CAD / 3D drawings, reference samples, or garment pocket layouts along with target softness and order volume.',
        f2T: 'Quotation & Tooling Plan',
        f2D: 'Confirm stock mold adaptation or custom aluminum tooling schedule, unit pricing tiers, and private-label packaging details.',
        f3T: 'Sample Development (~15 Days)',
        f3D: 'We produce physical inserts or stitched guard/garment prototypes for your fit verification, cold-flex review, and brand sign-off.',
        f4T: 'In-House Batch Production',
        f4D: 'PU moulding, fabric cutting, and industrial sewing run inside our Hanzhong plant with consistent batch-to-batch formula control.',
        f5T: 'Inspection & Export Delivery',
        f5D: 'Dimensional, weight, and visual checks prior to export carton packing via air courier, rail, or sea freight to your warehouse.',
        termsTitle: 'Commercial parameters.',
        t1K: 'Stock Trial Order',
        t1V: 'From 1–5 pcs/pairs depending on model',
        t2K: 'OEM Sample Cycle',
        t2V: 'Approx. 15 days after spec lock',
        t3K: 'Customization Scope',
        t3V: 'Shape, thickness, color, embossed logo, retail pack',
        t4K: 'Compliance Note',
        t4V: 'D3O-style PU core; private-label brand compliant',
        sendTitle: 'What to send for a fast quote.',
        s1: 'Selected stock SKUs or custom dimensions / CAD files',
        s2: 'Target quantity (trial run vs. seasonal bulk order)',
        s3: 'Branding requirements (mold logo, woven label, color)',
        s4: 'Destination country and preferred delivery window',
        ctaQuote: 'Submit OEM Brief',
        vidTitle: 'Soft-guard construction footage.',
        vidSub: 'Real workshop clips of our articulated sleeve and knee/elbow guard sets.',
        v1Cap: 'Knee & elbow guard sleeve — flex & fit',
        v2Cap: 'Soft-core recovery & seam detail'
      },
      factory: {
        title: 'Hanzhong Bangzhuo Technology.',
        sub: 'Vertically integrated manufacturing in Hanzhong, Shaanxi—from raw slow-rebound PU formulation and molding through finished riding gear assembly.',
        profileTitle: 'Factory profile.',
        profileLead: 'Established in July 2020, we manufacture directly for motorcycle, cycling, skating, and outdoor protection brands across six global regions, alongside our own lines Bonzon, Baiguan, and DOUBLE WIN.',
        videoTourCta: 'Book Live Video Factory Tour',
        p1K: 'Entity',
        p1V: 'Hanzhong Bangzhuo Technology Co., Ltd.',
        p2K: 'Established',
        p2V: 'July 2020',
        p3K: 'Location',
        p3V: 'Hanzhong, Shaanxi Province, China',
        p4K: 'House Brands',
        p5K: 'Export Markets',
        p5V: 'Europe, North & South America, SE Asia, NE Asia, Middle East',
        galleryTitle: 'Inside the Hanzhong workshops.',
        gallerySub: 'Real photographs of our facility exterior, pattern cutting tables, and industrial sewing floors.',
        cap1: 'Manufacturing facility & logistics bay',
        cap2: 'Industrial sewing floor & fabric inventory',
        cap3: 'Batch assembly line for protective gear',
        cap4: 'Dedicated multi-station garment stitching',
        cap5: 'Manual pattern layout & precision cutting',
        cap6: 'Template library & raw material preparation'
      },
      contact: {
        title: 'Direct factory contact.',
        sub: 'Speak directly with our Hanzhong export and engineering team for sample packs, wholesale pricing, or custom OEM tooling.',
        tabSample: 'Sample / Wholesale',
        tabOem: 'OEM / Custom Project',
        selectedTitle: 'Selected models from catalog',
        fName: 'Your Name',
        fNamePh: 'e.g. Alex Weber',
        fCompany: 'Company / Country',
        fCompanyPh: 'e.g. Alpine Moto GmbH · Germany',
        fEmail: 'Email or WhatsApp',
        fEmailPh: 'name@company.com',
        fQty: 'Estimated Quantity',
        fQtyPh: 'e.g. 5 sample sets / 500 pcs',
        fNotes: 'Project Details / Dimensions / Branding',
        fNotesPh: 'Tell us target body zones, insert dimensions, custom logo needs, or delivery schedule...',
        sendWa: 'Send via WhatsApp',
        sendEmail: 'Send via Email',
        copySummary: 'Copy for WeChat',
        directTitle: 'Direct channels',
        wechatLabel: 'WeChat',
        factoryLabel: 'Factory Address',
        factoryVal: 'Hanzhong, Shaanxi Province, China'
      },
      basket: {
        title: 'Inquiry List',
        empty: 'No models selected yet. Browse the catalog to add inserts or protective sets for a consolidated quote.',
        browse: 'Browse Catalog',
        review: 'Review',
        barCount: (n) => `${n} ${n === 1 ? 'model' : 'models'} selected`,
        goContact: 'Proceed to Quote Form',
        sendWa: 'Send List via WhatsApp'
      },
      faq: {
        title: 'Frequently asked questions.',
        items: [
          {
            q: 'Are BONZON inserts genuine D3O® branded parts?',
            a: 'No. All BONZON inserts and protective sets use our own D3O-style slow-rebound polyurethane (PU) protective core formulated and molded in-house. They are non-D3O® branded and fully compliant for private-label OEM branding.'
          },
          {
            q: 'Can we order small sample quantities before bulk production?',
            a: 'Yes. Standard stock armor inserts and riding suit sets support trial orders starting from 1 to 5 pieces or pairs so your team can test softness, cold flexibility, and garment pocket fit first.'
          },
          {
            q: 'How long does custom OEM tooling and sampling take?',
            a: 'Typical OEM sampling takes approximately 15 days once dimensions, drawings, color, and logo specifications are confirmed. Stock mold color or embossing customizations can move even faster.'
          },
          {
            q: 'Do the PU inserts stay soft in freezing winter temperatures?',
            a: 'Yes. Unlike standard EVA or hard foam pads that turn stiff in cold weather, our slow-rebound PU formulation remains flexible after freezing. You can inspect our unedited freezer bend video on the Material page.'
          },
          {
            q: 'Can you supply complete armored jackets and riding suits, not just loose pads?',
            a: 'Yes. Our Hanzhong facility integrates pattern cutting and industrial garment sewing lines, enabling both standalone insert supply and complete OEM riding jackets, one-piece suits, and knit sleeves.'
          },
          {
            q: 'Can overseas buyers inspect the factory before placing an order?',
            a: 'Yes. Message us on WhatsApp (+86 137 7281 2549) to schedule a live video walk-through of our sample room, sewing floor, and current production runs, or arrange an in-person visit in Hanzhong, Shaanxi.'
          }
        ]
      },
      footer: {
        desc: 'Slow-rebound PU impact armor inserts, protective gear sets, and custom riding apparel manufactured in Hanzhong, China.',
        navHead: 'Navigation',
        contactHead: 'Direct Contact',
        companyLine: 'Hanzhong Bangzhuo Technology Co., Ltd. · Hanzhong, Shaanxi, China',
        copyright: '© 2020–2026 Hanzhong Bangzhuo Technology Co., Ltd. (BONZON).',
        compliance: 'All products use a D3O-style slow-rebound PU protective core and are not D3O® branded products.'
      }
    },

    zh: {
      pageTitle: 'BONZON 邦卓 — 仿 D3O 慢回弹 PU 护甲与运动护具源头工厂',
      langSwitch: 'EN',
      nav: {
        home: '首页',
        products: '产品中心',
        technology: '材料技术',
        oem: 'OEM / ODM',
        factory: '汉中工厂',
        contact: '联系合作'
      },
      common: {
        emailUs: '发送邮件',
        copyWechat: '复制微信：Ji88688-',
        clear: '清空',
        chat: '立即对话',
        write: '写邮件',
        copy: '复制',
        copiedWechat: '已复制微信号：Ji88688-',
        copiedSummary: '已复制询盘清单，可直接粘贴至微信发送',
        patent: '外观专利',
        addedToList: '已加入询盘清单',
        removedFromList: '已移出询盘清单'
      },
      home: {
        heroLocator: '汉中邦卓 · 慢回弹防护工程直造',
        heroTitle: '柔软随形，瞬时抗冲。',
        heroSub: '专注仿 D3O 慢回弹 PU 护甲内置件、运动护具套装及定制骑行服的源头工厂，源自陕西汉中，直供全球机车与运动品牌。',
        ctaProducts: '浏览产品系列',
        ctaOem: 'OEM / ODM 定制',
        l1K: '核心芯材',
        l1V: 'FLEXCORE™ 慢回弹 PU',
        l2K: '低温实测',
        l2V: '零下冷冻依旧柔软',
        l3K: '打样与试单',
        l3V: '打样 15 天 · 1 件起试',
        l4K: '源头厂区',
        l4V: '陕西汉中 · 始于 2020',
        matFig: '图 01 — FLEXCORE™ 蜂窝镂空慢回弹 PU 防护芯材',
        matTitle: '常态柔韧贴合，瞬时吸能缓冲。',
        matLead: 'FLEXCORE™ 慢回弹 PU 芯材在日常骑行与高强度运动中柔软随形，遭遇瞬时冲击时迅速分散能量；即使在零下低温环境下仍保持柔韧不发硬。',
        matSpec1K: '材料特性',
        matSpec1V: '应变率响应慢回弹 PU 芯材',
        matSpec2K: '耐寒实测',
        matSpec2V: '冷冻后依旧柔软弯折不脆裂',
        matSpec3K: '集成形态',
        matSpec3V: '内置护片、袖套护具与整衣缝制',
        vidBtnTitle: '观看无剪辑工厂冷冻弯折实测',
        vidBtnSub: '车间原片直出 · 零下柔韧度检验',
        fieldTitle: '为专业骑行与运动品牌而生。',
        fieldLead: '从夹克与赛车服内置护甲系统，到按品牌版型深度协同开发的专属护具成衣。',
        fieldCta: '了解 OEM 合作流程',
        d1T: '机车与赛道骑行',
        d1D: '7/11 件套赛车服护甲、夹克内袋护片与全套护甲骑行成衣。',
        d2T: '越野与耐力摩旅',
        d2D: '高弹针织护膝护肘袖套，兼顾大幅度关节活动与稳固防滑。',
        d3T: '青少年与城市轮滑',
        d3D: '专为儿童滑步车、骑行与轮滑设计的轻柔软芯护具套装。',
        d4T: '冬季与全季户外',
        d4D: '低温不硬化慢回弹配方，寒冷环境依然柔软贴合不脆裂。',
        sysTitle: '五大核心产品体系。',
        sysLead: '覆盖护甲内置件、成人护具套装、儿童防护、定制骑行服与护甲片，共 19 款现货及可定制款式。',
        sysCta: '查看全部 19 款产品',
        stageDefaultMeta: '11 款常备模具 · 1 件起试单',
        stageMeta: {
          inserts: '11 款常备模具 · 1 件起试单',
          sets: '3 款护具套装 · S / M / L / XL',
          kids: '2 款儿童防护 · 套筒式与开放式',
          garments: '2 款成衣体系 · 自有裁剪车缝',
          plates: '1 款异形护甲片 · 支持定制尺寸'
        },
        flagTitle: '精选代表型号。',
        flagLead: '六款核心工厂直供代表型号，支持小批拿样评估与品牌专属贴牌定制。',
        flagLink: '查看全部 19 款产品目录',
        facTitle: '汉中源头直造，服务全球。',
        facLead: '汉中邦卓科技有限公司成立于 2020 年 7 月，集 PU 护甲成型、版型裁切与工业车缝于一体，从低门槛小批试单到品牌专属大货稳定交付，全链路自有厂房直控。',
        cap1: '支持来图开模与异形结构定制',
        cap2: '软硬度、厚度与配色按需调校',
        cap3: '模具压印 LOGO 与零售包装定制',
        cap4: '自有裁剪台与工业成衣车缝产线',
        facCtaQuote: '获取合作报价',
        facCtaTour: '走进汉中工厂',
        m1: '创立于陕西汉中',
        m2v: '约 15 天',
        m2: 'OEM 定制打样参考周期',
        m3: '常备现货与可定制款式',
        m4: '服务全球 6 大出口区域',
        wsTitle: '汉中工厂生产现场实拍',
        wsLink: '查看工厂档案与实时视频看厂'
      },
      cat: {
        all: '全部',
        inserts: '护甲内置件',
        sets: '成人护具套装',
        kids: '儿童护具',
        garments: '定制骑行服',
        plates: '骑行护甲片'
      },
      catDesc: {
        inserts: '护背、护肩、护肘、护膝、护胸、护胯与护臀内置件',
        sets: '套筒式护膝护肘与高弹绑带防护套装',
        kids: '专为滑步车、轮滑与骑行设计的轻柔软芯护具',
        garments: '护甲夹克与连体赛车服自有车间制版缝制',
        plates: '轻量化异形防护板与模块化护甲片'
      },
      products: {
        title: '产品中心',
        sub: '全部 19 款工厂直供护甲内置件、护具套装与定制骑行服，支持拿样测试与品牌 OEM 代工。',
        patentOnly: '仅看专利款',
        searchPlaceholder: '搜索型号、部位或规格...',
        complianceShort: '仿 D3O 慢回弹 PU 芯材 · 非 D3O® 原厂品牌',
        showing: (n, total) => `当前展示 ${n} / 共 ${total} 款型号`,
        empty: '未找到匹配的产品型号。',
        reset: '查看全部产品',
        related: '同系列相关款式',
        colorLabel: '可选颜色',
        sizeLabel: '可选尺码',
        addToBasket: '加入询盘清单',
        inBasket: '已在询盘清单',
        quickInquire: '+ 询价',
        quickAdded: '已加入',
        oemChips: ['定制配色', '模压 LOGO', '尺寸可调', '品牌包装']
      },
      tech: {
        title: '慢回弹吸能弹性体技术。',
        sub: '兼顾长时间穿戴的柔软透气与突发冲击瞬间的吸能分散，在常温与低温气候下均保持稳定表现。',
        platTitle: '三大核心技术平台。',
        p1Title: '慢回弹吸能护甲芯材',
        p1Desc: '自主配比慢回弹 PU 弹性体，结合蜂窝镂空与人体工学曲面模压成型，适配护背、护肩、护肘、护膝、护胸、护胯及护臀内袋。',
        p2Title: '高弹贴合护具套筒系统',
        p2Desc: '四面弹透气针织袖套与开放式绑带护具结构，在高幅度关节运动中保持护片稳固贴合不移位。',
        p3Title: '成衣护甲一体化集成',
        p3Desc: '自有裁剪与工业车缝产线，使骑行夹克与连体赛车服的内置袋位与护甲几何曲面精准匹配。',
        stateTitle: '材料力学响应机制。',
        s1Title: '常态柔韧随形',
        s1Desc: '在日常体感温度与常规关节弯曲下，镂空 PU 矩阵顺滑弯折，贴合肩肘膝背曲线，消除硬壳护具的异物感。',
        s2Title: '瞬时冲击分散',
        s2Desc: '遭遇高速撞击瞬间，应变率敏感弹性体快速提供阻尼支撑，将集中冲击力向周边蜂窝结构均匀分散。',
        s3Title: '慢速回弹复原',
        s3Desc: '受压后平缓回弹至原有曲面形态，不易产生永久塌陷变形，适合多季高频使用。',
        vidCaption: '工厂无剪辑实拍 · 低温冷冻弯折测试',
        vidTitle: '零下低温柔软度，实拍无剪辑。',
        vidLead: '传统发泡材料在冬季低温下容易发硬发脆。本段工厂实拍展示邦卓慢回弹 PU 内置护片从冷冻环境取出后的直接手弯状态，依旧柔韧不断裂。',
        vidCta: '申请寄送材料实样'
      },
      oem: {
        title: '面向品牌方的 OEM / ODM 定制制造。',
        sub: '支持外观开模、软硬度微调、配色定制、模具压印 LOGO、品牌包装及成套护甲骑行服代工。',
        flowTitle: '五步标准定制流程。',
        f1T: '需求与图纸确认',
        f1D: '提供目标尺寸、CAD/3D 图纸、参考实样或服装内袋尺寸，并明确期望柔软度与采购量级。',
        f2T: '方案报价与排期',
        f2D: '确认沿用常备模具改色/改标，或新开铝模的打样费用、阶梯单价及品牌包装方案。',
        f3T: '打样验证（约 15 天）',
        f3D: '交付实体 PU 护片或护具成衣首样，供贵司进行装衣贴合、耐寒柔韧度及品牌视觉确认。',
        f4T: '自有厂房批量生产',
        f4D: 'PU 模压成型、面料裁切与工业车缝均在汉中自有工厂完成，批次配方与品控稳定可控。',
        f5T: '质检装箱与全球交付',
        f5D: '出货前逐批核验尺寸、克重与外观，支持国内物流及国际快递、空运、海运直发海外仓。',
        termsTitle: '商务合作基准参数。',
        t1K: '现货试单门槛',
        t1V: '常备款式支持 1–5 件/双起拿样试单',
        t2K: 'OEM 打样周期',
        t2V: '参数确认后约 15 天出样',
        t3K: '可定制维度',
        t3V: '外形尺寸、厚度、配色、模压 LOGO、品牌包装',
        t4K: '品牌合规说明',
        t4V: '仿 D3O 慢回弹 PU 芯材，支持客户自有品牌合规贴牌',
        sendTitle: '快速获取精准报价建议提供：',
        s1: '意向现货型号，或定制图纸 / 长宽厚尺寸规格',
        s2: '预计采购数量（拿样测试 / 首批大货量级）',
        s3: '品牌定制要求（配色、模具 LOGO、织标、包装方式）',
        s4: '交货国家 / 地区及期望交付时间窗口',
        ctaQuote: '提交定制需求',
        vidTitle: '护具实拍工艺展示。',
        vidSub: '车间实拍袖套式软护具与关节贴合细节。',
        v1Cap: '护膝护肘袖套 — 柔韧度与穿戴实拍',
        v2Cap: '慢回弹软芯恢复与车缝做工细节'
      },
      factory: {
        title: '汉中邦卓科技有限公司。',
        sub: '扎根陕西汉中，打通慢回弹 PU 芯材成型、版型裁剪与工业车缝全链路的专业运动护具源头制造厂。',
        profileTitle: '工厂档案。',
        profileLead: '公司成立于 2020 年 7 月，旗下拥有 Bonzon、Baiguan、DOUBLE WIN 等自主品牌，长期为欧洲、美洲、东南亚及中东等 6 大区域的机车与运动品牌提供稳定代工供货。',
        videoTourCta: '预约微信 / WhatsApp 实时视频看厂',
        p1K: '企业全称',
        p1V: '汉中邦卓科技有限公司',
        p2K: '成立时间',
        p2V: '2020 年 7 月',
        p3K: '工厂所在地',
        p3V: '中国 · 陕西省汉中市',
        p4K: '旗下品牌',
        p5K: '主要出口区域',
        p5V: '欧洲、南美、东南亚、北美、东北亚、中东',
        galleryTitle: '汉中工厂与车间实景。',
        gallerySub: '以下为厂区建筑、手工排版裁剪与工业车缝产线真实照片。',
        cap1: '厂区建筑与物流装卸通道',
        cap2: '工业车缝车间与面料仓储架',
        cap3: '护具与骑行服批量缝制产线',
        cap4: '多工位专业车缝生产现场',
        cap5: '师傅手工排版与面料精准裁剪',
        cap6: '纸样版型库与原材备料区'
      },
      contact: {
        title: '工厂直连沟通。',
        sub: '直接对接汉中工厂业务与打样团队，获取拿样报价、现货清单或 OEM 开模方案。',
        tabSample: '现货拿样 / 批发',
        tabOem: 'OEM / 开模定制',
        selectedTitle: '已从产品中心加入的型号',
        fName: '您的称呼',
        fNamePh: '例如：陈先生 / Alex',
        fCompany: '公司名称 / 所在地区',
        fCompanyPh: '例如：某某骑行装备品牌 · 上海 / 德国',
        fEmail: '微信号 / 邮箱 / WhatsApp',
        fEmailPh: '便于我们快速回复报价单',
        fQty: '预计采购数量',
        fQtyPh: '例如：先拿 5 套样品 / 首批 500 套',
        fNotes: '具体需求 / 尺寸规格 / 定制要求',
        fNotesPh: '请填写目标防护部位、内袋尺寸、配色/LOGO要求或期望交期...',
        sendWa: 'WhatsApp 一键发送',
        sendEmail: '发送询盘邮件',
        copySummary: '复制询盘内容（发微信）',
        directTitle: '官方直联方式',
        wechatLabel: '官方微信',
        factoryLabel: '工厂地址',
        factoryVal: '中国 · 陕西省汉中市'
      },
      basket: {
        title: '询盘清单',
        empty: '尚未添加产品型号。前往产品中心挑选意向护甲或护具套装，即可一键合并询价。',
        browse: '前往产品中心',
        review: '查看清单',
        barCount: (n) => `已选 ${n} 款产品待询价`,
        goContact: '带入表单询价',
        sendWa: '通过 WhatsApp 发送清单'
      },
      faq: {
        title: '常见合作问题。',
        items: [
          {
            q: '邦卓的护甲护片是英国 D3O® 原厂品牌吗？',
            a: '不是。邦卓全系列护甲内置件与护具均采用自主配比生产的仿 D3O 慢回弹 PU 防护芯材，非 D3O® 品牌原厂产品，非常适合外贸及品牌客户进行合规自主贴牌与 OEM 定制。'
          },
          {
            q: '大货前可以先小批量拿样测试吗？',
            a: '可以。常备现货护甲内置件与套装支持 1–5 件/双起试单拿样，方便贵司先做装衣版型测试、手感体验及低温弯折验证。'
          },
          {
            q: 'OEM 开模定制打样一般需要多长时间？',
            a: '确认图纸尺寸、配色及 LOGO 要求后，常规 OEM 定制打样周期约为 15 天；如基于现有常备模具进行改色或包装定制，周期可进一步缩短。'
          },
          {
            q: '慢回弹 PU 护片在冬天零下温度会变硬发脆吗？',
            a: '不会像普通 EVA 或硬泡棉那样在冬季明显硬化。我们在「材料技术」页面提供了无剪辑工厂冷冻实拍视频，冷冻后依旧可徒手柔软弯折。'
          },
          {
            q: '除了单独供应内置护片，可以整衣定制骑行夹克和连体赛车服吗？',
            a: '可以。汉中工厂自带裁剪与工业车缝车间，既可单独为服装厂供应内置护甲片，也可承接带全套护甲的定制骑行夹克、连体服及护具袖套整单代工。'
          },
          {
            q: '外地或海外客户下单前可以验厂吗？',
            a: '欢迎随时验厂。可通过微信（Ji88688-）或 WhatsApp（+86 137 7281 2549）预约实时视频连线看样品间与车缝产线，也欢迎莅临陕西汉中工厂实地考察。'
          }
        ]
      },
      footer: {
        desc: '专注仿 D3O 慢回弹 PU 护甲内置件、运动护具套装及定制骑行服的源头工厂，源自陕西汉中。',
        navHead: '网站导航',
        contactHead: '商务直联',
        companyLine: '汉中邦卓科技有限公司 · 中国陕西汉中',
        copyright: '© 2020–2026 汉中邦卓科技有限公司（BONZON）版权所有',
        compliance: '说明：邦卓产品采用仿 D3O 慢回弹 PU 防护芯材，非 D3O® 品牌原厂产品。'
      }
    }
  };

  /* ------------------------------------------------------------------------
     State Management
     ------------------------------------------------------------------------ */
  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('bonzon_lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    const navLang = (navigator.language || 'en').toLowerCase();
    return navLang.startsWith('zh') ? 'zh' : 'en';
  }

  function loadBasket() {
    try {
      const raw = localStorage.getItem('bonzon_basket');
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
    return [];
  }

  const state = {
    lang: detectInitialLang(),
    route: 'home',
    category: 'all',
    patentOnly: false,
    search: '',
    previewCat: 'garments',
    inquiryMode: 'sample',
    basket: loadBasket(),
    activeProductId: null,
    activeColor: '',
    activeSize: ''
  };

  function saveBasket() {
    try {
      localStorage.setItem('bonzon_basket', JSON.stringify(state.basket));
    } catch (_) {}
  }

  function t(path) {
    const dict = I18N[state.lang] || I18N.en;
    return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ''), dict);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    header: document.getElementById('siteHeader'),
    langToggle: document.getElementById('langToggle'),
    headerBasketCount: document.getElementById('headerBasketCount'),
    openBasketBtn: document.getElementById('openBasketBtn'),
    openMenuBtn: document.getElementById('openMenuBtn'),
    closeMenuBtn: document.getElementById('closeMenuBtn'),
    mobileMenu: document.getElementById('mobileMenu'),

    systemsStageWrap: document.getElementById('systemsStageWrap'),
    systemsStageImg: document.getElementById('systemsStageImg'),
    systemsStageLabel: document.getElementById('systemsStageLabel'),
    systemsStageMeta: document.getElementById('systemsStageMeta'),
    homeSystemsList: document.getElementById('homeSystemsList'),
    homeFlagshipGrid: document.getElementById('homeFlagshipGrid'),

    catTabs: document.getElementById('catTabs'),
    patentFilterBtn: document.getElementById('patentFilterBtn'),
    catalogSearch: document.getElementById('catalogSearch'),
    catalogSearchClear: document.getElementById('catalogSearchClear'),
    catalogCountText: document.getElementById('catalogCountText'),
    catalogTotalSup: document.getElementById('catalogTotalSup'),
    productGrid: document.getElementById('productGrid'),
    catalogEmpty: document.getElementById('catalogEmpty'),
    resetCatalogBtn: document.getElementById('resetCatalogBtn'),

    floatingBasketBar: document.getElementById('floatingBasketBar'),
    floatingBasketText: document.getElementById('floatingBasketText'),
    floatingReviewBtn: document.getElementById('floatingReviewBtn'),

    sheetBackdrop: document.getElementById('productSheetBackdrop'),
    closeSheetBtn: document.getElementById('closeSheetBtn'),
    sheetFamily: document.getElementById('sheetFamily'),
    sheetMainImgWrap: document.getElementById('sheetMainImgWrap'),
    sheetMainImg: document.getElementById('sheetMainImg'),
    sheetThumbs: document.getElementById('sheetThumbs'),
    sheetTitle: document.getElementById('sheetTitle'),
    sheetFullName: document.getElementById('sheetFullName'),
    sheetOemChips: document.getElementById('sheetOemChips'),
    sheetVariants: document.getElementById('sheetVariants'),
    sheetSpecs: document.getElementById('sheetSpecs'),
    sheetRelated: document.getElementById('sheetRelated'),
    sheetAddBasketBtn: document.getElementById('sheetAddBasketBtn'),
    sheetWhatsappBtn: document.getElementById('sheetWhatsappBtn'),

    basketBackdrop: document.getElementById('basketBackdrop'),
    closeBasketBtn: document.getElementById('closeBasketBtn'),
    basketDrawerBody: document.getElementById('basketDrawerBody'),
    basketDrawerFoot: document.getElementById('basketDrawerFoot'),
    basketGoContactBtn: document.getElementById('basketGoContactBtn'),
    basketSendWaBtn: document.getElementById('basketSendWaBtn'),

    coldVideoModal: document.getElementById('coldVideoModal'),
    coldVideoPlayer: document.getElementById('coldVideoPlayer'),
    openColdVideoBtn: document.getElementById('openColdVideoBtn'),
    closeColdVideoBtn: document.getElementById('closeColdVideoBtn'),

    contactBasketBox: document.getElementById('contactBasketBox'),
    contactBasketChips: document.getElementById('contactBasketChips'),
    clearBasketContactBtn: document.getElementById('clearBasketContactBtn'),
    inquiryForm: document.getElementById('inquiryForm'),
    sendWhatsappBtn: document.getElementById('sendWhatsappBtn'),
    sendEmailBtn: document.getElementById('sendEmailBtn'),
    copySummaryBtn: document.getElementById('copySummaryBtn'),
    faqList: document.getElementById('faqList'),

    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn'),
    toast: document.getElementById('toast')
  };

  /* ------------------------------------------------------------------------
     Toast & Copy
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-show'), 2300);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    showToast(successMsg);
  }

  /* ------------------------------------------------------------------------
     Header Visual Tone
     ------------------------------------------------------------------------ */
  function updateHeaderTone() {
    const y = window.scrollY || 0;
    const isLightRoute = LIGHT_HEADER_ROUTES.has(state.route);

    el.header.classList.remove('is-dark-solid', 'is-light-solid');
    if (isLightRoute) {
      el.header.classList.add('is-light-solid');
    } else if (state.route === 'home') {
      if (y > 40) {
        const heroEl = document.querySelector('#view-home .hero');
        const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
        if (heroBottom <= 68) {
          el.header.classList.add('is-light-solid');
        } else {
          el.header.classList.add('is-dark-solid');
        }
      }
    } else {
      el.header.classList.add('is-dark-solid');
    }
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    if (raw.startsWith('product=')) {
      const id = decodeURIComponent(raw.slice(8));
      return { route: 'products', productId: id };
    }
    if (ROUTES.includes(raw)) return { route: raw, productId: null };
    return { route: 'home', productId: null };
  }

  function navigate(route, opts) {
    const options = opts || {};
    if (!ROUTES.includes(route)) route = 'home';
    state.route = route;

    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('is-active', v.dataset.view === route);
    });

    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === route);
    });

    closeMobileMenu();

    if (!options.skipHash) {
      const targetHash = '#' + route;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    if (!options.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    updateHeaderTone();
    updateFloatingBar();
  }

  /* ------------------------------------------------------------------------
     Product Text Cleaners & Helpers
     ------------------------------------------------------------------------ */
  function pName(p) {
    return state.lang === 'zh' ? p.nameZh : p.nameEn;
  }

  function pFullName(p) {
    return state.lang === 'zh' ? p.fullNameZh : p.fullNameEn;
  }

  function pFamily(p) {
    return state.lang === 'zh' ? p.familyZh : p.familyEn;
  }

  // Strip repetitive platform suffixes on grid cards so specs read clean & scannable
  function pCardSpec(p) {
    const raw = state.lang === 'zh' ? p.specZh : p.specEn;
    return raw
      .replace(/\s*·\s*(FLEXCORE™ PU|SOFTFORM™|GARMENT INTEGRATION™)/g, '')
      .replace(/D3O-style PU 芯材\s*·\s*/g, '')
      .replace(/D3O-style PU core\s*·\s*/gi, '')
      .trim() || raw;
  }

  function pSpecFull(p) {
    return state.lang === 'zh' ? p.specZh : p.specEn;
  }

  function pTrial(p) {
    return state.lang === 'zh' ? p.trialZh : p.trialEn;
  }

  function pSpecs(p) {
    return state.lang === 'zh' ? (p.specsZh || []) : (p.specsEn || []);
  }

  function isInBasket(id) {
    return state.basket.some((item) => item.id === id);
  }

  /* ------------------------------------------------------------------------
     Shared Studio Plinth Card Template (Home Flagship + #products)
     ------------------------------------------------------------------------ */
  function renderStudioCard(p) {
    const added = isInBasket(p.id);
    const hasHover = Boolean(p.hoverImg && p.hoverImg !== p.cardImg);
    const patentHtml = p.patent
      ? `<span class="patent-micro">${esc(t('common.patent'))}</span>`
      : '';
    const hoverHtml = hasHover
      ? `<img class="hover-img" src="${esc(p.hoverImg)}" alt="" loading="lazy">`
      : '';
    const btnText = added ? t('products.quickAdded') : t('products.quickInquire');

    return `<article class="studio-card${hasHover ? ' has-hover' : ''}" data-product-card="${esc(p.id)}">
      <button type="button" class="studio-plinth" data-open-product="${esc(p.id)}" aria-label="${esc(pName(p))}">
        ${patentHtml}
        <img class="primary-img" src="${esc(p.cardImg)}" alt="${esc(pName(p))}" loading="lazy">
        ${hoverHtml}
      </button>
      <div class="studio-meta">
        <button type="button" class="studio-name" data-open-product="${esc(p.id)}">${esc(pName(p))}</button>
        <div class="studio-spec">${esc(pCardSpec(p))}</div>
        <div class="studio-foot">
          <span class="studio-trial">${esc(pTrial(p))}</span>
          <button type="button" class="inquire-inline-btn${added ? ' is-added' : ''}" data-quick-add="${esc(p.id)}">${esc(btnText)}</button>
        </div>
      </div>
    </article>`;
  }

  /* ------------------------------------------------------------------------
     Homepage Chapter 4 Interactive Preview + Chapter 5 Flagship 6-SKU Grid
     ------------------------------------------------------------------------ */
  function setSystemsPreview(row) {
    if (!row || !el.systemsStageImg) return;
    const imgSrc = row.dataset.previewImg;
    const contain = row.dataset.previewContain === 'true';
    const key = row.dataset.previewKey || 'garments';
    state.previewCat = key;

    el.homeSystemsList.querySelectorAll('.system-row').forEach((r) => {
      r.classList.toggle('is-preview', r === row);
    });

    el.systemsStageWrap.classList.toggle('is-contained', contain);
    if (el.systemsStageImg.getAttribute('src') !== imgSrc) {
      el.systemsStageImg.src = imgSrc;
    }
    el.systemsStageLabel.textContent = t('cat.' + key);
    el.systemsStageMeta.textContent = I18N[state.lang].home.stageMeta[key] || '';
  }

  function renderHomeFlagship() {
    if (!el.homeFlagshipGrid) return;
    const picks = FLAGSHIP_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    el.homeFlagshipGrid.innerHTML = picks.map(renderStudioCard).join('');
  }

  /* ------------------------------------------------------------------------
     Catalog Rendering (#products)
     ------------------------------------------------------------------------ */
  function renderCategoryTabs() {
    const counts = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const order = ['all', 'inserts', 'sets', 'kids', 'garments', 'plates'];
    el.catTabs.innerHTML = order.map((key) => {
      const active = state.category === key ? ' is-active' : '';
      return `<button type="button" class="cat-tab${active}" role="tab" aria-selected="${state.category === key}" data-cat="${key}">
        <span>${esc(t('cat.' + key))}</span>
        <span class="count">${counts[key] || 0}</span>
      </button>`;
    }).join('');
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.patentOnly && !p.patent) return false;
      if (!q) return true;
      const haystack = [
        p.id, p.nameEn, p.nameZh, p.fullNameEn, p.fullNameZh,
        p.specEn, p.specZh, p.familyEn, p.familyZh,
        ...(p.specsEn || []).flat(),
        ...(p.specsZh || []).flat()
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const showingFn = I18N[state.lang].products.showing;
    el.catalogCountText.textContent = showingFn(items.length, PRODUCTS.length);
    if (el.catalogTotalSup) el.catalogTotalSup.textContent = String(items.length);
    el.catalogSearchClear.hidden = !state.search.trim();
    el.patentFilterBtn.classList.toggle('is-active', state.patentOnly);
    el.patentFilterBtn.setAttribute('aria-pressed', String(state.patentOnly));

    if (!items.length) {
      el.productGrid.innerHTML = '';
      el.catalogEmpty.hidden = false;
      return;
    }

    el.catalogEmpty.hidden = true;
    el.productGrid.innerHTML = items.map(renderStudioCard).join('');
  }

  /* ------------------------------------------------------------------------
     Translations Application
     ------------------------------------------------------------------------ */
  function applyLanguage() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('pageTitle');
    el.langToggle.textContent = t('langSwitch');

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const val = t(node.dataset.i18n);
      if (typeof val === 'string' && val) {
        node.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const val = t(node.dataset.i18nPlaceholder);
      if (typeof val === 'string' && val) {
        node.placeholder = val;
      }
    });

    // Keep Chapter 4 active preview caption synced to language
    const activeRow = el.homeSystemsList && el.homeSystemsList.querySelector(`.system-row[data-preview-key="${state.previewCat}"]`);
    if (activeRow) setSystemsPreview(activeRow);

    renderHomeFlagship();
    renderCategoryTabs();
    renderCatalog();
    renderFaq();
    renderBasketUI();
    if (state.activeProductId) {
      renderProductSheet(state.activeProductId, true);
    }
  }

  /* ------------------------------------------------------------------------
     Product Detail Sheet
     ------------------------------------------------------------------------ */
  function setMainSheetImg(src, alt) {
    el.sheetMainImg.src = src;
    if (alt !== undefined) el.sheetMainImg.alt = alt;
    // Apply seamless multiply blend ONLY on verified white-background cutouts
    const shouldBlend = !NON_WHITE_GALLERY.has(src);
    el.sheetMainImg.classList.toggle('img-blend', shouldBlend);
  }

  function openProductSheet(id) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;

    state.activeProductId = id;
    state.activeColor = (p.colors && p.colors[0]) || '';
    state.activeSize = (p.sizes && p.sizes[0]) || '';

    renderProductSheet(id, false);
    el.sheetBackdrop.hidden = false;
    requestAnimationFrame(() => el.sheetBackdrop.classList.add('is-open'));
    document.body.classList.add('no-scroll');
  }

  function renderProductSheet(id, preserveVariants) {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;

    if (!preserveVariants) {
      state.activeColor = (p.colors && p.colors[0]) || '';
      state.activeSize = (p.sizes && p.sizes[0]) || '';
    }

    el.sheetFamily.textContent = pFamily(p) + (p.patent ? ' · ' + t('common.patent') : '');
    el.sheetTitle.textContent = pName(p);

    const full = pFullName(p);
    const isKeywordStuffed = state.lang === 'zh' && full.length > 22;
    const subtitle = isKeywordStuffed ? pSpecFull(p) : (full && full !== pName(p) ? full : pSpecFull(p));
    el.sheetFullName.textContent = subtitle || '';
    el.sheetFullName.hidden = !el.sheetFullName.textContent;

    // OEM capability micro-chips
    const chips = I18N[state.lang].products.oemChips || [];
    el.sheetOemChips.innerHTML = chips.map((c) => `<span class="oem-chip">${esc(c)}</span>`).join('');

    const imgs = (p.gallery && p.gallery.length ? p.gallery : [p.cardImg]).filter(Boolean);
    setMainSheetImg(imgs[0], pName(p));

    el.sheetThumbs.innerHTML = imgs.length > 1
      ? imgs.map((src, idx) => `<button type="button" class="sheet-thumb${idx === 0 ? ' is-active' : ''}" data-thumb-src="${esc(src)}" aria-label="View image ${idx + 1}">
          <img src="${esc(src)}" alt="" loading="lazy">
        </button>`).join('')
      : '';

    let variantHtml = '';
    if (p.colors && p.colors.length) {
      variantHtml += `<div class="variant-block">
        <div class="variant-label">${esc(t('products.colorLabel'))}</div>
        <div class="variant-pills">
          ${p.colors.map((c) => `<button type="button" class="variant-pill${state.activeColor === c ? ' is-active' : ''}" data-pick-color="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </div>`;
    }
    if (p.sizes && p.sizes.length) {
      variantHtml += `<div class="variant-block">
        <div class="variant-label">${esc(t('products.sizeLabel'))}</div>
        <div class="variant-pills">
          ${p.sizes.map((s) => `<button type="button" class="variant-pill${state.activeSize === s ? ' is-active' : ''}" data-pick-size="${esc(s)}">${esc(s)}</button>`).join('')}
        </div>
      </div>`;
    }
    el.sheetVariants.innerHTML = variantHtml;

    el.sheetSpecs.innerHTML = pSpecs(p).map(([k, v]) => `
      <div class="sheet-spec-row">
        <dt>${esc(k)}</dt>
        <dd>${esc(v)}</dd>
      </div>
    `).join('');

    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
    const relWrap = document.getElementById('sheetRelatedWrap');
    if (related.length) {
      relWrap.hidden = false;
      el.sheetRelated.innerHTML = related.map((r) => `
        <button type="button" class="related-mini" data-open-product="${esc(r.id)}">
          <div class="related-mini-box"><img src="${esc(r.cardImg)}" alt="${esc(pName(r))}" loading="lazy"></div>
          <span>${esc(pName(r))}</span>
        </button>
      `).join('');
    } else {
      relWrap.hidden = true;
    }

    syncSheetFooter(p);
  }

  function syncSheetFooter(p) {
    const added = isInBasket(p.id);
    el.sheetAddBasketBtn.textContent = added ? t('products.inBasket') : t('products.addToBasket');
    el.sheetAddBasketBtn.classList.toggle('btn-accent', added);
    el.sheetAddBasketBtn.classList.toggle('btn-dark', !added);

    const variantStr = [state.activeColor, state.activeSize].filter(Boolean).join(' / ');
    const msg = state.lang === 'zh'
      ? `您好，我关注邦卓产品「${p.nameZh}」${variantStr ? '（' + variantStr + '）' : ''}，请发一下样品与阶梯报价。`
      : `Hello BONZON, I am inquiring about "${p.nameEn}"${variantStr ? ' (' + variantStr + ')' : ''}. Could you share sample terms and pricing?`;
    el.sheetWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`;
  }

  function closeProductSheet() {
    if (!el.sheetBackdrop.classList.contains('is-open')) return;
    el.sheetBackdrop.classList.remove('is-open');
    setTimeout(() => {
      el.sheetBackdrop.hidden = true;
      state.activeProductId = null;
      syncScrollLock();
    }, 260);
  }

  /* ------------------------------------------------------------------------
     Inquiry Basket Drawer & Synchronization
     ------------------------------------------------------------------------ */
  function toggleBasketItem(id, color, size) {
    const idx = state.basket.findIndex((item) => item.id === id);
    if (idx >= 0) {
      state.basket.splice(idx, 1);
      showToast(t('common.removedFromList'));
    } else {
      state.basket.push({ id, color: color || '', size: size || '' });
      showToast(t('common.addedToList'));
    }
    saveBasket();
    renderBasketUI();
    renderHomeFlagship();
    renderCatalog();
    if (state.activeProductId === id) {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p) syncSheetFooter(p);
    }
  }

  function removeBasketIndex(idx) {
    state.basket.splice(idx, 1);
    saveBasket();
    renderBasketUI();
    renderHomeFlagship();
    renderCatalog();
    if (state.activeProductId) {
      const p = PRODUCTS.find((x) => x.id === state.activeProductId);
      if (p) syncSheetFooter(p);
    }
  }

  function updateFloatingBar() {
    const show = state.route === 'products' && state.basket.length > 0;
    el.floatingBasketBar.hidden = !show;
    if (show) {
      el.floatingBasketText.textContent = I18N[state.lang].basket.barCount(state.basket.length);
    }
  }

  function renderBasketUI() {
    const count = state.basket.length;
    el.headerBasketCount.textContent = String(count);
    el.headerBasketCount.hidden = count === 0;
    updateFloatingBar();

    if (!count) {
      el.basketDrawerBody.innerHTML = `<div class="empty-state" style="padding: 48px 10px;">
        <p>${esc(t('basket.empty'))}</p>
        <button type="button" class="btn btn-dark btn-sm" id="basketBrowseBtn">${esc(t('basket.browse'))}</button>
      </div>`;
      el.basketDrawerFoot.hidden = true;
    } else {
      el.basketDrawerFoot.hidden = false;
      el.basketDrawerBody.innerHTML = state.basket.map((entry, idx) => {
        const p = PRODUCTS.find((x) => x.id === entry.id);
        if (!p) return '';
        const meta = [entry.color, entry.size, pTrial(p)].filter(Boolean).join(' · ');
        return `<div class="basket-item">
          <div class="basket-item-imgbox"><img src="${esc(p.cardImg)}" alt="${esc(pName(p))}"></div>
          <div>
            <div class="basket-item-name">${esc(pName(p))}</div>
            <div class="basket-item-meta">${esc(meta)}</div>
          </div>
          <button type="button" class="icon-btn" data-remove-basket="${idx}" aria-label="Remove">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
          </button>
        </div>`;
      }).join('');
    }

    el.contactBasketBox.hidden = count === 0;
    if (count > 0) {
      el.contactBasketChips.innerHTML = state.basket.map((entry, idx) => {
        const p = PRODUCTS.find((x) => x.id === entry.id);
        if (!p) return '';
        const variant = [entry.color, entry.size].filter(Boolean).join('/');
        return `<span class="basket-chip">
          <span>${esc(pName(p))}${variant ? ' (' + esc(variant) + ')' : ''}</span>
          <button type="button" data-remove-basket="${idx}" aria-label="Remove">×</button>
        </span>`;
      }).join('');
    }
  }

  function openBasketDrawer() {
    renderBasketUI();
    el.basketBackdrop.hidden = false;
    requestAnimationFrame(() => el.basketBackdrop.classList.add('is-open'));
    document.body.classList.add('no-scroll');
  }

  function closeBasketDrawer() {
    if (!el.basketBackdrop.classList.contains('is-open')) return;
    el.basketBackdrop.classList.remove('is-open');
    setTimeout(() => {
      el.basketBackdrop.hidden = true;
      syncScrollLock();
    }, 260);
  }

  /* ------------------------------------------------------------------------
     Cold-Test Inline Video Modal
     ------------------------------------------------------------------------ */
  function openColdVideo() {
    el.coldVideoModal.hidden = false;
    requestAnimationFrame(() => el.coldVideoModal.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    try { el.coldVideoPlayer.play(); } catch (_) {}
  }

  function closeColdVideo() {
    if (!el.coldVideoModal.classList.contains('is-open')) return;
    try { el.coldVideoPlayer.pause(); } catch (_) {}
    el.coldVideoModal.classList.remove('is-open');
    setTimeout(() => {
      el.coldVideoModal.hidden = true;
      syncScrollLock();
    }, 200);
  }

  /* ------------------------------------------------------------------------
     Mobile Menu & Lightbox
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    el.mobileMenu.hidden = false;
    requestAnimationFrame(() => el.mobileMenu.classList.add('is-open'));
    el.openMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileMenu() {
    if (!el.mobileMenu.classList.contains('is-open')) return;
    el.mobileMenu.classList.remove('is-open');
    el.openMenuBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      el.mobileMenu.hidden = true;
      syncScrollLock();
    }, 250);
  }

  function openLightbox(src, alt) {
    el.lightboxImg.src = src;
    el.lightboxImg.alt = alt || '';
    el.lightbox.hidden = false;
    requestAnimationFrame(() => el.lightbox.classList.add('is-open'));
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    if (!el.lightbox.classList.contains('is-open')) return;
    el.lightbox.classList.remove('is-open');
    setTimeout(() => {
      el.lightbox.hidden = true;
      syncScrollLock();
    }, 180);
  }

  function syncScrollLock() {
    const anyOpen =
      el.mobileMenu.classList.contains('is-open') ||
      el.sheetBackdrop.classList.contains('is-open') ||
      el.basketBackdrop.classList.contains('is-open') ||
      el.coldVideoModal.classList.contains('is-open') ||
      el.lightbox.classList.contains('is-open');
    document.body.classList.toggle('no-scroll', anyOpen);
  }

  /* ------------------------------------------------------------------------
     Inquiry Summary Builder
     ------------------------------------------------------------------------ */
  function buildInquiryMessage(fromForm) {
    const isZh = state.lang === 'zh';
    const lines = [];
    lines.push(isZh ? '【BONZON 邦卓官网询价单】' : '[BONZON Website Inquiry]');

    if (fromForm) {
      const modeLabel = state.inquiryMode === 'oem'
        ? (isZh ? 'OEM / 开模定制' : 'OEM / Custom Project')
        : (isZh ? '现货拿样 / 批发' : 'Sample / Wholesale');
      lines.push((isZh ? '合作类型：' : 'Type: ') + modeLabel);
      const name = document.getElementById('fName').value.trim();
      const company = document.getElementById('fCompany').value.trim();
      const contact = document.getElementById('fEmail').value.trim();
      const qty = document.getElementById('fQty').value.trim();
      const notes = document.getElementById('fNotes').value.trim();
      if (name) lines.push((isZh ? '联系人：' : 'Name: ') + name);
      if (company) lines.push((isZh ? '公司/地区：' : 'Company/Region: ') + company);
      if (contact) lines.push((isZh ? '联系方式：' : 'Contact: ') + contact);
      if (qty) lines.push((isZh ? '预计数量：' : 'Est. Qty: ') + qty);
      if (notes) lines.push((isZh ? '需求说明：' : 'Notes: ') + notes);
    }

    if (state.basket.length) {
      lines.push(isZh ? '意向型号清单：' : 'Selected Models:');
      state.basket.forEach((entry, i) => {
        const p = PRODUCTS.find((x) => x.id === entry.id);
        if (!p) return;
        const v = [entry.color, entry.size].filter(Boolean).join(' / ');
        lines.push(`${i + 1}. ${pName(p)}${v ? ' (' + v + ')' : ''} [${p.id}]`);
      });
    }

    return lines.join('\n');
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  function renderFaq() {
    const items = I18N[state.lang].faq.items;
    el.faqList.innerHTML = items.map((item, idx) => `
      <div class="faq-item${idx === 0 ? ' is-open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${esc(item.q)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
        <div class="faq-a">${esc(item.a)}</div>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     Event Delegation
     ------------------------------------------------------------------------ */
  if (el.homeSystemsList) {
    el.homeSystemsList.addEventListener('pointerenter', (e) => {
      const row = e.target.closest('.system-row');
      if (row) setSystemsPreview(row);
    }, true);

    el.homeSystemsList.addEventListener('focusin', (e) => {
      const row = e.target.closest('.system-row');
      if (row) setSystemsPreview(row);
    });
  }

  document.addEventListener('click', (e) => {
    const navTarget = e.target.closest('[data-nav]');
    if (navTarget) {
      e.preventDefault();
      navigate(navTarget.dataset.nav);
      return;
    }

    const catJump = e.target.closest('[data-cat-jump]');
    if (catJump) {
      state.category = catJump.dataset.catJump;
      state.patentOnly = false;
      state.search = '';
      el.catalogSearch.value = '';
      renderCategoryTabs();
      renderCatalog();
      navigate('products');
      return;
    }

    const catTab = e.target.closest('[data-cat]');
    if (catTab) {
      state.category = catTab.dataset.cat;
      renderCategoryTabs();
      renderCatalog();
      return;
    }

    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductSheet(openProd.dataset.openProduct);
      return;
    }

    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      e.stopPropagation();
      const id = quickAdd.dataset.quickAdd;
      const p = PRODUCTS.find((x) => x.id === id);
      toggleBasketItem(id, p && p.colors && p.colors[0], p && p.sizes && p.sizes[0]);
      return;
    }

    const thumb = e.target.closest('[data-thumb-src]');
    if (thumb) {
      setMainSheetImg(thumb.dataset.thumbSrc);
      el.sheetThumbs.querySelectorAll('.sheet-thumb').forEach((b) => b.classList.toggle('is-active', b === thumb));
      return;
    }

    const pickColor = e.target.closest('[data-pick-color]');
    if (pickColor && state.activeProductId) {
      state.activeColor = pickColor.dataset.pickColor;
      renderProductSheet(state.activeProductId, true);
      return;
    }

    const pickSize = e.target.closest('[data-pick-size]');
    if (pickSize && state.activeProductId) {
      state.activeSize = pickSize.dataset.pickSize;
      renderProductSheet(state.activeProductId, true);
      return;
    }

    const rem = e.target.closest('[data-remove-basket]');
    if (rem) {
      removeBasketIndex(Number(rem.dataset.removeBasket));
      return;
    }

    if (e.target.closest('#basketBrowseBtn')) {
      closeBasketDrawer();
      navigate('products');
      return;
    }

    if (e.target.closest('[data-copy-wechat]')) {
      copyText(WECHAT_ID, t('common.copiedWechat'));
      return;
    }

    const modeTab = e.target.closest('[data-inquiry-mode]');
    if (modeTab) {
      state.inquiryMode = modeTab.dataset.inquiryMode;
      document.querySelectorAll('[data-inquiry-mode]').forEach((b) => {
        b.classList.toggle('is-active', b === modeTab);
      });
      return;
    }

    const faqBtn = e.target.closest('.faq-q');
    if (faqBtn) {
      const item = faqBtn.closest('.faq-item');
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      faqBtn.setAttribute('aria-expanded', String(willOpen));
    }
  });

  // Language switch
  el.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('bonzon_lang', state.lang); } catch (_) {}
    applyLanguage();
  });

  // Patent-only filter toggle
  el.patentFilterBtn.addEventListener('click', () => {
    state.patentOnly = !state.patentOnly;
    renderCatalog();
  });

  // Search input
  el.catalogSearch.addEventListener('input', () => {
    state.search = el.catalogSearch.value;
    renderCatalog();
  });

  el.catalogSearchClear.addEventListener('click', () => {
    state.search = '';
    el.catalogSearch.value = '';
    renderCatalog();
    el.catalogSearch.focus();
  });

  el.resetCatalogBtn.addEventListener('click', () => {
    state.category = 'all';
    state.patentOnly = false;
    state.search = '';
    el.catalogSearch.value = '';
    renderCategoryTabs();
    renderCatalog();
  });

  // Mobile Menu
  el.openMenuBtn.addEventListener('click', openMobileMenu);
  el.closeMenuBtn.addEventListener('click', closeMobileMenu);

  // Cold Video Modal
  if (el.openColdVideoBtn) el.openColdVideoBtn.addEventListener('click', openColdVideo);
  if (el.closeColdVideoBtn) el.closeColdVideoBtn.addEventListener('click', closeColdVideo);
  if (el.coldVideoModal) {
    el.coldVideoModal.addEventListener('click', (e) => {
      if (e.target === el.coldVideoModal) closeColdVideo();
    });
  }

  // Product Detail Sheet
  el.closeSheetBtn.addEventListener('click', closeProductSheet);
  el.sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === el.sheetBackdrop) closeProductSheet();
  });
  el.sheetMainImgWrap.addEventListener('click', () => {
    if (el.sheetMainImg.src && !el.sheetMainImg.src.startsWith('data:')) {
      openLightbox(el.sheetMainImg.src, el.sheetMainImg.alt);
    }
  });
  el.sheetAddBasketBtn.addEventListener('click', () => {
    if (!state.activeProductId) return;
    toggleBasketItem(state.activeProductId, state.activeColor, state.activeSize);
  });

  // Basket Drawer
  el.openBasketBtn.addEventListener('click', openBasketDrawer);
  el.floatingReviewBtn.addEventListener('click', openBasketDrawer);
  el.closeBasketBtn.addEventListener('click', closeBasketDrawer);
  el.basketBackdrop.addEventListener('click', (e) => {
    if (e.target === el.basketBackdrop) closeBasketDrawer();
  });
  el.basketGoContactBtn.addEventListener('click', () => {
    closeBasketDrawer();
    navigate('contact');
  });
  el.basketSendWaBtn.addEventListener('click', () => {
    const msg = buildInquiryMessage(false);
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  el.clearBasketContactBtn.addEventListener('click', () => {
    state.basket = [];
    saveBasket();
    renderBasketUI();
    renderHomeFlagship();
    renderCatalog();
  });

  // Contact Submit Actions
  el.sendWhatsappBtn.addEventListener('click', () => {
    const msg = buildInquiryMessage(true);
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  el.sendEmailBtn.addEventListener('click', () => {
    const msg = buildInquiryMessage(true);
    const subject = state.lang === 'zh' ? 'BONZON 邦卓产品询价 / OEM 合作咨询' : 'BONZON Product / OEM Inquiry';
    window.location.href = `mailto:${EMAIL_ADDR}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  });

  el.copySummaryBtn.addEventListener('click', () => {
    copyText(buildInquiryMessage(true), t('common.copiedSummary'));
  });

  // Lightbox
  el.closeLightboxBtn.addEventListener('click', closeLightbox);
  el.lightbox.addEventListener('click', (e) => {
    if (e.target === el.lightbox) closeLightbox();
  });

  // Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (el.lightbox.classList.contains('is-open')) return closeLightbox();
    if (el.coldVideoModal.classList.contains('is-open')) return closeColdVideo();
    if (el.sheetBackdrop.classList.contains('is-open')) return closeProductSheet();
    if (el.basketBackdrop.classList.contains('is-open')) return closeBasketDrawer();
    if (el.mobileMenu.classList.contains('is-open')) return closeMobileMenu();
  });

  window.addEventListener('hashchange', () => {
    const parsed = parseHash();
    navigate(parsed.route, { skipHash: true });
    if (parsed.productId) openProductSheet(parsed.productId);
  });

  window.addEventListener('scroll', updateHeaderTone, { passive: true });

  /* ------------------------------------------------------------------------
     Initial Boot
     ------------------------------------------------------------------------ */
  // Initialize Chapter 4 stage cleanly to Garments studio-suit (high-res default!)
  const defaultRow = el.homeSystemsList && el.homeSystemsList.querySelector('.system-row[data-preview-key="garments"]');
  if (defaultRow) setSystemsPreview(defaultRow);

  applyLanguage();
  const initial = parseHash();
  navigate(initial.route, { skipHash: true, keepScroll: true });
  if (initial.productId) {
    openProductSheet(initial.productId);
  }
})();
