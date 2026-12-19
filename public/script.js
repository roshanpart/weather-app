const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temperature");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const windSpeed = document.querySelector("#wind-speed");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const weatherCondition = document.querySelector("#weather-condition");
const errorMessage = document.querySelector("#error-message");
const loadingMessage = document.querySelector("#loading-message");
const weatherIcon = document.querySelector("#weather-icon");

function clearWeather() {
  cityName.textContent = "";
  temperature.textContent = "";
  weatherCondition.textContent = "";
  feelsLike.textContent = "";
  humidity.textContent = "";
  windSpeed.textContent = "";
  weatherIcon.hidden = true;
}

function displayWeather(data) {
  cityName.textContent = data.name;
  temperature.textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
  feelsLike.textContent = `Feels like: ${Math.round(data.main.feels_like)}°C`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  windSpeed.textContent = `Wind speed: ${data.wind.speed} m/s`;
  weatherCondition.textContent = `Condition: ${data.weather[0].description}`;

  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherIcon.hidden = false;
}
function getWeather(city) {
  const url = `/api/weather?city=${encodeURIComponent(city)}`;
  console.log(`Searching for weather in: ${city}`);
  searchButton.disabled = true;
  loadingMessage.textContent = "Loading weather data...";

  fetch(url)
    .then(function (response) {
      if (response.status === 404) {
        throw new Error("City not found. Please check the city name.");
      }

      if (!response.ok) {
        throw new Error("Unable to get weather data.");
      }

      return response.json();
    })
    .then(function (data) {
      displayWeather(data);
    })
    .catch(function (error) {
      errorMessage.textContent = error.message;
    })
    .finally(function () {
      loadingMessage.textContent = "";
      searchButton.disabled = false;
    });
}

searchButton.addEventListener("click", function () {
  const city = cityInput.value.trim();
  errorMessage.textContent = "";
  clearWeather();

  if (city === "") {
    errorMessage.textContent = "Please enter a city name.";
    return;
  }
  getWeather(city);
});

cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchButton.click();
  }
});
