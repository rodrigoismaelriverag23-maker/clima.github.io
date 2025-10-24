    function fetchWeather() { 

        const city = document.getElementById("city").value; 


        const mockData = {
            name: city, 
            main: { 
                temp: Math.floor(Math.random() * 30) + 10 
            },
            weather: [{
                description: "soleado" 
            }] 
        };

        document.getElementById("result").innerHTML = 
            `<h2>${mockData.name}</h2>
            <p>Temperatura: ${mockData.main.temp}°C</p>
            <p>Clima: ${mockData.weather[0].description}</p>`;
    }