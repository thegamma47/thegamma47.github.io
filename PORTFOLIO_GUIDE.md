# Gamma's Portfolio — Handoff & Customization Guide

This folder (`Gamma's Portfolio`) is an **independent copy** of `portfolio 2.o`.
Editing files here **never modifies** `portfolio 2.o` or `saurabh.dev`.

## Design System (Do Not Break)
- **Primary Reference:** `https://www.andreysol.in/` (3D Three.js point-cloud diorama rooms, `Archivo` condensed heavy + `JetBrains Mono`, `#0b0b0c` dark / `#f3f3f0` light rooms, surgical `#ff5a1f` single accent, `mix-blend-mode: difference` HUD, glyph-scramble text, 8-dot stepped preloader, bottom timeline scrubber rail).
- **Secondary References:**
  - `/gallery` (`https://audreychoustudios.com/` + `andreysol.in/photos`): `32px` graph paper, Masonry schematics, SVG Constellation Map, and Index List.
  - `/lab` (`https://www.rathinsharma.com/`): Domain-native interactive engineering/lifecycle simulators.
- **Anti-Slop Rule:** No purple/cyan gradient headings, no glowing SaaS pills, no generic bento cards.

## Exact Files to Update for Brother's Details
1. `src/data/exhibition.ts` — **Main data source**:
   - `PROFILE`: name, upper, handle, role, subline, location, university, degree, email, github, linkedin, instagram, availability.
   - `EXHIBITION_STOPS`: 9 scrollable 3D rooms (`id`, `index`, `railLabel`, `year`, `role`, `title`, `summary`, `whatIDid`, `chips`, `links`, `roomTheme`, `sculpture`).
   - `ARCHIVE_PROJECTS`: all projects shown in `/gallery` (Schematics, Constellation Map, Index List) and `/resume`.
2. `src/components/EngineeringLab.tsx` — Replace `LIFECYCLE_LAYERS`, the simulator, and comparison table with interactive artifacts matching his domain/projects.
3. `src/app/resume/page.tsx` — Update education timeline (`2025 — 2029` / university / degree / highlights) and selected projects slice.
4. `src/app/icon.svg` & `src/app/layout.tsx` — Update monogram initials (currently `SR`) and metadata.
5. `src/components/DioramaStage.tsx` — Optionally tune or add `SculptureKind` 3D point-cloud shapes if his projects need custom 3D forms.
6. `src/components/ExhibitionExperience.tsx` — Clock timezone (`Asia/Kolkata`) and top-bar social links if needed.

## Run Locally
```powershell
cd "Gamma's Portfolio"
npm run dev
```
