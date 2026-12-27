import { getWeatherData } from "./displayer.js";

const loc = document.querySelector(".loc");
const form = document.querySelector("form");
const display = document.querySelector(".display");

let currentWeather = null;
let currentUnit = "C";

function renderWeather(weatherObj, unit) {
    display.textContent = "";

    const today = weatherObj.getToday();

    const heading = document.createElement("h2");
    heading.textContent = weatherObj.getLocation();

    const mainTemp = document.createElement("p");
    mainTemp.classList.add("main-temp");
    mainTemp.textContent = `${today.getTemp(unit)}°${unit}`;

    const highLow = document.createElement("p");
    highLow.textContent = `High: ${today.getTempMax(unit)}°${unit} | Low: ${today.getTempMin(unit)}°${unit}`;

    const feels = document.createElement("p");
    feels.textContent = `Feels like: ${today.getFeelsLike(unit)}°${unit} (Max ${today.getFeelsLikeMax(unit)}° / Min ${today.getFeelsLikeMin(unit)}°)`;

    const humidity = document.createElement("p");
    humidity.textContent = `Humidity: ${today.getHumidity()}%`;

    const conditions = document.createElement("p");
    conditions.textContent = `${today.getConditions()} — ${today.getDescription()}`;

    const forecast = document.createElement("div");
    forecast.classList.add("forecast");

    weatherObj.getDays().forEach((day) => {
        const dayCard = document.createElement("div");
        dayCard.classList.add("day-card");

        const date = document.createElement("p");
        date.textContent = day.getDate();

        const dayTemp = document.createElement("p");
        dayTemp.textContent = `${day.getTempMax(unit)}°${unit} / ${day.getTempMin(unit)}°${unit}`;

        const dayCond = document.createElement("p");
        dayCond.textContent = day.getConditions();

        dayCard.append(date, dayTemp, dayCond);
        forecast.appendChild(dayCard);
    });

    display.append(heading, mainTemp, highLow, feels, humidity, conditions, forecast);
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const location = loc.value.trim();
    if (!location) return;

    display.textContent = "Loading...";

    const weatherObj = await getWeatherData(location);
    if (!weatherObj) {
        display.textContent = "Could not find weather for that location.";
        return;
    }

    currentWeather = weatherObj;
    renderWeather(currentWeather, currentUnit);
});