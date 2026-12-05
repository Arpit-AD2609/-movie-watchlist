apiKey=''  

document.getElementById("search-form").addEventListener("submit", function (e) {

    // Prevent the webpage from reloading
    e.preventDefault();

    // Retrieve the movie title entered by the user
    const movieTitle = document.getElementById("movie-title").value;

    // First API request: Search for matching movies
    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(movieTitle)}`)
        .then(response => response.json())
        .then(async data => {

            let html = ``;

            // Check whether the API found any movies
            if (data.Response === 'False') {

                document.getElementById("movie-container").innerHTML = `
                    <h2 class="error">${data.Error}</h2>
                `;

            } else {

                // Loop through all matching movies
                for (let i = 0; i < data.Search.length; i++) {

                    // Retrieve the IMDb ID of the current movie
                    const movieID = data.Search[i].imdbID;

                    // Second API request: Retrieve detailed movie information
                    const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${movieID}`);

                    // Convert the API response into a JavaScript object
                    const movieData = await response.json();

                    console.log(movieData);

                    // Skip movies whose details could not be retrieved
                    if (movieData.Response === 'False') {
                        continue;
                    }

                    // Generate HTML for the current movie
                    html += `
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
                                        class="watchlist-btn"
                                        data-id="${movieData.imdbID}"
                                        type="button"
                                    >
                                        + Watchlist
                                    </button>
                                </div>

                            </div>

                        </div>
                    `;
                }

                // Display all movie cards after the loop finishes
                document.getElementById("movie-container").innerHTML = html;
            }
        })

        // Handle unexpected API or network errors
        .catch(error => {

            console.log(error);

            document.getElementById("movie-container").innerHTML = `
                <h2 class="error">
                    Something went wrong. Please try again.
                </h2>
            `;
        });
});


// Retrieve the existing watchlist or initialize an empty array
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

// Listen for clicks inside the movie container
document.getElementById("movie-container").addEventListener("click", function(e) {

    // Identify whether a watchlist button was clicked
    const button = e.target.closest(".watchlist-btn");

    // Ignore clicks on other elements
    if (!button) {
        return;
    }

    // Retrieve the IMDb ID from the button
    const movieID = button.dataset.id;

    // Retrieve the latest saved watchlist
    watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    // Check whether the movie is already saved
    if (!watchlist.includes(movieID)) {

        // Add the IMDb ID to the array
        watchlist.push(movieID);

        // Save the updated array to localStorage
        localStorage.setItem("watchlist", JSON.stringify(watchlist));

        // Update the button appearance
        button.textContent = "✓ Added to Watchlist";
        button.classList.add("added");

    } else {

        button.textContent = "✓ Already in Watchlist";
        button.classList.add("added");

    }

    console.log(watchlist);
});