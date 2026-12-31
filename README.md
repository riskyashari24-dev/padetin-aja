# Image Compressor (Web Fork)

A pure web-based fork of [abue-ammar/image-compressor](https://github.com/abue-ammar/image-compressor) for compressing JPG, JPEG, PNG, and WEBP images locally in the browser with no server uploads.

## Attribution & Fork Notice

This repository is a modified fork of the open-source project:

- **Upstream Repository:** https://github.com/abue-ammar/image-compressor
- **Original Author:** Abue Ammar
- **License:** MIT License (see [`LICENSE`](./LICENSE))

All original copyright and license notices from the upstream project are preserved in full.

## Changes from Upstream

Compared to the upstream desktop/multi-platform Tauri repository, this fork makes three focused changes:

1. **Pure Web Application:** Removed Tauri desktop/Android runtime dependencies (`@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `src-tauri/`) so everything runs and downloads directly in modern web browsers using Blob Object URLs with proper cleanup.
2. **Windows 11 64-bit Drag-and-Drop Fixes:**
   - Replaced fragile `relatedTarget` leave checks with a drag depth counter to stop flickering across child elements.
   - Explicitly sets `dataTransfer.dropEffect = "copy"` during `dragover`.
   - Registers window-level drag/drop listeners to prevent browsers from navigating away to dropped files and allows dropping anywhere on the page.
   - Extracts files from `dataTransfer.files` with a fallback to `dataTransfer.items`.
   - Infers supported image types by filename extension when Windows drag sources deliver an empty `file.type`.
3. **Preserved Original Filenames on Export:** Removed the `-compressed` suffix from both single-image downloads and ZIP archive entries so exported files keep their exact original names (only adding a numeric counter inside a ZIP archive if two dropped files in the same batch share an identical name).

Additional minor improvements include cancellation guards for rapid quality slider updates, a keyboard-accessible lightbox preview modal, and unit tests for filename preservation, file validation, and size formatting.

## Features

- Local client-side compression for **JPG, JPEG, PNG, and WEBP** (files never leave your device)
- Adjustable quality slider (`0%–100%`, default `60%`)
- Automatic fallback to the original file if compression would increase file size
- Single-file download and batch **Download All (ZIP)**
- Built-in image preview modal (supports `Escape`, `ArrowLeft`, `ArrowRight`)
- Light, dark, and system theme support

## Getting Started

No API keys, environment variables, or backend server are required to run this app.

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Run unit tests
npm test

# Type-check
npm run lint

# Build for production
npm run build
```

## Project Structure

```text
├── public/                     # Static icons and logo assets
├── src/
│   ├── components/             # React UI components
│   ├── hooks/                  # useDragAndDrop & useImageCompression hooks
│   ├── lib/                    # Pure utilities, validation, compression & downloads
│   │   ├── *.test.ts           # Node built-in unit tests
│   ├── types/                  # Shared TypeScript interfaces
│   ├── App.tsx                 # Main application shell
│   ├── index.css               # Tailwind CSS v4 styles and theme tokens
│   └── main.tsx                # Application entry point
├── index.html                  # HTML entry point
├── LICENSE                     # MIT License (upstream + fork notice)
├── package.json                # Scripts and dependencies
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite build configuration
```

## License

Licensed under the [MIT License](./LICENSE).

- Original work © 2025 Abue Ammar ([abue-ammar/image-compressor](https://github.com/abue-ammar/image-compressor))
- Fork modifications © 2026 Image Compressor Web Fork Contributors

Built with open-source libraries including React, Vite, Tailwind CSS, [compressorjs](https://github.com/fengyuanchen/compressorjs), [JSZip](https://github.com/Stuk/jszip), [Sonner](https://github.com/emilkowalski/sonner), and [Lucide](https://lucide.dev/).
