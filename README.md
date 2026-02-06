# Codebase X-Ray

> **Understand any codebase in seconds, not hours.**
> Instant visualization, complexity heatmaps, and dependency graphs for modern software projects.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-production--ready-green.svg)

## ❓ Why Codebase X-Ray?

We've all been there: you clone a new repository, open it in your editor, and are immediately overwhelmed by a sea of folders and files. "Where do I start?", "Which files are the most important?", "How is everything connected?"

**Codebase X-Ray exists to solve this problem.**

It acts as a medical scan for your code, providing an instant visual intuition of a project's architecture, complexity, and scale. Instead of reading file trees, you see:

- **Hotspots**: Which files are the largest and most complex (likely where the bugs hide).
- **Structure**: How modules are nested and distributed.
- **Dependencies**: How different parts of the system interact.

Whether you are auditing legacy code, onboarding to a new team, or reviewing an open-source library, X-Ray gives you the high-level context you need to dive in with confidence.

## 🚀 How It Helps

- **For Onboarding**: New developers can grasp the "shape" of the system immediately.
- **For Refactoring**: Identify "God objects" (large, complex files) that need splitting.
- **For Review**: Quickly verify if a PR touches critical/complex areas of the system.
- **For Learning**: Explore extensive open-source projects like React or Next.js to see how pros structure their code.

## ✨ Key Features

- **GitHub Repository Analysis**: Paste any public GitHub URL to instantly visualize its structure.
- **Local Folder Upload**: Analyze local projects directly in the browser.
- **Interactive Heatmap**:
  - **Size**: Box size represents file size.
  - **Color**: Represents file type (TS=Blue, JS=Yellow, Rust=Brown, etc.).
  - **Complexity**: Hover to see Cyclomatic Complexity scores.
- **Dependency Graph**: Visualization of how your files import each other.
- **Deep Metrics**: Calculates LoC (Lines of Code), Size, and Halstead Complexity.
- **Modern UI**: "Crazy" futuristic aesthetic with smooth animations and glassmorphism.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Shadcn/UI
- **Animations**: Framer Motion
- **Visualization**: Recharts (Treemap)
- **State**: React Hooks, Server Actions

## 📦 Installation

### Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/codebase-x-ray.git
   cd codebase-x-ray
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

### Docker Production Build

1. **Build the image**

   ```bash
   docker build -t codebase-x-ray .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 codebase-x-ray
   ```

## 📄 License

MIT © 2026 Codebase X-Ray Team
