# ChromaForge

ChromaForge is a free, open-source desktop tool for mapping a 2D reference image onto a 3D printing model. Import and colorization happen locally; files are not uploaded.

The repository root also contains the public product website, available in English, German, French, Simplified Chinese, Spanish, Japanese, and Korean. The homepage routes visitors to dedicated macOS, Windows, and Linux download pages. Direct download buttons always resolve to the latest published platform installer; the Additional Releases link opens the release archive.

## Features

- Native Electron desktop shell for macOS, Windows, and Linux.
- 3D input: 3MF, STL, OBJ, AMF, STEP/STP.
- Reference image input: JPEG, PNG, SVG, TIFF, HEIF/HEIC, and WebP.
- Planar and tri-planar projection, automatic alignment that rotates star-like models to match the reference silhouette, rotation, scale, offsets, and a perceptually matched 2–16 color palette (12 by default) that filters photo shadows and highlights when choosing filament colors.
- Interactive Three.js viewport with orbit/zoom, dark/light themes, drag and drop, and native save dialog.
- Desktop interface in English, German, French, Simplified Chinese, Spanish, Japanese, and Korean. The app detects the system language on first launch when supported, and remembers the selected language.
- Export as 3MF, OBJ, AMF, or STL. STL has no standard color support and is exported as geometry only with a warning.

## Tech stack and layout

```text
chroma-forge/
├── electron/
│   ├── main.cjs          # Native window and save dialog
│   └── preload.cjs       # Minimal isolated renderer API
├── scripts/
│   └── dev.cjs           # Starts Vite and Electron together
├── src/
│   ├── colorize.js       # Projection and palette quantization
│   ├── exporters.js      # 3MF, OBJ, AMF, and STL serializers
│   ├── i18n.js           # Desktop UI translations and language preference
│   ├── index.html        # Desktop UI
│   ├── renderer.js       # Import, preview, UI interactions
│   └── styles.css
├── test/                 # Node test-runner coverage
├── vite.config.js        # Bundling and local OpenCascade assets
├── package.json
└── LICENSE               # MIT
```

Electron, Vite, Three.js, JSZip, occt-import-js, UTIF, and heic2any are open-source components. The app does not require an account or network connection after installation. Models and reference photos remain on-device.

## Run from source

Requirements: Node.js 20.19+ or 22.12+, npm, and a supported desktop environment with WebGL.

```sh
npm install
npm run dev
```

To run the production bundle locally:

```sh
npm start
```

To run focused unit tests and create platform installers:

```sh
npm test
npm run package:linux     # Portable AppImage
npm run package:windows   # NSIS installer
npm run package:mac       # Universal macOS dmg (Apple silicon + Intel)
```

Build each native installer on its target OS (macOS signing/notarization is not configured). Electron Builder's host and packaging requirements apply.

To publish installers, push a version tag such as `v2.1.0`. The GitHub Actions release workflow builds on macOS, Windows, and Linux, attaches the installers and `SHA256SUMS.txt`, and publishes that release. The website automatically links visitors to the matching installer from the latest published release.

The GitHub Pages website is `index.html` at the repository root. `platform-redirect.js` detects the visitor OS and sends them to `mac.html`, `windows.html`, or `linux.html`. The language selector offers English, German, French, Simplified Chinese, Spanish, Japanese, and Korean, and can detect the browser language automatically. Downloads show a thank-you confirmation. Each platform page displays the matching direct installer and its GitHub-provided SHA-256 digest. The macOS DMG opens with the app and an Applications shortcut for drag-and-drop installation. Linux offers the portable AppImage and a generated command to download, mark executable, and launch it. `site.css` and `os-pages.css` style the responsive pages; `os-download.js` resolves each installer URL and digest from the latest release.

## Workflow

1. Add a 3D model and a reference image, or drop either into the viewport.
2. Choose planar, tri-planar, or palette mapping; adjust projection and filament count.
3. Pick an export format and save. The suggested name is `[original_model_name] colorized.[format]`.

Color assignment is per triangle. The generated palette is a compact image-derived approximation, not a slicer-specific filament/material profile. OBJ stores vertex colors in the common extended `v x y z r g b` form; OBJ readers vary in support for this extension. 3MF uses base-material color properties; AMF uses colored material volumes. Verify color/material support in the target slicer.

## Format notes

- 3MF, STL, OBJ, and AMF are parsed with the corresponding Three.js loaders. STEP/STP is triangulated locally by OpenCascade through WebAssembly.
- TIFF uses UTIF; HEIC/HEIF is converted locally by heic2any. Animated or multi-page inputs use the first frame/page.
- Exported 3MF and AMF contain triangulated geometry and per-triangle materials. They do not preserve original assemblies, units, metadata, or editable CAD features.
- STL is geometry only. Color extensions used by some slicers are non-standard and are intentionally not emitted.

## License

MIT. See [LICENSE](LICENSE). Third-party dependencies retain their respective licenses.
