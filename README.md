# Mojito Cocktails - GSAP Animation Showcase

![Hero Banner](./public/readme/hero.png)

A stunning cocktail website featuring smooth GSAP animations and scroll-triggered effects. Built with Next.js, TypeScript, and GSAP to showcase premium cocktail recipes with an engaging user experience.

![Thumbnail](./public/readme/thumbnail.png)

## ✨ Features

- 🎬 Smooth GSAP scroll animations and transitions
- 🍹 Interactive cocktail carousel with directional slide animations
- 📱 Fully responsive design for all devices
- 🎨 Beautiful masked image effects and parallax scrolling
- ⚡ Optimized performance with Next.js 16
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS for styling

## 🚀 Getting Started

This project uses [Bun](https://bun.sh) as the JavaScript runtime and package manager.

### Prerequisites

Make sure you have Bun installed:

```bash
curl -fsSL https://bun.sh/install | bash
```

### Installation

1. Clone the repository:
```bash
git clone https://github.com/EvansRobbie/Mojito-cocktails-gsap.git
cd Mojito-cocktails-gsap
```

2. Install dependencies:
```bash
bun install
```

3. Run the development server:
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
bun run build
```

### Start Production Server

```bash
bun start
```

### Code Quality

- **Lint**: `bun run lint`
- **Format**: `bun run format`

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org)
- **Runtime**: [Bun](https://bun.sh)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) with ScrollTrigger
- **Linting/Formatting**: [Biome](https://biomejs.dev/)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── about-us.tsx     # About section
│   ├── art.tsx          # Art section with masked images
│   ├── cocktails.tsx    # Cocktail list section
│   ├── hero.tsx         # Hero section with video
│   ├── menu.tsx         # Interactive carousel
│   └── navs/
│       └── navbar.tsx   # Navigation bar
└── _data/
    └── data.ts          # Cocktail data and content
```

## 🎨 Key Features Explained

### Directional Carousel
The cocktail carousel features smart directional animations - images slide from right to left when clicking "Next" and from left to right when clicking "Previous", creating a natural browsing experience.

### GSAP Animations
- Scroll-triggered parallax effects
- Smooth text reveals with SplitText
- Masked image transitions
- Staggered element animations

### Responsive Design
Optimized for all screen sizes with mobile-first approach and adaptive layouts.

## 📸 Screenshots

![JSM Pro](./public/readme/jsmpro.png)
![VideoKit](./public/readme/videokit.png)

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

This project is based on a tutorial by [JavaScript Mastery](https://www.youtube.com/@javascriptmastery) - a fantastic resource for learning modern web development. Special thanks to them for creating such high-quality educational content!
