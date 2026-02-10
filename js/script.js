// Toggle sáng/tối với lưu trạng thái
const toggleBtn = document.getElementById('toggle-theme');
if (localStorage.getItem("theme")) {
  document.body.dataset.theme = localStorage.getItem("theme");
} else {
  document.body.dataset.theme = "light";
}
toggleBtn.addEventListener("click", () => {
  const newTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  document.body.dataset.theme = newTheme;
  localStorage.setItem("theme", newTheme);
});

const movieList = document.getElementById("movie-list");
const genreFilters = document.getElementById("genre-filters");
const yearInput = document.getElementById("year");
const sortSelect = document.getElementById("sort");
const searchInput = document.getElementById("search");

// Render phim
function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.dataset.genre = movie.genre;
    card.dataset.year = movie.year;

    card.innerHTML = `
      <img src="${movie.poster}" alt="Poster phim">
      <h3>${movie.title}</h3>
      <p>Năm phát hành: ${movie.year}</p>
    `;
    movieList.appendChild(card);
  });
  attachCardEvents();
}

// Tạo checkbox thể loại tự động
const genres = [...new Set(movies.map(m => m.genre))];
genres.forEach(g => {
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = g;
  label.appendChild(checkbox);
  label.appendChild(document.createTextNode(" " + g));
  genreFilters.appendChild(label);

  checkbox.addEventListener("change", applyFilters);
});

// Debounce cho ô tìm kiếm
let debounceTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(applyFilters, 400);
});

// Áp dụng bộ lọc + tìm kiếm + năm + sắp xếp
function applyFilters() {
  const checkedGenres = Array.from(
    genreFilters.querySelectorAll("input:checked")
  ).map(cb => cb.value);

  const keyword = searchInput.value.toLowerCase();
  const year = yearInput.value;

  let filtered = movies.filter(movie => {
    const matchGenre = checkedGenres.length === 0 || checkedGenres.includes(movie.genre);
    const matchKeyword = movie.title.toLowerCase().includes(keyword);
    const matchYear = !year || movie.year.toString() === year;
    return matchGenre && matchKeyword && matchYear;
  });

  // Sắp xếp
  const sortValue = sortSelect.value;
  if (sortValue === 'az') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortValue === 'za') {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortValue === 'latest') {
    filtered.sort((a, b) => b.year - a.year);
  } else if (sortValue === 'oldest') {
    filtered.sort((a, b) => a.year - b.year);
  }

  renderMovies(filtered);
}

sortSelect.addEventListener("change", applyFilters);
yearInput.addEventListener("input", applyFilters);

// Modal chi tiết phim
function attachCardEvents() {
  const cards = document.querySelectorAll(".movie-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3").textContent;
      const movie = movies.find(m => m.title === title);

      document.getElementById("modal-poster").src = movie.poster;
      document.getElementById("modal-title").textContent = movie.title;
      document.getElementById("modal-year").textContent = "Năm phát hành: " + movie.year;
      document.getElementById("modal-director").textContent = "Đạo diễn: " + (movie.director || "Chưa có dữ liệu");
      document.getElementById("modal-cast").textContent = "Diễn viên: " + (movie.cast || "Chưa có dữ liệu");
      document.getElementById("modal-description").textContent = movie.description || "Chưa có mô tả";

      document.getElementById("movie-modal").classList.add("show");
    });
  });
}

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("movie-modal").classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target.id === "movie-modal") {
    document.getElementById("movie-modal").classList.remove("show");
  }
});

// Hiển thị ban đầu
renderMovies(movies);
