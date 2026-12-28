const apiKey = "0fe36a17eede61a2c343ead026f1b94e";
const weatherContainer = document.getElementById("weatherContainer");
const loading = document.getElementById("loading");
const toggleModeBtn = document.getElementById("toggleMode");
const body = document.body;
const snowLayer = document.querySelector(".snow");

let locationCard;

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if(city) {
    if(locationCard) {
      locationCard.remove();
      locationCard = null;
    }
    fetchWeather(city, false);
  }
});

window.onload = () => {
  if(navigator.geolocation){
    navigator.geolocation.getCurrentPosition(pos => {
      const {latitude, longitude} = pos.coords;
      fetchWeatherByCoords(latitude, longitude, true);
    });
  }
};


toggleModeBtn.addEventListener("click", () => {
  body.classList.toggle("night");
});


async function fetchWeather(city, pinned){
  showLoading();
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    if(data.cod !== 200) { alert("City not found!"); hideLoading(); return; }
    renderWeather(data, pinned);
    fetchForecast(city, pinned);
    handleWeatherEffects(data.weather[0].main.toLowerCase());
  } catch (err) { console.error(err); }
  hideLoading();
}


async function fetchWeatherByCoords(lat, lon, pinned){
  showLoading();
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    renderWeather(data, pinned);
    fetchForecast(data.name, pinned);
    handleWeatherEffects(data.weather[0].main.toLowerCase());
  } catch (err) { console.error(err); }
  hideLoading();
}

async function fetchForecast(city, pinned){
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    renderForecast(city, data.list.slice(0, 24), pinned);
  } catch (err) { console.error(err); }
}


function renderWeather(data, pinned){
  const card = document.createElement("div");
  card.className = "weather-card";

  card.innerHTML = `
    ${!pinned ? '<button class="remove-btn">×</button>' : ""}
    <h2>${data.name}</h2>
    <p>${data.weather[0].description}</p>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
    <p>🌡 ${data.main.temp}°C</p>
  `;

  if(!pinned){
    card.querySelector(".remove-btn").addEventListener("click", () => card.remove());
    weatherContainer.appendChild(card);
  } else {
    weatherContainer.insertBefore(card, weatherContainer.firstChild);
    locationCard = card;
  }
}


function renderForecast(city, forecastData, pinned){
  const forecastCard = document.createElement("div");
  forecastCard.className = "weather-card";
  forecastCard.innerHTML = `<h3>${city} - 3 Day Forecast</h3><div class="slideshow"></div><div class="slide-controls"></div>`;
  
  const slideshow = forecastCard.querySelector(".slideshow");
  const controls = forecastCard.querySelector(".slide-controls");

  let slides = [];
  forecastData.forEach((item, index) => {
    if(index % 8 === 0){ 
      const dayName = new Date(item.dt_txt).toLocaleDateString("en-US", { weekday: "long" });
      const slide = document.createElement("div");
      slide.className = "slide";
      slide.innerHTML = `
        <h4>${dayName}</h4>
        <p>${item.main.temp}°C</p>
        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
      `;
      slideshow.appendChild(slide);
      slides.push(slide);
    }
  });


  let currentIndex = 0;
  slides[currentIndex].classList.add("active");


  const prevBtn = document.createElement("button");
  prevBtn.textContent = "◀";
  const nextBtn = document.createElement("button");
  nextBtn.textContent = "▶";
  controls.appendChild(prevBtn);
  controls.appendChild(nextBtn);

  prevBtn.addEventListener("click", () => {
    slides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    slides[currentIndex].classList.add("active");
  });
  nextBtn.addEventListener("click", () => {
    slides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add("active");
  });

  if(pinned){
    weatherContainer.insertBefore(forecastCard, weatherContainer.children[1]);
  } else {
    weatherContainer.appendChild(forecastCard);
  }
}

function handleWeatherEffects(condition){
  if(condition.includes("snow")){
    snowLayer.classList.remove("hidden");
  } else {
    snowLayer.classList.add("hidden");
  }
}


function showLoading(){ loading.classList.remove("hidden"); }
function hideLoading(){ loading.classList.add("hidden"); }