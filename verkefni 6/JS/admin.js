(() => {

  const league = [
    { pos: 1, team: "Arsenal", pld: 25, pts: 56 },
    { pos: 2, team: "Manchester City", pld: 25, pts: 50 },
    { pos: 3, team: "Aston Villa", pld: 25, pts: 47 },
    { pos: 4, team: "Manchester United", pld: 25, pts: 45 },
    { pos: 5, team: "Chelsea", pld: 26, pts: 44 },
    { pos: 6, team: "Liverpool", pld: 25, pts: 39 },
    { pos: 7, team: "Brentford", pld: 25, pts: 39 },
    { pos: 8, team: "Everton", pld: 26, pts: 37 },
    { pos: 9, team: "Bournemouth", pld: 26, pts: 37 },
    { pos: 10, team: "Newcastle", pld: 26, pts: 36 },
    { pos: 11, team: "Sunderland", pld: 25, pts: 36 },
    { pos: 12, team: "Fulham", pld: 25, pts: 34 },
    { pos: 13, team: "Crystal Palace", pld: 25, pts: 32 },
    { pos: 14, team: "Brighton", pld: 25, pts: 31 },
    { pos: 15, team: "Leeds", pld: 26, pts: 30 },
    { pos: 16, team: "Tottenham", pld: 26, pts: 29 },
    { pos: 17, team: "Nottingham Forest", pld: 25, pts: 26 },
    { pos: 18, team: "West Ham", pld: 26, pts: 24 },
    { pos: 19, team: "Burnley", pld: 25, pts: 15 },
    { pos: 20, team: "Wolves", pld: 25, pts: 8 }
  ];

  const scorers = [
    { pos: 1, player: "Haaland", goals: 21 },
    { pos: 2, player: "Thiago", goals: 17 },
    { pos: 3, player: "Semenyo", goals: 12 },
    { pos: 4, player: "Pedro", goals: 10 },
    { pos: 5, player: "Ekitike", goals: 10 },
    { pos: 6, player: "Calvert-Lewin", goals: 10 },
    { pos: 7, player: "Guimarães", goals: 9 },
    { pos: 8, player: "Mbeumo", goals: 9 },
    { pos: 9, player: "Rogers", goals: 8 },
    { pos: 10, player: "Wilson", goals: 8 }
  ];

  const assists = [
    { pos: 1, player: "Bruno Fernandes", a: 12 },
    { pos: 2, player: "Cherki", a: 7 },
    { pos: 3, player: "Grealish", a: 6 },
    { pos: 4, player: "Haaland", a: 6 },
    { pos: 5, player: "Xhaka", a: 5 },
    { pos: 6, player: "Trossard", a: 5 },
    { pos: 7, player: "Salah", a: 5 },
    { pos: 8, player: "Rogers", a: 5 },
    { pos: 9, player: "Kudus", a: 5 },
    { pos: 10, player: "Silva", a: 4 }
  ];

  const cleanSheets = [
    { pos: 1, player: "David Raya", team: "Arsenal", cs: 12 },
    { pos: 2, player: "Sánchez", team: "Chelsea", cs: 10 },
    { pos: 3, player: "Donnarumma", team: "Man City", cs: 9 },
    { pos: 4, player: "Pickford", team: "Everton", cs: 9 },
    { pos: 5, player: "Henderson", team: "Palace", cs: 8 },
    { pos: 6, player: "Pope", team: "Newcastle", cs: 7 },
    { pos: 7, player: "Roefs", team: "Sunderland", cs: 7 },
    { pos: 8, player: "Vicario", team: "Tottenham", cs: 7 },
    { pos: 9, player: "Alisson", team: "Liverpool", cs: 6 },
    { pos: 10, player: "Martínez", team: "Villa", cs: 6 }
  ];

  function fillLeague() {
    const tbody = document.querySelector("#adminLeague tbody");
    if (!tbody) return;
    league.forEach(t => {
      tbody.innerHTML += `
        <tr>
          <td data-label="#">${t.pos}</td>
          <td data-label="Lið">${t.team}</td>
          <td data-label="Leikir">${t.pld}</td>
          <td data-label="Stig">${t.pts}</td>
        </tr>`;
    });

    document.getElementById("adminFirst").textContent =
      `${league[0].team} – ${league[0].pts} stig`;
  }

  function fillSimple(tableId, data, fields) {
    const tbody = document.querySelector(`#${tableId} tbody`);
    if (!tbody) return;

    data.forEach(d => {
      let row = `<tr><td data-label="#">${d.pos}</td>`;
      fields.forEach(f => {
        row += `<td data-label="${f.label}">${d[f.key]}</td>`;
      });
      row += "</tr>";
      tbody.innerHTML += row;
    });
  }

  function fillDashboard() {
    document.getElementById("adminTopScorer").textContent =
      `${scorers[0].player} – ${scorers[0].goals} mörk`;

    document.getElementById("adminTopCS").textContent =
      `${cleanSheets[0].player} – ${cleanSheets[0].cs} clean sheets`;
  }

  function setupTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.setAttribute("aria-selected", "false"));
        btn.setAttribute("aria-selected", "true");

        panels.forEach(p => p.classList.remove("is-active"));
        document.getElementById(btn.dataset.panel).classList.add("is-active");
      });
    });
  }

  fillLeague();
  fillSimple("adminScorers", scorers, [
    { key: "player", label: "Leikmaður" },
    { key: "goals", label: "Mörk" }
  ]);

  fillSimple("adminAssists", assists, [
    { key: "player", label: "Leikmaður" },
    { key: "a", label: "Stoðsendingar" }
  ]);

  fillSimple("adminCS", cleanSheets, [
    { key: "player", label: "Markvörður" },
    { key: "team", label: "Lið" },
    { key: "cs", label: "CS" }
  ]);

  fillDashboard();
  setupTabs();

})();

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("main section, header .search-card, header .grid article")
    .forEach((el, i) => {
      el.classList.add("anim-fadeup");
      el.style.animationDelay = `${Math.min(i * 40, 240)}ms`;
    });

  document.querySelectorAll("tbody tr").forEach((tr, i) => {
    tr.classList.add("anim-row");
    tr.style.animationDelay = `${Math.min(i * 25, 350)}ms`;
  });
});
