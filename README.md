# Product Explorer Dashboard

A modern, responsive product exploration web application built with Next.js, TypeScript, and Tailwind CSS. Browse products from the FakeStore API with advanced filtering, search, favorites, and detailed product views.

## Features

### Core Features ✅

- **Product Listing Page**
  - Fetches products from [FakeStore API](https://fakestoreapi.com/products)
  - Responsive grid layout displaying product image, title, price, and category
  - Loading states with skeleton loaders
  - Comprehensive error handling with retry functionality

- **Search & Filtering**
  - Real-time client-side search by product title
  - Category filtering with visual category buttons
  - Combined search and filter functionality

- **Product Details Page**
  - Dynamic routing using Next.js App Router (`/products/[id]`)
  - Detailed product view with large image, full description, rating, and price
  - Navigation back to product listing

- **Favorites Feature**
  - Mark/unmark products as favorites with heart icon
  - Persistent storage using localStorage
  - Filter to show only favorited products
  - Favorites count indicator
  - Cross-component state synchronization

- **Responsive Design**
  - Mobile-first approach
  - Optimized layouts for mobile, tablet, and desktop
  - Touch-friendly interactive elements

### Bonus Features ⭐

- **Sorting**
  - Sort by price (low to high, high to low)
  - Sort by name (A to Z, Z to A)
  - Default sorting option

- **Accessibility**
  - ARIA labels on interactive elements
  - Keyboard navigation support
  - Semantic HTML structure
  - Focus indicators

- **Performance**
  - Server Components for product details page
  - Optimized image loading with Next.js Image component
  - Efficient client-side filtering and sorting
  - Memoized computations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: FakeStore API

## Project Structure

```
react_test/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                 # Product listing page
│   ├── products/
│   │   └── [id]/
│   │       ├── page.tsx         # Product details page
│   │       └── not-found.tsx    # 404 page
│   └── globals.css              # Global styles
├── components/
│   ├── ProductCard.tsx         # Product card component
│   ├── FavoritesButton.tsx     # Favorite toggle button
│   ├── SearchBar.tsx           # Search input component
│   ├── CategoryFilter.tsx      # Category filter buttons
│   ├── FavoritesFilter.tsx     # Favorites filter toggle
│   ├── SortSelect.tsx          # Sorting dropdown
│   ├── LoadingSpinner.tsx      # Loading spinner
│   ├── ProductSkeleton.tsx     # Skeleton loader
│   └── ErrorDisplay.tsx        # Error state component
├── hooks/
│   └── useFavorites.ts         # Favorites state hook
├── lib/
│   ├── api.ts                  # API utility functions
│   ├── favorites.ts            # localStorage favorites utilities
│   └── utils.ts                # Helper functions
└── types/
    └── product.ts              # TypeScript type definitions
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react_test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Browse Products**: View all available products in a responsive grid layout
2. **Search**: Use the search bar to find products by title
3. **Filter**: Click category buttons to filter products by category
4. **Sort**: Use the sort dropdown to organize products by price or name
5. **Favorites**: Click the heart icon on any product card to add it to favorites
6. **View Details**: Click on any product card to see detailed information
7. **Favorites Filter**: Toggle the favorites filter to show only your favorited products

## Assumptions & Trade-offs

### Assumptions

- The FakeStore API is available and stable
- Users have JavaScript enabled (required for client-side features)
- localStorage is available (for favorites persistence)
- Modern browser support (ES6+)

### Trade-offs

1. **Client-side Filtering/Sorting**: 
   - Chosen for instant feedback and better UX
   - Trade-off: All products are loaded upfront (acceptable for ~20 products)

2. **localStorage for Favorites**:
   - Simple, no backend required
   - Trade-off: Favorites are device-specific, not synced across devices

3. **Server Components for Details**:
   - Better SEO and initial load performance
   - Trade-off: Favorites button requires client component wrapper

4. **No Pagination**:
   - Simplified implementation for demo purposes
   - Trade-off: All products loaded at once (acceptable for small dataset)

## Code Quality

- ✅ Full TypeScript coverage with no `any` types
- ✅ Reusable, composable components
- ✅ Clean separation of concerns (components, hooks, utilities)
- ✅ Proper error handling throughout
- ✅ Accessible UI components
- ✅ Responsive design patterns
- ✅ Meaningful variable and function names

## Future Enhancements

Potential improvements for production:

- [ ] Add pagination or infinite scroll for large product lists
- [ ] Implement dark mode toggle
- [ ] Add unit tests with Jest and React Testing Library
- [ ] Add E2E tests with Playwright or Cypress
- [ ] Implement cart functionality
- [ ] Add product reviews and ratings display
- [ ] Optimize images with Next.js Image optimization
- [ ] Add loading states for individual product cards
- [ ] Implement error boundaries
- [ ] Add analytics tracking

## License

This project is created for a technical assignment.

## Contact

For questions or feedback, please refer to the assignment submission form.
