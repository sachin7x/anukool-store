# SKU #1: Anukool Diwali Light-Making Kit - Image Generation Prompt

## Primary Prompt
```
Professional product photography of an Indian Diwali craft kit showing hands creating traditional diyas (oil lamps) with vibrant rangoli powder designs on a textile background. The kit includes: clay diyas, colorful rangoli powders, wicks, oil containers, and decorative elements. Warm golden lighting, festive atmosphere, Anukool brand visible on packaging in corner. Style: bright, authentic Indian craft aesthetic, no text watermarks, high detail, 4k product shot.
```

## Additional Angle Prompts
### Hero Flat Lay
```
Clean flat-lay product photography of Anukool Diwali Light-Making Kit components arranged on a traditional block-printed cotton textile. Contents visible: 2 clay diyas, 5 small pouches of rangoli powder (red, yellow, green, blue, orange), cotton wicks bundle, small brass oil container, decorative mirrors, golden zari thread, instruction booklet. Anukool-branded gift box partially open in background. Warm Diwali lighting with subtle diya glow. 4k resolution, commercial product photography style.
```

### In-Use Lifestyle
```
Lifestyle shot of hands assembling a fabric-covered diya from the Anukool Diwali Kit. Close-up showing pre-cut block-printed fabric panel being wrapped around clay diya base, LED tea light being inserted. Warm candlelight glow from finished diya beside it. Jaipur artisan workshop background blurred. Authentic Indian festive crafting moment. Natural warm lighting, high detail.
```

### Gift Box Presentation
```
Elegant gift box photography: Anukool Diwali Kit presentation box with magnetic closure, embossed Anukool logo in gold foil. Box open showing organized compartments with all kit components nestled in tissue paper. Festive marigold petals and diya glow in background. Premium gifting aesthetic, 4k commercial photography.
```

---

## Technical Specifications
- **Aspect Ratio**: 1:1 (square) for product grid, 4:5 for detail shots, 16:9 for lifestyle
- **Resolution**: Minimum 2048x2048px, preferred 4096x4096px
- **Format**: PNG for transparency, JPEG for photos
- **Color Profile**: sRGB
- **Background**: Clean, minimal or contextual (textile/artisan workshop)

## Brand Guidelines
- **Brand**: Anukool (NOT Kitters)
- **Manufacturer**: V K Enterprises, Jaipur
- **Color Palette**: Warm golds (#fde68a), deep reds, saffron, indigo
- **Typography**: Devanagari-friendly, clean sans-serif
- **Logo**: Use `/public/anukool-logo.svg` or `/public/anukool-logo-reversed.svg`

## Existing Assets to Reference
- `/public/generated-assets/anukool_diwali_craft_kit_1792356758897.jpg` (main generated)
- `/public/anukool-assets/1_443e4d06-c435-4199-befb-2892b9cfb4a8.png` (product shot)
- `/public/anukool-assets/2_4ac3722f-2b66-4516-952e-621f1a9e755b.png` (detail)
- `/public/images/products/diwali-kit-1.jpg` through `diwali-kit-3.jpg` (multi-angle)
- `/public/anukool-assets/DT-1.jpg` through `DT-9.jpg` (detail series)
- Video: `/public/anukool-assets/AQOxdeN6bVJequURyl0y12FuBT4zAUal3pKs59s5-bEG494PgXTWKw-0htYDviq9IHjZiLliXun96QVN6qMvyv1rNPxMZVRrOozk6Gw.mp4`

## Target File Names (to be generated)
- `anukool_diwali_kit_hero.jpg` - Main product hero
- `anukool_diwali_kit_flatlay.jpg` - Flat lay composition
- `anukool_diwali_kit_inuse.jpg` - Lifestyle in-use
- `anukool_diwali_kit_giftbox.jpg` - Gift box presentation
- `anukool_diwali_kit_detail_1.jpg` through `detail_4.jpg` - Component close-ups
- `anukool_diwali_kit_video_thumb.jpg` - Video thumbnail
---

## Negative Prompts
```
watermark, logo, text, Kitters, blurry, low quality, grain, pixelated, distorted, deformed hands, extra fingers, extra limbs, bad anatomy, bad proportions, cropped face, missing features, ugly, noisy, low resolution, overexposed, underexposed, harsh shadows, artificial, plastic, synthetic, cartoon, illustration, 3d render, video game, signature, date, timestamp, border, frame, montage, collage, stock photo, iStock, Getty, seamless backdrop, flat color, minimalist background, pure white background, ring light, studio lights, artificial lighting, color bleed, color cast, unnatural skin tone, overprocessed, over-sharpened, compression artifacts, film grain, motion blur, out of focus, shallow depth of field, bokeh, blurred background, text overlay, caption, product label, barcode, price tag, discount, sale, glossy, plastic sheen, fake, rubbery, composite, photoshop, retouched, embossed pattern, debossed, hot stamping, repeat, tessellation, wallpaper, HDR, over-saturated, fisheye, wide angle, distorted perspective, chromatic aberration, vignette, dust, scratches, defects, fingerprints, glare, reflection, duplication, stacked
```

## Style Reference (match existing Anukool assets)
**Aesthetic**: Warm golden festival tones, clay diyas with LED glow, rangoli powder in vibrant saturated hues, block-printed cotton textiles, festive diya lighting. Match `/generated-assets/anukool_diwali_craft_kit_1792356758897.jpg` (1024x1024 square hero) and `/images/products/diwali-kit-*.jpg` (500x500 multi-angle). Backgrounds: warm festive textile, artisan workshop, dark moody with glow.

## Visual Priority for This SKU
Festive warmth, visible diya glow, authentic clay + rangoli materials, artisan hands in action

## Generation Workflow
1. Generate 3 variants using the Primary Prompt + Negative Prompts
2. Compare against existing assets in `/generated-assets/` and `/anukool-assets/` for style consistency
3. Select best variant, rename per convention: `anukool_[sku-id]_[scene]_[variant].jpg`
4. Place in `public/generated-assets/` (hero) or `public/images/products/` (angle)
5. Update `src/App.jsx` seedProducts + `src/lib/productTailoring.js` MASTER_CATALOG
6. Run `npm run build` and `npm test`
