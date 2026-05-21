# 🎬 Five-Image Hero Reveal Animation

A cinematic five-image intro animation that cascades, spreads apart, and transforms into a fullscreen hero section — built using pure HTML, CSS, JavaScript, and GSAP.

---

## ✨ Preview

### Animation Flow

1. ⏳ Preloader progress bar animates
2. 🖼️ Five images slide into the center
3. 💥 Side images spread outward
4. 🌄 Center image expands into fullscreen hero
5. 📝 Hero content appears smoothly

---

## 🚀 Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling & Layout |
| JavaScript | Animation Logic |
| GSAP | High-performance animations |
| CustomEase | Custom motion easing |

---

## 📁 Project Structure

```bash
project/
│
├── index.html
├── style.css
├── script.js
└── images/
    ├── img-1.jpg
    ├── img-2.jpg
    ├── img-3.jpg
    ├── img-4.jpg
    └── img-5.jpg
```

---

## ⚙️ Features

### 🎞️ Cinematic Intro Animation
- Smooth image entrance
- Dynamic image spreading
- Fullscreen hero transition

### ⚡ GSAP Timeline Control
- Sequenced animations
- Custom easing
- Label-based timeline organization

### 📱 Responsive Layout
- Mobile-friendly navigation
- Adaptive hero content
- Flexible image positioning

### 🚀 Performance Optimized
- GPU-accelerated transforms
- `will-change` optimization
- Minimal layout reflow

---

## 🧠 Animation Breakdown

### 1️⃣ Preloader

The progress bar scales horizontally:

```js
gsap.to(".preloader", {
  scaleX: 1,
});
```

---

### 2️⃣ Image Cascade

Images enter from the left side with custom rotations.

```js
gsap.set(img, {
  scale: 0.2,
  x: offscreenX,
  rotation: introImgRotations[i],
});
```

---

### 3️⃣ Spread Animation

Outer images move away while the center image expands.

```js
tl.to(".hero-img", {
  scale: 1,
  x: 0,
  rotation: 0,
});
```

---

## 🎨 Custom Easing

```js
CustomEase.create("hop", "0.9, 0, 0.1, 1");
CustomEase.create("glide", "0.8, 0, 0.2, 1");
```

| Ease | Purpose |
|------|----------|
| `hop` | Snappy transitions |
| `glide` | Smooth cinematic motion |

---

---

## 🔗 GSAP CDN

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>

<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomEase.min.js"></script>
```

---

## 🛠️ Future Improvements

- ✨ Text reveal animations
- 🎥 Parallax scrolling
- 🧩 SplitText integration
- 🌙 Dark/light theme switch
- 📦 Modular JS architecture
- 📱 Enhanced mobile animations

---

## 🐛 Known Issues

- SplitText plugin is currently commented out
- Resize recalculation not implemented yet

---

## 📸 Inspiration

Inspired by:
- Award-winning portfolio websites
- Modern cinematic UI motion
- Premium creative studio landing pages

---

## 👨‍💻 Author

Built with ❤️ using:
- HTML
- CSS
- JavaScript
- GSAP

---

## ⭐ Support

If you like this project:

- ⭐ Star the repository
- 🍴 Fork the project
- 🧠 Experiment with the animations
- 🚀 Build your own creative version

---

## 📄 License

This project is open-source and available under the MIT License.
