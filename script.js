async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const apiKey = "b7ff89b13dc9cdb102c745b7d682234e";  // ⚠ Put NEW key here

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        document.getElementById("weatherResult").innerHTML = "Loading...";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("API response not ok");
        }

        const data = await response.json();

        if (data.cod !== 200) {
            document.getElementById("weatherResult").innerHTML = "City not found!";
            return;
        }

        let weatherMain = data.weather[0].main;
        let icon = "☀️";

        if (weatherMain === "Clouds") icon = "☁️";
        if (weatherMain === "Rain") icon = "🌧";
        if (weatherMain === "Haze") icon = "🌫";
        if (weatherMain === "Clear") icon = "☀️";
        if (weatherMain === "Thunderstorm") icon = "⛈";
        if (weatherMain === "Snow") icon = "❄️";

        document.getElementById("weatherResult").innerHTML = `
            <h3>${data.name}</h3>
            <h1>${icon}</h1>
            <h2>${data.main.temp}°C</h2>
            <p>${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        console.error(error);
        document.getElementById("weatherResult").innerHTML =
            "⚠ Something went wrong. Check API key or internet.";
    }
}
