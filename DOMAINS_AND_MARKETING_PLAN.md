# Anukool Domain Acquisition & Marketing Suite Plan

## 🎯 Recommended Domains for Purchase

Based on the brand "Anukool (अनुकूल)" - Jaipur Artisanal Craft Kits by V K Enterprises:

### Primary Domains:
1. **anukool.com** - Primary commercial domain
2. **anukool.in** - India-specific domain (important for local market)
3. **anukool.store** - E-commerce focused domain
4. **ankool.com** - Shorter variant (if available)
5. **anukoolkits.com** - Product-focused domain

### Secondary/Supporting Domains:
6. **vkenterprises.com** - Parent company domain
7. **vkenterprises.in** - Parent company India domain
8. **jaipurcraftkits.com** - Descriptive domain
9. **blockprintkits.com** - Product category domain
10. **artisandiy.com** - Craft/DIY focused domain

### Geographic Variants (if expanding internationally):
11. **anukool.co.uk** - UK market
12. **anukool.ae** - UAE/GCC market
13. **anukool.ca** - Canada market
14. **anukool.com.au** - Australia market

## 📋 Current Configuration Analysis

### Existing Local Development Setup:
- Frontend: `http://127.0.0.1:5173` (Vite dev server)
- Backend API: `http://localhost:4000` (Node.js/Express)
- Configured in:
  - `vite.config.js`: `host: '127.0.0.1'`
  - `server/.env.example`: `FRONTEND_ORIGIN=http://localhost:5173`
  - `src/App.jsx`: `API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'`

### Required Changes for Production Domains:
When domains are acquired, update:
1. `server/.env`:
   - `FRONTEND_ORIGIN=https://www.anukool.com` (or chosen primary domain)
   - `NODE_ENV=production`
   - Update DATABASE_URL for production PostgreSQL
   - Replace Razorpay test keys with live keys

2. `vite.config.js`:
   - Update host/production URL settings
   - Configure base URL if not serving from root

3. Frontend environment variables:
   - Add `VITE_API_URL=https://api.anukool.com` or similar
   - Update any hardcoded API references

## 📢 Full Marketing Suite Deliverables

Based on the ANUKOOL_PLAN go-to-market strategy and fundraising documents:

### 1. Advertising Creatives (Ads)
#### Digital Ads:
- **Google Search Ads**: Targeting "craft kits", "DIY gifts", "Jaipur handicrafts", "block printing kits"
- **Facebook/Instagram Ads**: Visual ads showing craft process and finished products
- **Pinterest Ads**: DIY tutorial pins and craft inspiration
- **YouTube Ads**: Short videos showing kit unboxing and crafting process
- **Retargeting Ads**: For cart abandoners and website visitors

#### Ad Copy Templates:
```
Headline: Anukool Craft Kits - Jaipur Artisanal DIY
Description: Authentic block-printed craft kits from Jaipur. All-inclusive DIY experience with natural dyes & premium materials. Free shipping on orders above ₹999.
Display URL: anukool.com/Craft-Kits

Headline: Handmade Gifting Made Easy
Description: Create beautiful handmade gifts with our guided craft kits. Jaipur artisans' heritage in every box. ₹99 flat shipping below ₹999.
Display URL: anukool.com/Gift-Kits

Headline: Jaipur Block Printing at Home
Description: Learn traditional Rajasthani block printing with our guided kits. Includes wooden blocks, natural dyes, cotton fabric & instructions.
Display URL: anukool.com/Block-Printing
```

### 2. Marketing Collateral
#### Email Marketing Templates:
- Welcome series for new subscribers
- Cart abandonment emails
- Post-purchase follow-up & review requests
- Newsletter featuring artisan stories & new kits
- Seasonal/festival promotions (Diwali, Rakshabandhan, etc.)

#### Social Media Content:
- Instagram: Artisan spotlights, craft tutorials, user-generated content
- Facebook: Community building, live craft sessions, festival specials
- Pinterest: DIY project boards, gift guides, craft inspiration
- Twitter/X: Brand updates, craft tips, engagement with artisan community
- YouTube: Tutorial videos, maker interviews, craft process videos

#### Content Marketing:
- Blog: "The Art of Jaipur Block Printing", "DIY Gift Guides", "Artisan Stories"
- Lookbooks: Seasonal collection showcases
- Craft blogs: Step-by-step tutorials, tips & tricks
- Video series: "Meet the Maker", "Craft with Me", "From Block to Beauty"

### 3. Marketing Technology Stack
#### Analytics & Tracking:
- Google Analytics 4 (GA4) implementation
- Meta Pixel for Facebook/Instagram tracking
- Google Tag Manager for tag management
- Hotjar or similar for heatmaps/user behavior tracking
- Email marketing platform (Mailchimp, Klaviyo, or similar)

#### Marketing Automation:
- Welcome email sequences
- Abandoned cart recovery
- Post-purchase upsell/cross-sell
- Customer win-back campaigns
- Festival/seasonal automation

#### SEO Foundation:
- Technical SEO: Site speed, mobile optimization, schema markup
- On-page SEO: Keyword-optimized product descriptions, blog content
- Content SEO: Blog targeting long-tail craft/gift keywords
- Local SEO: Google My Business for Jaipur location (if applicable)
- Backlink strategy: Craft blogs, artisan features, gift guides

### 4. Campaign Structure (Q1-Q4 Rollout)
Based on ANUKOOL_PLAN go-to-market timeline:

**Q1: Launch Pilot**
- Soft launch to email list & social media followers
- Collect initial reviews & user-generated content
- Refine ad targeting based on early data
- Establish baseline metrics

**Q2: Expand SEO**
- Blog content creation targeting craft/gift keywords
- Build backlinks through artisan collaborations
- Optimize product pages for long-tail keywords
- Local SEO optimization

**Q3: Partner Outreach**
- Collaborate with craft influencers & bloggers
- Partner with complementary businesses (gift wrapping, packaging)
- Explore wholesale opportunities with boutiques
- Affiliate program launch

**Q4: Full Launch**
- Scale successful ad campaigns
- Holiday season push (Diwali, Christmas)
- Referral program launch
- Email list growth campaigns

### 5. Budget Allocation Guidelines (Percentage of Marketing Spend)
- Paid Advertising (Google/Meta): 40%
- Content Creation & Social Media: 25%
- Email Marketing & Automation: 15%
- Influencer/Partnership Programs: 10%
- SEO & Technical Optimization: 10%

## 📊 Success Metrics & KPIs

### Acquisition Metrics:
- Cost Per Acquisition (CPA)
- Return on Ad Spend (ROAS)
- Conversion Rate (Website Visitor → Customer)
- Click-Through Rate (CTR) on ads

### Engagement Metrics:
- Email Open Rate & Click Rate
- Social Media Engagement Rate
- Time on Site & Pages per Session
- Return Visitor Rate

### Revenue Metrics:
- Average Order Value (AOV)
- Customer Lifetime Value (LTV)
- Repeat Purchase Rate
- Revenue by Channel

### Brand Metrics:
- Brand Awareness Surveys
- Social Media Follower Growth
- User-Generated Content Volume
- Review Ratings & Sentiment

## 🚀 Immediate Next Steps

1. **Domain Acquisition**:
   - Check availability of recommended domains via registrar (GoDaddy, Namecheap, Google Domains)
   - Purchase primary domain (anukool.com/anukool.in) and key variants
   - Set up domain registrar account with V K Enterprises details

2. **Infrastructure Setup**:
   - Configure Cloudflare for DNS and CDN
   - Set up professional email (Google Workspace or Zoho Mail)
   - Configure production database and hosting

3. **Marketing Foundation**:
   - Set up Google Analytics 4 and Meta Pixel
   - Create email marketing account and initial templates
   - Design first batch of ad creatives (static images for testing)
   - Launch organic social media profiles

4. **Tracking Implementation**:
   - Install GA4 tracking code on all pages
   - Set up conversion tracking for purchases
   - Configure enhanced ecommerce tracking
   - Set up goal tracking for newsletter signups

## 💰 Estimated Investment

### Initial Setup (Month 1):
- Domain registration: ₹5,000-15,000/year (multiple domains)
- Email hosting: ₹300-800/user/month
- Marketing tools: ₹5,000-15,000/month (Mailchimp, Canva Pro, etc.)
- Initial ad testing budget: ₹50,000-100,000
- Creative design (if outsourced): ₹20,000-50,000

### Ongoing Monthly:
- Ad spend: ₹1,00,000-3,00,000+ (scaling based on ROAS)
- Tool subscriptions: ₹10,000-25,000
- Content creation: ₹15,000-40,000
- Management/oversight: Based on internal resources

## 📝 Notes

- All marketing activities should comply with ASCI guidelines and local advertising regulations
- Ensure all ad claims are substantiated (e.g., "authentic Jaipur block printing" should be verifiable)
- Include required disclosures for sponsored content and affiliate links
- Monitor and optimize campaigns weekly based on performance data
- A/B test ad creatives, copy, and landing pages continuously