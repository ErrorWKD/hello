const offers = [
  {
    id: "recon-phantom",
    skin: "Recon",
    weapon: "Phantom",
    tier: "diamond",
    discount: 40,
    oldPrice: 1775,
    colorA: "#697263",
    colorB: "#d3d5c9",
    colorC: "#252a25",
  },
  {
    id: "voltaic-knife",
    skin: "Voltaic",
    weapon: "Knife",
    tier: "gold",
    discount: 30,
    oldPrice: 2485,
    colorA: "#2c7cff",
    colorB: "#f2f6ff",
    colorC: "#f1a33b",
  },
  {
    id: "galleria-bucky",
    skin: "Galleria",
    weapon: "Bucky",
    tier: "blue",
    discount: 32,
    oldPrice: 995,
    colorA: "#d78a65",
    colorB: "#273746",
    colorC: "#f1d6b8",
  },
  {
    id: "spline-phantom",
    skin: "Spline",
    weapon: "Phantom",
    tier: "pink",
    discount: 33,
    oldPrice: 1775,
    colorA: "#2a4cff",
    colorB: "#38d6ff",
    colorC: "#171923",
  },
  {
    id: "tethered-operator",
    skin: "Tethered Realms",
    weapon: "Operator",
    tier: "pink",
    discount: 38,
    oldPrice: 1775,
    colorA: "#406471",
    colorB: "#a7d2cf",
    colorC: "#202c34",
  },
  {
    id: "sakura-vandal",
    skin: "Sakura",
    weapon: "Vandal",
    tier: "teal",
    discount: 32,
    oldPrice: 1275,
    colorA: "#f4f3ea",
    colorB: "#e44450",
    colorC: "#232d34",
  },
];

const tierText = {
  diamond: "◇",
  gold: "⬡",
  blue: "○",
  pink: "▽",
  teal: "◌",
};

let selectedId = null;
let wallet = 8240;

const marketRow = document.querySelector("#marketRow");
const cardTemplate = document.querySelector("#cardTemplate");
const detailName = document.querySelector("#detailName");
const detailCopy = document.querySelector("#detailCopy");
const buyButton = document.querySelector("#buyButton");
const walletValue = document.querySelector("#walletValue");
const refreshButton = document.querySelector("#refreshButton");

function salePrice(offer) {
  return Math.round((offer.oldPrice * (100 - offer.discount)) / 100);
}

function formatCredits(value) {
  return value.toLocaleString("en-US");
}

function paintCard(card, offer) {
  card.style.setProperty("--weapon-a", offer.colorA);
  card.style.setProperty("--weapon-b", offer.colorB);
  card.style.setProperty("--weapon-c", offer.colorC);
}

function renderCards(items = offers) {
  marketRow.innerHTML = "";

  items.forEach((offer, index) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const finalPrice = salePrice(offer);

    card.dataset.id = offer.id;
    card.dataset.tier = offer.tier;
    card.style.setProperty("--tilt", `${index % 2 === 0 ? -2 : 2}deg`);
    paintCard(card, offer);

    card.querySelector(".discount").textContent = `-${offer.discount}%`;
    card.querySelector(".old-price").textContent = formatCredits(offer.oldPrice);
    card.querySelector(".new-price").textContent = formatCredits(finalPrice);
    card.querySelector(".skin-name").textContent = offer.skin;
    card.querySelector(".weapon-name").textContent = offer.weapon;
    card.querySelector(".tier-mark").textContent = tierText[offer.tier];
    card.classList.toggle("is-selected", offer.id === selectedId);

    marketRow.append(card);
  });
}

function selectOffer(id) {
  selectedId = id;
  const offer = offers.find((item) => item.id === id);
  if (!offer) return;

  detailName.textContent = `${offer.skin} ${offer.weapon}`;
  detailCopy.textContent = `${offer.discount}% discount applied. Final price is ${formatCredits(salePrice(offer))} credits.`;
  buyButton.disabled = false;
  buyButton.textContent = `Purchase ${formatCredits(salePrice(offer))}`;
  renderCards();
}

function shuffleOffers() {
  const shuffled = [...offers].sort(() => Math.random() - 0.5);
  selectedId = null;
  detailName.textContent = "Select a skin";
  detailCopy.textContent = "Choose a weapon card to inspect the discount, tier, and final price.";
  buyButton.disabled = true;
  buyButton.textContent = "Purchase";
  renderCards(shuffled);
}

marketRow.addEventListener("click", (event) => {
  const card = event.target.closest(".offer-card");
  if (!card) return;
  selectOffer(card.dataset.id);
});

marketRow.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".offer-card");
  if (!card) return;
  event.preventDefault();
  selectOffer(card.dataset.id);
});

buyButton.addEventListener("click", () => {
  const offer = offers.find((item) => item.id === selectedId);
  if (!offer) return;

  const finalPrice = salePrice(offer);
  if (wallet < finalPrice) {
    buyButton.textContent = "Not enough credits";
    return;
  }

  wallet -= finalPrice;
  walletValue.textContent = formatCredits(wallet);
  buyButton.textContent = "Purchased";
  buyButton.disabled = true;
});

refreshButton.addEventListener("click", shuffleOffers);

walletValue.textContent = formatCredits(wallet);
renderCards();
