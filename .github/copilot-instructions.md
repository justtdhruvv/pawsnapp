# PawSnap Next.js Project - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a Next.js TypeScript project for PawSnap - a pet image generator with custom caption functionality.

## Key Technologies
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Canvas API** for client-side text rendering
- **External APIs** for pet images (Cat API & Dog API)

## Architecture Guidelines
- Use App Router pattern (`src/app/` directory)
- Implement API routes in `src/app/api/` for external API ca
lls
- Use client-side Canvas for text rendering (avoids server-side font issues)
- Implement React hooks for state management
- Use TypeScript interfaces for type definitions

## Code Style Preferences
- Use functional components with React hooks
- Prefer async/await over Promises
- Use Tailwind CSS classes for styling
- Implement proper error handling and loading states
- Use descriptive variable names and add comments for complex logic

## Specific Implementation Notes
- **Image Generation**: Use external APIs (Cat API, Dog API) via Next.js API routes
- **Text Overlay**: Implement using HTML5 Canvas API on the client-side
- **Download Function**: Use canvas.toBlob() for image downloads
- **Responsive Design**: Ensure mobile-first responsive design with Tailwind
- **Performance**: Implement proper image optimization and loading states

## API Integration
- Create API routes for external pet API calls to avoid CORS issues
- Handle API rate limits and error responses gracefully
- Implement proper data validation for API responses

## Canvas Implementation
- Use useRef hook for canvas element access
- Implement proper font loading and fallbacks
- Handle different image sizes and aspect ratios
- Provide real-time preview of text overlay

When generating code, prioritize type safety, performance, and user experience.
