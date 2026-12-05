
# Movie Watchlist

A responsive movie discovery and personal watchlist application built with vanilla JavaScript, HTML, CSS, and the OMDb API.

The application allows users to search for movies, explore detailed movie information, and maintain a personalized watchlist that persists across browser sessions.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![OMDb](https://img.shields.io/badge/API-OMDb-111827?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active%20Development-brightgreen?style=flat-square)

---

## Live Demo

[Explore Movie Watchlist](https://movie-watchlist-ten-zeta.vercel.app/)

[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://movie-watchlist-ten-zeta.vercel.app/)

## Screenshots

### Movie Search Homepage

A minimal cinematic interface for discovering movies by title.

![Movie Search Homepage](./img1.png)

### Movie Search Results

Dynamically generated movie cards displaying posters, IMDb ratings, release dates, runtime, genres, plot descriptions, and watchlist controls.

![Movie Search Results](./img2.png)

### Personal Watchlist

A dedicated page for viewing and managing saved movies using persistent browser storage.

![Personal Watchlist](./img3.png)

---

## Features

### Movie Discovery

- Search for movies by title using the OMDb API.
- Retrieve detailed movie information using unique IMDb IDs.
- Display movie posters, IMDb ratings, runtime, release dates, genres, and plot descriptions.
- Dynamically generate movie cards using JavaScript.
- Handle unsuccessful searches and API errors.

### Watchlist Management

- Add movies to a personalized watchlist.
- Remove movies from the watchlist.
- Prevent duplicate movie entries.
- Persist saved movies using localStorage.
- Store unique IMDb IDs instead of complete movie objects.
- Retrieve updated movie information when opening the watchlist.
- Update button states when movies are added.
- Display an empty state when no movies are saved.

### User Interface

- Cinematic header design.
- Responsive layouts for desktop, tablet, and mobile.
- Interactive movie cards and buttons.
- Loading indicators on the watchlist page.
- Consistent styling across both pages.
- Keyboard accessibility and reduced-motion support.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic webpage structure |
| CSS3 | Responsive styling and layouts |
| JavaScript ES6+ | Application logic and interaction |
| OMDb API | Movie information retrieval |
| Fetch API | HTTP requests |
| Promises | Asynchronous operations |
| Async/Await | Asynchronous request handling |
| LocalStorage | Persistent browser storage |
| JSON | Data serialization and API responses |

The application is built without external JavaScript frameworks or a dedicated database.

---

## Application Architecture

```mermaid
flowchart TD
    A[User searches for a movie] --> B[Search OMDb API]
    B --> C[Receive matching movies]
    C --> D[Extract IMDb IDs]
    D --> E[Fetch detailed movie information]
    E --> F[Generate and render movie cards]
    F --> G[Add movie to watchlist]
    G --> H[Store IMDb ID in localStorage]
    H --> I[Open watchlist page]
    I --> J[Retrieve stored IMDb IDs]
    J --> K[Fetch movie details]
    K --> L[Display saved movies]
    L --> M[Remove selected movie]
    M --> H
```

---

## API Integration

The application integrates with the Open Movie Database API using two types of requests.

### Search for Movies

```http
GET https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=MOVIE_TITLE
```

This request returns an array of matching movies containing basic information such as:

- Movie title
- Release year
- IMDb ID
- Poster URL
- Media type

### Retrieve Detailed Movie Information

```http
GET https://www.omdbapi.com/?apikey=YOUR_API_KEY&i=IMDB_ID
```

This request returns detailed information about a specific movie, including its rating, runtime, genre, plot, and release date.

The application combines both requests to display detailed search results.

Official API documentation: [OMDb API](https://www.omdbapi.com/)

---

## Watchlist Data Persistence

The application uses localStorage to maintain the user's watchlist across page refreshes and browser sessions.

Instead of storing complete movie objects, the application stores an array of unique IMDb identifiers.

Example:

```json
[
    "tt1375666",
    "tt0816692",
    "tt0468569"
]
```

The watchlist page retrieves these identifiers and fetches their corresponding movie information from the API.

### Storage Operations

| Operation | Implementation |
|---|---|
| Retrieve saved movies | localStorage.getItem() |
| Save movie identifiers | localStorage.setItem() |
| Serialize data | JSON.stringify() |
| Deserialize data | JSON.parse() |
| Add movies | Array.push() |
| Prevent duplicates | Array.includes() |
| Remove movies | Array.filter() |

This approach keeps the stored data lightweight and avoids requiring a separate database, at the cost of additional API requests when loading the watchlist.

---

## Project Structure

```text
movie-watchlist/
│
├── index.html          # Movie search page
├── index.js            # Search and watchlist integration
├── index.css           # Shared application styling
│
├── watchlist.html      # Personal watchlist page
├── watchlist.js        # Watchlist retrieval and removal
│
├── assets/
│   └── header-background.jpg
│
├── img1.png            # Homepage screenshot
├── img2.png            # Search results screenshot
├── img3.png            # Watchlist screenshot
│
├── .gitignore
└── README.md
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Arpit-AD2609/movie-watchlist.git
cd movie-watchlist
```

### 2. Obtain an API Key

Register for an API key at:

https://www.omdbapi.com/apikey.aspx

### 3. Configure the Application

For local development, configure your OMDb API key in the relevant JavaScript files.

Do not commit your personal API key to the repository.

### 4. Run the Application

Open the project using a local development server, such as the Live Server extension in Visual Studio Code.

Open `index.html` to start exploring movies.

No additional dependencies or build commands are required for the current frontend implementation.

---

## JavaScript Concepts Implemented

This project demonstrates the practical application of:

- REST API integration
- HTTP requests and responses
- Query parameters and URL encoding
- Asynchronous JavaScript
- Promises and promise chaining
- Async/Await
- JSON parsing and serialization
- Arrays and nested objects
- Template literals
- Dynamic DOM manipulation
- Event listeners
- Event bubbling and delegation
- Custom HTML data attributes
- Browser storage
- Array manipulation
- Conditional rendering
- Error handling

---

## Engineering Decisions

### Vanilla JavaScript

The application uses vanilla JavaScript to keep the architecture lightweight and strengthen fundamental frontend development concepts without relying on frameworks.

### IMDb IDs as Unique Identifiers

IMDb IDs provide reliable movie identification, allowing the application to retrieve specific movies and prevent duplicate watchlist entries.

### Browser-Based Persistence

LocalStorage was selected because the application does not currently require authentication, user accounts, or cross-device synchronization.

### Event Delegation

A parent-level event listener handles interactions with dynamically generated movie buttons, avoiding the need to register separate listeners for every movie card.

### Shared Stylesheet

Both pages use a common stylesheet to maintain visual consistency and reduce duplicated CSS.

---

## Future Improvements

- [ ] Secure API integration using a serverless backend.
- [ ] Parallel API requests using Promise.all().
- [ ] API response caching.
- [ ] Search result pagination.
- [ ] Movie filtering and sorting.
- [ ] Watched and unwatched movie categories.
- [ ] Dark mode.
- [ ] Missing poster placeholders.
- [ ] Improved search loading and empty states.
- [ ] Safe rendering of external API data.
- [ ] Improved mobile experience.
- [ ] Automated testing.
- [ ] User authentication and cross-device synchronization.

---

## Project Status

The core movie discovery and watchlist management functionality has been implemented.

The project is being actively improved with a focus on performance, security, maintainability, and user experience.

---

## Acknowledgements

- [OMDb API](https://www.omdbapi.com/) — Movie information and metadata.
- [Scrimba](https://scrimba.com/) — Initial project inspiration and learning resources.

---

## Author

**Arpit Devashetti**

[GitHub](https://github.com/Arpit-AD2609)
