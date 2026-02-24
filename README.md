# Yashin - Minecraft Launcher Website

This is the official website for Yashin, a fast, reliable, and privacy-first Minecraft launcher. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features
- **Dark Theme Default**: Designed with a sleek, dark aesthetic.
- **Responsive Design**: Fully responsive across all devices.
- **Performance Optimized**: Uses Next.js image optimization and static rendering where possible.
- **Accessible**: Built with semantic HTML and ARIA labels.
- **SEO Ready**: Configured with metadata, Open Graph, and Twitter cards.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Customization

- **Colors**: Edit the CSS variables in `app/globals.css` within the `@theme` block.
- **Content**: Update the structured data in `content/data.ts`.
- **Typography**: Modify the Google Fonts imports in `app/layout.tsx`.

## Build for Production

```bash
npm run build
npm start
```

## License
MIT
