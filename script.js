async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "<p class='text-red-500'>Please enter a city name.</p>";
    return;
  }

  const apiKey = "f515dd5414bebc26db9ec872f36c266b"; // ← Replace this with your real API key
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    resultDiv.innerHTML = "<p class='text-gray-500'>Loading...</p>";

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    const temp = data.main.temp;
    const weather = data.weather[0].description;
    const icon = data.weather[0].icon;

    resultDiv.innerHTML = `
      <div class="mt-4">
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${weather}" class="mx-auto">
        <h2 class="text-xl font-bold">${city}</h2>
        <p class="text-lg">${weather}</p>
        <p class="text-2xl font-semibold">${temp}°C</p>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p class='text-red-500'>${error.message}</p>`;
  }
}
