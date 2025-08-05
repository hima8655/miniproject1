// Apna API Key yaha dale (WeatherAPI.com se)
const apiKey = "b355aee236be4a19a3f125946250508"; 

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) return alert("Please enter a city name");

    try {
        const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=14`);

        if (!response.ok) {
            throw new Error("Weather data fetch failed. Please check your API key or city name.");
        }

        const data = await response.json();

        // Current weather display
        document.getElementById("cityName").innerText = `Weather in ${data.location.name}`;
        document.getElementById("temperature").innerText = `Temperature: ${data.current.temp_c}°C`;
        document.getElementById("condition").innerText = `Condition: ${data.current.condition.text}`;
        document.getElementById("hourly").innerText = `Next Hour: ${data.forecast.forecastday[0].hour[1].temp_c}°C`;

        // 30 days forecast display
        const forecastList = document.getElementById("forecastList");
        forecastList.innerHTML = "";

        data.forecast.forecastday.forEach(day => {
            const div = document.createElement("div");
            div.innerHTML = `
                <h4>${day.date}</h4>
                <p>${day.day.avgtemp_c}°C</p>
                <p>${day.day.condition.text}</p>
                <img src="https:${day.day.condition.icon}" alt="Weather icon">
            `;
            forecastList.appendChild(div);
        });

        // Save to history
        let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
        history.push({
            city: data.location.name,
            temperature: data.current.temp_c,
            condition: data.current.condition.text
        });
        localStorage.setItem("weatherHistory", JSON.stringify(history));

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}
