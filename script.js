

const APIKEY = "bf6cab5d8a60cc5b4ba83724289aad0d";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");

async function checkWeather(city = "India") {
  city = (city || "").trim() || "India"; 

  try {
    const res = await fetch(
     `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${APIKEY}`
    );

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || "Failed to fetch weather");
    }

    const data = await res.json();
    document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°C";
    document.querySelector(".city").textContent =`${data.name}${data.sys?.country ? ", " + data.sys.country : ""}`;
    document.querySelector(".humidity").textContent = data.main.humidity + "%";
    document.querySelector(".wind").textContent = data.wind.speed + " km/h";


    const iconId = data.weather?.[0]?.icon;
    if (iconId) {
      document.querySelector(".weather-icon").src = `https://openweathermap.org/img/wn/${iconId}@2x.png`;
      document.querySelector(".weather-icon").alt = data.weather[0].description || "weather icon";
    }
  } catch (err) {
    alert("Error: " + err.message);
    console.error(err);
  }
}


searchBtn.addEventListener("click", () => checkWeather(searchBox.value));
searchBox.addEventListener("keyup", (e) => {
  if (e.key === "Enter") checkWeather(searchBox.value);
});

checkWeather();