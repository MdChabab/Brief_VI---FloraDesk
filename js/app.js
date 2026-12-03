// alert("I'm working");

const message = document.getElementById("message");
const plantsList = document.getElementById("plants-list");
const resultsCount = document.getElementById("results-count");
const speciesSelection = document.getElementById("species");
const plantSearch = document.getElementById("plant-search");
const refrencesCount = document.getElementById("refrences-count");
const availableUnits = document.getElementById("availableUnits");
const totalValue = document.getElementById("total-value");
const sortSelection  = document.getElementById("sort")

let allPlants = [];

//----------------------- displaying ---------------------------

getPlants();

// fetching data from plants.json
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

        displayplants(allPlants);
        
        displayAvailableUnits(allPlants);
        inventoryValue(allPlants);
        getSpecies(allPlants);
        refrencesTot(allPlants)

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
function refrencesTot(allPlants) {
    refrencesCount.textContent = allPlants.length;
}

// Getting available units
function displayAvailableUnits(allPlants) {
    let totUnits = 0;
    allPlants.forEach((plant) => {
        totUnits += plant.quantity; 
    });

    availableUnits.textContent = totUnits;
}

// Getting total inventory value
function inventoryValue(allPlants) {
    let total = 0;
    allPlants.forEach(plant => {
        total += plant.price * plant.quantity;
    })

    totalValue.innerText = `${total} £`;
}

//Getting species for filtering
function getSpecies(allPlants) {
    let speciesChecker = [];

    allPlants.forEach((plant) => {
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
function displayplants(allPlants) {
    plantsList.innerHTML = "";

    allPlants.forEach((plant) => {
        let element = document.createElement("li");
        element.innerHTML = `<article
                            class="flex h-full flex-col overflow-hidden rounded-2xl bg-[#141d18] border border-[#24332a] shadow-md shadow-black/40 transition duration-200 hover:-translate-y-1 hover:border-[#364d3f] hover:shadow-xl hover:shadow-black/60">
                            <img src="${plant.image}" alt="Example plant" loading="lazy"
                                class="aspect-[4/3] w-full object-cover" />

                            <div class="flex flex-1 flex-col p-4">
                                <div class="flex items-start justify-between gap-3">
                                    <h4 class="font-bold text-[#f1f6f3]">${plant.name}</h4>

                                    <span class="shrink-0 font-bold text-[#6ee7b7]">
                                        £${plant.price}
                                    </span>
                                </div>

                                <p class="my-3 text-sm font-medium leading-relaxed text-[#9cb0a4]">
                                    Scientific Name: ${plant.scientificName} <br>
                                    Exposure: ${plant.exposition}
                                </p>

                                <div class="mt-auto flex flex-wrap justify-between gap-2 text-xs text-[#86efac]">
                                    <span class="rounded-full px-3 font-medium">
                                        ${plant.category}
                                    </span>

                                    <span class="font-medium">${plant.quantity} in stock</span>
                                </div>
                            </div>
                        </article>`;

        plantsList.append(element);
        resultsCount.textContent = `${allPlants.length} Plant`;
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

    displayplants(plants);
}

plantSearch.addEventListener("input", updatePlants);

speciesSelection.addEventListener("change", updatePlants);

sortSelection.addEventListener("change", updatePlants);





