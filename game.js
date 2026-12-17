const games = [
{
name: "GTA V",
category: "Action",
price: "Paid",
discount: "50% OFF",
image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
link: "https://store.steampowered.com/app/271590/"
},
{
name: "Fears to Fathom: Home Alone",
category: "Horror",
price: "FREE",
discount: "FREE",
image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1671340/header.jpg",
link: "https://store.steampowered.com/app/1671340/"
},
{
name: "The Front",
category: "Survival",
price: "Paid",
discount: "Check Price",
image: "",
link: "https://store.steampowered.com/search/?term=The+Front"
},
{
name: "Forza Horizon 5",
category: "Racing",
price: "Paid",
discount: "Check Price",
image: "",
link: "https://store.steampowered.com/search/?term=Forza+Horizon+5"
},
{
name: "PUBG",
category: "Battle Royale",
price: "FREE",
discount: "FREE",
image: "",
link: "https://store.steampowered.com/app/578080/"
},
{
name: "Minecraft",
category: "Adventure",
price: "Paid",
discount: "Check Price",
image: "",
link: "https://www.minecraft.net/"
},
{
name: "Valorant",
category: "Shooting",
price: "FREE",
discount: "FREE",
image: "",
link: "https://playvalorant.com/"
},
{
name: "Red Dead Redemption 2",
category: "Adventure",
price: "Paid",
discount: "Check Price",
image: "",
link: "https://store.steampowered.com/app/1174180/"
}
];

function displayGames(list = games) {
    const container = document.getElementById("games-container");

    container.innerHTML = list.map(game => `
        <div class="game-card">
            <img src="${game.image}" alt="${game.name}">
            <h2>${game.name}</h2>
            <p>${game.category}</p>
            <h3>${game.price}</h3>
            <p>${game.discount}</p>
            <a href="${game.link}" target="_blank">
                <button>Download / View</button>
            </a>
        </div>
    `).join("");
}

function searchGames() {
    const query = document.getElementById("search").value.toLowerCase();

    const results = games.filter(game =>
        game.name.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query)
    );

    displayGames(results);
}

displayGames();
