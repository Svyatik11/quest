let step = 1;

// 9 локацій із координатами
const tasks = {
  1: {question: "Старт: головна площа міста.", coords: [49.5535, 25.5948]},
  2: {question: "Тут є Бандера, який стоїть на фоні краси Тернопільського ставу.", coords: [49.55581638233284, 25.590528789163283]},
  3: {question: "Місце, де жопастік вперше потрапив на фото, де атмосфера сповнена любов’ю.", coords: [49.55694271706492, 25.5851660079109]},
  4: {question: "Цигани? Знайди геометричні фігури й тицяй між ними — може, повезе 😉", coords: [49.56535351895924, 25.584412682016197]},
  5: {question: "А тепер ходімо дивитись на красу ставу з найвищої точки, де видно всю водойму.", coords: [49.553925393719766, 25.587622774282675]},
  6: {question: "Надивились? Гайда до Тернопільського замку!", coords: [49.550992243931574, 25.58301480237849]},
  7: {question: "Находились? Прямуй туди, де озеро стає річкою.", coords: [49.55116267195318, 25.574157080098885]},
  8: {question: "Підвідний міст.", coords: [49.54779970828265, 25.575643169734516]},
  9: {question: "Стяг фонтан.", coords: [49.54846887111354, 25.58105438048531]}
};

// Ініціалізація карти
let map = L.map('map', { zoomControl: false }).setView([49.5535, 25.5948], 15);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

let marker;

// Показати перше завдання
document.getElementById("task").innerText = tasks[step].question;

// Клік на карту → ставимо мітку
map.on('click', function(e) {
  if (marker) map.removeLayer(marker);
  marker = L.marker(e.latlng).addTo(map);
  checkLocation(e.latlng);
});

// Перевірка відстані
function checkLocation(userCoords) {
  const correctCoords = tasks[step].coords;
  const distance = getDistance(userCoords.lat, userCoords.lng, correctCoords[0], correctCoords[1]);

  if (distance <= 30) { // похибка 30 м
    document.getElementById("confirm-text").innerText = "✅ Правильно! Молодець!";
    document.getElementById("confirmation").classList.remove("hidden");
    smoothScrollTo("confirmation");
  } else {
    alert("❌ Трохи не там, спробуй ще!");
  }
}

// Перехід до наступного завдання
function nextTask() {
  step++;
  if (step > Object.keys(tasks).length) {
    // Фінал
    document.getElementById("task").style.display = "none";
    document.getElementById("map").style.display = "none";
    document.getElementById("confirmation").style.display = "none";
    document.getElementById("final").classList.remove("hidden");
    smoothScrollTo("final");
  } else {
    document.getElementById("task").innerText = tasks[step].question;
    document.getElementById("confirmation").classList.add("hidden");
    if (marker) map.removeLayer(marker);
    smoothScrollTo("task");
  }
}

// Обчислення відстані між двома координатами (метри)
function getDistance(lat1, lon1, lat2, lon2) {
  function toRad(x) { return x * Math.PI / 180; }
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// Плавне прокручування до елемента
function smoothScrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth", block: "center" });
}
