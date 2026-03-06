let grid = document.getElementById("country-grid");
let buttons = document.querySelectorAll(".page-btn");

let countries = [];
let limit = 10;

// function randomColor() {
//     let colors = [
//         "#fde2e4",
//         "#e2f0cb",
//         "#d0ebff",
//         "#fff3bf",
//         "#e7d8ff",
//         "#d3f9d8"
//     ];

//     return colors[Math.floor(Math.random() * colors.length)];
// }


function show(page) {
    if (countries.length === 0) {
        fetch("https://restcountries.com/v3.1/region/europe")
            .then(function (res) {
                return res.json();
            })
            .then(function (data) {
                countries = data;
                show(page);
            });
        return;
    }

    grid.innerHTML = "";

    let start = (page - 1) * limit;
    let end = start + limit;
    // baslangic ve son verekki kessin
    let currentCountries = countries.slice(start, end);

    currentCountries.forEach(function (country) {
        let lat = country.latlng[0];
        let lon = country.latlng[1];

        let mapUrl =
            "https://www.openstreetmap.org/export/embed.html?bbox=" +
            (lon - 0.1) + "%2C" +
            (lat - 0.1) + "%2C" +
            (lon + 0.1) + "%2C" +
            (lat + 0.1) +
            "&layer=mapnik";

        grid.innerHTML += `
            <div class="card card-shadow" data-aos="zoom-out" >
                <img src="${country.flags.png}">
                <h3>${country.name.common}</h3>
                <p > <i class="fa-solid fa-building capital-icon"></i><span class="capital">Paytaxt</span>: <span class="capital-name">${country.capital ? country.capital[0] : "Yoxdur"}</span></p>
                <iframe class="map-frame" src="${mapUrl}"></iframe>
            </div>
        `;
    });
}

buttons.forEach(function (btn) {
    btn.onclick = function () {
        document.querySelector(".page-btn.active").classList.remove("active");
        this.classList.add("active");
        let page = Number(this.innerText);
        show(page);
    };
});

show(1);
