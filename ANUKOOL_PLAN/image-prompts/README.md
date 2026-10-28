# ANUKOOL Image Generation Prompts - Usage Guide

## Shared Negative Prompts (use with all AI image generators)
```
watermark, logo, text, Kitters, blurry, low quality, grain, pixelated, distorted, 
deformed hands, extra fingers, extra limbs, bad anatomy, bad proportions, 
cropped face, missing features, ugly, noisy, low resolution, overexposed, 
underexposed, harsh shadows, artificial, plastic, synthetic, cartoon, 
comic book, 3d render, video game, illustration, drawing, sketch, 
watermark, signature, date, timestamp, border, frame, montage, collage,
stock photo, iStock, Getty, professional studio backdrop, seamless background,
gradient, flat color, minimalist background, white background pure white,
artificial lighting, ring light, studio lights, overexposed highlights,
color bleed, color cast, unnatural skin tone, overprocessed, over-sharpened,
compression artifacts, JPEG artifacts, digital noise, film grain, ISO noise,
motion blur, camera shake, out of focus, soft focus, depth of field, bokeh,
background blur, depth of field, bokeh effect, blurred background,
text overlay, caption, title, intro, outro, watermark text,
product label, barcode, price tag, discount, sale, promotion,
glossy, shiny, plastic sheen, plastic look, fake, rubbery,
composite, photoshop, edited, retouched, airbrushed,
embossed, debossed, foil stamp, hot stamping,
pattern, repeat, tessellation, wallpaper,
montage, multi-exposure, HDR, tone mapping,
color grading, color correction, saturation, vibrance,
noise reduction, smoothing, skin retouching,
fisheye, wide angle, distorted perspective,
 perspective distortion, converging lines,
chromatic aberration, color fringing,
vignetting, edge darkening,
dust, scratches, defects, damage,
fingerprints, smudges, marks, stains,
glare, reflection, specular highlight,
mirror, reflection, duplication,
```

## Style Consistency Reference

### Anukool Asset Aesthetic (from /generated-assets/ and /anukool-assets/)

**Primary Visual Language:**
- **Lighting**: Warm golden/orange tones, natural window light, afternoon sunlight, candlelight glow
- **Color Palette**: Sage cream (#fef3c7), warm gold (#fde68a), deep indigo, madder red (#dc2626), earth tones
- **Backgrounds**: Natural textures (linen, wood, handmade paper), artisan workshop environments, minimal dark or clean white
- **Composition**: Flat lays, 45° angles, close-ups, artisan hands in action, context-rich scenes
- **Focus**: Authentic craft process, materials texture, artisan workshop details, cultural heritage
- **Technical**: 4k resolution, sRGB color profile, realistic depth of field, natural depth cues

### Key Visual Elements (consistent across all prompts):
1. **Artisan hands** - visible working with materials (never faceless/anonymous)
2. **Natural materials** - cotton, wood, clay, fabric, dyes, threads
3. **Warm earthy tones** - no cool sterile blues/purples without purpose
4. **Textural detail** - fabric weave, wood grain, dye saturation, tool marks
5. **Cultural authenticity** - Jaipur/Sanganer references, traditional tools, natural dyes
6. **Anukool branding** - subtle, embossed, gold foil, corner placement only
7. **No Kitters branding** - explicit exclusion
8. **High detail** - sharp focus on key elements, textured realism

### Logo/Tag Placement Guidelines (from existing assets):
- **Logo**: `/public/anukool-logo.svg` (dark indigo on cream) or `/public/anukool-logo-reversed.svg` (cream on dark)
- **Placement**: Corner of packaging, corner of fabric, subtle embossing, never covering product details
- **Tag**: "Anukool" text embossed in gold foil, small font, never dominating composition
- **Brand**: "V K Enterprises, Jaipur" - mentioned in descriptions but not as visual logo

### Technical Specifications (all generated images):
- **Resolution**: Minimum 2048x2048px, preferred 4096x4096px
- **Aspect Ratio**: 1:1 for product grid, 4:5 for detail, 16:9 for lifestyle
- **Format**: JPEG (recommended) or PNG
- **Color Profile**: sRGB
- **File Size**: 1-8MB range (balanced quality/load time)
- **EXIF**: No camera data needed (AI generated)

### SKU-Specific Visual Priorities:
- **Diwali Kit (SKU #1)**: Clay diyas, rangoli powders, warm festival lighting, golden glow
- **House Warming Textile (SKU #6)**: Cotton fabric, teakwood, natural dyes, coaster/wall hanging sets
- **Digital Pattern (SKU #7)**: Laptop screen patterns, printed sheets, sketchbook, tea/coffee, Scandinavian minimal
- **Artisan Series (SKU #9)**: Double-block printing, vegetable-dyed cotton, master artisan, collector panel 14"x14", certificate/story card

### Generation Best Practices:
1. **Start with primary prompt** - most important visual description
2. **Add angle prompt** - specific composition/viewpoint
3. **Reference existing assets** - use file paths as style guides
4. **Apply negative prompts** - exclude unwanted elements
5. **Iterate** - generate 3-5 variants, select best, refine prompts
6. **Quality check** - verify: no watermarks, authentic craft focus, Anukool brand consistent, no Kitters references

### File Naming Convention (for generated assets):
`anukool_[sku-id]_[scene]_[variant].jpg`
Examples:
- `anukool_01_diwali_kit_hero_1.jpg`
- `anukool_06_housewarming_coasters_2.jpg`
- `anukool_07_digital_pattern_flatlay_1.jpg`
- `anukool_09_artisan_panel_closeup_1.jpg`

### Workflow Notes:
1. Generate 3 variants per prompt
2. Select best match to existing Anukool asset style
3. Rename per convention
4. Place in `public/generated-assets/` or `public/images/products/`
5. Update `src/App.jsx` seedProducts image references
6. Update `src/lib/productTailoring.js` MASTER_CATALOG image fields
7. Run `npm run build` to optimize assets
8. Test with `npm test` to verify catalog integrity

---
Generated: 2026-10-20
Directory: ANUKOOL_PLAN/image-prompts/
Total SKUs Covered: 1, 6, 7, 9 (with block printing supplementary)