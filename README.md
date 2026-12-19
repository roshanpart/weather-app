# Weather App

## Project Overview

A simple weather application that allows users to search for a city and view its current weather information. I built this project to improve my understanding of JavaScript, APIs and backend development.

## Features

- Search weather by city name using the Search button or Enter key
- Current temperature and feels-like temperature in Celsius
- Weather conditions and icons
- Humidity and wind speed
- Input validation, error handling and loading messages
- Express backend that keeps the API key out of the browser

## Technologies Used

- HTML, CSS and JavaScript
- Node.js and Express.js
- OpenWeatherMap API
- Git and GitHub

## Installation

1. Clone the repository and open the project folder.

   ```bash
   git clone https://github.com/roshanpart/weather-app.git
   cd weather-app
   npm install
   ```

2. Create a `.env` file using `.env.example` as a reference. Add your own OpenWeatherMap API key.

   ```env
   WEATHER_API_KEY=your_api_key_here
   ```

3. Start the server (use a Node.js version supporting `--env-file`, such as Node.js 24).

   ```bash
   node --env-file=.env server.js
   ```

4. Open http://localhost:3000 in your browser.

## How It Works

The browser sends the city name to the Express endpoint `/api/weather`. The backend requests weather data from OpenWeatherMap using the API key stored in `.env`, then returns the weather data to the frontend. The frontend displays it using DOM manipulation. Never commit your real API key or `.env` file.

## What I Learned

- DOM manipulation and event listeners
- JavaScript functions and refactoring
- Fetch API, Promises and error handling
- Frontend and backend communication
- Express routes and query parameters
- Environment variables and API key protection
- Git branches, commits and pull requests

## Future Improvements

- Improve the user interface
- Add a five-day weather forecast
- Add location-based search and temperature unit options
- Deploy the application online
- Add backend rate limiting

## Author

Roshan Subedi

Built as part of my web development learning journey.
