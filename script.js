async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const result = document.getElementById("weatherResult");

  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const apiKey = "ff80461d8d17a0584e036d5612f14a0d"; // your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found ❌");

    const data = await response.json();
    // Get the weather icon
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    result.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <img src="${iconUrl}" alt="${data.weather[0].description}">
      <p><strong>🌡 Temperature:</strong> ${data.main.temp}°C (feels like ${data.main.feels_like}°C)</p>
      <p><strong>🌥 Condition:</strong> ${data.weather[0].description}</p>
      <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
      <p><strong>💨 Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    result.innerHTML = `<p style="color: red;">${error.message}</p>`;
  }
}
