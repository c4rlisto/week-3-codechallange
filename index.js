// Select HTML elements
const filmsList = document.getElementById("films");
const poster = document.getElementById("film-poster");
const title = document.getElementById("film-title");
const description = document.getElementById("film-description");
const showtime = document.getElementById("film-showtime");
const available = document.getElementById("film-available");
const buyBtn = document.getElementById("buy-ticket");

// Load all films for sidebar
function loadFilms() {
  fetch("http://localhost:3000/films")
    .then(res => res.json())
    .then(films => {
        displayFilms(films);
        if (films.length > 0) showFilm(films[0]); // show first film by default
    });;
    };

// Show details of one film
function showFilm(film) {
  const ticketsLeft = film.capacity - film.tickets_sold;

  poster.src = film.poster;
  title.textContent = film.title;
  description.textContent = film.description;
  showtime.textContent = film.showtime;
  available.textContent = `${ticketsLeft} remaining tickets`;

  buyBtn.textContent = ticketsLeft > 0 ? "Buy Ticket" : "Sold Out";
  buyBtn.disabled = ticketsLeft === 0;

  buyBtn.onclick = () => buyTicket(film);
}

// Buy ticket
function buyTicket(film) {
  if (film.capacity - film.tickets_sold > 0) {
    film.tickets_sold++;

    // Update on server
    fetch(`http://localhost:3000/films/${film.id}`, {
      method: "PATCH",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ tickets_sold: film.tickets_sold })
    })
    .then(() => showFilm(film)); // refresh details
  }
}

// Load everything once page is ready
document.addEventListener("DOMContentLoaded", loadFilms);