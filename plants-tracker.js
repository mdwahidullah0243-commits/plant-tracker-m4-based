// declare a empty thriving plant box and a struggling plant box
let thrivingList = [];
let strugglingList = [];
let currentStatus = null;

// all plant card access
const allCards = document.getElementById('all-cards');

// access the container main element part
const mainContainer = document.querySelector('main');

// access the filtered section
const filterSection = document.getElementById('filtered-section');


// Stage ==> 1

/**
 * total plant
 * total thriving plant 
 * total struggling plant 
 */

function calculateCount() {
    const total = document.getElementById('total');
    const thrivingCount = document.getElementById('thrivingCount');
    const strugglingCount = document.getElementById('strugglingCount');

    total.innerText = allCards.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
};

calculateCount();

// Stage ==> 2

/**
 * toggle style apply on button: ALL, Thriving & Struggling 
 */

function toggleStyle(id) {
    currentStatus = id;

    // 1: access whole id
    const allFilterBtn = document.getElementById('all-filter-btn');
    const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
    const strugglingFilterBtn = document.getElementById('struggling-filter-btn');

    // 2: a common behave apply for all id

    // 2-1: remove a common style for all id 
    allFilterBtn.classList.remove('bg-black', 'text-white');
    thrivingFilterBtn.classList.remove('bg-black', 'text-white');
    strugglingFilterBtn.classList.remove('bg-black', 'text-white');

    // 2-2: add a design for all id
    allFilterBtn.classList.add('bg-gray-300', 'text-black');
    thrivingFilterBtn.classList.add('bg-gray-300', 'text-black');
    strugglingFilterBtn.classList.add('bg-gray-300', 'text-black');

    // 3: a special behave for the selected id
    const selected = document.getElementById(id);
    selected.classList.remove('bg-gray-300', 'text-black');
    selected.classList.add('bg-black', 'text-white');

    // 4: call the toggleStyle(id) from id and pass his id 


    // Stage ==> 8

    // show card or item-list of filtered section
    if (id === 'thriving-filter-btn') {
        allCards.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderThriving()
    } else if (id === 'struggling-filter-btn') {
        allCards.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderStruggling();
    } else if (id === 'all-filter-btn') {
        filterSection.classList.add('hidden');
        allCards.classList.remove('hidden');
    }
}


// Stage ==> 3

/**
 * event deligation strategy apply for access card container
 */

mainContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('thriving-btn')) {
        // 1: access the card container
        const plantCard = event.target.closest('.card');

        // 2: access the information of this card
        const plantName = plantCard.querySelector('.plantName').textContent;
        const latinName = plantCard.querySelector('.latinName').textContent;
        const light = plantCard.querySelector('.light').textContent;
        const water = plantCard.querySelector('.water').textContent;

        // Stage ==> 4
        const status = plantCard.querySelector('.status');
        status.textContent = 'Thrive';

        const notes = plantCard.querySelector('.notes').textContent;

        // 3: packet information into the an object
        const plantInfo = {
            plantName,
            latinName,
            light,
            water,
            status: 'Thrive',   // Stage ==> 4
            notes
        };


        // Stage ==> 5

        /**
         * plant list এর মধ্যে unique item push করা 
         */

        const existingPlant = thrivingList.find(plant => plant.plantName === plantInfo.plantName);

        if (!existingPlant) {
            thrivingList.push(plantInfo);
        }

        // Stage ==> 6

        /**
         * এক box-এর item অন্য box-এ নিয়ে আসা  
         */

        strugglingList = strugglingList.filter(plant => plant.plantName !== plantInfo.plantName)

        
        // Stage ==> 9

        /**
        * ধরো user এখন Struggling filter view তে আছে।
        * তারপর user একটি plant-কে "Thrive" button click করলো।
        * তখন এই code run হয়: 
        * user এখন struggling view-এ আছে
        * তাই struggling list update করে আবার render করতে হবে
        * না হলে screen-এ old data দেখাবে।
        */
       console.log(currentStatus)
        if (currentStatus === 'struggling-filter-btn') {
            renderStruggling();
        }

        calculateCount()
    }
    else if (event.target.classList.contains('struggling-btn')) {
        // 1: access the card container
        const plantCard = event.target.closest('.card');

        // 2: access the information of this card
        const plantName = plantCard.querySelector('.plantName').textContent;
        const latinName = plantCard.querySelector('.latinName').textContent;
        const light = plantCard.querySelector('.light').textContent;
        const water = plantCard.querySelector('.water').textContent;

        // Stage ==> 5
        const status = plantCard.querySelector('.status');
        status.textContent = 'Struggle';

        const notes = plantCard.querySelector('.notes').textContent;

        // 3: packet information into the an object
        const plantInfo = {
            plantName,
            latinName,
            light,
            water,
            status: 'Struggle',   // Stage ==> 5
            notes
        };


        // Stage ==> 5
        
        const existingPlant = strugglingList.find(plant => plant.plantName === plantInfo.plantName);

        if (!existingPlant) {
            strugglingList.push(plantInfo);
        }

        // Stage ==> 6
        /**
         * এক box-এর item অন্য box-এ নিয়ে আসা  
         */
        thrivingList = thrivingList.filter(plant => plant.plantName !== plantInfo.plantName)


        // Stage ==> 9

        /**
        * ধরো user এখন Thriving filter view তে আছে।
        * তারপর user একটি plant-কে "struggle" button click করলো।
        * তখন এই code run হয়: 
        * user এখন thriving view-এ আছে
        * তাই thriving list update করে আবার render করতে হবে
        * না হলে screen-এ old data দেখাবে।
        */
        if (currentStatus === 'thriving-filter-btn') {
            renderThriving();
        }

        calculateCount()
    }
});


// Stage ==> 7

function renderThriving() {
    filterSection.innerHTML = '';

    for (const thrive of thrivingList) {
        // create a new element for filtered section
        let filterCard = document.createElement('div');
        filterCard.className = 'card flex justify-between border p-8 rounded-xl';
        filterCard.innerHTML = `
                <div class="space-y-6">
                    <div>
                        <p class="plantName text-4xl">${thrive.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>

                    <div class="flex gap-2">
                        <p class="light bg-gray-200 px-5">Bright Indicate</p>
                        <p class="water bg-gray-200 px-5">weekly</p>
                    </div>

                     <p class="status">${thrive.status}</p>
                     <p class="notes">New leaf unfurling by the east window.</p>

                     <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2 rounded-xl">Thrive</button>
                        <button class="struggling-btn bg-red-200 px-4 py-2 rounded-xl">Struggle</button>
                     </div>
                </div>

                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2 rounded-xl">Delete</button>
                </div>
        `

        filterSection.appendChild(filterCard);
    }
}

function renderStruggling() {
    filterSection.innerHTML = '';

    for (const struggle of strugglingList) {
        // create a new element for filtered section
        let filterCard = document.createElement('div');
        filterCard.className = 'card flex justify-between border p-8 rounded-xl';
        filterCard.innerHTML = `
                <div class="space-y-6">
                    <div>
                        <p class="plantName text-4xl">${struggle.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>

                    <div class="flex gap-2">
                        <p class="light bg-gray-200 px-5">Bright Indicate</p>
                        <p class="water bg-gray-200 px-5">weekly</p>
                    </div>

                     <p class="status">${struggle.status}</p>
                     <p class="notes">New leaf unfurling by the east window.</p>

                     <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2 rounded-xl">Thrive</button>
                        <button class="struggling-btn bg-red-200 px-4 py-2 rounded-xl">Struggle</button>
                     </div>
                </div>

                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2 rounded-xl">Delete</button>
                </div>
        `

        filterSection.appendChild(filterCard);
    }
}