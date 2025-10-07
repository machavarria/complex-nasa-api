//Followed along Leon's video on Youtube for getting Data from NASA//
//Had some help from Google gemini to help with the layout of the javascript//

document.querySelector('button').addEventListener("click", search);

const nasaUrl = "https://corsproxy.io/?url=https://data.nasa.gov/docs/legacy/gvk9-iz74.json";
const weatherApi = "0b45c51cc7594d1555c04f8c498d264f"

const nasaFacilities = document.querySelector("#facilities");
const loading = document.querySelector("#loading");

function search(){
    nasaFacilities.innerHTML = "";
    loading.textContent = "Preparing for launch... (Loading data)";


    fetch(nasaUrl)
        .then(res => res.json())
        .then(facilities => {


            facilities.forEach(facility => {
                const site = facility.facility;
                const zip = facility.zipcode;
                const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&units=imperial&appid=${weatherApi}`;


                fetch(weatherUrl)
                    .then(res => res.json())
                    .then(weatherData => {
                        const location = weatherData.name;
                        const temp = weatherData.main.temp;

                        const li = document.createElement("li");
                        li.textContent = `${site}, located in ${location}. Currently ${temp}°F.`;
                        nasaFacilities.appendChild(li);
                    })
                    .catch(err => {
                        const li = document.createElement("li");
                        li.textContent = `${site}, weather not available for this location.`;
                        nasaFacilities.appendChild(li);
                        console.log(`Weather not available ${err}`);
                    });
            });

            loading.textContent = "";
        })
        .catch(err => {
            console.log(`Connection to NASA failed. Try again later. ${err}`);
        });
}