/* ==========================================================================
   Structured Portfolio Data (Source: Munna Proatflio.pdf)
   ========================================================================== */

(function (global) {
  "use strict";

  const WORK_FILES_URL =
    "https://docs.google.com/spreadsheets/d/1js923L5smruOA6VZOg5CBcHquyRivgZrvH7kAh9pO6Y/edit?gid=699683457#gid=699683457";

  const services = [
    {
      id: "google-ads",
      title: "Google Ads",
      category: "paid-ads",
      icon: "search",
      description:
        "Create and manage targeted Google Ads campaigns to attract high-intent customers, generate qualified leads, and increase sales while maximizing advertising ROI."
    },
    {
      id: "meta-ads",
      title: "Meta Ads",
      category: "paid-ads",
      icon: "layers",
      description:
        "Build and optimize Facebook and Instagram advertising campaigns to reach potential customers, increase brand awareness, generate leads, and drive conversions."
    },
    {
      id: "tiktok-ads",
      title: "TikTok Ads",
      category: "paid-ads",
      icon: "video",
      description:
        "Develop engaging TikTok advertising campaigns to connect with relevant audiences, increase brand visibility, and drive customer engagement and conversions."
    },
    {
      id: "linkedin-ads",
      title: "LinkedIn Ads",
      category: "paid-ads",
      icon: "briefcase",
      description:
        "Reach professional audiences and business decision-makers through targeted LinkedIn campaigns designed to generate B2B leads and build brand authority."
    },
    {
      id: "pinterest-ads",
      title: "Pinterest Ads",
      category: "paid-ads",
      icon: "bookmark",
      description:
        "Promote products and services through visually engaging Pinterest campaigns to reach people actively discovering ideas, exploring products, and planning purchases."
    },
    {
      id: "chatgpt-ads",
      title: "ChatGPT Ads",
      category: "paid-ads",
      icon: "sparkles",
      description:
        "Explore emerging AI advertising opportunities to connect brands with relevant audiences and develop innovative approaches to customer acquisition."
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

  const pricingGigs = [
    {
      id: "gig-google-ads",
      gigLabel: "Gig 01",
      title: "Google Ads",
      icon: "search",
      tiers: [
        {
          tier: "Basic",
          name: "Google Ads Setup",
          price: "$40",
          delivery: "5 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "Target Audience Research",
            "Keyword Research",
            "Ad Copy Creation",
            "1 Responsive Search Ad",
            "1 Search/P.Max/Demand Gen Campaign Setup",
            "Basic Campaign Settings & Optimization",
            "Campaign Setup & Performance Report",
            "5 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "Google Ads Management",
          price: "$100",
          delivery: "7 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "Target Audience Research",
            "Keyword Research",
            "Ad Copy Creation",
            "Up to 2 Responsive Search Ads",
            "1 Search/P.Max/Demand Gen Campaign Setup",
            "Campaign Structure Optimization",
            "Bid Strategy & Budget Review",
            "Search Terms & Negative Keywords Review",
            "Campaign Optimization & Monitoring",
            "Campaign Performance Report",
            "3 Revision Rounds",
            "7 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 8 days of campaign monitoring and optimization support.",
          totalServicePeriod: "15 Days"
        },
        {
          tier: "Premium",
          name: "Advanced Google Ads Management",
          price: "$200",
          delivery: "15 Days Delivery",
          revisions: "5 Revision Rounds",
          featured: false,
          features: [
            "Detailed Target Audience Research",
            "Advanced Keyword Research",
            "Ad Copy Creation",
            "Up to 4 Responsive Search Ads",
            "Up to 2 Search/P.Max/Demand Gen Campaign Setup",
            "Campaign Structure Optimization",
            "Bid Strategy & Budget Review",
            "Search Terms & Negative Keywords Optimization",
            "Campaign Optimization & Monitoring",
            "Performance Analysis",
            "Detailed Campaign Performance Report",
            "5 Revision Rounds",
            "15 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 15 days of campaign monitoring and optimization support.",
          totalServicePeriod: "30 Days"
        }
      ]
    },
    {
      id: "gig-meta-ads",
      gigLabel: "Gig 02",
      title: "Meta Ads",
      icon: "layers",
      tiers: [
        {
          tier: "Basic",
          name: "Meta Ads Setup",
          price: "$40",
          delivery: "5 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "Target Audience Research",
            "Ad Copy Creation",
            "1 Ad Setup Using Client-Provided Image or Video",
            "1 Meta Ads Campaign Setup",
            "Basic Campaign Settings & Optimization",
            "Campaign Setup & Initial Performance Report",
            "5 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "Meta Ads Management",
          price: "$100",
          delivery: "7 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "Target Audience Research",
            "Ad Copy Creation",
            "Up to 2 Ads Using Client-Provided Images or Videos",
            "1 Meta Ads Campaign Setup",
            "Audience & Placement Optimization",
            "Budget & Bidding Review",
            "Campaign Optimization & Monitoring",
            "Ad Performance Analysis",
            "Campaign Performance Report",
            "3 Revision Rounds",
            "7 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 8 days of campaign monitoring and optimization support.",
          totalServicePeriod: "15 Days"
        },
        {
          tier: "Premium",
          name: "Advanced Meta Ads Management",
          price: "$200",
          delivery: "15 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: false,
          features: [
            "Detailed Target Audience Research",
            "Ad Copy Creation",
            "Up to 4 Ads Using Client-Provided Images or Videos",
            "Up to 2 Meta Ads Campaigns",
            "Audience & Placement Analysis",
            "Retargeting Audience Review (If Applicable)",
            "Budget & Bidding Strategy Review",
            "Campaign Optimization & Monitoring",
            "Performance Analysis",
            "Detailed Campaign Performance Report",
            "3 Revision Rounds",
            "15 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 15 days of campaign monitoring and optimization support.",
          totalServicePeriod: "30 Days"
        }
      ]
    },
    {
      id: "gig-tiktok-ads",
      gigLabel: "Gig 03",
      title: "TikTok Ads",
      icon: "video",
      tiers: [
        {
          tier: "Basic",
          name: "TikTok Ads Setup",
          price: "$40",
          delivery: "5 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "Target Audience Research",
            "Ad Copy Creation",
            "1 Ad Setup Using Client-Provided Video",
            "1 TikTok Ads Campaign Setup",
            "Basic Campaign Settings & Optimization",
            "Campaign Setup & Initial Performance Report",
            "5 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "TikTok Ads Management",
          price: "$100",
          delivery: "7 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "Target Audience Research",
            "Ad Copy Creation",
            "Up to 2 Ads Using Client-Provided Videos",
            "1 TikTok Ads Campaign Setup",
            "TikTok Pixel Verification",
            "Audience & Placement Optimization",
            "Budget Review",
            "Campaign Optimization & Monitoring",
            "Campaign Performance Report",
            "3 Revision Rounds",
            "7 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 8 days of campaign monitoring and optimization support.",
          totalServicePeriod: "15 Days"
        },
        {
          tier: "Premium",
          name: "Advanced TikTok Ads Management",
          price: "$200",
          delivery: "15 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: false,
          features: [
            "Detailed Target Audience Research",
            "Ad Copy Creation",
            "Up to 4 Ads Using Client-Provided Videos",
            "Up to 2 TikTok Ads Campaigns",
            "TikTok Pixel & Event Tracking Review",
            "Audience & Retargeting Analysis (If Applicable)",
            "Budget & Bidding Strategy Review",
            "Campaign Optimization & Monitoring",
            "Performance Analysis",
            "Detailed Campaign Performance Report",
            "3 Revision Rounds",
            "15 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 15 days of campaign monitoring and optimization support.",
          totalServicePeriod: "30 Days"
        }
      ]
    },
    {
      id: "gig-tracking-analytics",
      gigLabel: "Gig 04",
      title: "Tracking & Analytics",
      icon: "code",
      tiers: [
        {
          tier: "Basic",
          name: "GA4 & GTM Setup",
          price: "$40",
          delivery: "3 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "Google Tag Manager Installation",
            "GA4 Property Configuration",
            "GA4 & GTM Integration",
            "Basic Pageview Tracking",
            "Tag Assistant Verification",
            "GA4 Realtime Testing",
            "Basic Tracking Report",
            "3 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "Conversion Tracking Setup",
          price: "$100",
          delivery: "5 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "GA4 & GTM Configuration",
            "Up to 5 GA4 Tracking Events",
            "Form Submission Tracking (If Applicable)",
            "Button Click Tracking (If Applicable)",
            "Google Ads Conversion Tracking Setup",
            "Event Testing & Debugging",
            "Conversion Tracking Report",
            "3 Revision Rounds",
            "5 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 5 days of support for tracking verification and minor adjustments.",
          totalServicePeriod: "10 Days"
        },
        {
          tier: "Premium",
          name: "Advanced & E-commerce Tracking",
          price: "$200",
          delivery: "15 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: false,
          features: [
            "Advanced GTM Configuration",
            "GA4 Configuration & Integration",
            "Up to 10 Tracking Events",
            "E-commerce Data Layer Review (If Applicable)",
            "E-commerce Event Tracking",
            "View Item Tracking",
            "Add to Cart Tracking",
            "Begin Checkout Tracking",
            "Purchase Tracking",
            "Google Ads Conversion Tracking",
            "Cross-Domain Tracking (If Applicable)",
            "Complete Event Testing & Debugging",
            "Tracking Documentation & Report",
            "3 Revision Rounds",
            "15 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 15 days of support for tracking verification and minor adjustments.",
          totalServicePeriod: "30 Days"
        }
      ]
    },
    {
      id: "gig-gmc",
      gigLabel: "Gig 05",
      title: "Google Merchant Center",
      icon: "shopping",
      tiers: [
        {
          tier: "Basic",
          name: "Google Merchant Center Setup",
          price: "$30",
          delivery: "3 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "Merchant Center Account Review",
            "Basic Account Configuration",
            "Website Verification & Claiming (If Applicable)",
            "Shipping & Tax Settings Review",
            "Product Feed Source Review",
            "Basic Product Diagnostics",
            "3 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "Product Feed Optimization",
          price: "$60",
          delivery: "5 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "Merchant Center Setup or Configuration",
            "Product Feed Source Review",
            "Up to 30 Products Optimization",
            "Product Title Optimization",
            "Product Description Optimization",
            "Product Category & Attribute Optimization",
            "Product Data Quality Review",
            "Feed Error Review",
            "Final Optimization Report",
            "3 Revision Rounds",
            "5 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Premium",
          name: "Google Merchant Center Optimization",
          price: "$120",
          delivery: "10 Days Delivery",
          revisions: "3 Revision Rounds",
          featured: false,
          features: [
            "Complete Merchant Center Account Review",
            "Product Feed Source Review",
            "Up to 100 Products Optimization",
            "Product Title & Description Optimization",
            "Product Feed Optimization",
            "Product Category & Attribute Optimization",
            "Product Attribute & Data Quality Review",
            "Product Disapproval Diagnosis",
            "Feed Errors & Diagnostics Review",
            "Product Policy Diagnostics",
            "Performance Review (If Data Available)",
            "Final Optimization Report",
            "3 Revision Rounds",
            "10 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        }
      ]
    },
    {
      id: "gig-campaign-audit",
      gigLabel: "Gig 06",
      title: "Campaign Audit & Optimization",
      icon: "sliders",
      tiers: [
        {
          tier: "Basic",
          name: "Basic Campaign Audit",
          price: "$40",
          delivery: "3 Days Delivery",
          revisions: null,
          featured: false,
          features: [
            "1 Ad Platform (Google Ads or Meta Ads)",
            "1 Campaign Review",
            "Keyword & Audience Review",
            "Basic Performance Analysis",
            "Budget & Bidding Review",
            "3–5 Actionable Recommendations",
            "Audit Summary Report",
            "3 Days Delivery"
          ],
          additionalSupport: null,
          totalServicePeriod: null
        },
        {
          tier: "Standard",
          name: "Advanced Campaign Audit",
          price: "$100",
          delivery: "5 Days Delivery",
          revisions: "2 Revision Rounds",
          featured: true,
          badge: "Recommended",
          features: [
            "1 Ad Platform (Google Ads or Meta Ads)",
            "Up to 5 Campaign Reviews",
            "Campaign Structure Analysis",
            "Audience & Targeting Analysis",
            "Budget & Bidding Analysis",
            "Conversion Tracking Assessment",
            "Performance & Wasted-Spend Analysis",
            "Optimization Recommendations",
            "Detailed Audit Report",
            "2 Revision Rounds",
            "5 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 5 days of support for audit clarification and optimization guidance.",
          totalServicePeriod: "10 Days"
        },
        {
          tier: "Premium",
          name: "Complete Marketing Audit",
          price: "$200",
          delivery: "10 Days Delivery",
          revisions: "2 Revision Rounds",
          featured: false,
          features: [
            "Up to 2 Ad Platforms (Google Ads & Meta Ads)",
            "Up to 10 Campaign Reviews",
            "Campaign Structure Analysis",
            "Audience & Targeting Analysis",
            "Budget & Bidding Analysis",
            "Conversion Tracking Assessment",
            "Performance & Wasted-Spend Analysis",
            "Landing Page & Funnel Recommendations",
            "Cross-Platform Performance Analysis",
            "Priority Optimization Roadmap",
            "Comprehensive Audit Report",
            "2 Revision Rounds",
            "10 Days Delivery"
          ],
          additionalSupport:
            "After delivery, I'll provide an additional 20 days of support for audit clarification and optimization guidance.",
          totalServicePeriod: "30 Days"
        }
      ]
    }
  ];

  const portfolioCategories = [
    "All",
    "Google Ads",
    "Meta Ads",
    "TikTok Ads",
    "LinkedIn Ads",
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
      category: "TikTok Ads",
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
      category: "LinkedIn Ads",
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
        "Architected a scalable GTM container tracking scroll depth, CTA clicks, Calendly bookings, and ecommerce.",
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
    WORK_FILES_URL,
    services,
    pricingGigs,
    portfolioCategories,
    portfolioItems,
    testimonials,
    blogPosts
  };
})(window);
