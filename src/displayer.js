import { dataFetcher } from "./weather-fetcher.js";

const formatTemp = (value, unit = "C") => {
    if (unit === "F") {
        return Number(((value * 9) / 5 + 32).toFixed(1));
    }
    return Number(value.toFixed(1));
};

function createDayData(day) {

    const getDate = () => day.datetime
    const getTemp = (unit) => formatTemp(day.temp, unit)
    const getTempMax = (unit) => formatTemp(day.tempmax, unit)
    const getTempMin = (unit) => formatTemp(day.tempmin, unit)
    const getFeelsLike = (unit) => formatTemp(day.feelslike, unit)
    const getFeelsLikeMax = (unit) => formatTemp(day.feelslikemax, unit)
    const getFeelsLikeMin = (unit) => formatTemp(day.feelslikemin, unit)
    const getHumidity = () => day.humidity
    const getConditions = () => day.conditions
    const getDescription = () => day.description
    const getIcon = () => day.icon
    return {
    getDate,
    getTemp,
    getTempMax,
    getTempMin,
    getFeelsLike,
    getFeelsLikeMax,
    getFeelsLikeMin,
    getHumidity,
    getConditions,
    getDescription,
    getIcon,
  };
}

function createWeatherData(data) {
    const location = data.resolvedAddress;
    const days = data.days.map((day) => createDayData(day));

    return {
        getLocation: () => location,
        getToday: () => days[0],
        getDays: () => days,
    };
}

export async function getWeatherData(location) {
    const data = await dataFetcher(location);
    if (!data) return null;
    return createWeatherData(data);
}