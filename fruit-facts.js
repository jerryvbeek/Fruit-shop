const FRUIT_FACTS = {
  apple: {
    nutrition: {
      calories: "95 splat-fuel",
      fiber: "4.5g grip support",
      vitamin_c: "14% ego-melt"
    },
    facts: [
      "Each apple is shelved for exactly 48 hours to reach optimal thud density.",
      "Core firmness lets you arc over tall amps without losing trajectory.",
      "Our bruising room plays free jazz to accelerate aesthetic damage."
    ],
    benefits: [
      "Heavy enough to make a point, soft enough to avoid lawsuits.",
      "Predictable spiral for high balconies.",
      "Green skin glows under stage lights for dramatic photos."
    ],
    season: "Ships year-round, with bonus bruises during festival season."
  },
  banana: {
    nutrition: {
      calories: "105 giggles",
      fiber: "3.1g whip",
      potassium: "422mg slip-factor"
    },
    facts: [
      "Tested against wind resistance for accurate side-arm throws.",
      "Naturally adhesive peel increases stage hazard bonus points.",
      "Each banana is spot-rated on our proprietary Heckler Scale."
    ],
    benefits: [
      "Maximum comedic timing once it lands.",
      "Flexible body lets you sling from cramped audiences.",
      "Built-in follow-up gag: the peel."
    ],
    season: "Peak pratfall potential: always."
  },
  lemon: {
    nutrition: {
      calories: "20 volts",
      fiber: "2.4g zing",
      vitamin_c: "51% sting"
    },
    facts: [
      "Pressure-tested for juice eruptions visible from the cheap seats.",
      "Wrinkled skin holds chalk for writing taunts pre-throw.",
      "Preferred by horn sections looking for precise hit-and-hiss."
    ],
    benefits: [
      "Creates instant encore deterrent.",
      "High-pitched splash to match key changes.",
      "Aromatic mist doubles as crowd wake-up call."
    ],
    season: "Best deployed during winter tours when singers catch colds."
  }
};

function getFruitFacts(fruit) {
  return FRUIT_FACTS[fruit] || null;
}

function createFactsSection(fruit) {
  const facts = getFruitFacts(fruit);
  if (!facts) return '';

  return `
    <div class="facts-section">
      <div class="facts-nutrition">
        <h3>Nutrition Facts</h3>
        <div class="nutrition-grid">
          <div class="nutrition-item">
            <span class="nutrition-value">${facts.nutrition.calories}</span>
            <span class="nutrition-label">Calories</span>
          </div>
          <div class="nutrition-item">
            <span class="nutrition-value">${facts.nutrition.fiber}</span>
            <span class="nutrition-label">Fiber</span>
          </div>
          ${facts.nutrition.vitamin_c ? `
            <div class="nutrition-item">
              <span class="nutrition-value">${facts.nutrition.vitamin_c}</span>
              <span class="nutrition-label">Vitamin C</span>
            </div>
          ` : `
            <div class="nutrition-item">
              <span class="nutrition-value">${facts.nutrition.potassium}</span>
              <span class="nutrition-label">Potassium</span>
            </div>
          `}
        </div>
      </div>

      <div class="facts-benefits">
        <h3>Health Benefits</h3>
        <ul class="benefits-list">
          ${facts.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
        </ul>
      </div>

      <div class="fun-facts">
        <h3>Fun Facts</h3>
        <div class="facts-carousel">
          ${facts.facts.map(fact => `
            <div class="fact-card">
              <p>${fact}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="season-info">
        <h3>Best Season</h3>
        <p>${facts.season}</p>
      </div>
    </div>
  `;
}

// Initialize facts carousel
function initFactsCarousel() {
  const cards = document.querySelectorAll('.fact-card');
  let currentCard = 0;

  function showCard(index) {
    cards.forEach(card => card.classList.remove('active'));
    cards[index].classList.add('active');
  }

  function nextCard() {
    currentCard = (currentCard + 1) % cards.length;
    showCard(currentCard);
  }

  // Show first card and start rotation
  if (cards.length > 0) {
    showCard(0);
    setInterval(nextCard, 5000); // Rotate every 5 seconds
  }
} 