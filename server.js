const express = require("express");

const app = express();

const PORT = 3000;

const apiKey = process.env.WEATHER_API_KEY;

console.log("API Key loaded:", Boolean(apiKey));

app.use(express.static("public"));

app.get("/api/weather", function (req, res) {
  const city = req.query.city;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(function (response) {
      return response.json().then(function (data) {
        res.status(response.status).json(data);
      });
    })
    .catch(function (error) {
      res.status(500).json({
        message: "Unable to fetch weather data",
      });
    });
});

app.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});
