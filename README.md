Contact Directory Dashboard

A responsive, high-performance contact directory built with Next.js 14, TanStack Query v5, and shadcn/ui. This project demonstrates modern frontend patterns including server/client component separation, efficient server-state caching, and mobile-first responsive design.

🚀 Features

- Full CRUD Operations: Create, Read, and Delete contacts (simulated via JSONPlaceholder API).

- Adaptive UI: Automatically switches between a shadcn Table for desktop and a Card-based layout for mobile devices.

- Server State Management: Utilizes TanStack Query (v5) for caching, loading states, and automatic re-fetching.

- Professional Styling: Dark-themed UI using "Deep Charcoal" and "Electric Blue" with Tailwind CSS.

- Feedback System: Real-time notifications using Sonner for successful/failed actions.

.

🛠️ Technical Stack

- Framework: Next.js 14 (App Router)

- State Management: TanStack Query v5 (React Query)

- Styling: Tailwind CSS

- UI Components: shadcn/ui

- Icons: Lucide React

- HTTP Client: Axios

📂 Project Structure

```text
src/
├── app/                  # App Router: Layouts and the main page.js
├── components/
│   ├── dashboard/        # Main dashboard layout and view-switching logic
│   ├── contactModal/     # Feature-specific components (Form/Dialog logic)
│   ├── loading/          # Skeleton loaders for better UX
│   ├── providers/        # Context providers (QueryClientProvider)
│   └── ui/               # Reusable shadcn/ui components (Table, Button, etc.)
├── hooks/                # Custom hooks (Encapsulating TanStack Query logic)
└── lib/                  # Shared utilities (cn helper)
```

🧠 Thought Process & Architecture

1. Separation of Concerns
   I moved the data fetching logic into a custom hook (useContacts.js). This keeps the UI components clean and ensures that the dashboard only cares about how to render the data, while the hook manages how to get the data.

2. Client vs. Server Components
   The root layout and initial page structure are kept as Server Components for performance. Interactive elements like the ContactModal and the Dashboard table/list are Client Components to handle state and TanStack Query hooks.

3. Responsive Strategy
   Instead of simply shrinking the table for mobile—which creates horizontal scrolling issues—I implemented a "Layout Switcher." On mobile (< 768px), the app renders high-quality cards, ensuring the interface remains functional and professional on any device.

4. Toast Notifications with Sonner

- I chose Sonner over the standard shadcn toast component for several key reasons:

- Superior DX (Developer Experience): Sonner offers a much cleaner, promise-based API and doesn't require complex context wrapping for basic usage.

- Performance: It is extremely lightweight and handles multiple overlapping notifications more gracefully than traditional toast libraries.

- Aesthetics: Out of the box, Sonner provides a more refined, modern look that perfectly complements the "Deep Charcoal" and "Electric Blue" theme of the dashboard.

⚙️ Getting Started

Prerequisites

- Node.js 18+

- npm or yarn

Installation

1. Clone the repository:

git clone https://github.com/nasim-ferdous/contact-directory-dashboard.git

2. Install dependencies:

npm install

3. Run the development server:

npm run dev

4. Open the app:

Navigate to http://localhost:3000
