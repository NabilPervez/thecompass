# The Compass

**Your Compass** is a "Guidance Engine" designed to route users through 10 distinct intellectual paths to understanding Islam.

## Architecture

The project uses Next.js 15 (App Router) with Tailwind CSS.

### Core Components

*   **Compass Wheel**: An interactive SVG component (`src/components/Compass.tsx`) that allows users to explore the 10 Paths.
*   **Dynamic Path Pages**: `src/app/path/[slug]/page.tsx` renders the content for each path based on the configuration in `src/lib/constants.ts` and `src/lib/path-content.ts`.

### Paths

1.  **Logic** (Atheist/Skeptic)
2.  **Science** (Empiricist)
3.  **Christianity** (People of the Book)
4.  **Judaism** (People of the Book)
5.  **Eastern** (Hindu/Buddhist)
6.  **Spirituality** (Seeker)
7.  **Gender** (Social/Feminist)
8.  **Justice** (Activist/Political)
9.  **History** (Intellectual)
10. **Universal** (Agnostic/New Age)
