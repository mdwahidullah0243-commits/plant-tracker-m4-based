let thrivingList = [];
let strugglingList = [];
let currentStatus = 'all';

let total = document.getElementById('total');
let thrivingCount = document.getElementById('thrivingCount');
let strugglingCount = document.getElementById('strugglingCount');

const mainContainer = document.querySelector('main');
const allCardsSection = document.getElementById('allCards');
const filterSection = document.getElementById('filtered-section');

function calculateCount() {
    total.innerText = allCardsSection.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}

calculateCount();

function toggleStyle(id) {
    currentStatus = id;
    // access all button
    const allFilterBtn = document.getElementById('all-filter-btn');
    const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
    const strugglingFilterBtn = document.getElementById('struggling-filter-btn');

    // remove class from all btn
    allFilterBtn.classList.remove('bg-black', 'text-white')
    thrivingFilterBtn.classList.remove('bg-black', 'text-white')
    strugglingFilterBtn.classList.remove('bg-black', 'text-white')

    // add class for all btn
    allFilterBtn.classList.add('bg-gray-300', 'text-black');
    thrivingFilterBtn.classList.add('bg-gray-300', 'text-black');
    strugglingFilterBtn.classList.add('bg-gray-300', 'text-black');

    // selected button to apply special style
    const selected = document.getElementById(id);
    selected.classList.remove('bg-gray-300', 'text-black');
    selected.classList.add('bg-black', 'text-white');

    if (id === 'thriving-filter-btn') {
        allCardsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderThriving()
    } else if (id === 'struggling-filter-btn') {
        allCardsSection.classList.add('hidden');
        filterSection.classList.remove('hidden');
        renderStruggling();
    } else if (id === 'all-filter-btn') {
        filterSection.classList.add('hidden');
        allCardsSection.classList.remove('hidden');
    }
}

mainContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('thriving-btn')) {
        // access card of clicked button
        const card = event.target.closest('.card');

        // access information of this card
        const plantName = card.querySelector('.plantName').innerText;
        const latinName = card.querySelector('.latinName').innerText;
        const light = card.querySelector('.light').innerText;
        const water = card.querySelector('.water').innerText;
        const status = card.querySelector('.status').innerText = 'Thrive';
        const notes = card.querySelector('.notes').innerText;

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status,
            notes
        };

        const plantExist = thrivingList.find(item => item.plantName === cardInfo.plantName);

        if (!plantExist) {
            thrivingList.push(cardInfo);
        }

        strugglingList = strugglingList.filter(item => item.plantName !== cardInfo.plantName);

        // after remove rerender the html
        if (currentStatus == 'struggling-filter-btn') {
            renderStruggling()
        }

        calculateCount()
    } else if (event.target.classList.contains('struggling-btn')) {
        // access card of clicked button
        const card = event.target.closest('.card');

        // access information of this card
        const plantName = card.querySelector('.plantName').innerText;
        const latinName = card.querySelector('.latinName').innerText;
        const light = card.querySelector('.light').innerText;
        const water = card.querySelector('.water').innerText;
        const status = card.querySelector('.status').innerText = 'Struggle';
        const notes = card.querySelector('.notes').innerText;

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status,
            notes
        };

        const plantExist = strugglingList.find(item => item.plantName === cardInfo.plantName);

        if (!plantExist) {
            strugglingList.push(cardInfo);
        }
        
        thrivingList = thrivingList.filter(item => item.plantName !== cardInfo.plantName);

        // after remove rerender the html
        if (currentStatus == "thriving-filter-btn") {
            renderThriving();
        }

        calculateCount()
    }
});

function renderThriving() {
    filterSection.innerHTML = '';

    for (const thrive of thrivingList) {
        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8';
        div.innerHTML = `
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
                    <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                    <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                </div>
            </div>

            <div>
                <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
            </div>
        `;

        filterSection.appendChild(div);
    }
}

function renderStruggling() {
    filterSection.innerHTML = '';

    for (const struggle of strugglingList) {
        let div = document.createElement('div');
        div.className = 'card flex justify-between border p-8';
        div.innerHTML = `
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
                    <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                    <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                </div>
            </div>

            <div>
                <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
            </div>
        `;

        filterSection.appendChild(div);
    }
}