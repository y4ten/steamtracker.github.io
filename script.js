alert("JS działa");

const API = "21E5153A9A367F6E8ABF42FBEA412311";

async function track() {
  let input = document.getElementById("input").value;

  // Jeśli link → wyciągnij nick
  if (input.includes("steamcommunity")) {
    input = input.split("/").filter(x => x).pop();
  }

  const resolve = await fetch(`https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?key=${API}&vanityurl=${input}`);
  const res = await resolve.json();
  const steamid = res.response.steamid || input;

  // Profil
  const prof = await fetch(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${API}&steamids=${steamid}`);
  const pdata = await prof.json();
  const p = pdata.response.players[0];

  // Bany
  const bans = await fetch(`https://api.steampowered.com/ISteamUser/GetPlayerBans/v1/?key=${API}&steamids=${steamid}`);
  const b = (await bans.json()).players[0];

  // CS2 godziny
  const games = await fetch(`https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${API}&steamid=${steamid}&include_appinfo=true`);
  const g = await games.json();

  let cs2 = g.response.games.find(x => x.appid == 730);

  document.getElementById("output").innerHTML = `
    <img src="${p.avatarfull}">
    <h2>${p.personaname}</h2>
    <p>Status: ${p.personastate==1?"Online":"Offline"}</p>
    <p>Level: ${p.communityvisibilitystate}</p>
    <p>VAC Bans: ${b.NumberOfVACBans}</p>
    <p>Game Bans: ${b.NumberOfGameBans}</p>
    <p>CS2 Hours: ${cs2 ? (cs2.playtime_forever/60).toFixed(1) : "Brak"}</p>
    <p><a href="${p.profileurl}" target="_blank">Profil Steam</a></p>
  `;
}
