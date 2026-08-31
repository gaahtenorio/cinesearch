document.addEventListener("DOMContentLoaded", function () {

    const home = document.getElementById("home");

    const searchPage = document.getElementById("search-page");

    const homeLink = document.getElementById("home-link");

    const searchButton = document.getElementById("search-button");

    const homeSearchForm = document.getElementById("home-search-form");

    function showHome() {

        home.style.display = "block";

        searchPage.style.display = "none";

        // Limpa os campos de pesquisa
        document.getElementById("home-search").value = "";

        document.getElementById("search").value = "";

    }


    function showSearch() {

        home.style.display = "none";

        searchPage.style.display = "block";

    }


    homeLink.addEventListener("click", function (event) {

        event.preventDefault();

        showHome();

    });


    homeSearchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const movieName = document.getElementById("home-search").value;


        if (movieName === "") {
            return;
        }


        document.getElementById("search").value = movieName;

        // Limpa o campo da Home
        document.getElementById("home-search").value = "";


        showSearch();

        searchMovie();

    });

    searchButton.addEventListener("click", function (event) {

        event.preventDefault();

        searchMovie();

    });


    function searchMovie() {

        const movieName = document.getElementById("search").value;


        if (movieName === "") {

            document.getElementById("info").innerHTML =
                "<p>Please enter a movie name.</p>";

            return;

        }


        fetch(
            `https://www.omdbapi.com/?apikey=a075afb7&t=${movieName}`
        )

            .then(response => response.json())

            .then(data => {


                if (data.Response === "False") {

                    document.getElementById("info").innerHTML =
                        "<p>Movie not found.</p>";

                    document.getElementById("search").value = "";

                    return;

                }


                let poster = data.Poster;


                if (poster === "N/A") {

                    poster = "";

                }


                const result = `

                    <div>

                        <img
                            src="${poster}"
                            alt="${data.Title}"
                        >

                    </div>


                    <table>

                        <tr>
                            <th>Movie Name:</th>
                            <td>${data.Title}</td>
                        </tr>

                        <tr>
                            <th>Release Date:</th>
                            <td>${data.Released}</td>
                        </tr>

                        <tr>
                            <th>Genre:</th>
                            <td>${data.Genre}</td>
                        </tr>

                        <tr>
                            <th>Actors:</th>
                            <td>${data.Actors}</td>
                        </tr>

                        <tr>
                            <th>Director:</th>
                            <td>${data.Director}</td>
                        </tr>

                        <tr>
                            <th>Plot:</th>
                            <td>${data.Plot}</td>
                        </tr>

                        <tr>
                            <th>IMDb Rating:</th>
                            <td>${data.imdbRating}</td>
                        </tr>

                    </table>

                `;


                document.getElementById("info").innerHTML = result;

                document.getElementById("search").value = "";

            })


            .catch(error => {

                console.log("Error:", error);

            });

    }

    const featuredMovies = [

        "Barbie",
        "Batman",
        "Avatar"

    ];


    function loadFeaturedMovies() {

        const movies = document.getElementById("movies");


        featuredMovies.forEach(movie => {

            fetch(
                `https://www.omdbapi.com/?apikey=a075afb7&t=${movie}`
            )

                .then(response => response.json())

                .then(data => {


                    if (data.Response === "False") {

                        return;

                    }


                    const card = `

                        <div class="movie-card">

                            <img
                                src="${data.Poster}"
                                alt="${data.Title}"
                            >

                            <h3>${data.Title}</h3>

                            <p>⭐ ${data.imdbRating}</p>

                            <p>${data.Year}</p>

                        </div>

                    `;


                    movies.innerHTML += card;

                })


                .catch(error => {

                    console.log("Error:", error);

                });

        });

    }

    showHome();

    loadFeaturedMovies();

});