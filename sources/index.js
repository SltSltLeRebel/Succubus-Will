import component from "./component.js";
import rowSelector from "./selector.js";

const playerList = [];
const tableContainer = document.getElementById("players_table_component");
const playerForm = document.getElementById("add_player");
const nameInput = document.getElementById("player_name");
const selectedPlayerDisplay = document.getElementById(
  "selected_player_display",
);
const selectedPlayerName = document.getElementById("selected_player_name");
const rerollButton = document.getElementById("reroll_player_btn");
const showPlayersButton = document.getElementById("show_players_btn");

const selectionSound = new Audio("img_src/freesound_community-ding-101492.mp3");
const backgroundSound = new Audio("img_src/se_tcahp5pj6ubbjcee.wav");
const backgroundSoundToggle = document.getElementById(
  "background_sound_toggle",
);
let nextPlayerId = 1;

backgroundSound.loop = true;
backgroundSound.volume = 0.35;

function removePlayer(playerId) {
  const index = playerList.findIndex((player) => player.id === playerId);

  if (index !== -1) {
    playerList.splice(index, 1);
    renderTable();
  }
}

async function rollSelectedPlayer(event) {
  const rollButton = event?.currentTarget;
  if (rollButton?.disabled) return;

  if (rollButton) rollButton.disabled = true;
  const selectedPlayer = await rowSelector(playerList);
  if (rollButton) rollButton.disabled = false;

  if (selectedPlayer) {
    playerList.forEach((player) => {
      player.lastSelected = false;
    });
    selectedPlayer.lastSelected = true;
    showSelectedPlayer(selectedPlayer);
  }
}

async function rerollSelectedPlayer() {
  rerollButton.disabled = true;
  selectedPlayerDisplay.hidden = true;
  tableContainer.hidden = false;

  const selectedPlayer = await rowSelector(playerList);
  rerollButton.disabled = false;

  if (selectedPlayer) {
    playerList.forEach((player) => {
      player.lastSelected = false;
    });
    selectedPlayer.lastSelected = true;
    showSelectedPlayer(selectedPlayer);
  }
}

function renderTable() {
  const table = component.createPlayersTable(
    playerList,
    removePlayer,
    rollSelectedPlayer,
  );

  tableContainer.replaceChildren(table);
}

playerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  if (!name) return;

  playerList.push({
    id: nextPlayerId++,
    name,
    lastSelected: false,
  });

  nameInput.value = "";
  nameInput.focus();
  renderTable();
});

rerollButton.addEventListener("click", rerollSelectedPlayer);
showPlayersButton.addEventListener("click", showPlayerList);

backgroundSoundToggle.addEventListener("click", async () => {
  if (backgroundSound.paused) {
    try {
      await backgroundSound.play();
      backgroundSoundToggle.textContent = "🔊";
      backgroundSoundToggle.setAttribute(
        "aria-label",
        "Couper le son d'ambiance",
      );
      backgroundSoundToggle.setAttribute("aria-pressed", "true");
    } catch (error) {
      console.warn("Impossible de lire le son d'ambiance", error);
    }
  } else {
    backgroundSound.pause();
    backgroundSoundToggle.textContent = "🔇";
    backgroundSoundToggle.setAttribute(
      "aria-label",
      "Activer le son d'ambiance",
    );
    backgroundSoundToggle.setAttribute("aria-pressed", "false");
  }
});

async function startBackgroundSound(event) {
  if (event?.target?.closest?.("#background_sound_toggle")) return;

  try {
    await backgroundSound.play();
    backgroundSoundToggle.textContent = "🔊";
    backgroundSoundToggle.setAttribute(
      "aria-label",
      "Couper le son d'ambiance",
    );
    backgroundSoundToggle.setAttribute("aria-pressed", "true");
  } catch {
    backgroundSoundToggle.textContent = "🔇";
  }
}

window.addEventListener("pointerdown", startBackgroundSound, { once: true });
window.addEventListener("keydown", startBackgroundSound, { once: true });

function showSelectedPlayer(player) {
  if (!player) return;

  selectedPlayerName.textContent = player.name;
  selectedPlayerDisplay.hidden = false;
  tableContainer.hidden = true;
  playerForm.hidden = true;
  selectionSound.play();
}

function showPlayerList() {
  selectedPlayerDisplay.hidden = true;
  tableContainer.hidden = false;
  playerForm.hidden = false;
}

renderTable();
