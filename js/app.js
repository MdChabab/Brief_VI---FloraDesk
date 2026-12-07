// alert("I'm working");

const message = document.getElementById("message");
const plantsList = document.getElementById("plants-list");
const resultsCount = document.getElementById("results-count");


const refrencesCount = document.getElementById("refrences-count");
const availableUnits = document.getElementById("available-units");
const totalValue = document.getElementById("total-value");


const plantSearch = document.getElementById("plant-search");
const sortSelection = document.getElementById("sort");
const speciesSelection = document.getElementById("species");
const emptyState = document.getElementById("empty-state");


const openAddForm = document.getElementById("open-add-form");
const closeAddForm = document.getElementById("close-add-form");
const cancelAddForm = document.getElementById("cancel-add-form");


const addPlantPanel = document.getElementById("add-plant-panel");
const addPlantOverlay = document.getElementById("add-plant-overlay");
const addPlantForm = document.getElementById("add-plant-form");


//form inputs
const plantNameInput = document.getElementById("plant-name");
const scientificNameInput = document.getElementById("scientific-name");
const plantImageInput = document.getElementById("plant-image");
const plantExpositionInput = document.getElementById("plant-exposition");
const plantCategoryInput = document.getElementById("plant-category");
const plantWateringInput = document.getElementById("plant-watering");
const plantPriceInput = document.getElementById("plant-price");
const plantQuantityInput = document.getElementById("plant-quantity");


// weather elements
const weatherCityInput = document.getElementById("weather-city");
const weatherCityName = document.getElementById("weather-city-name");
const weatherCountry = document.getElementById("weather-country");
const weatherStatus = document.getElementById("weather-status");
const weatherContent = document.getElementById("weather-content");
const weatherTemp = document.getElementById("weather-temp");
const weatherAdvice = document.getElementById("weather-advice");
const weatherHumidity = document.getElementById("weather-humidity");
const weatherWind = document.getElementById("weather-wind");
const weatherPrecip = document.getElementById("weather-precip");

// plants inventory
let allPlants = [];


//----------------------- displaying ---------------------------


getPlants();

// fetching data from {plants.json}
async function getPlants() {

    try {

        const saved = localStorage.getItem("plants");

        if (saved) {
            allPlants = JSON.parse(saved);
        } else {
            const response = await fetch("./data/plants.json");

            if (!response.ok) {
                throw new Error("Could not load plants.json");
            }

            const obj = await response.json();
            allPlants = obj.plants;
        }

        showAvailableUnits();
        inventoryValue();
        refrencesTot();
        getSpecies(allPlants);
        displayPlants(allPlants);

    } catch (error) {
        console.error(error);
        emptyState.textContent = "Unable to load the plant inventory. Please try again later.";
        emptyState.classList.remove("hidden");
    }
}

// saving to localstorage
function savePlants() {
    localStorage.setItem("plants", JSON.stringify(allPlants));
}

// getting total references
function refrencesTot() {
    refrencesCount.textContent = allPlants.length.toLocaleString();
}

// getting available units
function showAvailableUnits() {
    const totUnits = allPlants.reduce((total, plant) => total + plant.quantity, 0);
    availableUnits.textContent = totUnits.toLocaleString();
}

// getting total inventory value
function inventoryValue() {
    const total = allPlants.reduce((sum, plant) => sum + plant.price * plant.quantity, 0);
    totalValue.innerText = `${total.toLocaleString()} DH`;
}

// getting species for filtering
function getSpecies(plants) {
    speciesSelection.innerHTML = '<option value="">All species</option>';
    let speciesChecker = [];

    plants.forEach((plant) => {
        if (!speciesChecker.includes(plant.category)) {
            speciesChecker.push(plant.category);

            const speciesOption = document.createElement("option");
            speciesOption.innerText = plant.category;
            speciesOption.setAttribute("value", plant.category);

            speciesSelection.append(speciesOption);
        }
    });
}

// displaying available plants as list items
function displayPlants(plants) {
    plantsList.innerHTML = "";
    resultsCount.textContent = `Available plants: ${plants.length}`;

    if (plants.length === 0) {
        emptyState.textContent = allPlants.length === 0
            ? "Your inventory is empty. Add your first plant."
            : "No plant matches your search.";
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    plants.forEach((plant) => {

        const critical = plant.quantity <= 5;
        const criticalAlert = critical
            ? `<span class="absolute top-3 right-3 rounded-lg bg-gray-300 px-3 py-1 text-xs font-bold text-red-800 shadow-md">Critical Stock</span>`
            : "";

        let element = document.createElement("li");

        element.innerHTML = `
                        <article
                            class="relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#141d18] border border-[#24332a] shadow-md shadow-black/40 transition duration-200 hover:-translate-y-1 hover:border-[#364d3f] hover:shadow-xl hover:shadow-black/60">
                            ${criticalAlert}
                            <img src="${plant.image}" alt="Example plant" loading="lazy"
                                class="aspect-[4/3] w-full object-cover" />

                            <div class="flex flex-1 flex-col p-4">
                                <div class="flex items-start justify-between gap-3">
                                    <h4 class="font-bold text-[#f1f6f3]">${plant.name}</h4>

                                    <span class="shrink-0 font-bold text-[#6ee7b7]">
                                        ${plant.price} DH
                                    </span>
                                </div>

                                <p class="my-3 text-sm font-medium text-[#9cb0a4]">
                                    Scientific Name: ${plant.scientificName} <br>
                                    Exposure: ${plant.exposition}
                                </p>

                                <div class="mt-auto flex flex-wrap justify-between gap-2 text-xs text-[#86efac]">
                                    <span class="rounded-full font-medium">
                                        ${plant.category}
                                    </span>

                                    <span class="font-medium">${plant.quantity} in stock</span>
                                </div>
                            </div>

                            <hr class="bg-white-200">

                            <div class="my-2 flex justify-between items-center gap-2">
                                <button class="delete-btn hover:text-red-500 cursor-pointer rounded-lg w-[50%] h-[30px] ms-2 font-bold" data-id="${plant.id}">
                                    Delete
                                </button>
                                <button class="edit-btn hover:text-cyan-500 cursor-pointer transition rounded-lg w-[50%] h-[30px] me-2 font-bold" data-id="${plant.id}">
                                    Edit
                                </button>
                            </div>

                        </article>`;

        plantsList.append(element);
        resultsCount.textContent = `Available Plants: ${plants.length}`;
    });
}


//----------------------- filtering ---------------------------


function searchPlants(plants) {
    let searchedPlants = plants.filter((plant) => {
        return (
            plant.name.toLowerCase().includes(plantSearch.value.toLowerCase()) ||
            plant.scientificName
                .toLowerCase()
                .includes(plantSearch.value.toLowerCase())
        );
    });

    return searchedPlants;
}

function filterBySpecies(plants) {
    let selectedSpecies = plants.filter((plant) => {
        return (
            plant.category === speciesSelection.value || speciesSelection.value === ""
        );
    });

    return selectedSpecies;
}

function sortPlants(plants) {
    let sortedPlants = [...plants];

    switch (sortSelection.value) {
        case "name-asc":
            sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
            break;

        case "name-desc":
            sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
            break;

        case "price-asc":
            sortedPlants.sort((a, b) => a.price - b.price);
            break;

        case "price-desc":
            sortedPlants.sort((a, b) => b.price - a.price);
            break;

        case "quantity-asc":
            sortedPlants.sort((a, b) => b.quantity - a.quantity);
            break;

        case "quantity-desc":
            sortedPlants.sort((a, b) => a.quantity - b.quantity);
            break;
    }

    return sortedPlants;
}

function updatePlants() {
    let plants = searchPlants(allPlants);

    plants = filterBySpecies(plants);

    plants = sortPlants(plants);

    displayPlants(plants);
}

plantSearch.addEventListener("input", updatePlants);
speciesSelection.addEventListener("change", updatePlants);
sortSelection.addEventListener("change", updatePlants);


//----------------- addition -------------------------


let editingPlantId = false;

function openForm() {
    addPlantPanel.classList.remove("translate-x-full");
    addPlantOverlay.classList.remove("hidden");
}

function closeForm() {
    addPlantPanel.classList.add("translate-x-full");
    addPlantOverlay.classList.add("hidden");
    addPlantForm.reset();
    editingPlantId = false;
}

openAddForm.addEventListener("click", openForm);
closeAddForm.addEventListener("click", closeForm);
cancelAddForm.addEventListener("click", closeForm);
addPlantOverlay.addEventListener("click", closeForm);

// RegEx
const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
const scientificNameRegex = /^[a-zA-ZÀ-ÿ\s.-]+$/;
const exposureRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
const categoryRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
const wateringRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;
const quantityRegex = /^\d+$/;
const imageRegex = /^(https?:\/\/[^\s"'<>]+)?$/;

addPlantForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Get input values
    let name = plantNameInput.value.trim();
    let scientificName = scientificNameInput.value.trim();
    let image = plantImageInput.value.trim();
    let exposition = plantExpositionInput.value.trim();
    let category = plantCategoryInput.value.trim();
    let watering = plantWateringInput.value.trim();
    let price = Number(plantPriceInput.value);
    let quantity = Number(plantQuantityInput.value);

    // Validate inputs using Regex
    if (!nameRegex.test(name)) {
        alert("Please enter a valid name.");
        return;
    }

    if (!scientificNameRegex.test(scientificName)) {
        alert("Please enter a valid scientific name.");
        return;
    }

    if (!exposureRegex.test(exposition)) {
        alert("Please enter a valid exposure.");
        return;
    }

    if (!categoryRegex.test(category)) {
        alert("Please enter a valid category.");
        return;
    }

    if (!wateringRegex.test(watering)) {
        alert("Please enter a valid watering.");
        return;
    }

    if (!priceRegex.test(plantPriceInput.value)) { 
        alert("Please enter a valid price."); 
        return;
    }

    if (!quantityRegex.test(plantQuantityInput.value)) { 
        alert("Please enter a valid quantity."); 
        return; 
    }

    if (!imageRegex.test(image)) { 
        alert("Please enter a valid image URL."); 
        return; 
    }

    // Validate numbers
    if (editingPlantId !== false) {
        // EDITING: Find the existing plant and overwrite it
        let i = allPlants.findIndex((plant) => plant.id === editingPlantId);
        allPlants[i] = {
            id: editingPlantId,
            name: name,
            scientificName: scientificName,
            image: image,
            exposition: exposition,
            category: category,
            watering: watering,
            price: price,
            quantity: quantity,
        };
    } else {
        // ADDING: Create a brand-new plant
        let newPlant = {
            id: crypto.randomUUID(),
            name: name,
            scientificName: scientificName,
            image: image,
            exposition: exposition,
            category: category,
            watering: watering,
            price: price,
            quantity: quantity,
        };

        allPlants.unshift(newPlant);
    }

    savePlants();

    // Refresh inventory
    addPlantForm.reset();
    closeForm();
    refrencesTot();
    showAvailableUnits();
    inventoryValue();
    getSpecies(allPlants);
    updatePlants();
});


//------------------ deletion -----------------------


function deleteCard(cardId) {
    const plant = allPlants.find(plant => plant.id === cardId);
    const confirmed = confirm(`Delete "${plant.name}" from the inventory?`);
    if (!confirmed) return;

    allPlants = allPlants.filter((plant) => plant.id !== cardId);

    savePlants();
    displayPlants(allPlants);
    refrencesTot();
    showAvailableUnits();
    inventoryValue();
}

plantsList.addEventListener("click", (event) => {
    const btn = event.target.closest(".delete-btn, .edit-btn");
    if (!btn) return;

    const cardId = btn.dataset.id;

    if (btn.classList.contains("delete-btn")) {
        deleteCard(cardId);
    } else if (btn.classList.contains("edit-btn")) {
        editCard(cardId);
    }
});


//--------------- editing -----------------------


function editCard(cardId) {
    editingPlantId = cardId; // <-- ADD THIS HERE
    openForm();

    let selectedPlant = allPlants.find((plant) => plant.id === cardId);

    plantNameInput.value = selectedPlant.name;
    scientificNameInput.value = selectedPlant.scientificName;
    plantImageInput.value = selectedPlant.image;
    plantExpositionInput.value = selectedPlant.exposition;
    plantCategoryInput.value = selectedPlant.category;
    plantWateringInput.value = selectedPlant.watering;
    plantPriceInput.value = selectedPlant.price;
    plantQuantityInput.value = selectedPlant.quantity;
}


//----------------------- weather ---------------------------


const geoURL = "https://geocoding-api.open-meteo.com/v1/search";
const weatherURL = "https://api.open-meteo.com/v1/forecast";

// city name -> { ..., latitude, longitude, ... }
async function getCoordinates(city) {
    const response = await fetch(`${geoURL}?name=${encodeURIComponent(city)}&count=1`);

    if (!response.ok) {
        throw new Error("Weather service unavailable. Try again later.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(`City "${city}" not found.`);
    }

    return data.results[0];
}

// coordinates -> current weather { temperature_2m, wind_speed_10m, ... }
async function getWeather(latitude, longitude) {
    const response = await fetch(
        `${weatherURL}?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation`
    );

    if (!response.ok) {
        throw new Error("Weather service unavailable. Try again later.");
    }

    const data = await response.json();
    return data.current;
}

// numbers -> advice text
function getAdvice(temperature, precipitation) {
    if (precipitation > 0) {
        return "Risk of rain: reduce outdoor watering.";
    }
    if (temperature >= 35) {
        return "Strong heat: watch plant hydration.";
    }
    return "Normal conditions: keep your usual watering.";
}

// interface states
function showWeatherLoading() {
    weatherContent.classList.add("hidden");
    weatherStatus.classList.remove("text-red-300");
    weatherStatus.innerHTML = `<span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white align-middle"></span> Loading weather...`;
}

function showWeatherError(text) {
    weatherContent.classList.add("hidden");
    weatherStatus.classList.add("text-red-300");
    weatherStatus.textContent = text;
}

function showWeatherContent() {
    weatherStatus.textContent = "";
    weatherContent.classList.remove("hidden");
}

// data -> DOM
function renderWeather(place, current) {
    weatherCityName.textContent = place.name;
    weatherCountry.textContent = place.country || "";
    weatherTemp.textContent = `${Math.round(current.temperature_2m)}°C`;
    weatherHumidity.textContent = `${current.relative_humidity_2m}%`;
    weatherWind.textContent = `${current.wind_speed_10m} km/h`;
    weatherPrecip.textContent = `${current.precipitation} mm`;
    weatherAdvice.textContent = getAdvice(current.temperature_2m, current.precipitation);
}

// the orchestrator
async function loadWeather(city) {
    showWeatherLoading();
    localStorage.setItem("weatherCity", city);

    try {
        const place = await getCoordinates(city);
        const current = await getWeather(place.latitude, place.longitude);
        renderWeather(place, current);
        showWeatherContent();
    } catch (error) {
        if (error instanceof TypeError) {
            showWeatherError("Network error. Check your connection and try again.");
        } else {
            showWeatherError(error.message);
        }
    }
}

weatherCityInput.addEventListener("change", () => {
    const city = weatherCityInput.value.trim();
    if (city === "") return;
    loadWeather(city);
});

loadWeather(localStorage.getItem("weatherCity") || "Youssoufia");;