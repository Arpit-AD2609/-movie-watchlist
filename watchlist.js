
// API key for OMDb API
const apiKey = '';

// Retrieve the saved IMDb IDs from localStorage
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

// Retrieve the container where movies will be displayed
const movieContainer = document.getElementById("movie-container");


// ==========================================
// DISPLAY WATCHLIST
// ==========================================

async function displayWatchlist() {

    // Retrieve the latest watchlist from localStorage
    watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    // Create an empty string to store generated HTML
    let newHtml = '';

    // Check whether the watchlist is empty
    if (watchlist.length === 0) {

        movieContainer.innerHTML = `
            <div class="empty-state">
                <h2>Your watchlist is empty.</h2>
                <p>Add movies to start building your watchlist.</p>
                <a href="index.html">+ Explore Movies</a>
            </div>
        `;

        return;
    }

    // Display loading animation while retrieving movies
    movieContainer.innerHTML = `
        <div class="loading-message">
            <div class="loader"></div>
            <p>Loading your watchlist...</p>
        </div>
    `;

    try {

        // Loop through all the stored IMDb IDs
        for (let i = 0; i < watchlist.length; i++) {

            // Retrieve the IMDb ID of the current movie
            const movieID = watchlist[i];

            // Fetch movie details using the IMDb ID
            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${apiKey}&i=${movieID}`
            );

            // Check whether the HTTP request succeeded
            if (!response.ok) {
                throw new Error("Unable to retrieve movie");
            }

            // Convert the JSON response into a JavaScript object
            const movieData = await response.json();

            // Skip movies whose information could not be retrieved
            if (movieData.Response === 'False') {
                console.log(movieData.Error);
                continue;
            }

            // Display the movie information in the console
            console.log(movieData);

            // Generate the HTML for the current movie
            newHtml += `
                <div class="movie">

                    <div class="movie-poster-container">

                        <img
                            src="${movieData.Poster}"
                            alt="${movieData.Title}"
                            class="movie-poster"
                        >

                    </div>

                    <div class="movie-details">

                        <div class="movie-header">

                            <h3 class="movie-title">
                                ${movieData.Title}
                            </h3>

                            <span class="movie-imdbRating">
                                ⭐ ${movieData.imdbRating}
                            </span>

                        </div>

                        <div class="movie-info">

                            <span class="movie-year">
                                ${movieData.Released}
                            </span>

                            <span class="movie-runtime">
                                ${movieData.Runtime}
                            </span>

                            <span class="movie-genre">
                                ${movieData.Genre}
                            </span>

                        </div>

                        <div class="movie-description">

                            <p class="movie-plot">
                                ${movieData.Plot}
                            </p>

                        </div>

                        <div class="movie-actions">

                            <button
                                class="watchlist-btn remove-btn"
                                data-id="${movieData.imdbID}"
                                type="button"
                            >
                                − Remove from Watchlist
                            </button>

                        </div>

                    </div>

                </div>
            `;
        }

        // Display all the generated movie cards
        if (newHtml !== '') {

            movieContainer.innerHTML = newHtml;

        } else {

            movieContainer.innerHTML = `
                <h2 class="error">
                    Unable to retrieve your saved movies.
                </h2>
            `;
        }

    } catch (error) {

        // Display unexpected errors in the console
        console.log(error);

        // Display an error message on the webpage
        movieContainer.innerHTML = `
            <h2 class="error">
                Something went wrong while loading your watchlist.
                Please try again.
            </h2>
        `;
    }
}


// ==========================================
// REMOVE MOVIES FROM WATCHLIST
// ==========================================

// Listen for clicks inside the movie container
movieContainer.addEventListener("click", function(e) {

    // Identify whether a remove button was clicked
    const button = e.target.closest(".remove-btn");

    // Ignore clicks on other elements
    if (!button) {
        return;
    }

    // Retrieve the IMDb ID from the clicked button
    const movieID = button.dataset.id;

    // Retrieve the latest watchlist from localStorage
    watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    // Remove the selected movie ID from the array
    watchlist = watchlist.filter(id => id !== movieID);

    // Save the updated array to localStorage
    localStorage.setItem("watchlist", JSON.stringify(watchlist));

    // Remove the selected movie card from the webpage
    button.closest(".movie").remove();

    // Display the empty state if no movies remain
    if (watchlist.length === 0) {
        displayWatchlist();
    } else if (!movieContainer.querySelector(".movie")) {

        movieContainer.innerHTML = `
            <h2 class="error">
                Remaining saved movies could not be loaded.
            </h2>
        `;
    }

    // Display the updated watchlist in the console
    console.log(watchlist);
});


// ==========================================
// INITIALIZE WATCHLIST PAGE
// ==========================================

// Execute the function when the webpage loads
displayWatchlist();
