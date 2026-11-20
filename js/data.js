/* ==========================================================================
   Structured Portfolio Data (Source: Portfolio Website Info.pdf)
   ========================================================================== */

(function (global) {
  "use strict";

  const DRIVE_PORTFOLIO_URL =
    "https://drive.google.com/drive/u/0/folders/1T51NvtheHHP0vETK05ilcaKi6OtpV-aa";

  const heroSlides = [
    {
      label: "Paid Media Scaling",
      title: "High-Intent Paid Ads Across Google, Meta, TikTok & LinkedIn",
      description:
        "Full-funnel campaign architecture designed to lower CPA, capture qualified leads, and maximize ROAS."
    },
    {
      label: "Tracking & Attribution",
      title: "Bulletproof GA4, GTM & Server-Side Conversion Tracking",
      description:
        "Eliminate data blind spots with accurate browser + server tracking, Meta Conversions API, and enhanced ecommerce."
    },
    {
      label: "CRO & Optimization",
      title: "Continuous Campaign Audits & Profitable Growth",
      description:
        "Data-backed bid adjustments, audience refinement, and landing page CRO to scale revenue sustainably."
    }
  ];

  const services = [
    {
      id: "google-ads",
      title: "Google Ads",
      category: "paid-ads",
      icon: "search",
      description:
        "Drive quality traffic, generate qualified leads, and increase conversions through performance-focused Google Ads campaigns."
    },
    {
      id: "meta-ads",
      title: "Meta Ads",
      category: "paid-ads",
      icon: "layers",
      description:
        "Drive targeted traffic, boost brand awareness, generate quality leads, and increase sales with data-driven Meta Ads campaigns."
    },
    {
      id: "tiktok-ads",
      title: "TikTok Ads",
      category: "paid-ads",
      icon: "video",
      description:
        "Grow your brand, reach targeted audiences, boost engagement, and drive conversions with strategic TikTok Ads campaigns."
    },
    {
      id: "linkedin-ads",
      title: "LinkedIn",
      category: "paid-ads",
      icon: "briefcase",
      description:
        "Grow your brand, reach targeted audiences, boost engagement, and drive conversions with strategic LinkedIn Ads campaigns."
    },
    {
      id: "pinterest-ads",
      title: "Pinterest",
      category: "paid-ads",
      icon: "bookmark",
      description:
        "Grow your brand, reach targeted audiences, boost engagement, and drive conversions with strategic Pinterest Ads campaigns."
    },
    {
      id: "chatgpt-ads",
      title: "ChatGPT Ads",
      category: "paid-ads",
      icon: "sparkles",
      description:
        "Grow your brand, reach targeted audiences, boost engagement, and drive conversions with strategic ChatGPT Ads campaigns."
    },
    {
      id: "gtm",
      title: "Google Tag Manager",
      category: "tracking",
      icon: "code",
      description:
        "Track website activities, manage marketing tags, and measure conversions accurately with Google Tag Manager for better data-driven decisions."
    },
    {
      id: "ga4",
      title: "Google Analytics",
      category: "tracking",
      icon: "chart",
      description:
        "Track website traffic, analyze user behavior, measure conversions, and gain actionable insights with Google Analytics for smarter decisions."
    },
    {
      id: "campaign-audit",
      title: "Campaign Audit and Optimization",
      category: "paid-ads",
      icon: "sliders",
      description:
        "Audit and optimize campaigns to improve performance, reduce wasted spend, increase conversions, and maximize your advertising ROI."
    },
    {
      id: "conversion-tracking",
      title: "Conversion Tracking",
      category: "tracking",
      icon: "target",
      description:
        "Track conversions across Google, Meta, TikTok, LinkedIn, ChatGPT Ads & Pinterest to measure campaign performance, understand results, and improve ROI."
    },
    {
      id: "google-merchant-center",
      title: "Google Merchant Center",
      category: "tracking",
      icon: "shopping",
      description:
        "Set up, verify, and optimize product feeds in Google Merchant Center to resolve disapprovals and power high-converting Google Shopping campaigns."
    }
  ];

  const pricingPlans = [
    {
      id: "tracking-setup",
      name: "Tracking & Analytics Setup",
      price: "$150",
      period: "one-time",
      featured: false,
      description:
        "Complete, accurate conversion tracking foundation for websites and ecommerce stores.",
      features: [
        "Google Tag Manager (GTM) & GA4 setup",
        "Pixel & Server-Side Conversions API",
        "Form, Lead & Ecommerce purchase events",
        "Cross-platform verification & QA report"
      ]
    },
    {
      id: "growth-ads",
      name: "Growth Paid Ads Management",
      price: "$450",
      period: "/ month",
      featured: true,
      badge: "Most Popular",
      description:
        "End-to-end paid media management focused on qualified leads, ROAS, and profitable scaling.",
      features: [
        "Google Ads & Meta Ads campaign management",
        "Audience research, ad copy & creative testing",
        "Conversion tracking & attribution monitoring",
        "Bi-weekly performance reports & optimization"
      ]
    },
    {
      id: "full-funnel",
      name: "Full-Funnel Scale & Audit",
      price: "Custom",
      period: "tailored quote",
      featured: false,
      description:
        "Multi-channel growth strategy for brands scaling across Paid Ads, Merchant Center & CRM.",
      features: [
        "Multi-platform Ads (Google, Meta, TikTok, LinkedIn)",
        "Google Merchant Center & Shopping feed optimization",
        "Deep campaign audit & wasted-spend elimination",
        "CRO recommendations & CRM funnel alignment"
      ]
    }
  ];

  const portfolioCategories = [
    "All",
    "Google Ads",
    "Meta Ads",
    "Tiktok Ads",
    "Linkedin Ads",
    "Pinterest Ads",
    "ChatGPT Ads",
    "Browser & Server Tracking",
    "Pixel and Conversions API",
    "Google Tag Manager (GTM)",
    "Google Analytics 4 (GA4)",
    "Google Merchant Center"
  ];

  const portfolioItems = [
    {
      id: "p-google-ads",
      category: "Google Ads",
      title: "B2B Lead Generation Search & PMax Restructuring",
      metric: "3.8x ROAS",
      summary:
        "Rebuilt Search and Performance Max campaigns with exact-match intent clusters and offline conversion imports.",
      challenge:
        "High cost-per-lead due to broad-match budget bleed and unverified form submissions.",
      strategy:
        "Segmented high-intent commercial keywords, added negative keyword lists, and aligned bidding to qualified leads.",
      results:
        "Reduced CPA by 38% while increasing qualified monthly sales pipeline by 2.4x."
    },
    {
      id: "p-meta-ads",
      category: "Meta Ads",
      title: "Ecommerce Scaling with Advantage+ & CAPI",
      metric: "+142% Sales",
      summary:
        "Scaled D2C apparel sales using structured creative testing and deduplicated Meta Conversions API events.",
      challenge:
        "iOS privacy updates caused under-reported purchases and unstable ad set learning.",
      strategy:
        "Paired browser Pixel with Server-Side CAPI, launched UGC hook variations, and consolidated prospecting ad sets.",
      results:
        "Achieved 9.2/10 Event Match Quality and scaled monthly revenue by 142% at target ROAS."
    },
    {
      id: "p-tiktok-ads",
      category: "Tiktok Ads",
      title: "Short-Form Video Acquisition Funnel",
      metric: "-44% CPA",
      summary:
        "Launched Spark Ads and conversion-focused TikTok campaigns targeting high-engagement buyer segments.",
      challenge:
        "Strong video views but low landing page conversion rate on cold traffic.",
      strategy:
        "Tested 3-second native hooks, implemented TikTok Events API, and retargeted 50%+ video viewers.",
      results:
        "Cut cost per acquisition by 44% within 30 days."
    },
    {
      id: "p-linkedin-ads",
      category: "Linkedin Ads",
      title: "Decision-Maker ABM Lead Gen Campaign",
      metric: "4.1% CTR",
      summary:
        "Targeted C-suite and VP-level buyers with Lead Gen Forms and thought-leadership sponsored content.",
      challenge:
        "High CPCs on LinkedIn required strict audience filtering to protect ROI.",
      strategy:
        "Built job-title + company-size ABM lists and deployed frictionless native Lead Gen Forms.",
      results:
        "Generated 65+ enterprise demo requests with 4.1% average CTR."
    },
    {
      id: "p-pinterest-ads",
      category: "Pinterest Ads",
      title: "Visual Discovery Shopping Campaign",
      metric: "3.4x ROAS",
      summary:
        "Captured high-intent home & lifestyle shoppers using catalog sales pins and seasonal keyword targeting.",
      challenge:
        "Needed a lower-CPC visual channel to complement Meta and Google Shopping.",
      strategy:
        "Connected verified product catalog, optimized pin titles for search intent, and set up Pinterest Tag.",
      results:
        "Delivered 3.4x ROAS with 31% lower CPC than primary social channels."
    },
    {
      id: "p-chatgpt-ads",
      category: "ChatGPT Ads",
      title: "Conversational AI Discovery & Intent Placement",
      metric: "+58% Assisted Leads",
      summary:
        "Structured high-relevance conversational ad messaging and attribution tracking for AI-assisted discovery.",
      challenge:
        "Measuring early-funnel assisted conversions from emerging AI ad placements.",
      strategy:
        "Configured UTM taxonomy, GA4 custom channel grouping, and direct-response landing pages.",
      results:
        "Tracked a 58% lift in assisted high-intent inquiries."
    },
    {
      id: "p-server-tracking",
      category: "Browser & Server Tracking",
      title: "First-Party Server-Side Tagging Architecture",
      metric: "99.2% Accuracy",
      summary:
        "Deployed server-side GTM container on a custom subdomain to recover ad-blocker and ITP signal loss.",
      challenge:
        "Client-side scripts were missing 22% of checkout and lead events.",
      strategy:
        "Migrated GA4, Google Ads, and Meta tags to server-side GTM with strict event deduplication.",
      results:
        "Recovered lost conversion signals to 99.2% parity with backend CRM orders."
    },
    {
      id: "p-pixel-capi",
      category: "Pixel and Conversions API",
      title: "Multi-Platform Pixel & CAPI Deduplication",
      metric: "9.4/10 EMQ",
      summary:
        "Implemented hashed customer parameters and event_id deduplication across Meta, TikTok, and Pinterest.",
      challenge:
        "Duplicate purchase events were inflating reported ROAS in ad managers.",
      strategy:
        "Standardized dataLayer push events and synchronized browser + server event_id keys.",
      results:
        "Eliminated double-counting and lifted Meta Event Match Quality to 9.4/10."
    },
    {
      id: "p-gtm",
      category: "Google Tag Manager (GTM)",
      title: "Clean DataLayer & Multi-Step Form Tracking",
      metric: "100% Event QA",
      summary:
        "Architected a scalable GTM container tracking scroll depth, CTA clicks,Calendly bookings, and ecommerce.",
      challenge:
        "Legacy hardcoded scripts slowed page speed and broke on form updates.",
      strategy:
        "Consolidated 14 scripts into a single structured GTM workspace with Consent Mode v2.",
      results:
        "Improved page load speed and achieved 100% verified event firing."
    },
    {
      id: "p-ga4",
      category: "Google Analytics 4 (GA4)",
      title: "GA4 Ecommerce Funnel & Attribution Dashboard",
      metric: "+27% Checkout CVR",
      summary:
        "Configured full ecommerce funnel reporting, custom audiences, and Looker Studio executive dashboards.",
      challenge:
        "Stakeholders lacked visibility into where users dropped off between cart and purchase.",
      strategy:
        "Built GA4 funnel exploration reports and identified mobile shipping-step friction.",
      results:
        "UX fixes informed by GA4 insights increased checkout completion by 27%."
    },
    {
      id: "p-gmc",
      category: "Google Merchant Center",
      title: "GMC Feed Recovery & Shopping Optimization",
      metric: "1,200+ SKUs Approved",
      summary:
        "Resolved Merchant Center account misrepresentation/disapprovals and optimized product feed attributes.",
      challenge:
        "Over 40% of catalog SKUs were disapproved, halting Google Shopping revenue.",
      strategy:
        "Fixed GTINs, structured shipping/return policies, and enriched product titles with search terms.",
      results:
        "Restored 1,200+ SKUs to active status and doubled Shopping impression share."
    }
  ];

  const testimonials = [
    {
      quote:
        "Maniruzzaman completely transformed our conversion tracking. Once GA4 and Server-Side CAPI were properly configured, our Google and Meta ROAS jumped within the first month.",
      author: "Tariqul Islam",
      role: "Ecommerce Founder",
      platform: "Meta Ads & Server Tracking"
    },
    {
      quote:
        "His audit immediately uncovered wasted spend in our Search campaigns. Within 6 weeks, our cost per qualified lead dropped by more than 35%.",
      author: "Sarah Jenkins",
      role: "Marketing Director",
      platform: "Google Ads & GTM"
    },
    {
      quote:
        "Rare combination of paid media strategy and deep technical tracking skills. From Google Merchant Center fixes to full Looker Studio reporting, he delivered on every milestone.",
      author: "Nadia Rahman",
      role: "Operations Lead",
      platform: "GA4 & Merchant Center"
    }
  ];

  const blogPosts = [
    {
      id: "blog-server-tracking",
      category: "Tracking & Analytics",
      readTime: "4 min read",
      title: "Why Browser-Only Tracking Is Costing You Ad Performance in 2026",
      excerpt:
        "Learn how ad blockers and browser privacy limits drop conversion signals — and how Server-Side GTM + CAPI restores attribution accuracy.",
      content: [
        "Modern ad platforms rely on high-quality conversion signals to optimize bidding algorithms. When browser-only pixels lose 15–30% of events due to ITP and ad blockers, your campaigns under-report results and optimize on incomplete data.",
        "By implementing a first-party Server-Side Google Tag Manager container alongside Meta Conversions API and Google Enhanced Conversions, you send clean, deduplicated events directly from your server.",
        "The result: higher Event Match Quality scores, more accurate ROAS reporting, and smarter automated bidding."
      ]
    },
    {
      id: "blog-roas-audit",
      category: "Paid Ads Strategy",
      readTime: "5 min read",
      title: "5 Quick Wins from a Data-Driven Google Ads Account Audit",
      excerpt:
        "Before increasing your ad budget, eliminate wasted spend with search term sculpting, conversion action cleanup, and landing page alignment.",
      content: [
        "Most accounts don't have a traffic problem — they have a signal and structure problem. Auditing primary vs. secondary conversion actions in Google Ads is the fastest way to stop Smart Bidding from optimizing for low-value micro-actions.",
        "Next, review search term reports weekly, isolate top-converting SKUs or services into dedicated campaigns, and ensure your landing page headline matches the exact ad promise.",
        "Consistent, disciplined optimization compounds over time and protects your profit margins as you scale."
      ]
    },
    {
      id: "blog-gmc-gtm",
      category: "Ecommerce & CRO",
      readTime: "4 min read",
      title: "Connecting GA4 Funnels, Merchant Center Feeds & CRO for Scale",
      excerpt:
        "How combining product feed hygiene with GA4 checkout funnel analysis turns clicks into profitable ecommerce orders.",
      content: [
        "Driving traffic to an ecommerce store without clean Google Merchant Center data and GA4 funnel visibility is like flying blind.",
        "Start by enriching product titles with high-intent buyer attributes (brand, size, category, material) and resolving feed diagnostics. Then use GA4 funnel exploration to pinpoint exact drop-off steps between add_to_cart, begin_checkout, and purchase.",
        "When feed optimization meets friction-free checkout UX, both impression share and conversion rate climb together."
      ]
    }
  ];

  global.PortfolioData = {
    DRIVE_PORTFOLIO_URL,
    heroSlides,
    services,
    pricingPlans,
    portfolioCategories,
    portfolioItems,
    testimonials,
    blogPosts
  };
})(window);

