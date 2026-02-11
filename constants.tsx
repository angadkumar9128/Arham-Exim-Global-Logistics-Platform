import { Service, NavItem, Language, Branch, GalleryImage } from './types';
import i18n, { ensureTranslation } from './i18n';

const _TRANSLATIONS = {
  en: {
    brandName: "Arham Exim",
    tagline: "Precision. Compliance. Global Scale.",
    // Home Content
    welcomeTitle: "Welcome to Arham Exim",
    heroTitle: "Connecting the World Through Expert Logistics Solutions",
    heroSubtitle: "Arham Exim is a leading logistics and supply chain solutions provider, specializing in efficient and cost-effective transportation, warehousing, and distribution services. We provide enterprise-grade logistics solutions connecting India, China, and the world through AI-driven precision and door-to-door reliability.",
    getStarted: "Request a Quote",
    talkToAi: "Talk to AI Assistant",
    services: "Our Services",
    about: "About Us",
    contactUs: "Contact Us",
    gallery: "Gallery",
    helpCenter: "Help Center",
    admin: "Admin Portal",
    industries: "Industries We Serve",
    language: "Language",
    chatPrompt: "Hi 👋 I can help you with logistics services, quotes, or customs guidance.",
    formName: "Full Name",
    formCompany: "Company Name",
    formEmail: "Business Email",
    formPhone: "Phone Number",
    formService: "Service Type",
    formOrigin: "Origin",
    formDest: "Destination",
    formSubmit: "Submit Inquiry",
    wechat: "WeChat",
    whatsapp: "WhatsApp",
    trustTitle: "The Arham Standard",
    experience: "15+ Years Excellence",
    globalReach: "50+ Port Networks",
    customsExpertise: "AEO Certified Broker",
    // Who We Are Section
    whoWeAreTitle: "Beyond Logistics: Your Growth Partner",
    whoWeAreSub: "Powering Global Trade with Seamless Logistics",
    whoWeAreDesc: "Arham Exim provides end-to-end supply chain visibility. We don't just move cargo; we manage compliance, reduce lead times, and optimize your global footprint. Founded on the principles of integrity and operational excellence, Arham Exim has evolved from a local customs broker into a global logistics powerhouse. We specialize in navigating the complexities of international trade laws, ensuring your cargo moves faster and smarter.",
    discoverMore: "Discover More",
    // Trust Metrics
    projectsDone: "50,000+",
    projectsUnit: "Shipments Managed",
    clientsRating: "99%",
    clientsUnit: "Customer Satisfaction",
    yearsExp: "15+",
    yearsUnit: "Years of Experience",
    trustedByStatement: "Trusted by 500+ global enterprises for seamless cross-border logistics.",
    // Why Choose Us
    whyChooseUsTitle: "Why Choose Arham Exim",
    smartSolutionsSub: "Creative & Smart Solutions",
    // About Specifics
    aboutHeroTagline: "Powering Global Trade with Seamless Logistics",
    coreValuesTitle: "Our Value",
    coreValuesDesc: "We operate with a foundation built on trust, precision, and a commitment to global trade excellence.",
    visionTitle: "Our Vision",
    visionDesc: "To redefine global logistics through innovation, becoming the most trusted tech-enabled supply chain partner in the India-China corridor and beyond.",
    missionTitle: "Our Mission",
    missionDesc: "To provide customer-centric, cost-effective, and technology-driven logistics solutions that enable our partners to scale without boundaries.",
    mottoTitle: "Our Motto",
    mottoDesc: "Moving the World, Better.",
    trustStatement: "Arham Exim is a leading logistics and supply chain solutions provider, specializing in efficient and cost-effective transportation, warehousing, and distribution services.",
    // Services & Gallery Restoration Additions
    servicesHeroEmoji: "🌍 🚢 ✈️ 📦",
    partnersTitle: "Our Logistics Partners",
    galleryTitle: "Gallery",
    // Footer & Other
    footerText: "© 2024 Arham Exim Global. All rights reserved.",
    statsSub_exp: "Industry Experience",
    statsSub_reach: "Global Destinations",
    statsSub_cert: "Compliance Rating",
    viewAllServices: "View All Services",
    aboutHeroTitle: "About Us",
    aboutHeroSub: "Building bridges between markets through reliability, precision, and customer-centric supply chain solutions.",
    coreValuesTitleSection: "Our Foundation: Core Values",
    askAiCapabilities: "Ask AI about our capabilities",
    askAiCompliance: "Ask AI about our compliance",
    globalPresenceTitle: "A Global Presence & Market Readiness",
    globalPresenceDesc: "With dedicated teams in Mumbai, Shanghai, and Guangzhou, we bridge the gap between local trade nuances and global compliance requirements.",
    aboutCompanyIntro: "Founded on the principles of integrity and operational excellence, Arham Exim has evolved from a local customs broker into a global logistics powerhouse.",
    servicesHeroTitle: "Global Logistics Capabilities",
    servicesHeroSub: "Precision-engineered supply chain solutions designed for enterprise reliability, global scale, and total compliance.",
    askAiService: "Ask AI about this service",
    contactHeroTitle: "Let's Architect Your Supply Chain",
    contactHeroSub: "Connect with our global offices and logistics specialists to optimize your trade flow.",
    officeLocation: "Headquarters",
    indiaBranches: "India Network",
    abroadBranches: "Global Presence",
    emailUs: "Email Us",
    callUs: "Call Us",
    visitUs: "Visit Us",
    galleryHeroTitle: "Visualizing Excellence in Logistics",
    galleryHeroSub: "A glimpse into our global operations, infrastructure, and the high-stakes logistics we manage daily.",
    login: "Login",
    logout: "Logout",
    username: "Username",
    password: "Password",
    addImage: "Add New Image",
    imageUrl: "Image URL",
    imageCaptionEn: "Caption (English)",
    imageCaptionZh: "Caption (Chinese)",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    omniChannelTitle: "Omni-Channel Support",
    omniChannelSub: "Connect with us across your preferred platforms.",
    trustSafetyTitle: "Trust & Data Safety",
    trustSafetyDesc: "Arham AI is designed to assist our clients efficiently.",
    startAiChat: "Start AI Chat",
    contactHuman: "Speak to an Expert",
    documentationHelp: "Documentation Guide",
    chinaTradeHelp: "China-India Trade Expert",
    customsHelp: "Customs Guidance",
    quoteHelp: "Instant Quote Help",
    testimonialTitle: "Trusted by Global Enterprise Leaders",
    readyToMove: "Ready to move your business globally with confidence?",
    learnMore: "Learn More",
    viewIndustries: "View Industries",
    howWeSupportTitle: "Supporting Your Global Ambitions",
    howWeSupportSub: "Our philosophy combines technological innovation with deep regulatory expertise to remove friction from international trade.",
    processTitle: "Operational Excellence: Our Process",
    techAdvantageTitle: "Technology & Compliance Advantage",
    aiGuideTitle: "Let AI Guide Your Logistics Decision",
    aiGuideSub: "Not sure which route is best? Our AI can analyze your requirements and recommend optimized solutions instantly.",
    viewDetails: "View Full Details",
    serviceIncludes: "Service Inclusions",
    keyBenefits: "Key Benefits",
    industryNote: "Industry Optimization",
    requestSpecificQuote: "Request Quote for this Service",
    lookForPartner: "Looking for a logistics partner you can trust globally?",
    exploreServices: "Explore Our Services",
    contactTeam: "Contact Our Team",
    // Help Center Keys
    helpCenterHeroTitle: "Logistics Intelligence Hub",
    helpCenterHeroSub: "Navigate the complexities of global trade with our AI-powered support center.",
    capabilitiesTitle: "Our AI Capabilities",
    howToUseTitle: "3 Steps to Success"
  },
  zh: {
    brandName: "Arham Exim",
    tagline: "精准 · 合规 · 全球化",
    welcomeTitle: "欢迎来到 Arham Exim",
    heroTitle: "通过专家物流解决方案连接世界",
    heroSubtitle: "Arham Exim 是领先的物流和供应链解决方案提供商，专注于高效且具成本效益的运输、仓储和分销服务。我们提供企业级物流解决方案，通过 AI 驱动的精准度和门到门可靠性连接印度、中国和世界。",
    getStarted: "获取报价",
    talkToAi: "咨询 AI 助手",
    services: "核心服务",
    about: "关于我们",
    contactUs: "联系我们",
    gallery: "图库",
    helpCenter: "帮助中心",
    admin: "管理后台",
    industries: "服务行业",
    language: "语言选择",
    chatPrompt: "您好 👋 我可以为您提供物流服务咨询、报价单或报关指导。",
    formName: "姓名",
    formCompany: "公司名称",
    formEmail: "商务邮箱",
    formPhone: "联系电话",
    formService: "服务类型",
    formOrigin: "始发地",
    formDest: "目的地",
    formSubmit: "提交咨询",
    wechat: "微信",
    whatsapp: "WhatsApp",
    trustTitle: "Arham 行业标准",
    experience: "15年+ 行业经验",
    globalReach: "覆盖50+ 全球港口",
    customsExpertise: "AEO 认证报关行",
    whoWeAreTitle: "超越物流：您的增长伙伴",
    whoWeAreSub: "以无缝物流赋能全球贸易",
    whoWeAreDesc: "Arham Exim 提供端到端的供应链透明度。我们不仅是搬运货物；我们更致力于合规管理、缩短周转时间并优化您的全球布局。Arham Exim 秉持诚信与卓越运营的原则，已从一家地方报关行发展成为全球物流巨头。我们专注于应对复杂的国际贸易法规，确保您的货物移动得更快、更智能。",
    discoverMore: "发现更多",
    projectsDone: "50,000+",
    projectsUnit: "已处理货件",
    clientsRating: "99%",
    clientsUnit: "客户满意度",
    yearsExp: "15+",
    yearsUnit: "行业经验",
    trustedByStatement: "受 500 多家全球企业信赖，提供无缝跨境物流。",
    whyChooseUsTitle: "为什么选择 Arham Exim",
    smartSolutionsSub: "创意与智能解决方案",
    aboutHeroTagline: "以无缝物流赋能全球贸易",
    coreValuesTitle: "我们的价值观",
    coreValuesDesc: "我们的运营建立在信任、精准和对全球贸易卓越承诺的基础之上。",
    visionTitle: "我们的愿景",
    visionDesc: "通过创新重新定义全球物流，成为印中贸易通道及全球范围内最受信任的技术型供应链合作伙伴。",
    missionTitle: "我们的使命",
    missionDesc: "提供以客户为中心、高性价比且技术驱动的物流解决方案，助力我们的合作伙伴实现无国界扩展。",
    mottoTitle: "企业座右铭",
    mottoDesc: "助力世界，运无止境。",
    trustStatement: "Arham Exim 是领先的物流和供应链解决方案提供商，专注于高效且极具成本效益的运输、仓储和分销服务。",
    servicesHeroEmoji: "🌍 🚢 ✈️ 📦",
    partnersTitle: "我们的物流合作伙伴",
    galleryTitle: "图库",
    footerText: "© 2024 Arham Exim Global. 版权所有。",
    statsSub_exp: "深耕行业经验",
    statsSub_reach: "通达全球目的地",
    statsSub_cert: "合规认证等级",
    viewAllServices: "查看所有服务",
    aboutHeroTitle: "关于我们",
    aboutHeroSub: "通过可靠、精准和以客户为中心的供应链解决方案，搭建市场之间的桥梁。",
    coreValuesTitleSection: "我们的基石：核心价值观",
    askAiCapabilities: "向 AI 咨询我们的实力",
    askAiCompliance: "向 AI 咨询合规性",
    globalPresenceTitle: "全球视野与市场准备",
    globalPresenceDesc: "我们在孟买、上海和广州拥有专业团队，在当地贸易细微差别与全球合规要求之间搭建桥梁。",
    aboutCompanyIntro: "秉持诚信与卓越运营的原则，Arham Exim 已从一家地方报关行发展成为全球物流巨头。",
    servicesHeroTitle: "全球物流服务能力",
    servicesHeroSub: "精密设计的供应链解决方案，专为企业可靠性、全球规模和全面合规而打造。",
    askAiService: "咨询 AI 有关此服务",
    contactHeroTitle: "规划您的供应链",
    contactHeroSub: "联系我们的全球办事处和物流专家，优化您的贸易流程。",
    officeLocation: "总部",
    indiaBranches: "印度网络",
    abroadBranches: "全球布局",
    emailUs: "邮件联系",
    callUs: "电话咨询",
    visitUs: "公司地址",
    galleryHeroTitle: "见证卓越物流",
    galleryHeroSub: "一瞥我们的全球运营、基础设施以及我们日常管理的高标准物流。",
    login: "登录",
    logout: "登出",
    username: "用户名",
    password: "密码",
    addImage: "添加新图片",
    imageUrl: "图片 URL",
    imageCaptionEn: "标题 (英文)",
    imageCaptionZh: "标题 (中文)",
    save: "保存",
    cancel: "取消",
    delete: "删除",
    omniChannelTitle: "多渠道支持",
    omniChannelSub: "通过您喜欢的平台与我们联系。",
    trustSafetyTitle: "信任与数据安全",
    trustSafetyDesc: "Arham AI 旨在高效协助我们的客户。",
    startAiChat: "开始 AI 会话",
    contactHuman: "联系专家",
    documentationHelp: "单证指南",
    chinaTradeHelp: "中印贸易专家",
    customsHelp: "报关指导",
    quoteHelp: "即时报价协助",
    testimonialTitle: "受全球企业领袖信赖",
    readyToMove: "准备好充满信心地在全球扩展您的业务了吗？",
    learnMore: "了解更多",
    viewIndustries: "查看行业",
    howWeSupportTitle: "支持您的全球雄心",
    howWeSupportSub: "我们的理念是将技术创新与深厚的监管专业知识相结合，消除国际贸易中的摩擦。",
    processTitle: "卓越运营：我们的流程",
    techAdvantageTitle: "技术与合规优势",
    aiGuideTitle: "让 AI 引导您的物流决策",
    aiGuideSub: "不确定哪条路线最好？我们的 AI 可以分析您的需求并即时推荐优化方案。",
    viewDetails: "查看详细信息",
    serviceIncludes: "服务包含",
    keyBenefits: "核心优势",
    industryNote: "行业优化",
    requestSpecificQuote: "申请此服务报价",
    lookForPartner: "正在寻找全球范围内值得信赖的物流合作伙伴？",
    exploreServices: "探索我们的服务",
    contactTeam: "联系我们的团队",
    // Help Center Keys
    helpCenterHeroTitle: "物流智能中心",
    helpCenterHeroSub: "借助我们的 AI 支持中心，轻松应对全球贸易的复杂性。",
    capabilitiesTitle: "我们的 AI 能力",
    howToUseTitle: "成功三步走"
  }
};

// SAFE HYBRID MODE: Proxy TRANSLATIONS to handle all global language keys.
// If a key (e.g. 'es') is requested, translate via i18next using English defaults.
const translationProxyCache = new Map<string, any>();

const normalizeLang = (lang: string) => (lang || 'en').toLowerCase();

const buildTranslationProxy = (lang: string) => {
  const normalized = normalizeLang(lang);
  return new Proxy(_TRANSLATIONS.en, {
    get: (_target: any, prop: string | symbol) => {
      if (typeof prop !== 'string') return '';

      if (normalized.startsWith('zh')) {
        return _TRANSLATIONS.zh[prop] ?? _TRANSLATIONS.en[prop] ?? prop;
      }

      if (normalized === 'en' || normalized.startsWith('en-')) {
        return _TRANSLATIONS.en[prop] ?? _TRANSLATIONS.zh[prop] ?? prop;
      }

      const base = _TRANSLATIONS.en[prop] ?? _TRANSLATIONS.zh[prop] ?? prop;
      ensureTranslation(normalized, prop, base);
      return i18n.t(prop, { defaultValue: base, lng: normalized });
    }
  });
};

export const TRANSLATIONS: any = new Proxy(_TRANSLATIONS, {
  get: (target: any, prop: string | symbol) => {
    if (typeof prop !== 'string') return target.en;
    if (prop in target) return target[prop];

    const normalized = normalizeLang(prop);
    let cached = translationProxyCache.get(normalized);
    if (!cached) {
      cached = buildTranslationProxy(normalized);
      translationProxyCache.set(normalized, cached);
    }
    return cached;
  }
});

export const CORE_VALUES = [
  {
    id: "integrity",
    title: { en: "Integrity", zh: "诚信" },
    desc: { en: "Transparent operations and ethical business conduct in every shipment.", zh: "在每次运输中都保持透明的操作和道德的业务行为。" },
    icon: "🤝"
  },
  {
    id: "reliability",
    title: { en: "Reliability", zh: "可靠" },
    desc: { en: "Consistency you can count on, from origin to final destination.", zh: "从起点到终点，您可以信赖的一致性。" },
    icon: "⚓"
  },
  {
    id: "efficiency",
    title: { en: "Efficiency", zh: "高效" },
    desc: { en: "AI-optimized routing and streamlined processing to save you time.", zh: "AI 优化的路由和精简的处理流程，为您节省时间。" },
    icon: "⚡"
  },
  {
    id: "compliance",
    title: { en: "Compliance", zh: "合规" },
    desc: { en: "Rigorous adherence to international trade laws and customs regulations.", zh: "严格遵守国际贸易法律和海关规定。" },
    icon: "⚖️"
  },
  {
    id: "commitment",
    title: { en: "Customer Commitment", zh: "客户承诺" },
    desc: { en: "Going above and beyond to ensure our partners' success.", zh: "竭尽全力确保我们合作伙伴的成功。" },
    icon: "👤"
  }
];

export const SERVICE_DETAILS = [
  {
    id: "freight",
    title: { en: "Freight Forwarding", zh: "国际货运代理" },
    icon: "🚢",
    includes: {
      en: ["Ocean Freight (FCL/LCL)", "Air Freight Priority/Economy", "Intermodal Land Transport", "OOG & Project Cargo"],
      zh: ["海运整箱/拼箱 (FCL/LCL)", "空运优先/经济航线", "多式联运陆运", "超尺寸及项目货物"]
    },
    benefits: {
      en: ["Optimized route selection", "Consolidation services", "Real-time milestones", "Global port access"],
      zh: ["优化的航线选择", "拼箱服务", "实时物流节点", "全球港口准入"]
    }
  },
  {
    id: "customs",
    title: { en: "Customs Clearance", zh: "报关清关" },
    icon: "⚖️",
    includes: {
      en: ["HS Code Classification", "Duty & Tax Assessment", "AEO Certified Filings", "Regulatory Compliance Consulting"],
      zh: ["HS 编码归类", "关税和税收评估", "AEO 认证申报", "监管合规咨询"]
    },
    benefits: {
      en: ["Minimized clearance delays", "Avoidance of penalties", "Deep legal expertise", "Shanghai/Vapi priority"],
      zh: ["大幅缩短清关时间", "避免法规罚款", "深厚的法律专业知识", "上海/瓦皮优先处理"]
    }
  },
  {
    id: "warehousing",
    title: { en: "Warehousing & Distribution", zh: "仓储与配送" },
    icon: "🏢",
    includes: {
      en: ["Strategic Hub Storage", "Inventory Management (WMS)", "Order Fulfillment", "Reverse Logistics"],
      zh: ["战略枢纽存储", "库存管理 (WMS)", "订单履行", "逆向物流"]
    },
    benefits: {
      en: ["Stock visibility", "Safe hazardous storage", "Fast last-mile delivery", "Reduced storage costs"],
      zh: ["库存实时可见", "安全的危险品存放", "快速末端配送", "降低仓储成本"]
    }
  },
  {
    id: "scm",
    title: { en: "Supply Chain Management", zh: "供应链管理" },
    icon: "📊",
    includes: {
      en: ["Vendor Coordination", "Purchase Order Management", "Supply Chain Auditing", "Digital Orchestration"],
      zh: ["供应商协调", "采购订单管理", "供应链审计", "数字化编排"]
    },
    benefits: {
      en: ["Total transparency", "Risk mitigation", "Cost optimization", "Scalable infrastructure"],
      zh: ["全面透明度", "风险缓解", "成本优化", "可扩展的基础设施"]
    }
  }
];

export const PROCESS_STEPS = [
  {
    title: { en: "Inquiry & AI Analysis", zh: "咨询与 AI 分析" },
    desc: { en: "Instant requirement analysis through our AI platform.", zh: "通过我们的 AI 平台进行即时需求分析。" },
    icon: "🔍"
  },
  {
    title: { en: "Logistics Architecture", zh: "物流方案设计" },
    desc: { en: "Customized routing and mode selection for your cargo.", zh: "为您的货物定制航线和运输模式。" },
    icon: "📐"
  },
  {
    title: { en: "Compliance Check", zh: "合规性审查" },
    desc: { en: "Verifying documentation and regulatory alignment.", zh: "验证单证和监管一致性。" },
    icon: "⚖️"
  },
  {
    title: { en: "Shipment Execution", zh: "运输执行" },
    desc: { en: "Professional handling from pickup to port.", zh: "从提货到港口的专业处理。" },
    icon: "🚢"
  },
  {
    title: { en: "Customs & Last Mile", zh: "报关与末端配送" },
    desc: { en: "Seamless border crossing and final delivery.", zh: "无缝跨境和最终交付。" },
    icon: "🏠"
  },
  {
    title: { en: "Post-Shipment Support", zh: "售后支持" },
    desc: { en: "Data reporting and supply chain optimization.", zh: "数据报告和供应链优化。" },
    icon: "📈"
  }
];

export const TECH_ADVANTAGES = [
  {
    title: { en: "Real-time Tracking", zh: "实时追踪" },
    desc: { en: "GPS-enabled visibility for every shipment milestone.", zh: "每个运输节点均具备 GPS 可见性。" },
    icon: "📡"
  },
  {
    title: { en: "AI-Assisted Routing", zh: "AI 辅助路由" },
    desc: { en: "Predictive analytics to avoid port congestion.", zh: "预测性分析，规避港口拥堵。" },
    icon: "🧠"
  },
  {
    title: { en: "Secure Digital Vault", zh: "安全数字仓库" },
    desc: { en: "Encrypted handling of sensitive trade documents.", zh: "敏感贸易单证的加密处理。" },
    icon: "🔐"
  }
];

export const WHY_US = [
  {
    title: { en: "Reliable & Timely Deliveries", zh: "可靠及时的交付" },
    desc: { en: "Optimized route planning ensuring cargo reaches on schedule every time.", zh: "优化的路线规划，确保货物每次都按时到达。" },
    icon: "⏱️"
  },
  {
    title: { en: "Technology-Driven Solutions", zh: "技术驱动型解决方案" },
    desc: { en: "AI-optimized documentation and visibility for real-time orchestration.", zh: "AI 优化的单证处理和实时协调的透明度。" },
    icon: "🤖"
  },
  {
    title: { en: "Cost-Effective & Scalable", zh: "极具成本效益且可扩展" },
    desc: { en: "Flexible logistics models designed to grow with your business needs.", zh: "灵活的物流模式，旨在随您的业务需求而增长。" },
    icon: "📈"
  },
  {
    title: { en: "Strong Global Network", zh: "强大的全球网络" },
    desc: { en: "Direct lines and partnerships in major trade ports worldwide.", zh: "在全球主要贸易港口拥有直航航线和合作伙伴关系。" },
    icon: "🌐"
  },
  {
    title: { en: "Customer-Centric Approach", zh: "以客户为中心的方法" },
    desc: { en: "Dedicated trade consultants for tailored supply chain solutions.", zh: "专业的贸易顾问，提供定制的供应链解决方案。" },
    icon: "👤"
  }
];

export const INDUSTRIES = [
  { id: 1, name: { en: "E-commerce & Retail", zh: "电子商务与零售" }, icon: "🛒", type: "ecommerce" },
  { id: 2, name: { en: "Manufacturing & Industrial", zh: "制造业与工业" }, icon: "⚙️", type: "manufacturing" },
  { id: 3, name: { en: "Food & Beverage", zh: "食品与饮料" }, icon: "🍎", type: "fnb" },
  { id: 4, name: { en: "Pharmaceuticals & Healthcare", zh: "制药与医疗保健" }, icon: "💊", type: "pharma" },
  { id: 5, name: { en: "Automotive & Aerospace", zh: "汽车与航空航天" }, icon: "✈️", type: "auto" },
  { id: 6, name: { en: "Precious Metals", zh: "贵金属" }, icon: "💎", type: "metals" }
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    location: "Mumbai, India",
    text: {
      en: "Arham Exim transformed our China import cycle. Their customs expertise is unmatched.",
      zh: "Arham Exim 彻底改变了我们的中国进口周期。他们的报关专业知识是无与伦比的。"
    }
  },
  {
    name: "Li Wei",
    location: "Shanghai, China",
    text: {
      en: "The AI platform makes logistics transparent and fast. Best partner for the corridor.",
      zh: "AI 平台让物流变得透明且高效。该贸易通道的最佳合作伙伴。"
    }
  },
  {
    name: "Sarah Thompson",
    location: "Dubai, UAE",
    text: {
      en: "Enterprise reliability meets tech-first approach. Highly recommended.",
      zh: "企业级的可靠性与技术优先的方法相结合。强烈推荐。"
    }
  }
];

export const INDIA_BRANCHES: Branch[] = [
  {
    name: { en: "Vapi HQ", zh: "瓦皮总部" },
    address: { en: "276, ‘B’ Wing, Fortune Landmark, GIDC, Vapi Dist – Valsad, Gujarat", zh: "古吉拉特邦瓦尔萨德区 GIDC Fortune Landmark B 翼 276 号" },
    phone: "+91 260 2400000"
  }
];

export const ABROAD_BRANCHES: Branch[] = [
  {
    name: { en: "Shanghai Office", zh: "上海办事处" },
    address: { en: "Level 15, Global Trade Center, Shanghai", zh: "上海全球贸易中心15层" },
    phone: "+86 21 0000 0000"
  },
  {
    name: { en: "Guangzhou Hub", zh: "广州中心" },
    address: { en: "No. 88 Logistics Park, Guangzhou", zh: "广州物流园区88号" },
    phone: "+86 20 0000 0000"
  }
];

export const LOGISTICS_PARTNERS = [
  { name: "FedEx", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/FedEx_Corporation_-_Logo.svg/1280px-FedEx_Corporation_-_Logo.svg.png" },
  { name: "DHL", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/DHL_Logo.svg/1280px-DHL_Logo.svg.png" },
  { name: "UPS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/United_Parcel_Service_logo_2014.svg/1280px-United_Parcel_Service_logo_2014.svg.png" },
  { name: "EMS", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/EMS_logo.svg/1280px-EMS_logo.svg.png" }
];

export const SERVICES: Service[] = [
  {
    id: "freight",
    title: { en: "Freight Forwarding", zh: "国际货运" },
    description: {
      en: "Multi-modal air and sea freight solutions connecting major global trade lanes.",
      zh: "连接主要全球贸易航线的多式联运空运和海运解决方案。"
    },
    icon: "🚢"
  },
  {
    id: "scm",
    title: { en: "Supply Chain Management", zh: "供应链管理" },
    description: {
      en: "End-to-end orchestration of your supply chain for maximum visibility and efficiency.",
      zh: "端到端的供应链编排，实现最大程度的透明度和效率。"
    },
    icon: "📊"
  },
  {
    id: "warehousing",
    title: { en: "Warehousing & Distribution", zh: "仓储与配送" },
    description: {
      en: "Strategic warehousing solutions with real-time inventory control and distribution.",
      zh: "具有实时库存控制和配送功能的战略性仓储解决方案。"
    },
    icon: "🏢"
  },
  {
    id: "customs",
    title: { en: "Customs Clearance", zh: "报关清关" },
    description: {
      en: "Authorized customs brokerage ensuring seamless cross-border compliance.",
      zh: "授权报关服务，确保无缝的跨境合规。"
    },
    icon: "📜"
  }
];

export const INITIAL_GALLERY: GalleryImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Automated Sorting Center", zh: "自动化分拣中心" },
    timestamp: Date.now()
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000",
    caption: { en: "Port Operations", zh: "港口运营" },
    timestamp: Date.now()
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Inland Distribution", zh: "内陆配送" },
    timestamp: Date.now()
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1473445733995-26b3f1a30733?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Global Air Freight Operations", zh: "全球空运业务" },
    timestamp: Date.now()
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Smart Warehousing Infrastructure", zh: "智能仓储基础设施" },
    timestamp: Date.now()
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Last Mile Distribution Network", zh: "末端配送网络" },
    timestamp: Date.now()
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Digital Trade Compliance Hub", zh: "数字贸易合规中心" },
    timestamp: Date.now()
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Cross-Border Trucking Fleet", zh: "跨境货运车队" },
    timestamp: Date.now()
  },
  {
    id: "9",
    url: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800",
    caption: { en: "High-Tech Manufacturing Support", zh: "高科技制造支持" },
    timestamp: Date.now()
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: { en: "Home", zh: "首页" }, path: "/" },
  { label: { en: "About Us", zh: "关于我们" }, path: "/about" },
  { label: { en: "Services", zh: "核心服务" }, path: "/services" },
  { label: { en: "Gallery", zh: "图库" }, path: "/gallery" },
  { label: { en: "Help Center", zh: "帮助中心" }, path: "/help" },
  { label: { en: "Contact Us", zh: "联系我们" }, path: "/contact" }
];

// Help Center Constants
export const HELP_CAPABILITIES = [
  {
    id: "customs",
    icon: "📜",
    title: { en: "Customs Guidance", zh: "报关指导" },
    desc: { en: "Get instant help with HS codes, duty rates, and required documentation.", zh: "获取 HS 编码、关税税率和所需单证的即时帮助。" },
    prompt: "I need help understanding customs documentation for India-China trade."
  },
  {
    id: "quote",
    icon: "💰",
    title: { en: "Quote Assistance", zh: "报价协助" },
    desc: { en: "Calculate estimated freight costs and optimize your logistics budget.", zh: "计算预估运费并优化您的物流预算。" },
    prompt: "Can you help me get a shipping quote for 500kg from Shanghai to Mumbai?"
  },
  {
    id: "route",
    icon: "🗺️",
    title: { en: "Route Optimization", zh: "航线优化" },
    desc: { en: "AI-driven analysis to find the fastest and most cost-effective routes.", zh: "AI 驱动的分析，寻找最快且最具成本效益的航线。" },
    prompt: "What is the most efficient route for urgent cargo from Shenzhen to Delhi?"
  }
];

export const HELP_STEPS = [
  {
    title: { en: "Select a Topic", zh: "选择主题" },
    desc: { en: "Choose the area of logistics where you need immediate expert support.", zh: "选择您需要即时专家支持的物流领域。" }
  },
  {
    title: { en: "Consult Arham AI", zh: "咨询 Arham AI" },
    desc: { en: "Ask specific questions about documentation, routes, or rates.", zh: "就单证、航线或费率提出具体问题。" }
  },
  {
    title: { en: "Optimize & Move", zh: "优化与运输" },
    desc: { en: "Implement AI suggestions to streamline your global supply chain.", zh: "应用 AI 建议以精简您的全球供应链。" }
  }
];
