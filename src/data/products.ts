import prodMotoSuitImg from '../assets/images/prod-moto-suit.webp';
import prodRidingPantsImg from '../assets/images/prod-riding-pants.webp';
import prodArmorInsertsImg from '../assets/images/prod-armor-inserts.webp';
import prodArmorPlateImg from '../assets/images/prod-armor-plate.webp';
import prodInsertCharcoalImg from '../assets/images/prod-insert-charcoal.webp';
import prodInsertDetailImg from '../assets/images/prod-insert-detail.webp';
import prodKneeCloseupImg from '../assets/images/prod-knee-closeup.webp';
import prodAdultGuardsImg from '../assets/images/prod-adult-guards.webp';
import prodArmorJacketImg from '../assets/images/prod-armor-jacket.webp';
import prodKidsGuardsImg from '../assets/images/prod-kids-guards.webp';

export type ProductCategory =
  | 'motorcycle-suits'
  | 'armor-inserts'
  | 'adult-guards'
  | 'youth-kids';

export type SupplyType = 'ready-48h' | 'oem-custom';

export interface BilingualText {
  en: string;
  zh: string;
}

export interface ProductSpec {
  material: BilingualText;
  outerFabric: BilingualText;
  thicknessMm: number;
  weightGrams: number;
  dimensionsMm: string; // L x W mm
  tempRangeC: string;
  targetStandard: BilingualText;
  protectionZones: BilingualText;
}

export interface Product {
  id: string;
  sku: string;
  category: ProductCategory;
  name: BilingualText;
  shortDesc: BilingualText;
  image: string;
  imageAlt: BilingualText;
  moq: number;
  sampleAvailable: boolean;
  dispatch48h: boolean;
  oemCustom: boolean;
  fobTierNote: BilingualText;
  featured?: boolean;
  bestseller?: boolean;
  useCases: BilingualText[];
  keyHighlights: BilingualText[];
  customizationOptions: BilingualText[];
  specs: ProductSpec;
  packaging: BilingualText;
}

export const PRODUCTS: Product[] = [
  {
    id: 'moto-armor-suit-pro',
    sku: 'BZ-MS01',
    category: 'motorcycle-suits',
    name: {
      en: 'Pro Quick-Dry Motorcycle Armored Jacket & Full Suit',
      zh: '专业速干摩托车骑行护甲服套装',
    },
    shortDesc: {
      en: 'Full upper-body breathable compression armor shirt engineered with removable BZ-Flex™ viscoelastic impact inserts across shoulders, elbows, chest, and spine.',
      zh: '全上身透气速干压缩护甲骑行服，肩、肘、胸、背内置可拆卸 BZ-Flex™ 慢回弹吸能护甲，支持深度 OEM/ODM 定制。',
    },
    image: prodMotoSuitImg,
    imageAlt: {
      en: 'Matte black quick-dry motorcycle armored suit with articulated impact protection',
      zh: '哑光黑速干摩托车骑行护甲服套装',
    },
    moq: 50,
    sampleAvailable: true,
    dispatch48h: false,
    oemCustom: true,
    fobTierNote: {
      en: 'OEM Custom Tier · 50+ sets',
      zh: 'OEM 定制起订 · 50 套起',
    },
    featured: true,
    useCases: [
      { en: 'Street & Touring Moto', zh: '公路/摩旅骑行' },
      { en: 'Off-Road Motocross', zh: '越野摩托' },
      { en: 'ADV Riding', zh: '拉力探险' },
    ],
    keyHighlights: [
      {
        en: 'Full-articulation BZ-Flex™ non-Newtonian PU inserts soften with body heat and harden instantly on impact',
        zh: '全关节 BZ-Flex™ 非牛顿流体 PU 护甲，贴合体温柔软活动，受撞击瞬间硬化吸能',
      },
      {
        en: '4-way stretch moisture-wicking nylon mesh keeps riders cool under outer jackets or solo in summer',
        zh: '四面弹速干透气尼龙网布，可外穿亦可作为骑行夹克内胆穿戴',
      },
      {
        en: 'Full private-label support: custom fabric GSM, stitching colorway, zipper pulls, and woven neck labels',
        zh: '支持全套贴牌定制：面料克重、撞色走线、拉链头与领标吊牌',
      },
    ],
    customizationOptions: [
      { en: 'Custom Logo (Print / Woven / Molded Pad)', zh: '品牌 Logo（丝印 / 织标 / 护甲模具压印）' },
      { en: 'Armor Thickness & Density Tuning', zh: '护甲厚度与吸能硬度定制' },
      { en: 'EU / US Size Grading (XS–4XL)', zh: '欧美尺码版型分级（XS–4XL）' },
      { en: 'Retail Box / Zippered Carry Bag', zh: '零售彩盒 / 拉链收纳袋包装' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Viscoelastic Non-Newtonian PU Polymer',
        zh: 'BZ-Flex™ 慢回弹非牛顿流体 PU 聚合物',
      },
      outerFabric: {
        en: '82% Nylon / 18% Spandex High-Airflow Quick-Dry Mesh',
        zh: '82% 尼龙 + 18% 氨纶高透气速干弹力网布',
      },
      thicknessMm: 14,
      weightGrams: 1180,
      dimensionsMm: 'S – 3XL (Custom Grading)',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Engineered toward CE EN 1621-1 / 1621-2 targets (lab testing available for OEM)',
        zh: '按 CE EN 1621-1 / 1621-2 性能目标设计（OEM 订单可配合第三方送检）',
      },
      protectionZones: {
        en: 'Shoulders, Elbows, Chest, Back',
        zh: '肩部、肘部、胸部、背部',
      },
    },
    packaging: {
      en: '1 set / PE zip bag, 15 sets / export carton (60×42×45 cm)',
      zh: '1 套/磨砂拉链袋，15 套/外贸出口箱（60×42×45 cm）',
    },
  },
  {
    id: 'moto-riding-pants-pro',
    sku: 'BZ-MS02',
    category: 'motorcycle-suits',
    name: {
      en: 'Anti-Collision Armored Base-Layer Riding Pants',
      zh: '防撞一体式骑行护甲裤（速干缓震）',
    },
    shortDesc: {
      en: 'All-in-one compression riding pants integrating flexible hip, tailbone, and knee slow-rebound armor pockets designed to wear seamlessly under riding jeans or shells.',
      zh: '一体式压缩防摔骑行底裤，集成胯部、尾椎与膝部慢回弹吸能护甲仓，可无缝搭配常规骑行牛仔裤或越野裤穿着。',
    },
    image: prodRidingPantsImg,
    imageAlt: {
      en: 'Black armored motorcycle riding pants with integrated knee and hip protectors',
      zh: '黑色防撞骑行护甲裤（含膝部与胯部护甲）',
    },
    moq: 50,
    sampleAvailable: true,
    dispatch48h: false,
    oemCustom: true,
    fobTierNote: {
      en: 'OEM Custom Tier · 50+ pcs',
      zh: 'OEM 定制起订 · 50 条起',
    },
    useCases: [
      { en: 'Motorcycle Riding', zh: '摩托车骑行' },
      { en: 'Mountain Biking', zh: '山地骑行 MTB' },
      { en: 'Snow & Action Sports', zh: '滑雪与极限运动' },
    ],
    keyHighlights: [
      {
        en: 'Low-profile 11 mm knee & hip polymer inserts eliminate bulky hard-shell silhouette',
        zh: '11 mm 超薄贴合膝/胯护甲内胆，告别传统硬壳臃肿轮廓',
      },
      {
        en: 'Silicone anti-slip leg grippers keep armor locked precisely over joints during movement',
        zh: '裤脚内置防滑硅胶条，高速骑行或弯折时护甲不移位',
      },
      {
        en: 'Removable armor pockets allow easy machine washing of the quick-dry compression shell',
        zh: '护甲快拆结构，外层速干裤体可直接水洗维护',
      },
    ],
    customizationOptions: [
      { en: 'Custom Elastic Waistband Jacquard Logo', zh: '腰头提花品牌 Logo 定制' },
      { en: 'Optional Tailbone / Thigh Pad Add-On', zh: '可选配尾椎/大腿侧面护甲片' },
      { en: 'Custom Fabric Colorways & Pantone Matching', zh: '潘通色号面料定制' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Slow-Rebound Viscoelastic PU',
        zh: 'BZ-Flex™ 慢回弹粘弹性 PU 吸能材料',
      },
      outerFabric: {
        en: 'Quick-Dry Breathable Nylon-Elastane Compression Fabric',
        zh: '速干透气尼龙氨纶高弹压缩面料',
      },
      thicknessMm: 11,
      weightGrams: 540,
      dimensionsMm: 'S – 3XL (Custom Grading)',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Engineered toward CE EN 1621-1 limb/hip impact targets',
        zh: '按 CE EN 1621-1 关节/髋部冲击吸收目标开发',
      },
      protectionZones: {
        en: 'Knees, Hips, Tailbone (Optional)',
        zh: '膝部、髋部、尾椎（可选）',
      },
    },
    packaging: {
      en: '1 pc / PE polybag, 30 pcs / export carton (58×40×40 cm)',
      zh: '1 条/防尘袋，30 条/外贸箱（58×40×40 cm）',
    },
  },
  {
    id: 'insert-universal-knee-elbow',
    sku: 'BZ-IP01',
    category: 'armor-inserts',
    name: {
      en: 'Universal Honeycomb Viscoelastic Knee & Elbow Inserts',
      zh: '通用蜂窝透气慢回弹护膝 / 护肘内胆（爆款）',
    },
    shortDesc: {
      en: 'Our highest-volume OEM apparel component: lightweight, breathable hexagonal-perforated non-Newtonian PU armor pads built for riding jackets, denim, and athletic sleeves.',
      zh: '店铺核心复购爆款组件：轻量化蜂窝透气非牛顿流体 PU 护甲内胆，专为骑行服、骑行牛仔裤与运动护套品牌提供源头配套。',
    },
    image: prodArmorInsertsImg,
    imageAlt: {
      en: 'Amber orange hexagonal perforated viscoelastic PU knee and elbow armor insert',
      zh: '橙色蜂窝透气慢回弹 PU 护膝护肘内胆',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'High-Volume OEM Component · 48h Stock',
      zh: '高频源头组件 · 现货 48h 发出',
    },
    featured: true,
    bestseller: true,
    useCases: [
      { en: 'Moto Jacket & Pants Brands', zh: '骑行服/牛仔裤品牌配套' },
      { en: 'Cycling Apparel OEM', zh: '骑行服饰代工' },
      { en: 'Workwear Kneepad Inserts', zh: '工装护膝内胆' },
    ],
    keyHighlights: [
      {
        en: 'Open hexagonal airflow geometry cuts heat buildup by up to 38% compared to solid foam pads',
        zh: '全镂空蜂窝导气结构，散热透气效率远高于实心发泡护垫',
      },
      {
        en: 'Ultra-compact export footprint reduces air-freight cost per unit for international apparel brands',
        zh: '体积极致紧凑，大幅降低跨境空运/海运单件物流成本',
      },
      {
        en: 'Available in both adult and youth dimensional profiles with custom molded brand embossing',
        zh: '同步提供成人与儿童规格模具，支持护甲表面专属 Logo 压印',
      },
    ],
    customizationOptions: [
      { en: 'Custom Mold Embossed Brand Logo', zh: '护甲本体模具压印品牌标识' },
      { en: 'Custom Color (Amber / Matte Black / Slate / Neon)', zh: '定制颜色（琥珀橙/哑光黑/深灰等）' },
      { en: 'Thickness Variants (9 mm / 12 mm / 16 mm)', zh: '多厚度规格（9 / 12 / 16 mm）' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ High-Damping Non-Newtonian PU',
        zh: 'BZ-Flex™ 高阻尼非牛顿流体 PU',
      },
      outerFabric: {
        en: 'Bare Molded Elastomer (Optional Mesh Lamination)',
        zh: '裸片精密模塑（可选覆合透气网布）',
      },
      thicknessMm: 12,
      weightGrams: 115,
      dimensionsMm: '235 × 150 mm (Adult) / 175 × 115 mm (Youth)',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Engineered toward CE EN 1621-1 Level 1 / Level 2 geometry',
        zh: '按 CE EN 1621-1 一级/二级结构标准设计',
      },
      protectionZones: {
        en: 'Knees, Elbows, Shoulders',
        zh: '膝部、肘部、肩部',
      },
    },
    packaging: {
      en: '2 pcs (1 pair) / OPP bag, 100 pairs / export carton',
      zh: '1 对/OPP 袋，100 对/出口标准箱',
    },
  },
  {
    id: 'insert-racing-suit-5pc',
    sku: 'BZ-IP02',
    category: 'armor-inserts',
    name: {
      en: '5-Piece Motorcycle Racing Suit PU Inner Padding Set',
      zh: '摩托车赛车服 5 件套内置 PU 缓震护甲内胆',
    },
    shortDesc: {
      en: 'Complete jacket upgrade kit (2 shoulder, 2 elbow, 1 ergonomic back protector) molded from slow-rebound shock-absorbing PU for racing suits and urban moto jackets.',
      zh: '骑行夹克与赛车服整套升级内胆（2 肩 + 2 肘 + 1 护背），慢回弹吸能 PU 一次成型，现货充足、支持跨境套装打包。',
    },
    image: prodArmorPlateImg,
    imageAlt: {
      en: 'Perforated viscoelastic polyurethane motorcycle jacket inner armor padding',
      zh: '透气慢回弹摩托车赛车服内置 PU 护甲内胆',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: '48h Ready Stock · High Repeat SKU',
      zh: '48 小时现货发 · 高复购标品',
    },
    bestseller: true,
    useCases: [
      { en: 'Motorcycle Jacket Upgrade Kits', zh: '骑行服护甲升级包' },
      { en: 'Amazon / DTC Aftermarket Packs', zh: '跨境电商独立零售套装' },
      { en: 'Garment Factory Bulk Supply', zh: '成衣工厂批量配套' },
    ],
    keyHighlights: [
      {
        en: 'Universal pocket-fit contours compatible with 90%+ mainstream touring & street motorcycle jackets',
        zh: '通用型轮廓裁切，适配市面上 90% 以上主流摩旅/街车骑行夹克护甲袋',
      },
      {
        en: 'Consistent slow-rebound recovery retains impact resistance across repeated bending cycles',
        zh: '耐弯折抗疲劳配方，反复折叠后回弹与吸能表现保持稳定',
      },
      {
        en: 'Ready for private-label retail bundling (polybag, mesh pouch, or custom color insert card)',
        zh: '支持贴牌零售组合包装（网袋、吸塑卡或定制说明卡）',
      },
    ],
    customizationOptions: [
      { en: '4-pc / 5-pc / 7-pc Kit Configuration', zh: '4 件套 / 5 件套 / 7 件套自由组套' },
      { en: 'Custom Retail Barcode & Insert Card', zh: '定制条码贴标与英文彩卡' },
      { en: 'Mold Embossing on Back Plate', zh: '护背板大面积品牌压印' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Slow-Rebound Impact PU Foam',
        zh: 'BZ-Flex™ 慢回弹抗冲击 PU 吸能材料',
      },
      outerFabric: {
        en: 'Molded Micro-Textured Polymer Surface',
        zh: '模塑微纹理哑光表面',
      },
      thicknessMm: 13,
      weightGrams: 480,
      dimensionsMm: 'Back 390×260 mm · Limb 220×140 mm',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Designed for motorcycle jacket Level 1 / Level 2 retrofit specs',
        zh: '针对骑行服一级/二级替换升级规格打造',
      },
      protectionZones: {
        en: 'Back, Shoulders (×2), Elbows (×2)',
        zh: '背部、双肩、双肘',
      },
    },
    packaging: {
      en: '1 set (5 pcs) / bag, 40 sets / export carton',
      zh: '5 件/套独立包装，40 套/外贸箱',
    },
  },
  {
    id: 'insert-integrated-pu-set',
    sku: 'BZ-IP03',
    category: 'armor-inserts',
    name: {
      en: 'Custom Integrated PU Armor Core Set for Racing Apparel',
      zh: '赛车服一体化定制 PU 防摔护甲内芯套装',
    },
    shortDesc: {
      en: 'Tailor-molded integrated PU impact pad cores built to OEM brand drawings for seamless lamination or direct stitching into performance riding garments.',
      zh: '面向成衣品牌定制的一体化防摔护甲内芯，支持按客户 CAD 图纸开模，适用于缝制包边或热压贴合工艺。',
    },
    image: prodInsertCharcoalImg,
    imageAlt: {
      en: 'Custom molded viscoelastic PU armor cores for OEM garment integration',
      zh: 'OEM 定制一体化 PU 护甲内芯',
    },
    moq: 200,
    sampleAvailable: true,
    dispatch48h: false,
    oemCustom: true,
    fobTierNote: {
      en: 'Custom Tooling & OEM · 200+ sets',
      zh: '来图开模定制 · 200 套起',
    },
    useCases: [
      { en: 'Private-Label Moto Gear', zh: '骑行品牌自有开模' },
      { en: 'Tactical & Industrial Safety', zh: '战术与工业劳保防护' },
      { en: 'Winter Sports Apparel', zh: '滑雪服内置护甲' },
    ],
    keyHighlights: [
      {
        en: 'Accepts STEP / IGES / DXF 3D CAD drawings for rapid custom aluminum tooling in 7–12 days',
        zh: '支持 STEP / IGES / DXF 3D 图纸对接，7–12 天完成快速铝模打样',
      },
      {
        en: 'Edge-beveled perimeter prevents abrasive fabric wear inside thin technical shell pockets',
        zh: '边缘斜角倒边设计，避免长期摩擦磨损外层轻薄功能面料',
      },
    ],
    customizationOptions: [
      { en: 'Bespoke 3D Contour & Flex-Slot Engineering', zh: '专属 3D 曲面与弯折槽结构开发' },
      { en: 'Dual-Density Soft-Inner / Firm-Outer Formulation', zh: '双密度软内层+高阻尼外层配方' },
      { en: 'Stitchable Perimeter Flange Option', zh: '可选预留车缝边翼结构' },
    ],
    specs: {
      material: {
        en: 'Custom-Formulated Viscoelastic PU / Silicone Blend',
        zh: '定制配方粘弹性 PU / 硅胶复合吸能体',
      },
      outerFabric: {
        en: 'Raw Pad or Tricot Fabric Backed',
        zh: '裸片或复合经编亲肤底布',
      },
      thicknessMm: 14,
      weightGrams: 460,
      dimensionsMm: 'Custom CAD / Standard 5-pc Template',
      tempRangeC: '-15°C to +45°C',
      targetStandard: {
        en: 'Tunable to EN 1621-1 / EN 1621-2 target force transmission',
        zh: '可按 EN 1621-1 / EN 1621-2 透射力指标调校配方',
      },
      protectionZones: {
        en: 'Shoulders, Elbows, Back, Hips, Knees',
        zh: '肩、肘、背、胯、膝全系列',
      },
    },
    packaging: {
      en: 'Bulk industrial poly-lined master cartons for garment assembly lines',
      zh: '成衣厂产线专用防潮批量大箱包装',
    },
  },
  {
    id: 'insert-soft-armor-plates',
    sku: 'BZ-IP04',
    category: 'armor-inserts',
    name: {
      en: 'Articulated Soft Armor Plates & Silicone Adhesive Pads',
      zh: '潮流软护具护甲片 / 硅胶尼龙贴片（支持混批）',
    },
    shortDesc: {
      en: 'Flexible low-profile articulated silicone-PU armor plates engineered for basketball, urban cycling, streetwear protective layers, and multi-sport knee/elbow sleeves.',
      zh: '轻薄分段式硅胶/PU 软护甲贴片，搭配吸汗亲肤尼龙面料，广泛用于机车、篮球、街头骑行及潮流功能护套。',
    },
    image: prodInsertDetailImg,
    imageAlt: {
      en: 'Segmented articulated soft impact armor plate with hexagonal ventilation',
      zh: '分段式透气软护具护甲贴片',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'Mixed-Batch Wholesale · 48h Stock',
      zh: '支持混批现货 · 48h 发出',
    },
    useCases: [
      { en: 'Basketball & Court Sports', zh: '篮球与球类对抗' },
      { en: 'Urban Cycling & E-Scooter', zh: '城市骑行与滑板车' },
      { en: 'Protective Apparel Brands', zh: '潮流机能服饰配件' },
    ],
    keyHighlights: [
      {
        en: 'Segmented flex channels bend effortlessly past 135° without pinching behind the knee or elbow',
        zh: '多向铰链弯折沟槽，关节弯曲超 135° 依然零卡顿、不磨皮肤',
      },
      {
        en: 'Sweat-wicking skin-friendly nylon surface lamination available for direct-to-skin comfort',
        zh: '提供尼龙吸汗亲肤贴面工艺，贴身佩戴干爽不闷热',
      },
    ],
    customizationOptions: [
      { en: 'Silicone / PU Hardness Customization', zh: '硅胶 / PU 软硬度定制' },
      { en: 'Custom Molded Graphic Pattern', zh: '表面几何纹理与品牌标识定制' },
      { en: 'Mixed-Batch Trial Orders', zh: '小批量多型号混批试单' },
    ],
    specs: {
      material: {
        en: 'Silicone-Modified Viscoelastic Impact Polymer',
        zh: '改性硅胶 / 慢回弹吸能护甲体',
      },
      outerFabric: {
        en: 'Skin-Friendly Moisture-Wicking Nylon Backing',
        zh: '吸汗亲肤尼龙覆面',
      },
      thicknessMm: 10,
      weightGrams: 92,
      dimensionsMm: '210 × 135 mm',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Impact-attenuating sports guard construction',
        zh: '高缓震运动护具防撞结构标准',
      },
      protectionZones: {
        en: 'Knees, Elbows, Forearms, Shins',
        zh: '膝盖、手肘、前臂、胫骨',
      },
    },
    packaging: {
      en: '2 pcs / polybag, 120 pairs / export carton',
      zh: '1 对/袋，120 对/外贸标准箱',
    },
  },
  {
    id: 'adult-offroad-leg-guards',
    sku: 'BZ-KG01',
    category: 'adult-guards',
    name: {
      en: 'Off-Road Motorcycle Knee, Shin & Elbow Guard Set',
      zh: '成人越野摩托车防摔护腿 / 护膝护肘套装',
    },
    shortDesc: {
      en: 'Extended knee-to-shin and elbow impact guards built for motocross, enduro, and rugged adventure riding with dual anti-slip retention straps and shock-absorbing soft core.',
      zh: '专为越野摩托、林道与拉力骑行打造的加长防摔护腿与护肘，结合慢回弹吸能内核与双道防滑固定绑带，高速颠簸不滑落。',
    },
    image: prodKneeCloseupImg,
    imageAlt: {
      en: 'Close-up of matte black articulated motorcycle knee and shin guards with orange vents',
      zh: '哑光黑摩托车越野防摔护膝护腿细节',
    },
    moq: 50,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: '48h Ready Stock · OEM Available',
      zh: '48h 现货发出 · 支持 OEM 定制',
    },
    featured: true,
    useCases: [
      { en: 'Motocross & Enduro', zh: '越野摩托 MX / 林道' },
      { en: 'ADV & Dual-Sport', zh: '拉力与双用途摩旅' },
      { en: 'Downhill MTB', zh: '速降山地车 DH' },
    ],
    keyHighlights: [
      {
        en: 'Extended patella + upper-shin coverage absorbs roost, rock strikes, and high-speed slide impacts',
        zh: '膝盖+胫骨加长全覆盖防护，有效抵御飞石撞击与摔车滑行冲击',
      },
      {
        en: 'Dual hook-and-loop ergonomic straps + internal wave silicone band prevent downward slippage',
        zh: '双道加宽魔术贴绑带+内侧波浪防滑硅胶条，剧烈运动不下滑',
      },
      {
        en: 'Abrasion-resistant outer panel shields the inner viscoelastic core on rough terrain',
        zh: '高耐磨外层护面保护内部吸能芯体，延长复杂路况使用寿命',
      },
    ],
    customizationOptions: [
      { en: 'Custom Rubber PVC Brand Patch', zh: '定制立体 PVC 软胶品牌标' },
      { en: '2-pc Knee Only or 4-pc Knee+Elbow Bundle', zh: '2 件套（护膝）或 4 件套（护膝+护肘）' },
      { en: 'Custom Carry Mesh Bag with Logo', zh: '定制品牌网布收纳袋' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Viscoelastic Core + Abrasion-Resistant Shell',
        zh: 'BZ-Flex™ 慢回弹吸能芯 + 高耐磨防护外层',
      },
      outerFabric: {
        en: 'Ballistic Nylon + Breathable Neoprene-Free Air Mesh',
        zh: '耐磨防撕尼龙 + 透气三明治网布',
      },
      thicknessMm: 16,
      weightGrams: 620,
      dimensionsMm: '360 × 175 mm (Knee/Shin)',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Engineered toward CE EN 1621-1 Type B extended coverage',
        zh: '按 CE EN 1621-1 Type B 加大防护面积目标设计',
      },
      protectionZones: {
        en: 'Knees, Upper Shins, Elbows, Forearms',
        zh: '膝盖、上胫骨、手肘、前臂',
      },
    },
    packaging: {
      en: '1 set / breathable mesh carry bag, 20 sets / carton',
      zh: '1 套/透气网布收纳袋，20 套/外贸箱',
    },
  },
  {
    id: 'adult-multisport-4pc-set',
    sku: 'BZ-KG02',
    category: 'adult-guards',
    name: {
      en: 'Adult Multi-Sport Impact Knee & Elbow Pad Set (4-Piece)',
      zh: '成人骑行 / 轮滑 / 摩托车缓震防摔护膝护肘套装',
    },
    shortDesc: {
      en: 'Balanced 4-piece protective set pairing soft viscoelastic impact cushions with breathable elastic compression sleeves for cycling, roller skating, e-mobility, and commuting.',
      zh: '兼顾轻量灵活与强效缓震的成人 4 件套软护具，适用于自行车、轮滑、电动滑板车与城市轻摩骑行，支持混批现货直发。',
    },
    image: prodAdultGuardsImg,
    imageAlt: {
      en: 'Adult rider wearing black compression knee and elbow protective gear',
      zh: '成人佩戴黑色压缩软护膝与护肘装备',
    },
    moq: 50,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'Mixed-Batch Ready Stock · 48h Dispatch',
      zh: '支持混批 · 48 小时发货',
    },
    useCases: [
      { en: 'Cycling & E-Bike Commuting', zh: '自行车与电助力骑行' },
      { en: 'Roller & Inline Skating', zh: '轮滑与滑板' },
      { en: 'Urban Motorcycle Commute', zh: '城市摩托通勤' },
    ],
    keyHighlights: [
      {
        en: 'Slip-on ergonomic fit sits comfortably beneath trousers or over athletic tights',
        zh: '贴身套筒剪裁，可隐形穿在长裤内或直接外穿',
      },
      {
        en: 'Multi-channel airflow back panel eliminates sweat pooling behind the joint',
        zh: '膝窝/肘窝透气网眼拼接，长时间运动不积汗',
      },
    ],
    customizationOptions: [
      { en: 'Heat-Transfer Reflective Brand Logo', zh: '夜间反光热转印品牌 Logo' },
      { en: 'Size Matrix S / M / L / XL', zh: 'S / M / L / XL 全尺码混批' },
      { en: 'Custom Hangtag & Retail Box', zh: '定制英文吊牌与零售礼盒' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Non-Newtonian PU Cushioning Pad',
        zh: 'BZ-Flex™ 非牛顿流体 PU 缓震垫',
      },
      outerFabric: {
        en: 'High-Stretch Breathable Lycra-Nylon Sleeve',
        zh: '高弹透气莱卡尼龙护套',
      },
      thicknessMm: 12,
      weightGrams: 410,
      dimensionsMm: 'Knee 260×155 mm · Elbow 220×130 mm',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Sports protective gear impact-damping specification',
        zh: '运动防撞缓震护具企业执行标准',
      },
      protectionZones: {
        en: 'Knees (×2), Elbows (×2)',
        zh: '双膝、双肘',
      },
    },
    packaging: {
      en: '4 pcs / drawstring mesh pouch, 30 sets / carton',
      zh: '4 件/抽绳网袋，30 套/外贸箱',
    },
  },
  {
    id: 'adult-cooling-sleeve-guards',
    sku: 'BZ-KG03',
    category: 'adult-guards',
    name: {
      en: 'Cooling Compression Elbow Sleeves & Knee Guards',
      zh: '成人户外防撞冰袖护肘 / 护膝（篮球骑行多用）',
    },
    shortDesc: {
      en: 'Featherweight UPF-rated cooling compression sleeves integrated with thin shock-absorbing impact pads — built for summer cycling, basketball, trail riding, and skating.',
      zh: '夏季高人气轻量化防撞冰袖护肘与护膝，将凉感防晒压缩面料与超薄吸能软甲合二为一，兼顾防晒、支撑与防摔保护。',
    },
    image: prodArmorJacketImg,
    imageAlt: {
      en: 'Lightweight matte black armored compression upper protective gear',
      zh: '轻量化哑光黑防撞压缩护具',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: '48h Ready Stock · High Summer Demand',
      zh: '48h 现货发 · 欧美夏季热销款',
    },
    useCases: [
      { en: 'Basketball & Streetball', zh: '篮球与球场对抗' },
      { en: 'Summer Road & MTB Cycling', zh: '夏季公路/山地骑行' },
      { en: 'Roller Skating & Parkour', zh: '轮滑与户外健身' },
    ],
    keyHighlights: [
      {
        en: 'Cool-touch quick-dry ice-silk nylon sleeve delivers rapid moisture evaporation and UV coverage',
        zh: '凉感冰丝尼龙速干袖体，快速排汗并兼顾户外防晒',
      },
      {
        en: 'Dual top & bottom medical-grade silicone gripper bands prevent rolling during rapid arm/leg extension',
        zh: '上下口双防滑硅胶滴胶条，高频跑跳与挥臂不卷边不下滑',
      },
    ],
    customizationOptions: [
      { en: 'Custom Sublimation Pattern / Team Colors', zh: '球队配色与热升华图案定制' },
      { en: 'Pair Packaging (Elbow Pair or Knee Pair)', zh: '单对零售彩盒或吊卡包装' },
      { en: 'Reflective Accent Logo', zh: '夜骑反光标识印刷' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Slim 9 mm Flexible Impact Matrix',
        zh: 'BZ-Flex™ 9 mm 超薄柔韧吸能矩阵',
      },
      outerFabric: {
        en: 'Cooling Ice-Silk Nylon + Spandex Compression',
        zh: '凉感冰丝尼龙 + 氨纶弹力压缩布',
      },
      thicknessMm: 9,
      weightGrams: 185,
      dimensionsMm: 'Sleeve Length 380–440 mm (S–XL)',
      tempRangeC: '0°C to +45°C',
      targetStandard: {
        en: 'Athletic compression & impact cushioning spec',
        zh: '运动压缩防撞缓震护套规范',
      },
      protectionZones: {
        en: 'Elbows / Forearms or Knees',
        zh: '手肘 / 小臂 或 膝部',
      },
    },
    packaging: {
      en: '1 pair / frosted zip bag, 80 pairs / export carton',
      zh: '1 对/磨砂拉链袋，80 对/外贸箱',
    },
  },
  {
    id: 'kids-full-soft-sleeve-set',
    sku: 'BZ-YK01',
    category: 'youth-kids',
    name: {
      en: 'Youth & Kids Full Soft Impact Gear Set (Sleeves + Pads)',
      zh: '儿童平衡车 / 轮滑轻量全套软护具（护膝+护肘+护套）',
    },
    shortDesc: {
      en: 'Complete lightweight kids soft protective gear kit engineered for balance bikes, roller skating, BMX, and training academies. Soft feel kids actually want to wear.',
      zh: '专为儿童平衡车、轮滑、滑板及体适能训练营打造的全套轻量软护具，解决儿童抗拒硬壳护具痛点，店铺儿童线销量冠军。',
    },
    image: prodKidsGuardsImg,
    imageAlt: {
      en: 'Youth athlete wearing black ergonomic soft sports protective knee pads with red accents',
      zh: '儿童穿戴人体工学黑色软护膝运动护具实拍',
    },
    moq: 50,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'Mixed-Batch · 48h Stock · Youth Bestseller',
      zh: '支持混批 · 48h 发货 · 儿童线热销款',
    },
    featured: true,
    bestseller: true,
    useCases: [
      { en: 'Balance Bike Clubs & Racing', zh: '儿童平衡车俱乐部/赛事' },
      { en: 'Roller Skating & Skateboarding', zh: '儿童轮滑与滑板' },
      { en: 'Youth BMX & Scooters', zh: '青少年 BMX 与滑板车' },
    ],
    keyHighlights: [
      {
        en: 'Zero rigid plastic pinch points — children move freely while falling onto responsive viscoelastic armor',
        zh: '摒弃生硬硬塑料壳，跑跳蹲起零卡顿，摔倒瞬间柔甲吸收冲击力',
      },
      {
        en: 'Skin-friendly breathable inner lining + wide hook-and-loop straps let kids adjust fit independently',
        zh: '亲肤吸汗里布 + 宽幅魔术贴调节，孩子自己也能轻松穿脱',
      },
      {
        en: 'High margin DTC / club gift-box candidate for European, US, and Japanese youth sports retailers',
        zh: '欧美及日韩儿童平衡车俱乐部与跨境品牌礼盒高毛利选品',
      },
    ],
    customizationOptions: [
      { en: 'Custom Club / Brand Logo Badge', zh: '俱乐部或品牌专属标志定制' },
      { en: 'Age Sizing: XS (2–4Y) / S (4–7Y) / M (7–12Y)', zh: '年龄段分码：XS(2-4岁) / S(4-7岁) / M(7-12岁)' },
      { en: 'Custom Color Trims & Gift Box', zh: '定制撞色包边与英文零售礼盒' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Youth-Tuned Soft Viscoelastic Polymer',
        zh: 'BZ-Flex™ 儿童专调柔软慢回弹吸能体',
      },
      outerFabric: {
        en: 'Soft Breathable Nylon Mesh + Anti-Slip Silicone Trim',
        zh: '柔软透气尼龙网布 + 防滑硅胶条',
      },
      thicknessMm: 10,
      weightGrams: 290,
      dimensionsMm: 'Ages 2–12 (XS / S / M / L)',
      tempRangeC: '-5°C to +45°C',
      targetStandard: {
        en: 'Youth impact-damping gear; EN 14120 testing support available for OEM',
        zh: '儿童运动吸能护具规格；OEM 订单可配合 EN 14120 检测',
      },
      protectionZones: {
        en: 'Knees, Elbows, Compression Sleeves',
        zh: '双膝、双肘与防护护套全套',
      },
    },
    packaging: {
      en: '1 full set / mesh carry bag, 40 sets / export carton',
      zh: '1 整套/网布收纳袋，40 套/外贸箱',
    },
  },
  {
    id: 'kids-wrap-knee-elbow-pro',
    sku: 'BZ-YK02',
    category: 'youth-kids',
    name: {
      en: 'Youth Open-Wrap Velcro Soft Knee & Elbow Pads',
      zh: '儿童青少年全开魔术贴软护膝护肘套装',
    },
    shortDesc: {
      en: 'Quick open-wrap Velcro design puts on in seconds without removing shoes — ideal for skateparks, balance-bike classes, and outdoor school sports.',
      zh: '免脱鞋全开式魔术贴软护具，10 秒快速穿戴，特别适合轮滑培训、平衡车教学和日常户外运动。',
    },
    image: prodKidsGuardsImg,
    imageAlt: {
      en: 'Kids open-wrap breathable Velcro soft knee and elbow guards',
      zh: '儿童全开式魔术贴透气软护膝护肘',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'Mixed-Batch Ready Stock · 48h Dispatch',
      zh: '支持混批现货 · 48h 发出',
    },
    useCases: [
      { en: 'Skateboarding & Roller Skating', zh: '滑板与轮滑教学' },
      { en: 'Balance Bike Training', zh: '平衡车日常训练' },
      { en: 'Youth Scooter Parks', zh: '儿童滑板车公园' },
    ],
    keyHighlights: [
      {
        en: 'Full open-back Velcro wrap fits easily over jeans or shorts without taking off skates or sneakers',
        zh: '全开后绑魔术贴，无需脱轮滑鞋或运动鞋即可快速穿戴',
      },
      {
        en: 'Anti-snag soft hook fastener protects children’s clothing and delicate skin',
        zh: '防勾丝柔面魔术贴，不刮伤儿童皮肤与衣物面料',
      },
    ],
    customizationOptions: [
      { en: 'Custom Strap Woven Label / Silicone Print', zh: '绑带织标或硅胶立体印花' },
      { en: 'Colorway Matching (Black/Orange, Black/Red, Pastel)', zh: '多配色定制（黑橙/黑红/马卡龙色）' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Lightweight Viscoelastic PU Pad',
        zh: 'BZ-Flex™ 轻量化慢回弹 PU 护垫',
      },
      outerFabric: {
        en: 'Sweat-Wicking Mesh + Soft-Touch Velcro Straps',
        zh: '吸汗透气网布 + 亲肤防勾丝魔术贴',
      },
      thicknessMm: 10,
      weightGrams: 220,
      dimensionsMm: 'XS / S / M (Adjustable Fit)',
      tempRangeC: '-5°C to +45°C',
      targetStandard: {
        en: 'Youth skate & balance-bike shock-absorbing guard spec',
        zh: '青少年轮滑与平衡车缓震护具规范',
      },
      protectionZones: {
        en: 'Knees (×2), Elbows (×2)',
        zh: '双膝、双肘',
      },
    },
    packaging: {
      en: '1 set (4 pcs) / mesh bag, 50 sets / export carton',
      zh: '4 件/网布袋，50 套/外贸箱',
    },
  },
  {
    id: 'kids-sleeve-knee-elbow-lite',
    sku: 'BZ-YK03',
    category: 'youth-kids',
    name: {
      en: 'Kids Pull-On Lightweight Soft Knee & Elbow Pads',
      zh: '儿童青少年套筒轻量软护膝护肘（高性价比混批）',
    },
    shortDesc: {
      en: 'Ultra-light pull-on sleeve soft protective pads for active kids on balance bikes, skates, and bikes — engineered for high-volume retail and distributor programs.',
      zh: '高性价比套筒轻量软护膝护肘，高弹透气不勒腿，非常适合海外商超、连锁体育渠道及跨境电商批量走量。',
    },
    image: prodKidsGuardsImg,
    imageAlt: {
      en: 'Kids lightweight pull-on soft protective knee and elbow pads',
      zh: '儿童轻量套筒软护膝护肘',
    },
    moq: 100,
    sampleAvailable: true,
    dispatch48h: true,
    oemCustom: true,
    fobTierNote: {
      en: 'Distributor Volume SKU · 48h Stock',
      zh: '渠道走量爆品 · 48h 现货',
    },
    useCases: [
      { en: 'Youth Cycling & Scooters', zh: '儿童骑行与滑板车' },
      { en: 'Inline Skating & Dance', zh: '轮滑与街舞练习' },
      { en: 'Retail Sporting Goods Chains', zh: '体育用品商超渠道' },
    ],
    keyHighlights: [
      {
        en: 'Featherweight 195 g full set minimizes fatigue for younger riders aged 3–10',
        zh: '整套仅约 195 g，专为 3–10 岁低龄小骑手减负设计',
      },
      {
        en: 'Internal anti-slip silicone grip line holds sleeve steady during energetic play',
        zh: '内圈防滑硅胶条牢牢贴合，奔跑滑行不易卷边脱落',
      },
    ],
    customizationOptions: [
      { en: 'Private-Label Header Card / Blister Pack', zh: '商超挂卡 / 彩盒 OEM 包装' },
      { en: 'Multi-Size Carton Assortment', zh: '支持单箱多尺码混装出货' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Soft Impact Cushion Core',
        zh: 'BZ-Flex™ 柔韧吸能缓震芯',
      },
      outerFabric: {
        en: 'Stretch Nylon + Sweat-Wicking Liner',
        zh: '高弹尼龙 + 吸汗亲肤内里',
      },
      thicknessMm: 9,
      weightGrams: 195,
      dimensionsMm: 'XS / S / M',
      tempRangeC: '-5°C to +45°C',
      targetStandard: {
        en: 'Lightweight youth sports cushioning specification',
        zh: '轻量化儿童运动缓震防护标准',
      },
      protectionZones: {
        en: 'Knees (×2), Elbows (×2)',
        zh: '双膝、双肘',
      },
    },
    packaging: {
      en: '1 set / polybag or mesh pouch, 60 sets / export carton',
      zh: '1 套/防尘袋或网袋，60 套/外贸箱',
    },
  },
  {
    id: 'kids-balance-bike-multi-armor',
    sku: 'BZ-YK04',
    category: 'youth-kids',
    name: {
      en: 'Kids Balance Bike Multi-Zone Soft Armor Inserts',
      zh: '儿童平衡车多部位通用慢回弹软护甲片',
    },
    shortDesc: {
      en: 'Factory-direct compact viscoelastic soft armor pads sized specifically for youth balance-bike jerseys, racing pants, and protective vests.',
      zh: '厂价直供儿童平衡车专用多部位软护甲内胆，精准适配儿童竞速骑行服、护甲背心与防摔短裤的膝/肘/肩/背口袋。',
    },
    image: prodInsertDetailImg,
    imageAlt: {
      en: 'Compact amber viscoelastic polymer multi-zone armor pads for youth gear',
      zh: '儿童平衡车多部位慢回弹吸能软护甲片',
    },
    moq: 200,
    sampleAvailable: true,
    dispatch48h: false,
    oemCustom: true,
    fobTierNote: {
      en: 'Youth Apparel OEM Component · 200+ pcs',
      zh: '童装护具配套件 · 200 片起',
    },
    useCases: [
      { en: 'Kids Balance Bike Apparel Brands', zh: '儿童平衡车服饰品牌' },
      { en: 'Youth Ski & Snow Gear', zh: '青少年滑雪服内胆' },
      { en: 'Kids Protective Vests', zh: '儿童骑行护甲背心' },
    ],
    keyHighlights: [
      {
        en: 'Scaled-down anatomical curvature designed for children’s smaller joint radii (not cut-down adult pads)',
        zh: '按儿童关节弧度独立开模（非成人护甲缩水裁切），贴合度更高',
      },
      {
        en: 'Full ventilation array keeps weight minimal so young racers stay fast and comfortable',
        zh: '高开孔率轻量透气设计，助力平衡车竞速小车手轻装上阵',
      },
    ],
    customizationOptions: [
      { en: 'Knee / Elbow / Shoulder / Back Youth Profiles', zh: '儿童膝/肘/肩/背全套规格' },
      { en: 'Custom Color & Logo Mold Engraving', zh: '专属颜色与表面 Logo 压印' },
    ],
    specs: {
      material: {
        en: 'BZ-Flex™ Low-Weight Non-Newtonian PU',
        zh: 'BZ-Flex™ 轻量化非牛顿流体 PU',
      },
      outerFabric: {
        en: 'Bare Molded Honeycomb Elastomer',
        zh: '模塑蜂窝透气弹性体',
      },
      thicknessMm: 9,
      weightGrams: 68,
      dimensionsMm: '165 × 105 mm (Limb) / 260 × 170 mm (Back)',
      tempRangeC: '-10°C to +45°C',
      targetStandard: {
        en: 'Youth multi-zone soft impact attenuation spec',
        zh: '儿童多部位软甲冲击衰减规格',
      },
      protectionZones: {
        en: 'Knees, Elbows, Shoulders, Spine',
        zh: '膝盖、手肘、肩部、脊背',
      },
    },
    packaging: {
      en: 'Bulk OEM master cartons, 200 pcs / carton',
      zh: 'OEM 成衣厂批量防潮箱，200 片/箱',
    },
  },
];

export const CATEGORY_META: Record<
  ProductCategory,
  { en: string; zh: string; descEn: string; descZh: string }
> = {
  'motorcycle-suits': {
    en: 'Armored Riding Suits',
    zh: '骑行护甲服 / 防摔裤',
    descEn: 'Quick-dry compression armor jackets & anti-collision riding pants',
    descZh: '速干压缩护甲骑行服与防摔骑行裤',
  },
  'armor-inserts': {
    en: 'Impact Armor Inserts',
    zh: '慢回弹护甲内胆 / 贴片',
    descEn: 'OEM viscoelastic PU & silicone armor cores for apparel brands',
    descZh: '成衣品牌配套的非牛顿流体 PU/硅胶吸能内胆',
  },
  'adult-guards': {
    en: 'Adult Sport Guards',
    zh: '成人运动护膝 / 护肘',
    descEn: 'Off-road moto leg guards, cycling sleeves & multi-sport pad sets',
    descZh: '越野护腿、防撞冰袖及多场景运动护膝护肘',
  },
  'youth-kids': {
    en: 'Youth & Kids Gear',
    zh: '儿童 / 青少年软护具',
    descEn: 'Lightweight flexible gear for balance bikes, skating & BMX',
    descZh: '平衡车、轮滑、滑板专用轻量化软护具套装',
  },
};
