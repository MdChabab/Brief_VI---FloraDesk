// alert("I'm working");

const message = document.getElementById("message");
const plantsList = document.getElementById("plants-list");

let allPlants = [];
getPlants();

async function getPlants() {
    try {
        const data = await fetch("./data/plants.json");

        if (!data.ok) {
            const problem = await data.json();
            message.textContent = problem.message;
            return;
        }

        const obj = await data.json()
        allPlants = obj.plants;
        displayplants(allPlants);

    } catch (error) {
        message.textContent = error.message; 
        console.error(error);
    }
}

function displayplants(allPlants) {
    plantsList.innerHTML = "";

    allPlants.forEach((plant) => {
        let element = document.createElement("li");
        element.innerHTML = `<article
                            class="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                            <img src="${plant.image}" alt="Example plant" loading="lazy"
                                class="aspect-[4/3] w-full object-cover" />

                            <div class="flex flex-1 flex-col p-4">
                                <div class="flex items-start justify-between gap-3">
                                    <h4 class="font-bold text-[#1c2b21]">${plant.name}</h4>

                                    <span class="shrink-0 font-bold text-[#315c45]">
                                        ${plant.price}
                                    </span>
                                </div>

                                <p class="my-3 text-sm leading-relaxed text-[#617166]">
                                    Scientific Name: ${plant.scientificName} <br>
                                    Exposure: ${plant.exposition}
                                </p>

                                <div class="flex justify-center mb-[10px]">
                                    <div class="h-px bg-olive-600 w-[90%]"></div>
                                </div>

                                <div class="mt-auto flex flex-wrap justify-between gap-2 text-xs">
                                    <span class="rounded-full px-3 py-1 font-medium text-[#315c45]">
                                        ${plant.category}
                                    </span>

                                    <span class="font-medium text-[#315c45]">${plant.quantity} in stock</span>
                                </div>
                            </div>
                        </article>`;

        plantsList.append(element);
    });
}
