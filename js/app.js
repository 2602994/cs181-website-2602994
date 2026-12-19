
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// Dark Mode
const darkToggle = document.getElementById("darkToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

if (darkToggle) {
    darkToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        const theme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("theme", theme);
    });
}

// Current Year
const yearElements = document.querySelectorAll(".currentYear");

yearElements.forEach(element => {
    element.textContent = new Date().getFullYear();
});

// Load Movies from JSON

const movieGrid = document.getElementById("movieGrid");
const movieSearch = document.getElementById("movieSearch");
const genreFilter = document.getElementById("genreFilter");
const movieError = document.getElementById("movieError");

let movies = [];

const displayMovies = (movieList) => {

    movieGrid.replaceChildren();

    if (movieList.length === 0) {
        movieError.textContent = "No movies found!";
        return;
    }

    movieError.textContent = "";

    movieList.forEach(movie => {

        const card = document.createElement("article");
        card.classList.add("movie-card");

        const image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.name + " movie poster";

        const title = document.createElement("h3");
        title.textContent = movie.name;

        const category = document.createElement("p");
        category.textContent = "Genre: " + movie.category;

        const year = document.createElement("p");
        year.textContent = "Year: " + movie.year;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + movie.rating + "/10";

        const link = document.createElement("a");
        link.href = `details.html?id=${movie.id}`;
        link.textContent = "View Details";
        // Add to Watchlist Button

const watchButton = document.createElement("button");

watchButton.textContent = "Add to Watchlist";

watchButton.addEventListener("click", () => {

    const saved = JSON.parse(
        localStorage.getItem("watchlist") || "[]"
    );

    const alreadySaved = saved.some(
        item => item.id === movie.id
    );

    if (alreadySaved) {
        watchButton.textContent = "Already Added";
        return;
    }

    saved.push(movie);

    localStorage.setItem("watchlist", JSON.stringify(saved));

    watchButton.textContent = "Added!";
});

       card.append(
    image,
    title,
    category,
    year,
    rating,
    link,
    watchButton
);

        movieGrid.append(card);
    });
};

// Fetch Movie Data

const loadMovies = async () => {

    try {
        const response = await fetch("data/items.json");

        if (!response.ok) {
            throw new Error("Unable to load movie data");
        }

        movies = await response.json();

        displayMovies(movies);

    } catch (error) {
        movieError.textContent =
            "Sorry! Movies could not be loaded.";
        console.error("Movie loading error:", error);
    }
};

// Search and Genre Filter

const filterMovies = () => {

    const searchValue = movieSearch.value.toLowerCase();
    const selectedGenre = genreFilter.value;

    const filteredMovies = movies.filter(movie => {

        const matchesName =
            movie.name.toLowerCase().includes(searchValue);

        const matchesGenre =
            selectedGenre === "All" ||
            movie.category === selectedGenre;

        return matchesName && matchesGenre;
    });

    displayMovies(filteredMovies);
};

if (movieGrid && movieSearch && genreFilter) {

    movieSearch.addEventListener("input", filterMovies);

    genreFilter.addEventListener("change", filterMovies);

    loadMovies();
}

const detailsContainer =
    document.getElementById("detailsContainer");

const loadMovieDetails = async () => {
    try {
        const response = await fetch("data/items.json");

        if (!response.ok) {
            throw new Error("Movie data unavailable");
        }

        const data = await response.json();

        const params = new URLSearchParams(window.location.search);
        const movieId = Number(params.get("id"));

        const movie = data.find(item => item.id === movieId);

        if (!movie) {
            detailsContainer.textContent = "Movie not found.";
            return;
        }

        detailsContainer.replaceChildren();

        const image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.name + " movie poster";

        const title = document.createElement("h3");
        title.textContent = movie.name;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + movie.category;

        const year = document.createElement("p");
        year.textContent = "Release Year: " + movie.year;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + movie.rating + "/10";

        detailsContainer.append(
            image, title, genre, year, rating
        );

    } catch (error) {
        detailsContainer.textContent =
            "Unable to load movie details.";
        console.error(error);
    }
};

if (detailsContainer) {
    loadMovieDetails();
}

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {

    reviewForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const movie = document.getElementById("movie").value;
        const rating = document.getElementById("rating").value;
        const message = document.getElementById("message").value.trim();

        const formError = document.getElementById("formError");
        const formSuccess = document.getElementById("formSuccess");

        formError.textContent = "";
        formSuccess.textContent = "";

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !movie || !rating || !message) {
            formError.textContent = "Please fill in all fields.";
            return;
        }

        if (!emailPattern.test(email)) {
            formError.textContent = "Please enter a valid email.";
            return;
        }

        formSuccess.textContent = "Your review has been submitted!";

        reviewForm.reset();
    });
}

// Display Watchlist

const watchlistContainer =
    document.getElementById("watchlistContainer");

const displayWatchlist = () => {

    if (!watchlistContainer) return;

    watchlistContainer.replaceChildren();

    const saved = JSON.parse(
        localStorage.getItem("watchlist") || "[]"
    );

    const emptyMessage = document.getElementById("emptyMessage");

    if (emptyMessage) {
        emptyMessage.hidden = saved.length > 0;
    }

    saved.forEach(movie => {

        const card = document.createElement("article");
        card.classList.add("movie-card");

        const title = document.createElement("h3");
        title.textContent = movie.name;

        const image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.name + " movie poster";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {

            const updated = saved.filter(
                item => item.id !== movie.id
            );

            localStorage.setItem(
                "watchlist",
                JSON.stringify(updated)
            );

            displayWatchlist();
        });

        card.append(image, title, removeButton);
        watchlistContainer.append(card);
    });
};

if (watchlistContainer) {
    displayWatchlist();
}
// Movie Roulette

const rouletteButton = document.getElementById("rouletteButton");
const rouletteResult = document.getElementById("rouletteResult");

if (rouletteButton && rouletteResult) {

    rouletteButton.addEventListener("click", async () => {

        try {
            const response = await fetch("data/items.json");

            if (!response.ok) {
                throw new Error("Movie data unavailable");
            }

            const data = await response.json();

            const randomIndex = Math.floor(
                Math.random() * data.length
            );

            const selectedMovie = data[randomIndex];

            rouletteResult.textContent =
                `Tonight's movie: ${selectedMovie.name}`;

        } catch (error) {
            rouletteResult.textContent =
                "Unable to recommend a movie.";
            console.error(error);
        }
    });
}

// Movie Face-Off

const faceOffMovies = document.getElementById("faceOffMovies");
const faceOffResult = document.getElementById("faceOffResult");

if (faceOffMovies && faceOffResult) {

    const loadFaceOff = async () => {

        try {
            const response = await fetch("data/items.json");

            if (!response.ok) {
                throw new Error("Unable to load movies");
            }

            const data = await response.json();

            if (data.length < 2) {
                throw new Error("Not enough movies");
            }

            const firstIndex = Math.floor(
                Math.random() * data.length
            );

            let secondIndex;

            do {
                secondIndex = Math.floor(
                    Math.random() * data.length
                );
            } while (firstIndex === secondIndex);

            faceOffMovies.replaceChildren();

            [data[firstIndex], data[secondIndex]].forEach(movie => {

                const card = document.createElement("article");
                card.classList.add("movie-card");

                const title = document.createElement("h3");
                title.textContent = movie.name;

                const button = document.createElement("button");
                button.textContent = "Choose This Movie";

                button.addEventListener("click", () => {

                    faceOffResult.textContent =
                        movie.name + " wins your vote!";

                });

                card.append(title, button);
                faceOffMovies.append(card);
            });

        } catch (error) {
            faceOffResult.textContent =
                "Unable to start Movie Face-Off.";
            console.error(error);
        }
    };

    loadFaceOff();
}