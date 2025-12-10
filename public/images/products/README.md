# Product Images Guide

## How to Add Your Own Hoodie Images

### Step 1: Prepare Your Images
1. Take or collect high-quality photos of your hoodies
2. Recommended image specifications:
   - **Format**: JPG, PNG, or WebP
   - **Dimensions**: At least 800x1000px (portrait orientation works best)
   - **Aspect Ratio**: 4:5 (same as product cards)
   - **File Size**: Keep under 500KB for faster loading

### Step 2: Copy Images to This Folder
1. Copy your hoodie images into this folder (`public/images/products/`)
2. Use descriptive names like:
   - `grey-pullover.jpg`
   - `black-oversized.jpg`
   - `white-zipup.jpg`
   - `grey-pullover-variant-black.jpg` (for color variants)

### Step 3: Update the Image Paths in Code
Open `constants.ts` and replace the Unsplash URLs with your local image paths:

**Before:**
```typescript
image: "https://images.unsplash.com/photo-xxx...",
```

**After:**
```typescript
image: "/images/products/grey-pullover.jpg",
```

**Example for a complete product:**
```typescript
{
  id: 1,
  name: "Classic Essential Pullover",
  price: 54.00,
  description: "...",
  image: "/images/products/grey-pullover.jpg",  // ← Your main image
  category: "pullover",
  rating: 4.8,
  stock: 45,
  colors: ['#A9A9A9', '#000000', '#1A237E'],
  variantImages: {
    '#A9A9A9': '/images/products/grey-pullover.jpg',           // ← Grey variant
    '#000000': '/images/products/grey-pullover-black.jpg',     // ← Black variant
    '#1A237E': '/images/products/grey-pullover-blue.jpg'       // ← Blue variant
  },
  reviews: [...]
}
```

### Important Notes:
- ✅ Use `/images/products/` (starts with `/`) - this is the correct path
- ❌ Don't use `./public/images/products/` - this won't work
- ✅ Image names are case-sensitive
- ✅ The dev server will hot-reload when you update `constants.ts`

### Quick Test:
After adding an image, you can test it by visiting:
`http://localhost:3000/images/products/your-image-name.jpg`

If the image loads, you're all set! 🎉