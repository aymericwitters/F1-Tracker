// Huidige datum voor 2026 tracker simulatie
const TODAY = new Date("2026-02-22");

const RACES = [
    { id: 1, name: "Australian Grand Prix", date: "2026-03-08", time: "05:00", location: "Melbourne", circuit: "Albert Park" },
    { id: 2, name: "Chinese Grand Prix", date: "2026-03-15", time: "08:00", location: "Shanghai", circuit: "Shanghai International" },
    { id: 3, name: "Japanese Grand Prix", date: "2026-03-29", time: "07:00", location: "Suzuka", circuit: "Suzuka Circuit" },
    { id: 4, name: "Bahrain Grand Prix", date: "2026-04-12", time: "17:00", location: "Sakhir", circuit: "Bahrain International" },
    { id: 24, name: "Abu Dhabi Grand Prix", date: "2026-12-06", time: "14:00", location: "Yas Marina", circuit: "Yas Marina Circuit" }
];

const DRIVERS = [
    { id: "verstappen", name: "Max Verstappen", team: "Red Bull Racing", titles: 5, number: 1 },
    { id: "hamilton", name: "Lewis Hamilton", team: "Ferrari", titles: 7, number: 44 },
    { id: "norris", name: "Lando Norris", team: "McLaren", titles: 0, number: 4 },
    { id: "leclerc", name: "Charles Leclerc", team: "Ferrari", titles: 0, number: 16 }
];

let lastRaceId = null;

function loadDashboard() {
    const grid = document.getElementById('races-grid');
    // Filter: alleen races na 'vandaag' (22 feb 2026)
    const upcoming = RACES.filter(r => new Date(r.date) >= TODAY);

    grid.innerHTML = upcoming.map(r => `
        <div class="card" onclick="showRaceDetails(${r.id})">
            <h3>${r.name}</h3>
            <p><i class="far fa-calendar"></i> ${new Date(r.date).toLocaleDateString('nl-NL')}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${r.location}</p>
        </div>
    `).join('');
}

function showRaceDetails(id) {
    lastRaceId = id;
    const race = RACES.find(r => r.id === id);
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('race-detail-view').classList.remove('hidden');
    document.getElementById('driver-profile-view').classList.add('hidden');

    document.getElementById('race-info-content').innerHTML = `
        <div class="profile-header">
            <h2>${race.name}</h2>
            <p><strong>Locatie:</strong> ${race.location} (${race.circuit})</p>
            <p><strong>Tijd:</strong> ${race.date} om ${race.time} CET</p>
        </div>
    `;

    const driverGrid = document.getElementById('race-drivers-list');
    driverGrid.innerHTML = DRIVERS.map(d => `
        <div class="card" onclick="showDriverProfile('${d.id}')">
            <h4>${d.name}</h4>
            <p>${d.team}</p>
        </div>
    `).join('');
}

function showDriverProfile(driverId) {
    const driver = DRIVERS.find(d => d.id === driverId);
    document.getElementById('race-detail-view').classList.add('hidden');
    document.getElementById('driver-profile-view').classList.remove('hidden');

    document.getElementById('driver-profile-content').innerHTML = `
        <div class="profile-header">
            <h1>#${driver.number} ${driver.name}</h1>
            <p><strong>Ploeg:</strong> ${driver.team}</p>
            <p><strong>WK Titels:</strong> ${driver.titles} 🏆</p>
        </div>
    `;

    document.getElementById('back-to-race-btn').onclick = () => showRaceDetails(lastRaceId);
}

function showHome() {
    document.getElementById('home-view').classList.remove('hidden');
    document.getElementById('race-detail-view').classList.add('hidden');
    document.getElementById('driver-profile-view').classList.add('hidden');
    loadDashboard();
}

window.onload = loadDashboard;
