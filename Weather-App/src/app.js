// Load cities into dropdown
async function loadCities() {
  try {
    const response = await fetch("src/cities.json");
    if (!response.ok) throw new Error(`Failed to load cities: ${response.status}`);
    const cities = await response.json();

    const citySelect = document.querySelector("#city-select");
    citySelect.innerHTML = '<option value="">-- Select a city --</option>'; // Reset options

    // Sort alphabetically and add to dropdown
    cities.sort((a, b) => a.localeCompare(b)).forEach(city => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  } catch (error) {
    console.error("Error loading cities:", error);
    alert("Could not load cities. Please try again later.");
  }
}

// Fetch weather from API
const apikey = "API_KEY";
const apiHost = "open-weather13.p.rapidapi.com";

async function getWeather(city) {
  const url = `https://${apiHost}/city?city=${encodeURIComponent(city)}&lang=EN`;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": apiKey,
      "x-rapidapi-host": apiHost,
    },
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const data = await response.json();

    // Defensive checks
    if (!data || !data.main || !data.weather || !data.weather[0]) {
      throw new Error("Incomplete weather data received.");
    }

    // Update UI safely
    document.querySelector("#city").textContent = data.name || city;
    document.querySelector("#temperature").textContent = Math.round(data.main.temp);
    document.querySelector("#description").textContent = data.weather[0].description;

    // Update dynamic background
    setWeatherBackground(data.weather[0].main);

  } catch (error) {
    console.error("Failed to fetch weather:", error);
    alert("Could not fetch weather data. Please try again later.");
  }
}

// Dynamic background changer
const wallpapers = {
  clear: [
    "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9"
  ],
  clouds: [
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    "https://images.unsplash.com/photo-1503264116251-35a269479413"
  ],
  rain: [
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    "https://images.unsplash.com/photo-1527766833261-b09c3163a791"
  ],
  snow: [
    "https://images.unsplash.com/photo-1608889175140-379d9d02ba88",
    "https://images.unsplash.com/photo-1608888892023-8c6f0d7b7c9d"
  ],
  default: [
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
  ]
};

function setWeatherBackground(condition) {
  let category = "default";
  switch (condition.toLowerCase()) {
    case "clear":
      category = "clear";
      break;
    case "clouds":
      category = "clouds";
      break;
    case "rain":
      category = "rain";
      break;
    case "snow":
      category = "snow";
      break;
  }
  const options = wallpapers[category] || wallpapers.default;
  const randomWallpaper = options[Math.floor(Math.random() * options.length)];
  document.body.style.backgroundImage = `url('${randomWallpaper}')`;
}

// Event listener for dropdown
document.querySelector("#city-select").addEventListener("change", (e) => {
  const selectedCity = e.target.value;
  if (selectedCity) {
    getWeather(selectedCity);
  } else {
    // Clear weather card if no city selected
    document.querySelector("#city").textContent = "";
    document.querySelector("#temperature").textContent = "";
    document.querySelector("#description").textContent = "";
    setWeatherBackground("default");
  }
});

// Load cities on page load
window.addEventListener("DOMContentLoaded", loadCities);

/*
  Security & Best Practices:
  - API key should not be exposed in frontend for production; use a backend proxy or serverless function.
  - All DOM updates use textContent (not innerHTML) to prevent XSS.
  - Defensive checks for API response structure.
*/