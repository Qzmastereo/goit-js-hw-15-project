const API_KEY = "51134316-d309189e8ec433f1b8c55e1e0";
let query = "";
let page = 1;

const form = document.getElementById("search-form");
const gallery = document.querySelector(".gallery");
const loadMoreBtn = document.querySelector(".load-more");

form.addEventListener("submit", onSearch);
loadMoreBtn.addEventListener("click", onLoadMore);

async function fetchImages(searchQuery, pageNumber) {
  const url = `https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${encodeURIComponent(
    searchQuery
  )}&page=${pageNumber}&per_page=12&key=${API_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP error " + response.status);
    const data = await response.json();
    return data.hits;
  } catch (error) {
    console.error("Error fetching images:", error);
    alert("Не вдалося завантажити зображення");
    return [];
  }
}

function renderImages(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        likes,
        views,
        comments,
        downloads,
        tags,
      }) => `
      <li>
        <div class="photo-card">
          <a href="${largeImageURL}" target="_blank">
            <img src="${webformatURL}" alt="${tags}" loading="lazy"/>
          </a>
          <div class="stats">
            <p class="stats-item"><i class="material-icons">thumb_up</i>${likes}</p>
            <p class="stats-item"><i class="material-icons">visibility</i>${views}</p>
            <p class="stats-item"><i class="material-icons">comment</i>${comments}</p>
            <p class="stats-item"><i class="material-icons">cloud_download</i>${downloads}</p>
          </div>
        </div>
      </li>
    `
    )
    .join("");

  gallery.insertAdjacentHTML("beforeend", markup);
}

async function onSearch(e) {
  e.preventDefault();
  query = e.currentTarget.elements.query.value.trim();
  if (!query) return;

  page = 1;
  gallery.innerHTML = "";
  const images = await fetchImages(query, page);

  if (images.length === 0) {
    alert("Нічого не знайдено");
    loadMoreBtn.style.display = "none";
    return;
  }

  renderImages(images);
  loadMoreBtn.style.display = "block";
}

async function onLoadMore() {
  page += 1;
  const images = await fetchImages(query, page);
  renderImages(images);

  const { height: cardHeight } =
    gallery.firstElementChild.getBoundingClientRect();

  window.scrollBy({
    top: cardHeight * 2,
    behavior: "smooth",
  });
}
