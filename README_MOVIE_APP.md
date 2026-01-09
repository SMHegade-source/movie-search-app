# 🎬 Movie Search App

A modern, responsive Single Page Application (SPA) for searching and discovering movies. Built with React, this app uses the OMDB API to fetch real movie data and provides an intuitive interface to browse, search, and view detailed information about movies.

## Features

- 🔍 **Real-time Movie Search**: Search for movies instantly as you type
- 🎥 **Dynamic Movie Grid**: Beautiful grid layout that adapts to different screen sizes
- 📋 **Detailed Movie Information**: Click any movie to view comprehensive details including plot, cast, awards, and ratings
- ⭐ **IMDb Ratings**: View movie ratings directly from IMDb data
- 🎨 **Modern UI**: Responsive design with smooth animations and gradient backgrounds
- ⚡ **React Hooks**: Built with modern React patterns using useState and useEffect
- 📱 **Mobile Friendly**: Fully responsive design for all device sizes

## Technologies Used

- **React 19** - UI library with React Hooks
- **Vite** - Fast build tool and development server
- **JavaScript (ES6+)** - Modern JavaScript features
- **CSS3** - Responsive styling with animations
- **OMDB API** - Third-party movie database API

## Project Structure

```
src/
├── App.jsx                 # Main application component
├── App.css                 # Main application styles
├── index.css              # Global styles
├── main.jsx               # Application entry point
└── components/
    ├── SearchBar.jsx      # Search input component
    ├── MovieCard.jsx      # Individual movie card component
    └── MovieDetails.jsx   # Movie details modal component
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Component Overview

### SearchBar Component
- Handles user input for movie searches
- Real-time search as user types
- Integrates with the main App component via `onSearch` callback

### MovieCard Component
- Displays movie poster, title, and year
- Clickable to view full details
- Handles missing poster images with placeholder

### MovieDetails Component
- Modal overlay displaying comprehensive movie information
- Shows plot, cast, director, genre, ratings, and awards
- Close button and click-outside-to-close functionality
- Responsive layout for different screen sizes

### App Component (Main)
- Manages search state and movie data
- Handles API calls to OMDB API
- Manages loading, error, and detail view states
- Orchestrates component communication

## How to Use

1. **Search**: Type a movie title in the search bar
2. **Browse**: View search results as a grid of movie cards
3. **Explore**: Click any movie card to view detailed information
4. **Go Back**: Click the close button or outside the modal to return to search results

## API Integration

This app uses the **OMDB API** (Open Movie Database):
- **Base URL**: `https://www.omdbapi.com/`
- **API Key**: Free tier available at [omdbapi.com](http://www.omdbapi.com)
- **Rate Limit**: 1000 requests/day on free tier

### To use your own API key:
Update the `API_KEY` variable in `src/App.jsx`:
```javascript
const API_KEY = 'your-api-key-here'
```

## Features Explained

### React Hooks Implementation
- **useState**: Manages movies, loading state, errors, search term, and selected movie
- **useEffect**: Can be added for side effects like auto-search debouncing

### Dynamic Rendering
- Conditional rendering based on search results, loading state, and errors
- Dynamic grid layout that adjusts to screen size
- Modal dynamically displays movie information

### Responsive Design
- Mobile-first approach
- Grid layout adapts: 4 columns on desktop → 3 on tablets → 1 on mobile
- Touch-friendly interface

## Styling

The app uses:
- **CSS Grid**: For responsive movie card layout
- **Flexbox**: For component alignment
- **CSS Gradients**: Purple gradient background
- **Animations**: Smooth transitions and hover effects
- **Media Queries**: Responsive breakpoints at 768px and 480px

## Performance Optimizations

- Efficient state management with React Hooks
- Optimized API calls (avoiding unnecessary requests)
- CSS transitions for smooth animations
- Lazy loading of images with placeholders

## Error Handling

- API error messages displayed to users
- Network error handling with user-friendly messages
- Graceful fallback for missing movie data (posters, etc.)

## Future Enhancements

- Add favorites/watchlist functionality
- Implement pagination for search results
- Add search filters (year, genre, type)
- User authentication and personalization
- Integration with additional APIs (Rotten Tomatoes, TMDB)
- Dark mode toggle
- Search history

## License

This project is open source and available under the MIT License.

## Author

Created as a demonstration of modern React development practices.

---

**Enjoy discovering movies! 🍿🎬**
