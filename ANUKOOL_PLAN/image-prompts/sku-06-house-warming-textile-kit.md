# SKU #6: Anukool House Warming Textile Kit - Image Generation Prompt

## Primary Prompt
```
Lifestyle product photo of a textile tie-dye kit in use: white cotton t-shirt being transformed with vibrant spiral tie-dye pattern using rubber bands and colorful dyes (fuchsia, turquoise, yellow). Kit includes: gloves, dye bottles, rubber bands, instructions. Background: sunny outdoor craft table. Anukool branding on kit box visible. Style: crisp, colorful, DIY craft focus, natural lighting, no logos/watermarks on fabric, commercial product photography.
```

## Additional Angle Prompts

### Hero Flat Lay (Textile Kit)
```
Professional product photography of Anukool House Warming Textile Kit components arranged on a natural linen background. Contents laid out: pre-cut block-printed cotton panels, natural teakwood dowel rod, cotton hanging cords, brass rings, glass beads, tassels, instruction booklet, presentation gift box. Warm afternoon sunlight streaming in. Clean minimal aesthetic with subtle texture. 4k resolution, commercial product photography.
```

### In-Use Lifestyle (Coaster Set)
```
Lifestyle shot showing hands crafting a set of 4 tie-dye coasters from the Anukool House Warming Kit. Finished coasters displayed with water droplets on wooden cutting board, fresh flowers nearby. Housewarming celebration vibe. Natural daylight from window, warm inviting atmosphere. Textile detail visible in background. Professional lifestyle photography.
```

### Wall Hanging Assembly
```
Step-by-step lifestyle image: Anukool textile kit being assembled into a wall hanging. Hands threading beads onto cotton cord, attaching to brass ring, with teakwood dowel ready for hanging. Finished wall hanging visible in upper left corner of frame. Jaipur home interior background with soft focus. Authentic artisan craft moment.
```

### Gift Presentation
```
Beautiful gift-wrap photography: Anukool House Warming Textile Kit presented in premium gift box with gold foil Anukool logo. Box sitting on textured handmade paper with dried botanicals, brass candle holder, and small succulent nearby. Luxury gifting aesthetic for new home celebrations. Soft directional lighting, clean white background with subtle warmth.
```

---

## Technical Specifications
- **Aspect Ratio**: 1:1 (square) for product grid, 3:4 for detail shots, 16:9 for lifestyle
- **Resolution**: Minimum 2048x2048px, preferred 4096x4096px
- **Format**: PNG for transparency, JPEG for photos
- **Color Profile**: sRGB
- **Background**: Natural linen, teakwood surface, or clean minimalist

## Brand Guidelines
- **Brand**: Anukool (NOT Kitters)
- **Manufacturer**: V K Enterprises, Jaipur
- **Color Palette**: Sage green (#bbf7d0), natural cotton whites, warm wood tones
- **Typography**: Devanagari-friendly, clean sans-serif
- **Logo**: Use `/public/anukool-logo.svg` or `/public/anukool-logo-reversed.svg`

## Existing Assets to Reference
- `/public/generated-assets/anukool_sku6_textile_craft.jpg` (main generated)
- `/public/generated-assets/anukool_hero_flatlay_1792356742487.jpg` (hero flat lay)
- `/public/generated-assets/video-thumbs/vid_3_AQN4AUw6SbJI.jpg` (video thumbnail)
- `/public/anukool-assets/AQN4AUw6SbJIMnlj4nQj8Tjcj64AopnaK_kniDdZ20m_qcyBp3XXnc1JJRWkYvvBJ1MSA6C9991WK6kZ5-PdQcIzltP4xdR55XWxXY4.mp4` (video)

## Target File Names (to be generated)
- `anukool_housewarming_kit_hero.jpg` - Main product hero
- `anukool_housewarming_kit_coasters.jpg` - Coaster set in use
- `anukool_housewarming_kit_wallhanging.jpg` - Wall hanging assembly
- `anukool_housewarming_kit_giftbox.jpg` - Gift box presentation
- `anukool_housewarming_kit_detail_1.jpg` through `detail_4.jpg` - Component close-ups
- `anukool_housewarming_kit_video_thumb.jpg` - Video thumbnail

---

## Product Details
- **SKU**: ANK-BP-006
- **GTIN**: 8906001230069
- **Price**: ₹649 (MRP: ₹899)
- **Stock**: 25 units
- **Rating**: 4.8/5 (64 reviews)
- **Craft Time**: 45-60 minutes
- **Difficulty**: Easy & relaxing
- **Dimensions**: Wall hanging: 12" x 18" / Coasters: 4" x 4"
- **Occasions**: Housewarming, New Home, Home Decor
- **Components**: Pre-cut block-printed panels, Natural teakwood dowel rod, Cotton hanging cord, Brass rings, Glass beads, Tassels, Instruction guide, Presentation box
- **Materials**: Pure natural cotton, Indian teakwood dowel, 100% cotton cords
---

## Negative Prompts
```
watermark, logo, text, Kitters, blurry, low quality, grain, pixelated, distorted, deformed hands, extra fingers, extra limbs, bad anatomy, bad proportions, cropped face, missing features, ugly, noisy, low resolution, overexposed, underexposed, harsh shadows, artificial, plastic, synthetic, cartoon, illustration, 3d render, video game, signature, date, timestamp, border, frame, montage, collage, stock photo, iStock, Getty, seamless backdrop, flat color, minimalist background, pure white background, ring light, studio lights, artificial lighting, color bleed, color cast, unnatural skin tone, overprocessed, over-sharpened, compression artifacts, film grain, motion blur, out of focus, shallow depth of field, bokeh, blurred background, text overlay, caption, product label, barcode, price tag, discount, sale, glossy, plastic sheen, fake, rubbery, composite, photoshop, retouched, embossed pattern, debossed, hot stamping, repeat, tessellation, wallpaper, HDR, over-saturated, fisheye, wide angle, distorted perspective, chromatic aberration, vignette, dust, scratches, defects, fingerprints, glare, reflection, duplication, stacked
```

## Style Reference (match existing Anukool assets)
**Aesthetic**: Natural cotton textures, teakwood warmth, brass and glass accents, soft green/sage palette, home-interior context. Match `/generated-assets/anukool_sku6_textile_craft.jpg` and `/generated-assets/anukool_hero_flatlay_1792356742487.jpg` (1376x768 wide). Backgrounds: natural linen, wood surfaces, sunlit home interiors, minimal clean styling.

## Visual Priority for This SKU
Tactile textile detail, home-warmth, natural materials over synthetic, real craft assembly steps

## Generation Workflow
1. Generate 3 variants using the Primary Prompt + Negative Prompts
2. Compare against existing assets in `/generated-assets/` and `/anukool-assets/` for style consistency
3. Select best variant, rename per convention: `anukool_[sku-id]_[scene]_[variant].jpg`
4. Place in `public/generated-assets/` (hero) or `public/images/products/` (angle)
5. Update `src/App.jsx` seedProducts + `src/lib/productTailoring.js` MASTER_CATALOG
6. Run `npm run build` and `npm test`
