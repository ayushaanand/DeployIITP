# Academic Portfolio: Prof. A. K. Thakur

A premium, high-performance academic portfolio built with Next.js, React, Tailwind CSS, and Framer Motion. This application serves as a comprehensive digital presence for Prof. A. K. Thakur, detailing research verticals, publication archives, academic mentorship, and TRL-9 commercial-ready products.

## Project Architecture & Data Structure

The application follows a clean separation of concerns, decoupling UI components from the underlying content. All core content is driven by structured JSON data located in `src/data/`, allowing for rapid updates without touching React component logic:

- `profile.json`: Core identity, contact information, and top-level research areas.
- `academics.json`: Course structures, awards, editorial boards, and society memberships (includes external asset linking for partner logos).
- `research.json`: Laboratory equipment statuses, funding information, and current PhD students.
- `publications.json`: Extensive archive of journals, conferences, and books/patents.
- `products.json`: Commercial-ready products with TRL specifications and technical overviews.
- `experience.json`: Institutional leadership and career trajectory.

*Note on Assets: Originally, `academics.json` dynamically pulled in society and consultancy logos from external servers (`aktenergy.in`). These external HTTP bindings allow dynamic external asset linking without bloating the local repository.*

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom semantic design tokens
- **Animations**: Framer Motion for performant, layout-aware micro-interactions
- **Icons**: Lucide React
- **Typography**: Inter (sans) & Space Mono (monospace metric counters)

## Code Quality & Aesthetic Improvements

During the development lifecycle, significant focus was placed on maintaining rigorous code quality and implementing a premium, geometry-driven UI:

1. **Strict Semantic Tokenization**: We migrated away from hardcoded utility colors (e.g., `bg-blue-900`) to a strict semantic token system (`bg-surface`, `text-brand`, `bg-action`, `text-prestige`). This guarantees that aesthetic redesigns (like switching from a stark white theme to a warm alabaster/navy theme) require zero component-level rewrites, only root CSS variable updates.
2. **Linting & Best Practices**: We strictly enforced ESLint and Tailwind class sorting rules. We mitigated arbitrary value usage (`w-[10px]`) in favor of standardized design tokens to prevent UI fragmentation.
3. **Optimized Layout Resilience**: Implemented dynamic CSS Grid rules with robust flex alignments (e.g., `justify-center h-full`) ensuring that UI components gracefully fallback and stay perfectly aligned even when expected assets (like external logos) fail to load or are omitted.
4. **Premium Micro-Interactions**: Hover states were carefully engineered to avoid jarring layout shifts. Instead of physically translating elements on hover, we utilize performant `box-shadow` transitions (`shadow-card-hover`) that emit a diffused, pure gold glow, ensuring the DOM remains stable while providing elite tactile feedback.
5. **Structural Typography**: Replaced generic text blobs with distinct typographic hierarchy, utilizing "Eyebrow" tags (monospace, widely tracked, uppercase headers) and horizontal gold dividing rules to anchor sections with a distinct, consultancy-grade architectural feel.

## Running Locally

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
