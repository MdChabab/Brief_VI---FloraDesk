// alert("I'm working");

const message = document.getElementById("message");
const plantsList = document.getElementById("plants-list");
const resultsCount = document.getElementById("results-count");

const refrencesCount = document.getElementById("refrences-count");
const availableUnits = document.getElementById("available-units");
const totalValue = document.getElementById("total-value");

const plantSearch = document.getElementById("plant-search");
const sortSelection  = document.getElementById("sort");
const speciesSelection = document.getElementById("species");

const openAddForm = document.getElementById("open-add-form");
const closeAddForm = document.getElementById("close-add-form");
const cancelAddForm = document.getElementById("cancel-add-form");

const addPlantPanel = document.getElementById("add-plant-panel");
const addPlantOverlay = document.getElementById("add-plant-overlay");
const addPlantForm = document.getElementById("add-plant-form");

let allPlants = [];

//----------------------- displaying ---------------------------

getPlants();

// fetching data from {plants.json}
async function getPlants() {
    try {
        const data = await fetch("./data/plants.json");

        if (!data.ok) {
            const problem = await data.json();
            message.textContent = problem.message;
            return;
        }

        const obj = await data.json();
        allPlants = obj.plants;
        
        showAvailableUnits();
        inventoryValue();
        refrencesTot();

        getSpecies(allPlants);

        displayPlants(allPlants);

    } catch (error) {
        if (allPlants.length == 0) {
            message.textContent = "No plants in you inventory.";
        } else {
            message.textContent = "Unable to get the plants Inventory.";
            console.error(error);
        }
    }
}

// Getting total references
function refrencesTot() {
    refrencesCount.textContent = allPlants.length.toLocaleString();
}

// Getting available units
function showAvailableUnits() {
    let totUnits = 0;
    allPlants.forEach((plant) => {
        totUnits += plant.quantity; 
    });

    availableUnits.textContent = totUnits.toLocaleString();
}

// Getting total inventory value
function inventoryValue() {
    let total = 0;
    allPlants.forEach(plant => {
        total += plant.price * plant.quantity;
    })

    totalValue.innerText = `${total.toLocaleString()} DH`;
}

//Getting species for filtering
function getSpecies(plants) {
    let speciesChecker = [];

    plants.forEach((plant) => {
        if (!speciesChecker.includes(plant.category)) {
            speciesChecker.push(plant.category);

            const speciesOption = document.createElement("option");
            speciesOption.innerText = plant.category
            speciesOption.setAttribute("value", plant.category)

            speciesSelection.append(speciesOption);
        }
    });
}

// displaying available plants as list items
function displayPlants(plants) {
    plantsList.innerHTML = "";

    plants.forEach((plant) => {
        let element = document.createElement("li");
        element.innerHTML = `
                        <article
                            class="flex h-full flex-col overflow-hidden rounded-2xl bg-[#141d18] border border-[#24332a] shadow-md shadow-black/40 transition duration-200 hover:-translate-y-1 hover:border-[#364d3f] hover:shadow-xl hover:shadow-black/60">
                            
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
        resultsCount.textContent = plants.length;
    });
}

//----------------------- filtering ---------------------------

function searchPlants(plants) {

    let searchedPlants = plants.filter((plant) => {
        return plant.name.toLowerCase().includes(plantSearch.value.toLowerCase()) ||
               plant.scientificName.toLowerCase().includes(plantSearch.value.toLowerCase());
    });

    return searchedPlants;
}

function filterBySpecies(plants) {

    let selectedPlants = plants.filter((plant) => {
        return plant.category === speciesSelection.value || speciesSelection.value === "";
    });

    return selectedPlants;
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

function openForm() {
    addPlantPanel.classList.remove("translate-x-full");
    addPlantOverlay.classList.remove("hidden");
}

function closeForm() {
    addPlantPanel.classList.add("translate-x-full");
    addPlantOverlay.classList.add("hidden");
}

openAddForm.addEventListener("click", openForm);
closeAddForm.addEventListener("click", closeForm);
cancelAddForm.addEventListener("click", closeForm);
addPlantOverlay.addEventListener("click", closeForm);

// RegEx
const nameRegex = /^[a-zA-Z\s'-]+$/;
const scientificNameRegex = /^[a-zA-Z\s.-]+$/;
const exposureRegex = /^[a-zA-Z\s-]+$/;
const categoryRegex = /^[a-zA-Z\s-]+$/;


addPlantForm.addEventListener("submit", (event) => {

    event.preventDefault();

// Get input values
    let name = document.getElementById("plant-name").value.trim();
    let scientificName = document.getElementById("scientific-name").value.trim();
    let image = document.getElementById("plant-image").value.trim();
    let exposition = document.getElementById("plant-exposition").value.trim();
    let category = document.getElementById("plant-category").value.trim();
    let price = Number(document.getElementById("plant-price").value);
    let quantity = Number(document.getElementById("plant-quantity").value);

// Validate inputs using Regex
    if (!nameRegex.test(name)) {
        alert("Please enter a valid plant name.");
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

// Validate numbers
    if (price < 0 || !Number.isFinite(price)) {
        alert("Please enter a valid price.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
        alert("Please enter a valid quantity.");
        return;
    }

// Create the new plant
    let newPlant = {
        name: name,
        scientificName: scientificName,
        image: image,
        exposition: exposition,
        category: category,
        price: price,
        quantity: quantity
    };

// Add plant to inventory
    allPlants.unshift(newPlant);

// Refresh inventory
    addPlantForm.reset();
    closeForm();

    getSpecies(allPlants);
    displayPlants(allPlants);
});

//------------------ deletion ----------------------- 

function deleteCard(cardId) {
    allPlants = allPlants.filter(plant => plant.id !== cardId)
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
    
})





