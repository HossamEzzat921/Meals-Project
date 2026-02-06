/*
Details Page for Meal Recipe App
Fetches meal details from TheMealDB API
Integrates country information
*/

const API_URL = "https://www.themealdb.com/api/json/v1/1";
const REST_COUNTRIES_API = "https://restcountries.com/v3.1/name";

// Get meal ID from URL parameters
function getMealIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

// ============================================
// Function 1: Fetch Meal Details
// ============================================
/**
 * Fetch meal details by ID from TheMealDB API
 * @param {string} mealId - The meal ID
 */
function fetchMealDetails(mealId) {
  fetch(`${API_URL}/lookup.php?i=${mealId}`)
    .then((response) => response.json())
    .then((data) => {
      const meal = data.meals[0];
      console.log("Meal details:", meal);
      displayMealDetails(meal);
      document.getElementById("loaderScreen").classList.add("d-none");
    })
    .catch((error) => {
      console.error("Error fetching meal details:", error);
      alert("Failed to load meal details. Please go back and try again.");
      document.getElementById("loaderScreen").classList.add("d-none");
    });
}

// ============================================
// Function 2: Fetch Country Information
// ============================================
/**
 * Fetch country information by country name
 * @param {string} countryName - The country name (area)
 * @returns {Promise} - Promise that resolves to country info or null
 */
function fetchCountryInfo(countryName) {
  return fetch(`${REST_COUNTRIES_API}/${encodeURIComponent(countryName)}`)
    .then((response) => response.json())
    .then((data) => {
      if (data && data.length > 0) {
        const country = data[0];
        console.log("Country info:", country);
        return {
          flag: country.flag,
          region: country.region,
          subregion: country.subregion,
          capital: country.capital ? country.capital[0] : "N/A",
          population: country.population.toLocaleString(),
        };
      }
      return null;
    })
    .catch((error) => {
      console.error("Error fetching country info:", error);
      return null;
    });
}

// ============================================
// Function 3: Extract Ingredients and Measures
// ============================================
/**
 * Extract ingredients and their measures from meal object
 * @param {object} meal - The meal object
 */
function getIngredientsAndMeasures(meal) {
  const ingredients = [];

  // TheMealDB uses strIngredient1-20 and strMeasure1-20
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient,
        measure: measure || "To taste",
      });
    }
  }

  return ingredients;
}

// ============================================
// Function 4: Display Meal Details
// ============================================
/**
 * Display meal details on the page
 * @param {object} meal - The meal object
 */
function displayMealDetails(meal) {
  const container = document.getElementById("mealDetailsContainer");

  const ingredients = getIngredientsAndMeasures(meal);
  const ingredientsHTML = ingredients
    .map(
      (ing) =>
        `<li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${ing.name}</span>
        <span class="badge bg-primary">${ing.measure}</span>
      </li>`,
    )
    .join("");

  // Fetch country info
  const countryPromise = fetchCountryInfo(meal.strArea);

  countryPromise.then((countryInfo) => {
    const countrySection = countryInfo
      ? `
      <div class="row mt-4">
        <div class="col-md-12">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0"><i class="fas fa-globe me-2"></i>Country Information</h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-2 text-center">
                  <p style="font-size: 3rem;">${countryInfo.flag}</p>
                  <p class="text-muted">${meal.strArea}</p>
                </div>
                <div class="col-md-10">
                  <p><strong>Region:</strong> ${countryInfo.region}</p>
                  <p><strong>Sub-region:</strong> ${countryInfo.subregion}</p>
                  <p><strong>Capital:</strong> ${countryInfo.capital}</p>
                  <p><strong>Population:</strong> ${countryInfo.population}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
      : `
      <div class="row mt-4">
        <div class="col-md-12">
          <div class="alert alert-info">
            <i class="fas fa-globe me-2"></i>Country: <strong>${meal.strArea}</strong>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="img-fluid rounded mb-4" style="height: 500px; object-fit: cover;">
        </div>
        <div class="col-md-6">
          <h2 class="mb-3">${meal.strMeal}</h2>
          
          <div class="row mb-4">
            <div class="col-md-6">
              <p><strong><i class="fas fa-folder me-2"></i>Category:</strong> ${meal.strCategory}</p>
            </div>
            <div class="col-md-6">
              <p><strong><i class="fas fa-map-pin me-2"></i>Area:</strong> ${meal.strArea}</p>
            </div>
          </div>

          ${meal.strTags ? `<p class="mb-3"><strong>Tags:</strong> ${meal.strTags.split(",").join(", ")}</p>` : ""}

          ${
            meal.strYoutube
              ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger btn-sm mb-3">
            <i class="fab fa-youtube me-2"></i>Watch on YouTube
          </a>`
              : ""
          }

          <div class="card mb-4">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0"><i class="fas fa-list me-2"></i>Ingredients</h5>
            </div>
            <ul class="list-group list-group-flush">
              ${ingredientsHTML}
            </ul>
          </div>
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-md-12">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0"><i class="fas fa-book me-2"></i>Instructions</h5>
            </div>
            <div class="card-body">
              <p>${meal.strInstructions.replace(/\n/g, "<br>")}</p>
            </div>
          </div>
        </div>
      </div>

      ${countrySection}
    `;
  });
}

// ============================================
// Function 5: Toggle Dark Mode
// ============================================
/**
 * Toggle dark mode and save to localStorage
 */
function toggleDarkMode() {
  const body = document.body;
  const isDark = body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", isDark);

  const icon = document.getElementById("darkModeIcon");
  icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
}

/**
 * Load dark mode preference from localStorage
 */
function loadDarkMode() {
  const savedMode = localStorage.getItem("darkMode");
  if (savedMode === "true") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeIcon").classList = "fas fa-sun";
  }
}

// ============================================
// Initialize Page
// ============================================
window.addEventListener("DOMContentLoaded", function () {
  loadDarkMode();

  const mealId = getMealIdFromURL();

  if (!mealId) {
    alert("No meal selected. Redirecting to home page.");
    window.location.href = "./index.html";
    return;
  }

  fetchMealDetails(mealId);

  document
    .getElementById("darkModeToggle")
    .addEventListener("click", toggleDarkMode);
});
