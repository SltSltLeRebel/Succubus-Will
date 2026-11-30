export function createPlayerRow(player, onRemove) {
  const row = document.createElement("tr");
  row.id = `player_${player.id}`;

  const idCell = document.createElement("td");
  idCell.textContent = `#${player.id}`;

  const nameCell = document.createElement("td");
  nameCell.textContent = player.name;

  const actionCell = document.createElement("td");
  actionCell.className = "player-table__actions";

  const removeButton = document.createElement("button");
  removeButton.id = `remove_player_${player.id}`;
  removeButton.className = "remove_player_btn";
  removeButton.type = "button";
  removeButton.textContent = "❌";
  removeButton.setAttribute("aria-label", `Retirer ${player.name}`);
  removeButton.addEventListener("click", () => onRemove(player.id));

  actionCell.appendChild(removeButton);
  row.append(idCell, nameCell, actionCell);

  return row;
}

export function createPlayersTable(players, onRemove, onRoll) {
  const table = document.createElement("table");
  table.className = "players-table";
  table.id = "players_table";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  ["Id", "Nom du joueur"].forEach((label) => {
    const header = document.createElement("th");
    header.scope = "col";
    header.textContent = label;
    headerRow.appendChild(header);
  });

  const rollHeader = document.createElement("th");
  rollHeader.scope = "col";

  const rollButton = document.createElement("button");
  rollButton.id = "roll_dice_btn";
  rollButton.type = "button";
  rollButton.className = "roll-dice-btn";
  rollButton.textContent = "🎲";
  rollButton.setAttribute("aria-label", "Sélectionner un joueur");
  rollButton.addEventListener("click", onRoll);

  rollHeader.appendChild(rollButton);
  headerRow.appendChild(rollHeader);
  thead.appendChild(headerRow);

  const tbody = document.createElement("tbody");
  tbody.id = "player_list";

  players.forEach((player) => {
    tbody.appendChild(createPlayerRow(player, onRemove));
  });

  table.append(thead, tbody);
  return table;
}

export default { createPlayerRow, createPlayersTable };
