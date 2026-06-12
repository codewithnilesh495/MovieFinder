const API_KEY = "d7999440";

const movieContainer = document.querySelector("#movieContainer");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

// Trending Movies
const trendingMovies = [
  {
    img: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    title: "Dune: Part Two",
    releaseDate: "2024-03-01",
    imdbID: "tt15239678",
  },
  {
    img: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    title: "Deadpool & Wolverine",
    releaseDate: "2024-07-26",
    imdbID: "tt6263850",
  },
  {
    img: "https://image.tmdb.org/t/p/w500/9yxep7oJdkj3Pla9TD9gKflRApY.jpg",
    title: "Wednesday",
    releaseDate: "2022-11-23",
    imdbID: "tt13443470",
  },
  {
    img: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    title: "House of the Dragon",
    releaseDate: "2022-08-21",
    imdbID: "tt11198330",
  },
  {
    img: "https://image.tmdb.org/t/p/w500/o7uk5ChRt3quPIv8PcvPfzyXdMw.jpg",
    title: "The Boys",
    releaseDate: "2019-07-26",
    imdbID: "tt1190634",
  }
];

 
function displayMovies(movies) {
  movieContainer.innerHTML = "";

  movies.forEach((movie) => {
    const card = document.createElement("div");

    card.className =
      "movie-card bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer";

    card.dataset.id = movie.imdbID;

    card.innerHTML = `
      <img src="${movie.img}" class="w-full h-[320px] object-cover bg-black" />
      <div class="p-4">
        <h2 class="text-white text-lg font-semibold truncate">${movie.title}</h2>
        <p class="text-gray-400 text-sm mt-2">${movie.releaseDate}</p>
      </div>
    `;

    movieContainer.appendChild(card);
  });
}


displayMovies(trendingMovies);
 
movieContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".movie-card");
  if (!card) return;

  getMovieDetails(card.dataset.id);
});

 
async function searchMovie() {
  const searchValue = searchInput.value.trim();

  if (searchValue === "") {
    movieContainer.innerHTML =
      `<h2 class="text-white text-2xl text-center col-span-full">
        Enter movie name 🎬
      </h2>`;
    return;
  }

  movieContainer.innerHTML =
    `<h2 class="text-yellow-400 text-2xl text-center col-span-full">
      Searching...
    </h2>`;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${searchValue}&apikey=${API_KEY}`
    );

    const data = await response.json();

    if (data.Response === "False") {
      movieContainer.innerHTML =
        `<h2 class="text-red-500 text-2xl text-center col-span-full">
          Movie not found ❌
        </h2>`;
      return;
    }

    movieContainer.innerHTML = "";

    data.Search.forEach((movie) => {
      const card = document.createElement("div");

      card.className =
        "movie-card bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer";

      card.dataset.id = movie.imdbID;

      card.innerHTML = `
        <img src="${
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }" class="w-full h-[320px] object-cover bg-black" />

        <div class="p-4">
          <h2 class="text-white text-lg font-semibold truncate">${movie.Title}</h2>
          <p class="text-gray-400 text-sm mt-2">Year: ${movie.Year}</p>
          <p class="text-amber-400 text-sm mt-1 capitalize">Type: ${movie.Type}</p>
        </div>
      `;

      movieContainer.appendChild(card);
    });

  } catch (error) {
    movieContainer.innerHTML =
      `<h2 class="text-red-500 text-2xl text-center col-span-full">
        Something went wrong ⚠️
      </h2>`;
    console.log(error);
  }
}

// Events
searchBtn.addEventListener("click", searchMovie);

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchMovie();
  
});

 
async function getMovieDetails(imdbID) {
  movieContainer.innerHTML =
    `<h2 class="text-yellow-400 text-2xl text-center col-span-full">
      Loading Details...
    </h2>`;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`
    );

    const movie = await response.json();

    movieContainer.innerHTML = `
      <div class="col-span-full bg-zinc-900 rounded-xl p-6 text-white">

        <button id="backBtn" class="bg-red-600 px-5 py-2 rounded mb-6">
          ← Back
        </button>

        <div class="grid md:grid-cols-2 gap-8">

          <img src="${movie.Poster}" class="w-full max-w-sm rounded-lg" />

          <div>
            <h1 class="text-4xl font-bold mb-4">${movie.Title}</h1>

            <p class="mb-2">⭐ IMDb: ${movie.imdbRating}</p>
            <p class="mb-2">📅 Released: ${movie.Released}</p>
            <p class="mb-2">🎭 Genre: ${movie.Genre}</p>
            <p class="mb-2">🎬 Director: ${movie.Director}</p>
            <p class="mb-2">🎭 Cast: ${movie.Actors}</p>
            <p class="mb-2">⏱ Runtime: ${movie.Runtime}</p>

            <h2 class="text-2xl font-bold mt-6 mb-3">Plot</h2>
            <p class="text-gray-300 leading-7">${movie.Plot}</p>

            <div class="flex gap-4 mt-6 flex-wrap">

              <a href="https://www.imdb.com/title/${movie.imdbID}/"
                 target="_blank"
                 class="bg-yellow-500 text-black px-5 py-3 rounded font-bold">
                IMDb
              </a>

              <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(movie.Title + " trailer")}"
                 target="_blank"
                 class="bg-red-600 px-5 py-3 rounded font-bold">
                Watch Trailer
              </a>

            </div>

          </div>

        </div>
      </div>
    `;

    document.querySelector("#backBtn").addEventListener("click", () => {
      displayMovies(trendingMovies);
    });

  } catch (error) {
    movieContainer.innerHTML =
      `<h2 class="text-red-500 text-center text-2xl col-span-full">
        Failed to load details
      </h2>`;
    console.log(error);
  }
}