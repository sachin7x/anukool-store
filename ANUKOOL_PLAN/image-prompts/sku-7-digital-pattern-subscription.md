# SKU #7: Digital Pattern Subscription - Image Generation Prompt

## Primary Prompt
```
Flat lay composition of a digital craft subscription kit: laptop screen displaying beautiful seamless floral and geometric patterns in pink, sage, and gold color palette. Printed pattern sheets spread across a clean Scandinavian minimal background. Included items: sketchbook with watercolor brushes, washi tape rolls, ceramic mug with steaming tea, fine-liner pens, and a small notebook. Soft natural light streaming from a large window behind the laptop. Anukool logo subtly visible as a sticker on the laptop lid or as a corner accent on one of the pattern sheets. Style: clean, inspirational, modern craft aesthetic, high-detail product styling, 4k resolution. Focus on the laptop screen as the central focal point with the physical craft supplies arranged artistically around it.
```

## Additional Angle Prompts

### Laptop Screen Close-Up
```
Close-up of a sleek laptop screen showing seamless floral and geometric patterns in pastel pink, sage green, and gold tones. High-resolution view of intricate design details. Subtle reflection of the Anukool logo in the screen corner. Clean background with soft shadows. Modern digital craft aesthetic.
```

### Creative Workspace Setup
```
Organized creative workspace setup featuring a laptop displaying digital pattern templates, surrounded by craft supplies: sketchbook with watercolor brushes, washi tape rolls, colored pencils, and a ceramic mug with tea. Scandinavian minimal decor with neutral tones. Soft morning light from a window. Anukool branding subtly integrated into the scene. High-detail product photography, 4k resolution.
```

### Inspiration Board Concept
```
Flat lay arrangement of inspiration boards and reference materials for digital crafts. Includes printed pattern sheets with floral and geometric motifs, a sketchbook with watercolor washes, washi tape rolls in various colors, a cup of herbal tea, and a small plant. Soft natural window light illuminating the scene. Clean Scandinavian minimal backdrop. Anukool logo discreetly placed on one of the pattern sheets. Modern, airy, and inspiring craft aesthetic.
```

## Technical Specifications
- **Aspect Ratio**: 1:1 (square) for social media and portfolio use
- **Resolution**: Minimum 2048x2048px, preferred 4096x4096px
- **Format**: PNG for transparency, JPEG for photos
- **Color Profile**: sRGB
- **Background**: Scandinavian minimal (white/light wood, neutral tones)

## Product Details
- **SKU**: ANK-BP-007
- **GTIN**: 890600123007
- **Price**: ₹199 (MRP: ₹299)
- **Stock**: 999 units
- **Rating**: 4.6/5 (112 reviews)
- **Craft Time**: Self-paced (digital subscription)
- **Difficulty**: All skill levels
- **Dimensions**: Digital subscription box (compact)
- **Occasions**: DIY enthusiasts, designers, crafters
- **Components**: Printed pattern sheets, sketchbook, watercolor brushes, washi tape, ceramic mug, notebook
- **Materials**: Digital content + physical craft supplies
- **Description**: Monthly access to exclusive Anukool heritage block-printed patterns (PDF), 4K video masterclasses, technique sheets, and community maker portal access.
- **Customization**: Unlimited monthly pattern selections, seasonal theme updates
- **Tag**: Digital craft subscription

## Target File Names (to be generated)
- `anukool_digital-pattern-subscription.jpg` - Main flat lay composition
- `anukool_digital-pattern-closeup.jpg` - Laptop screen close-up
- `anukool_digital-workspace.jpg` - Creative workspace setup
- `anukool_digital-inspiration.jpg` - Inspiration board concept
- `anukool_digital-subscription-box.jpg` - Product box presentation
- `anukool_digital-video-thumb.jpg` - Video thumbnail

## Visual References
- Laptop screen with seamless patterns (seamless tile design)
- Watercolor sketchbook with brush set
- Washi tape rolls in assorted colors
- Ceramic mug with tea steam
- Scandinavian minimal background (white/light wood)
- Anukool logo (subtle integration)
- Soft natural window lighting

## Brand Guidelines
- **Brand**: Anukool (NOT Kitters)
- **Manufacturer**: V K Enterprises, Jaipur
- **Color Palette**: Sage green (#bae6fd), Pink (#fde68a), Gold (#bbf7d0)
- **Typography**: Clean sans-serif, modern
- **Logo**: Use `/public/anukool-logo.svg` or `/public/anukool-logo-reversed.svg`
- **Style**: Clean, inspirational, modern craft aesthetic

---

## Negative Prompts
```
watermark, logo, text, Kitters, blurry, low quality, grain, pixelated, distorted, deformed hands, extra fingers, extra limbs, bad anatomy, bad proportions, cropped face, missing features, ugly, noisy, low resolution, overexposed, underexposed, harsh shadows, artificial, plastic, synthetic, cartoon, illustration, 3d render, video game, signature, date, timestamp, border, frame, montage, collage, stock photo, iStock, Getty, seamless backdrop, flat color, minimalist background, pure white background, ring light, studio lights, artificial lighting, color bleed, color cast, unnatural skin tone, overprocessed, over-sharpened, compression artifacts, film grain, motion blur, out of focus, shallow depth of field, bokeh, blurred background, text overlay, caption, product label, barcode, price tag, discount, sale, glossy, plastic sheen, fake, rubbery, composite, photoshop, retouched, embossed pattern, debossed, hot stamping, repeat, tessellation, wallpaper, HDR, over-saturated, fisheye, wide angle, distorted perspective, chromatic aberration, vignette, dust, scratches, defects, fingerprints, glare, reflection, duplication, stacked
```

## Style Reference (match existing Anukool assets)
**Aesthetic**: Scandinavian minimal, bright airy light, pastel pink/sage/gold pattern tones, modern tech-meets-craft, clean whites. Match `/generated-assets/anukool_sku7_digital_patterns.jpg`. Backgrounds: white/light wood, window-lit studio, uncluttered surfaces.

## Visual Priority for This SKU
Screen-crisp pattern detail, inspirational mood, real craft supplies (not rendered props), calm modern minimalism

## Generation Workflow
1. Generate 3 variants using the Primary Prompt + Negative Prompts
2. Compare against existing assets in `/generated-assets/` and `/anukool-assets/` for style consistency
3. Select best variant, rename per convention: `anukool_[sku-id]_[scene]_[variant].jpg`
4. Place in `public/generated-assets/` (hero) or `public/images/products/` (angle)
5. Update `src/App.jsx` seedProducts + `src/lib/productTailoring.js` MASTER_CATALOG
6. Run `npm run build` and `npm test`
