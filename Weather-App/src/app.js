// src/app.js

const apiKey = "42e3f2cba3msheac4d16106bce33p183d20jsnafd73d87b26a";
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
    const data = await response.json();

    // Update DOM
    document.querySelector("#city").textContent = data.name;
    document.querySelector("#temperature").textContent = `${Math.round(
      data.main.temp
    )}°C`;
    document.querySelector("#description").textContent =
      data.weather[0].description;
    document.querySelector("#humidity").textContent = data.main.humidity;
    document.querySelector("#wind").textContent = `${Math.round(
      data.wind.speed * 3.6
    )} km/h`;
    document.querySelector("#date").textContent = new Date(
      data.dt * 1000
    ).toLocaleString();

    // Option 2 (alternative): drop weather icon, only change background
    document.body.style.backgroundImage = `url('https://source.unsplash.com/1920x1080/?${data.weather[0].main},sky')`;
  } catch (error) {
    console.error(error);
    document.querySelector("#city").textContent = "Error fetching data";
    document.querySelector("#temperature").textContent = "--°C";
    document.querySelector("#description").textContent = "Try again later";
  }
}

// Handle search
function handleSubmit(event) {
  event.preventDefault();
  const cityInput = document.querySelector("#city-input").value;
  if (cityInput) {
    getWeather(cityInput);
  }
}

// Event listeners
document
  .querySelector("#search-form")
  .addEventListener("submit", handleSubmit);

// Load default city
getWeather("Nairobi");
