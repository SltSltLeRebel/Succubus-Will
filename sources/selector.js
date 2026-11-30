export function rowSelector(players, duration = 120) {
  const rows = Array.from(document.querySelectorAll("#player_list tr"));

  if (!players.length || !rows.length) {
    return Promise.resolve(null);
  }

  let candidates = players.filter((player) => !player.lastSelected);

  if (candidates.length === 0) {
    candidates = players;
  }

  const selectedPlayer = candidates[Math.floor(Math.random() * candidates.length)];
  const selectedRow = document.getElementById(`player_${selectedPlayer.id}`);

  rows.forEach((row) => row.classList.remove("selected", "rolling"));

  return new Promise((resolve) => {
    let step = 0;
    const steps = rows.length * 3;

    const interval = window.setInterval(() => {
      rows.forEach((row) => row.classList.remove("rolling"));

      if (step < steps) {
        rows[step % rows.length].classList.add("rolling");
        step += 1;
        return;
      }

      window.clearInterval(interval);
      rows.forEach((row) => row.classList.remove("rolling"));

      if (selectedRow) {
        selectedRow.classList.add("selected");
      }

      resolve(selectedPlayer);
    }, duration);
  });
}

export default rowSelector;
