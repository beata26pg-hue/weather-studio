
const weatherImg = document.querySelector(".weather-img");
const weatherClasses = ["sun", "rain", "storm", "snow"];

function setWeather(weather) {
    weatherImg.classList.remove(...weatherClasses);
    weatherImg.classList.add(weather);

}

document.querySelector(".btn-sun").addEventListener("click", () => setWeather("sun"));
document.querySelector(".btn-rain").addEventListener("click", () => setWeather("rain"));
document.querySelector(".btn-storm").addEventListener("click", () => setWeather("storm"));
document.querySelector(".btn-snow").addEventListener("click", () => setWeather("snow"));
