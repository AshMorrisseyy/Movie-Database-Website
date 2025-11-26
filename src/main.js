const API_KEY = '2776d372'; 
const movieSection = document.getElementById('movie-section');
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const modal = document.getElementById('movie-modal');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');

// test log
console.log(
  "Modal:", document.getElementById('movie-modal'),
  "Modal content:", document.getElementById('modal-content'),
  "Close button:", document.getElementById('close-modal')
);

async function fetchMoviesByTitle(title) {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}`);
  const data = await res.json();
  return data.Search || [];
}

async function fetchMovieDetails(imdbID) {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
  const data = await res.json();
  return data;
}

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'bg-gray-800 rounded-lg p-2 shadow-md cursor-pointer hover:scale-105 transition-transform';
  card.innerHTML = `
    <img src="${movie.Poster !== 'N/A' ? movie.Poster : '/assets/placeholder.jpg'}" alt="${movie.Title}" class="w-full h-64 object-cover rounded" />
    <h3 class="mt-2 text-lg font-semibold">${movie.Title}</h3>
    <p class="text-sm text-gray-400">${movie.Year}</p>
  `;
  
  // test log
  card.addEventListener('click', () => {
    console.log("Clicked:", movie.Title);
    openMovieModal(movie.imdbID);
  });

  card.addEventListener('click', () => openMovieModal(movie.imdbID));
  
  return card;
}

async function displayMovies(query) {
  const movies = await fetchMoviesByTitle(query);
  movieSection.innerHTML = '';
  movies.forEach(movie => {
    const card = createMovieCard(movie);
    movieSection.appendChild(card);
  });
}

// Initial load
displayMovies('Batman');

searchButton.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    displayMovies(query);
  }
});

// Handle Enter key press
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) {
      displayMovies(query);
    }
  }
});


async function openMovieModal(imdbID) {
  // test log
  console.log("Opening modal for:", imdbID);

  const movie = await fetchMovieDetails(imdbID);
  
  modalContent.innerHTML = `
    <img src="${movie.Poster !== 'N/A' ? movie.Poster : '/assets/placeholder.jpg'}" 
         alt="${movie.Title}" class="w-full h-80 object-cover rounded mb-4" />
    <h2 class="text-2xl font-bold mb-2">${movie.Title} (${movie.Year})</h2>
    <p class="text-gray-400 mb-2"><strong>Genre:</strong> ${movie.Genre}</p>
    <p class="text-gray-400 mb-2"><strong>Director:</strong> ${movie.Director}</p>
    <p class="text-gray-400 mb-2"><strong>Actors:</strong> ${movie.Actors}</p>
    <p class="text-gray-300 mt-4">${movie.Plot}</p>
  `;
  
  modal.classList.remove('hidden');

  // test log
  console.log("Modal should now be visible");
}

// Close modal on button click
closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
});

// Close modal on background click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});