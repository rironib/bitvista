<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# BitVista AI - AI Dashboard & SaaS Starter Kit

This project is a premium, high-performance dashboard built with Next.js 16 and React 19. It focuses on visual excellence, modern aesthetics, and modular architecture.

## 🛠 Tech Stack
- **Framework**: Next.js 16.2.6 (App Router)
- **Library**: React 19.2.4
- **Styling**: Tailwind CSS 4.3.0 (with CSS variables for theming)
- **Charts**: Recharts 3.8.1
- **Icons**: Lucide React
- **Package Manager**: Bun

## 🎨 Design Principles
- **Rich Aesthetics**: Use vibrant colors, dark mode by default, glassmorphism, and smooth gradients.
- **Visual Excellence**: Avoid generic styles. Use curated HSL colors and modern typography (Inter/Geist).
- **Dynamic Feel**: Implement micro-animations, hover effects, and smooth transitions.
- **Premium UI**: Every component should feel state-of-the-art and high-end.

## 🏗 Coding Standards
- **Component Location**: Place reusable components in `src/components/`.
- **Page Structure**: Use `src/app/` for routing. Keep pages minimal by importing components from `src/components/`.
- **Theming**: Use the CSS variables defined in `src/app/globals.css` for consistent styling.
- **Data Handling**: Centralize mock data and constants in `src/lib/` (e.g., `dashboard-data.ts`).
- **Cleanliness**: Regularly remove unused files and ensure imports are clean.

## 🚀 Workflow
1. **Plan**: Understand requirements and draw inspiration from modern designs.
2. **Design**: Use the existing design system tokens in `globals.css`.
3. **Build**: Focus on reusable components and responsive layouts.
4. **Polish**: Add transitions, optimize performance, and ensure SEO best practices.

