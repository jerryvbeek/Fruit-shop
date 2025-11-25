const PRODUCTS = {
  apple: {
    name: "Bruised Granny Apple",
    emoji: "🍏",
    tagline: "Reliable arc with a satisfyingly dramatic thud.",
    bruiseLevel: "Surface bruised, core solid",
    recommendedUse: "Lead singers who missed rehearsal",
    splatScore: 7,
    throwStyle: "High-arc lobs"
  },
  banana: {
    name: "Stage Slap Banana",
    emoji: "🍌",
    tagline: "High comedy value with sticky aftermath.",
    bruiseLevel: "Fully spotted & flexible",
    recommendedUse: "Drummers who ignore the metronome",
    splatScore: 9,
    throwStyle: "Side-arm whip"
  },
  lemon: {
    name: "Sour Finale Lemon",
    emoji: "🍋",
    tagline: "Sharp splash radius for encore-stoppers.",
    bruiseLevel: "Wrinkled skin, juice intact",
    recommendedUse: "Guitarists clinging to 8-minute solos",
    splatScore: 8,
    throwStyle: "Direct fastball"
  }
};

const BUNDLES = {
  healthy_mix: {
    name: "Opening Act Pack",
    products: ["apple", "banana"],
    emoji: "🍏🍌"
  },
  citrus_lovers: {
    name: "Backstage Citrus Kit",
    products: ["lemon", "apple"],
    emoji: "🍋🍏"
  },
  tropical_party: {
    name: "Percussion Pair",
    products: ["banana", "lemon"],
    emoji: "🍌🍋"
  },
  fruit_feast: {
    name: "Full Orchestra Barrage",
    products: ["apple", "banana", "lemon"],
    emoji: "🍏🍌🍋"
  }
};

function getBasket() {
  const basket = localStorage.getItem("basket");
  return basket ? JSON.parse(basket) : [];
}

function addToBasket(product) {
  const basket = getBasket();
  basket.push(product);
  localStorage.setItem("basket", JSON.stringify(basket));
}

function clearBasket() {
  localStorage.removeItem("basket");
}

function addBundle(bundleId) {
  const bundle = BUNDLES[bundleId];
  if (bundle) {
    const basket = getBasket();
    basket.push(`bundle_${bundleId}`);
    localStorage.setItem("basket", JSON.stringify(basket));
    renderBasketIndicator();
  }
}

function renderBasket() {
  const basket = getBasket();
  const basketList = document.getElementById("basketList");
  const cartButtonsRow = document.querySelector(".cart-buttons-row");
  if (!basketList) return;
  basketList.innerHTML = "";
  if (basket.length === 0) {
    basketList.innerHTML = "<li>No products in basket.</li>";
    if (cartButtonsRow) cartButtonsRow.style.display = "none";
    return;
  }
  basket.forEach((item) => {
    if (item.startsWith("bundle_")) {
      const bundleId = item.replace("bundle_", "");
      const bundle = BUNDLES[bundleId];
      if (bundle) {
        const li = document.createElement("li");
        li.innerHTML = `<span class='basket-emoji'>${bundle.emoji}</span> <span>${bundle.name} Bundle</span>`;
        basketList.appendChild(li);
      }
    } else {
      const product = PRODUCTS[item];
      if (product) {
        const li = document.createElement("li");
        li.innerHTML = `<span class='basket-emoji'>${product.emoji}</span> <span>${product.name}</span>`;
        basketList.appendChild(li);
      }
    }
  });
  if (cartButtonsRow) cartButtonsRow.style.display = "flex";
}

function renderBasketIndicator() {
  const basket = getBasket();
  let indicator = document.querySelector(".basket-indicator");
  if (!indicator) {
    const basketLink = document.querySelector(".basket-link");
    if (!basketLink) return;
    indicator = document.createElement("span");
    indicator.className = "basket-indicator";
    basketLink.appendChild(indicator);
  }
  if (basket.length > 0) {
    indicator.textContent = basket.length;
    indicator.style.display = "flex";
  } else {
    indicator.style.display = "none";
  }
}

// Call this on page load and after basket changes
if (document.readyState !== "loading") {
  renderBasketIndicator();
} else {
  document.addEventListener("DOMContentLoaded", renderBasketIndicator);
}

function renderArmoryGrid() {
  const grid = document.getElementById("armoryGrid");
  if (!grid) return;

  grid.innerHTML = "";
  Object.entries(PRODUCTS).forEach(([key, product]) => {
    const card = document.createElement("article");
    card.className = "armory-card";
    card.setAttribute("data-product-card", key);
    card.innerHTML = `
      <div class="armory-emoji" role="img" aria-label="${product.name}">
        ${product.emoji}
      </div>
      <h3>${product.name}</h3>
      <p class="armory-tagline">${product.tagline}</p>
      <div class="armory-stats">
        <div class="stat-chip">
          <span class="stat-label">Bruise Meter</span>
          <strong>${product.bruiseLevel}</strong>
        </div>
        <div class="stat-chip">
          <span class="stat-label">Splat Score</span>
          <strong>${product.splatScore}/10</strong>
        </div>
        <div class="stat-chip">
          <span class="stat-label">Throw Style</span>
          <strong>${product.throwStyle}</strong>
        </div>
      </div>
      <p class="armory-use">Best for: ${product.recommendedUse}</p>
      <button class="cart-action-secondary" data-product-key="${key}">
        Arm Basket
      </button>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-product-key]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const productKey = event.currentTarget.getAttribute("data-product-key");
      addToBasket(productKey);
      event.currentTarget.textContent = "Added!";
      setTimeout(() => {
        event.currentTarget.textContent = "Arm Basket";
      }, 1200);
    });
  });
}

if (document.readyState !== "loading") {
  renderArmoryGrid();
} else {
  document.addEventListener("DOMContentLoaded", renderArmoryGrid);
}

// Patch basket functions to update indicator
const origAddToBasket = window.addToBasket;
window.addToBasket = function (product) {
  origAddToBasket(product);
  renderBasketIndicator();
};
const origClearBasket = window.clearBasket;
window.clearBasket = function () {
  origClearBasket();
  renderBasketIndicator();
};
