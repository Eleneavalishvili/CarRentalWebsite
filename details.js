// details.js
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const container = document.getElementById("detailsContainer");

if (!window.CAR_DATA || !window.CAR_DATA.cars) {
  container.innerHTML = "<p>Car data not loaded. Check cars-data.js path.</p>";
} else {
  const car = window.CAR_DATA.cars.find(c => c.id === id);
  if (!car) {
    container.innerHTML = "<p>Car not found.</p>";
  } else {
    // use real images if available, otherwise repeat main one
    const images = car.images && car.images.length > 0
      ? car.images
      : [car.image, car.image, car.image];
    let current = 0;

    // random name + phone
    const names = ["Giorgi","Nino","Luka","Elene","Mariam","Davit","Saba","Ana","Tornike","Sandro"];
    const surnames = ["Beridze","Chkheidze","Gogoladze","Kapanadze","Megrelishvili","Giorgadze","Japaridze","Kiknadze"];
    const owner = `${names[Math.floor(Math.random()*names.length)]} ${surnames[Math.floor(Math.random()*surnames.length)]}`;
    const rnd = () => Math.floor(Math.random()*10);
    const phone = `+995 5${rnd()}${rnd()} ${rnd()}${rnd()} ${rnd()}${rnd()} ${rnd()}${rnd()}`;

    container.innerHTML = `
      <a class="back-link" href="index.html">&larr; Back to all cars</a>
      <div class="details-gallery" style="position:relative;text-align:center;">
        <img id="carImage" src="${images[0]}" alt="${car.brand} ${car.model}" style="width:100%;border-radius:16px;">
        <button id="prevBtn" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.4);color:white;font-size:24px;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;">&#10094;</button>
        <button id="nextBtn" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.4);color:white;font-size:24px;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;">&#10095;</button>
      </div>
      <div class="details-info">
        <h1>${car.brand} ${car.model}</h1>
        <p><strong>Price:</strong> ${car.price} GEL</p>
        <div class="details-tags">
          <span class="details-tag">${car.year}</span>
          <span class="details-tag">${car.city}</span>
          <span class="details-tag">${car.seats} seats</span>
          <span class="details-tag">${car.transmission}</span>
        </div>
        <p>This ${car.brand} ${car.model} is available for rent.</p>
        <p><strong>Renter:</strong> ${owner}</p>
        <p><strong>Phone:</strong> ${phone}</p>
      </div>
    `;

    const img = document.getElementById("carImage");
    const next = () => { current = (current + 1) % images.length; img.src = images[current]; };
    const prev = () => { current = (current - 1 + images.length) % images.length; img.src = images[current]; };
    document.getElementById("nextBtn").addEventListener("click", next);
    document.getElementById("prevBtn").addEventListener("click", prev);
    setInterval(next, 4000);
  }
}

