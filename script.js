const games = [
  {
    name: "Counter-Strike 2",
    category: "Action",
    tag: "Competitive",
    desc: "A tactical team-based shooting game.",
    label: "CS2",
    art: "linear-gradient(135deg,#26384d,#a05a2c)",
    url: "https://store.steampowered.com/app/730/"
  },
  {
    name: "Dota 2",
    category: "Strategy",
    tag: "MOBA",
    desc: "A competitive 5v5 strategy game.",
    label: "DOTA 2",
    art: "linear-gradient(135deg,#501d20,#171b2a)",
    url: "https://store.steampowered.com/app/570/"
  },
  {
    name: "The Sims 4",
    category: "Simulation",
    tag: "Life Sim",
    desc: "Create people and build your dream home.",
    label: "SIMS 4",
    art: "linear-gradient(135deg,#1d9c85,#193e76)",
    url: "https://www.ea.com/games/the-sims/the-sims-4"
  },
  {
    name: "Trackmania",
    category: "Racing",
    tag: "Racing",
    desc: "Race on exciting tracks.",
    label: "TRACKMANIA",
    art: "linear-gradient(135deg,#e2a52d,#bd382c)",
    url: "https://www.trackmania.com/"
  },
  {
    name: "PUBG Battlegrounds",
    category: "Battle Royale",
    tag: "Battle Royale",
    desc: "Fight to become the last survivor.",
    label: "PUBG",
    art: "linear-gradient(135deg,#7c592e,#253447)",
    url: "https://store.steampowered.com/app/578080/"
  },
  {
    name: "Warframe",
    category: "Action",
    tag: "Co-op",
    desc: "Explore a sci-fi action universe.",
    label: "WARFRAME",
    art: "linear-gradient(135deg,#243c65,#7551a5)",
    url: "https://www.warframe.com/"
  },
  {
    name: "Brawlhalla",
    category: "Action",
    tag:
const games = [
  {
    name: "Counter-Strike 2",
    category: "Action",
    tag: "FPS",
    desc: "Competitive multiplayer shooting game.",
    label: "CS2",
    art: "linear-gradient(135deg,#263746,#d18b43)",
    url: "https://store.steampowered.com/app/730/"
  },
  {
    name: "Dota 2",
    category: "Strategy",
    tag: "MOBA",
    desc: "A popular multiplayer strategy game.",
    label: "DOTA 2",
    art: "linear-gradient(135deg,#641e16,#d35400)",
    url: "https://store.steampowered.com/app/570/"
  },
  {
    name: "The Sims 4",
    category: "Strategy",
    tag: "Simulation",
    desc: "Create people and build your dream life.",
    label: "THE SIMS 4",
    art: "linear-gradient(135deg,#117864,#58d68d)",
    url: "https://www.ea.com/games/the-sims/the-sims-4"
  },
  {
    name: "Trackmania",
    category: "Racing",
    tag: "Racing",
    desc: "High-speed racing and challenging tracks.",
    label: "TRACKMANIA",
    art: "linear-gradient(135deg,#154360,#3498db)",
    url: "https://store.steampowered.com/app/2225070/"
  },
  {
    name: "PUBG Battlegrounds",
    category: "Battle Royale",
    tag: "Battle Royale",
    desc: "Fight to survive and become the last player.",
    label: "PUBG",
    art: "linear-gradient(135deg,#784212,#f5b041)",
    url: "https://store.steampowered.com/app/578080/"
  },
  {
    name: "Warframe",
    category: "Action",
    tag: "Action",
    desc: "Fast-paced sci-fi action adventure.",
    label: "WARFRAME",
    art: "linear-gradient(135deg,#17202a,#85929e)",
    url: "https://store.steampowered.com/app/230410/"
  },
  {
    name: "Brawlhalla",
    category: "Action",
    tag: "Fighting",
    desc: "Free-to-play platform fighting game.",
    label: "BRAWLHALLA",
    art: "linear-gradient(135deg,#512e5f,#af7ac5)",
    url: "https://store.steampowered.com/app/291550/"
  },
  {
    name: "The Front",
    category: "Action",
    tag: "Survival",
    desc: "Open-world survival, crafting and building game.",
    label: "THE FRONT",
    art: "linear-gradient(135deg,#253b30,#98734b)",
    url: "https://store.steampowered.com/app/2285150/"
  }
];

const gameGrid = document.getElementById("gameGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");

let activeFilter = "All";

function renderGames() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredGames = games.filter(game => {
    const matchesSearch =
      game.name.toLowerCase().includes(searchText) ||
      game.category.toLowerCase().includes(searchText) ||
      game.tag.toLowerCase().includes(searchText) ||
      game.desc.toLowerCase().includes(searchText);

    const matchesCategory =
      activeFilter === "All" || game.category === activeFilter;

    return matchesSearch && matchesCategory;
  });

  resultCount.textContent = `${filteredGames.length} Games Found`;

  if (filteredGames.length === 0) {
    gameGrid.innerHTML = "<h3>No Results Found 😕</h3>";
    return;
  }

  gameGrid.innerHTML = filteredGames.map(game => `
    <div class="game-card">
      <div class="game-art" style="background:${game.art}">
        <span>${game.label}</span>
      </div>

      <div class="game-info">
        <h3>${game.name}</h3>
        <p>${game.desc}</p>
        <small>${game.category} • ${game.tag}</small>
        <a href="${game.url}" target="_blank" rel="noopener noreferrer">
          View Game
        </a>
      </div>
    </div>
  `).join("");
}

searchInput.addEventListener("input", renderGames);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");

    activeFilter = button.dataset.filter;
    renderGames();
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

renderGames();
<div id="games-container"></div>const newGame = {
    name: "Fears to Fathom: Home Alone",
    category: "Horror",
    price: "FREE",
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1671340/header.jpg",
    link: "https://store.steampowered.com/app/1671340/Fears_to_Fathom__Home_Alone/"
};

const gameCard = `
<div class="game-card">
    <img src="${newGame.image}" alt="${newGame.name}">
    <h2>${newGame.name}</h2>
    <p>Category: ${newGame.category}</p>
    <h3>🟢 ${newGame.price}</h3>
    <a href="${newGame.link}" target="_blank">
        <button>Download Game</button>
    </a>
</div>
`;

document.getElementById("games-container")
    .insertAdjacentHTML("beforeend", gameCard);https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1671340/header.jpg
