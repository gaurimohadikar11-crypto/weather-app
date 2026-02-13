async function getWeather(){

    const city = document.getElementById("city").value;

    const apiKey = "fe023221d9a7bf54bc70757c31221a3c";  
    https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey};

    try{
        const res = await fetch(url);
        const data = await res.json();

        if(data.cod=="404"){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
        document.getElementById("desc").innerText = "Weather: " + data.weather[0].description;
        document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
        document.getElementById("wind").innerText = "Wind Speed: " + data.wind.speed + " km/h";

    }catch(err){
        alert("Error fetching weather");
    }
}