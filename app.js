window.addEventListener("load", () => {
  console.log("Cars data:", window.CAR_DATA);

  if (!window.CAR_DATA || !window.CAR_DATA.cars) {
    console.error("CAR_DATA not loaded!");
    return;
  }

  const DATA = window.CAR_DATA.cars;
  const PER_PAGE = 50;

  function getPage() {
    const hash = window.location.hash;
    if (hash === "#contact") return "contact";
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get("page") || "1", 10);
    return Math.min(Math.max(p, 1), 3);
  }

  function renderPager(targetId, current) {
    const holder = document.getElementById(targetId);
    holder.innerHTML = "";
    [1, 2, 3].forEach((n) => {
      const a = document.createElement("a");
      a.href = `?page=${n}`;
      a.className = "page-btn" + (n === current ? " active" : "");
      a.textContent = n;
      holder.appendChild(a);
    });
  }

  function cardHtml(c) {
    return `
    <a class="card" href="details.html?id=${c.id}">
      <img src="${c.image}" alt="${c.brand} ${c.model}">
      <div class="meta">
        <div><div style="font-weight:600">${c.brand} ${c.model}</div></div>
        <div class="price">${c.price} GEL</div>
      </div>
      <div class="badges">
        <span class="badge">${c.city}</span>
        <span class="badge">${c.year}</span>
        <span class="badge">${c.seats} seats</span>
        <span class="badge">${c.transmission}</span>
      </div>
    </a>`;
  }

  function showList(page) {
    document.getElementById("contact").classList.add("hidden");
    document.getElementById("list").classList.remove("hidden");
    document.getElementById("list-title").textContent = "All Cars (150)";
    const start = (page - 1) * PER_PAGE;
    const pageCars = DATA.slice(start, start + PER_PAGE);
    document.getElementById("cards").innerHTML = pageCars.map(cardHtml).join("");
    renderPager("pager-top", page);
    renderPager("pager-bottom", page);
  }

  function showContact() {
    document.getElementById("list").classList.add("hidden");
    document.getElementById("contact").classList.remove("hidden");
  }

  function route() {
    const p = getPage();
    if (p === "contact") showContact();
    else showList(p);
  }

  function doSearch() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    const title = document.getElementById("list-title");
    const cardsDiv = document.getElementById("cards");

    if (!q) {
      route(); // show all again
      return;
    }

    const matches = DATA.filter(
      (c) =>
        c.brand.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      cardsDiv.innerHTML = `<p style="padding:20px;">No cars found matching "${q}".</p>`;
      title.textContent = `Search results (0)`;
    } else {
      cardsDiv.innerHTML = matches.map(cardHtml).join("");
      title.textContent = `Search results (${matches.length})`;
    }

    document.getElementById("pager-top").innerHTML = "";
    document.getElementById("pager-bottom").innerHTML = "";
  }

  // --- Chatbot ---
  const feed = document.getElementById("botFeed");
  function addBubble(text, who) {
    const div = document.createElement("div");
    div.className = "bubble " + (who === "me" ? "me" : "bot");
    div.textContent = text;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }
  function botReply(text) {
    const q = text.toLowerCase();
    if (!q) return;
    const matches = DATA.filter((c) =>
      (c.brand + " " + c.model).toLowerCase().includes(q)
    ).slice(0, 5);
    if (matches.length === 0) {
      addBubble("No cars found. Try a brand like Mercedes, BMW, Toyota.", "bot");
      return;
    }
    const lines = matches.map(
      (c) => `${c.brand} ${c.model} • ${c.year} • ${c.price} GEL`
    );
    addBubble(lines.join("\n"), "bot");
  }

  document.getElementById("botSend").addEventListener("click", () => {
    const t = document.getElementById("botText");
    const val = t.value.trim();
    if (!val) return;
    addBubble(val, "me");
    botReply(val);
    t.value = "";
  });

  document
    .getElementById("botText")
    .addEventListener("keydown", (e) => {
      if (e.key === "Enter")
        document.getElementById("botSend").click();
    });

  document.getElementById("botToggle").addEventListener("click", () => {
    const body = document.getElementById("botBody");
    body.style.display =
      body.style.display === "none" ? "flex" : "none";
  });

  // --- Filters ---
  const filterBtn = document.getElementById("filterBtn");
  filterBtn.addEventListener("click", () => {
    const brand = document.getElementById("brandFilter").value;
    const city = document.getElementById("cityFilter").value;
    const yearMin = parseInt(document.getElementById("yearMin").value) || 0;
    const yearMax = parseInt(document.getElementById("yearMax").value) || 9999;
    const priceMin = parseInt(document.getElementById("priceMin").value) || 0;
    const priceMax = parseInt(document.getElementById("priceMax").value) || 999999;

    const filtered = DATA.filter((c) => {
      const matchBrand = !brand || c.brand.toLowerCase().includes(brand.toLowerCase());
      const matchCity = !city || c.city.toLowerCase() === city.toLowerCase();
      const matchYear = c.year >= yearMin && c.year <= yearMax;
      const matchPrice = c.price >= priceMin && c.price <= priceMax;
      return matchBrand && matchCity && matchYear && matchPrice;
    });

    const cardsDiv = document.getElementById("cards");
    const title = document.getElementById("list-title");

    if (filtered.length === 0) {
      cardsDiv.innerHTML = `<p style="padding:20px;">No cars found for selected filters.</p>`;
      title.textContent = "Filtered results (0)";
    } else {
      cardsDiv.innerHTML = filtered.map(cardHtml).join("");
      title.textContent = `Filtered results (${filtered.length})`;
    }

    document.getElementById("pager-top").innerHTML = "";
    document.getElementById("pager-bottom").innerHTML = "";
  });

  // --- Search connection ---
  const searchInput = document.getElementById("search");
  const searchBtn = document.getElementById("searchBtn");

  if (searchInput && searchBtn) {
    searchBtn.addEventListener("click", doSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        doSearch();
      }
    });
  }

  // ✅ show cars on load
  route();
});
