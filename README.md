# Recipe Finder

Recipe Finder is a responsive single-page application built with React. It allows users to search for recipes by name or cuisine, sort results by cook time, and filter by tags. The app demonstrates clean code practices, client-side sorting and filtering, and responsive design.

## Features
- Global search bar for recipes by name or cuisine.
- Display recipes in a grid format with attributes like name, cuisine, cook time, and tags.
- Client-side sorting by cook time (ascending/descending).
- Client-side filtering by tags.
- Responsive design for various screen sizes.
- Lazy loading for optimized performance.

## Prerequisites
- Node.js (>= 14.x)
- npm or yarn

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd search-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the App
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:5173`.

## Build for Production
1. Build the app:
   ```bash
   npm run build
   ```
2. Serve the production build:
   ```bash
   npm run preview
   ```

## Folder Structure
- `src/components`: Contains reusable UI components like `SearchBar` and `RecipeGrid`.
- `src/assets`: Static assets like images.
- `public`: Public files served directly.

## Environment Variables
- Configure the backend API base URL in `vite.config.js` if needed.

## Testing
- Unit tests are written using Jest and React Testing Library.
- Run tests with:
  ```bash
  npm test
  ```

## License
This project is licensed under the MIT License.
