## User Catalog – React + TypeScript

This project implements a simple user catalog page based on the public DummyJSON Users API.

The page shows a list of users with basic information (name, email, avatar, etc.), supports search by name, and provides pagination.  
The UI is built with Tailwind CSS and React, and remote data is managed via small custom hooks.

### Tech stack

- **React** + **TypeScript** (Vite)
- **Tailwind CSS** (utility‑first styling, via `@tailwindcss/postcss`)
- **Custom hooks** for data fetching and pagination

---

### Requirements from the task

- **User list**: show name, email, avatar and some additional info
- **Search**: search users by name (via DummyJSON search endpoint)
- **Pagination**: using `limit`, `skip` and `total` from the API
- **API**: `https://dummyjson.com/docs/users`

Endpoints used:

- `GET /users?limit=10&skip=0` – base list with pagination
- `GET /users/search?q=Emily&limit=10&skip=0` – search with pagination

---

### How to run the project

#### 1. Install dependencies (Yarn)

```bash
yarn install
```

#### 2. Configure environment (optional)

By default the app uses the DummyJSON base URL:

```bash
VITE_API_BASE_URL=https://dummyjson.com
```

This should be present in the local `.env` file.  
If you want to point to a different API, change `VITE_API_BASE_URL` in `.env`.

#### 3. Start the development server

```bash
yarn dev
```

Then open the URL that Vite prints in the console (by default it is usually `http://localhost:5173`).

#### 4. Build for production

```bash
yarn build
```

#### 5. Preview production build (optional)

```bash
yarn preview
```

---

### Node.js version note

The project was scaffolded with a Vite template that depends on `@vitejs/plugin-react@5.1.4` and `vite@7.x`.  
These packages declare the following Node engine requirement:

- **Required**: `^20.19.0 || >=22.12.0`  

---

### Project structure & architecture (key parts)

- `src/App.tsx`  
  Main page layout and orchestration.  
  - Holds the current **search input**, the **debounced search query**, and syncs the **total count** for pagination.  
  - Wires together the `SearchBar`, `UserList`, and `Pagination` components.

- `src/hooks/useUsers.ts`  
  Custom hook responsible for **data fetching** from the API.  
  - Accepts `{ page, limit, search }`.  
  - Chooses the correct endpoint based on whether `search` is empty or not.  
  - Manages `users`, `total`, `isLoading`, and `error` state internally.  
  - Reads the base URL from `import.meta.env.VITE_API_BASE_URL`, falling back to `https://dummyjson.com`.

- `src/hooks/usePagination.ts`  
  Encapsulates **pagination logic**.  
  - Keeps the current `page` and exposes `limit`, `totalPages`, and `setPage`.  
  - Is given the current `total` from `useUsers` so it can compute the number of pages.

- `src/components/SearchBar.tsx`  
  Controlled search input.  
  - Receives `search` and `onSearch` from `App`.  
  - Calls `onSearch` on each keystroke; debouncing is handled in `App` using `useEffect`, which updates the actual query after a short delay and resets the page to 1.

- `src/components/UserList.tsx`  
  Pure presentation component for the **users table/list**.  
  - Renders loading, error, empty states, and the list of `UserCard` components.  
  - Shows “showing X–Y of Z users” based on the `page`, `limit`, and `total` props.

- `src/components/UserCard.tsx`  
  Small, focused card displaying a single user’s avatar and summary info (name, username, email, company, location, age, phone).

- `src/components/Pagination.tsx`  
  Pure pagination UI.  
  - Receives `page`, `limit`, `total`, `isLoading`, and `onPageChange`.  
  - Calculates page buttons, previous/next availability, and calls `onPageChange` when the user navigates.

- `src/index.css`  
  Tailwind CSS entry using the new Tailwind v4 `@import 'tailwindcss';` syntax, plus a small custom utility (`container-responsive`).

- `postcss.config.mjs`  
  PostCSS configuration using `@tailwindcss/postcss` and `autoprefixer`.

The architecture is intentionally simple: **`App` owns page-level state**, **custom hooks** encapsulate data fetching and pagination logic, and **components are mostly presentational**, making the flow easy to read and reason about.
