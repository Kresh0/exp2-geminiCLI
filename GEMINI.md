# GEMINI.md - Gemini CLI Showcase Project

## Project Overview
This project is a high-performance, visually stunning showcase webpage for **Gemini CLI**. It is built as a modern SaaS-style prototype using **Next.js 16 (App Router)** and **Tailwind CSS v4**. The centerpiece of the application is an interactive, high-fidelity 3D particle field that responds to mouse movements, simulating an "agentic" and "quantum" atmosphere.

### Core Technologies
- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS v4 (using PostCSS plugin)
- **3D Engine**: Three.js with React Three Fiber (`@react-three/fiber`)
- **3D Utilities**: `@react-three/drei` and `@react-three/postprocessing`
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Architecture
The project follows the standard Next.js App Router structure:
- `src/app/`: Contains the main layout, global styles, and the entry page (`page.tsx`).
- `src/components/`: Modular UI components:
    - `Hero3D.tsx`: High-performance GPGPU-inspired particle field using custom GLSL shaders.
    - `CapabilityGrid.tsx`: Animated feature showcase grid.
    - `MockTerminal.tsx`: Simulated CLI session with typing effects.

## Building and Running
- **Development**: `npm run dev` (Starts the server on `http://localhost:3000`)
- **Production Build**: `npm run build` (Generates an optimized static build)
- **Preview**: `npm run start` (Runs the production build locally)
- **Linting**: `npm run lint`

## Development Conventions
- **3D Interactions**: The `Hero3D` component uses `pointer-events: none` on its overlaying text content to ensure mouse interactions reach the WebGL canvas. Interactive buttons must explicitly use `pointer-events: auto`.
- **Styling**: Favor Tailwind v4 utility classes. Global variables and specific overrides (like pure black background) are defined in `src/app/globals.css`.
- **Performance**: The particle system is shader-based (`vertexShader` and `fragmentShader` in `Hero3D.tsx`) to handle 20,000+ particles efficiently on the GPU.
- **Animations**: Use Framer Motion for entrance animations and transitions to maintain a polished, "alive" feel.
- **Verification**: Always run `npm run build` before finalizing changes to ensure TypeScript and configuration integrity.
