let imgContainer = document.querySelector(".for-img");
let countryName = document.querySelector(".country");
let region = document.querySelector(".region");
let population = document.querySelector(".population");
let capital = document.querySelector(".capital");
let searchInput = document.querySelector(".search input");
let searchButton = document.querySelector(".search button");

class NotFoundException extends Error {
    constructor(message) {
        super(message);
        this.name = "NotFoundException";
        this.isException = true;
        this.status = 404;
    }
}

const xhr = new XMLHttpRequest();

function fetchCountry(country) {
    xhr.open('GET', `https://restcountries.com/v3.1/name/${country}`, true);
    xhr.onload = function () {
        if (this.status === 200) {
            const data = JSON.parse(this.responseText)[0];
            imgContainer.innerHTML = `<img src="${data.flags.svg}" alt="Flag of ${data.name.common}" width="360" height = "260" style = "border-radius: 5px">`;
            countryName.textContent = `Country: ${data.name.common}`;
            population.textContent = `Population: ${data.population}`;
            region.textContent = `Region: ${data.region}`;
            capital.textContent = `Capital: ${data.capital ? data.capital[0] : "N/A"}`;
        } else {
            alert("country not founded!")
            throw new NotFoundException("Country not found");
        }
    };
    xhr.send();
}

searchButton.addEventListener("click", function () {
    let country = searchInput.value.trim();
    if (country) {
        fetchCountry(country);
    } else {
        alert("country not found");
    }
});

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchButton.click();
    }
});
