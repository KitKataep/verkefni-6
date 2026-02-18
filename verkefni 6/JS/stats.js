(() => {
  const league = [
    { pos: 1, team: "Arsenal", pld: 25, pts: 56, logo: "Myndir/logos/logobox-20.svg" }, 
    { pos: 2, team: "Manchester City", pld: 25, pts: 50, logo: "Myndir/logos/logobox-11.svg" },
    { pos: 3, team: "Aston Villa", pld: 25, pts: 47, logo: "Myndir/logos/logobox-1.svg" },
    { pos: 4, team: "Manchester United", pld: 25, pts: 45, logo: "Myndir/logos/logobox-12.svg" },
    { pos: 5, team: "Chelsea", pld: 26, pts: 44, logo: "Myndir/logos/logobox-5.svg" },
    { pos: 6, team: "Liverpool", pld: 25, pts: 39, logo: "Myndir/logos/logobox-10.svg" },
    { pos: 7, team: "Brentford", pld: 25, pts: 39, logo: "Myndir/logos/logobox-3.svg" },
    { pos: 8, team: "Everton", pld: 26, pts: 37, logo: "Myndir/logos/logobox-7.svg" },
    { pos: 9, team: "Bournemouth", pld: 26, pts: 37, logo: "Myndir/logos/logobox-2.svg" },
    { pos: 10, team: "Newcastle United", pld: 26, pts: 36, logo: "Myndir/logos/logobox-13.svg" },
    { pos: 11, team: "Sunderland", pld: 25, pts: 36, logo: "Myndir/logos/logobox-15.svg" },
    { pos: 12, team: "Fulham", pld: 25, pts: 34, logo: "Myndir/logos/logobox-8.svg" },
    { pos: 13, team: "Crystal Palace", pld: 25, pts: 32, logo: "Myndir/logos/logobox-6.svg" },
    { pos: 14, team: "Brighton & Hove Albion", pld: 25, pts: 31, logo: "Myndir/logos/logobox-4.svg" },
    { pos: 15, team: "Leeds United", pld: 26, pts: 30, logo: "Myndir/logos/logobox-9.svg" },
    { pos: 16, team: "Tottenham Hotspur", pld: 26, pts: 29, logo: "Myndir/logos/logobox-16.svg" },
    { pos: 17, team: "Nottingham Forest", pld: 25, pts: 26, logo: "Myndir/logos/logobox-14.svg" },
    { pos: 18, team: "West Ham United", pld: 26, pts: 24, logo: "Myndir/logos/logobox-17.svg" },
    { pos: 19, team: "Burnley", pld: 25, pts: 15, logo: "Myndir/logos/logobox.svg" },
    { pos: 20, team: "Wolves", pld: 25, pts: 8, logo: "Myndir/logos/logobox-18.svg" },
  ];

  const scorers = [
    { pos: 1, player: "E. Haaland", goals: 21 },
    { pos: 2, player: "I. Thiago", goals: 17 },
    { pos: 3, player: "A. Semenyo", goals: 12 },
    { pos: 4, player: "J. Pedro", goals: 10 },
    { pos: 5, player: "H. Ekitike", goals: 10 },
    { pos: 6, player: "D. Calvert-Lewin", goals: 10 },
    { pos: 7, player: "B. Guimarães", goals: 9 },
    { pos: 8, player: "B. Mbeumo", goals: 9 },
    { pos: 9, player: "M. Rogers", goals: 8 },
    { pos: 10, player: "H. Wilson", goals: 8 },
  ];

  const assists = [
    { pos: 1, player: "Bruno Fernandes", a: 12 },
    { pos: 2, player: "Rayan Cherki", a: 7 },
    { pos: 3, player: "Jack Grealish", a: 6 },
    { pos: 4, player: "Erling Haaland", a: 6 },
    { pos: 5, player: "Granit Xhaka", a: 5 },
    { pos: 6, player: "Leandro Trossard", a: 5 },
    { pos: 7, player: "Mohamed Salah", a: 5 },
    { pos: 8, player: "Morgan Rogers", a: 5 },
    { pos: 9, player: "Mohammed Kudus", a: 5 },
    { pos: 10, player: "Bernardo Silva", a: 4 },
  ];

  const cleanSheets = [
    { pos: 1, player: "David Raya", team: "Arsenal", cs: 12 },
    { pos: 2, player: "Robert Sánchez", team: "Chelsea", cs: 10 },
    { pos: 3, player: "Gianluigi Donnarumma", team: "Manchester City", cs: 9 },
    { pos: 4, player: "Jordan Pickford", team: "Everton", cs: 9 },
    { pos: 5, player: "Dean Henderson", team: "Crystal Palace", cs: 8 },
    { pos: 6, player: "Nick Pope", team: "Newcastle United", cs: 7 },
    { pos: 7, player: "Robin Roefs", team: "Sunderland", cs: 7 },
    { pos: 8, player: "Guglielmo Vicario", team: "Tottenham", cs: 7 },
    { pos: 9, player: "Alisson", team: "Liverpool", cs: 6 },
    { pos: 10, player: "Emiliano Martínez", team: "Aston Villa", cs: 6 },
  ];

  const $ = (sel) => document.querySelector(sel);

  function td(label, text) {
    const el = document.createElement("td");
    el.setAttribute("data-label", label);
    el.textContent = text;
    return el;
  }

  function renderLeague() {
    const tbody = $("#leagueTable tbody");
    tbody.innerHTML = "";

    for (const row of league) {
      const tr = document.createElement("tr");

      tr.appendChild(td("#", String(row.pos)));

      const teamTd = document.createElement("td");
      teamTd.setAttribute("data-label", "Lið");
      teamTd.className = "teamcell";

      if (row.logo) {
        const img = document.createElement("img");
        img.className = "teamlogo";
        img.src = row.logo;
        img.alt = row.team;
        img.loading = "lazy";
        teamTd.appendChild(img);
      } else {
        const fallback = document.createElement("span");
        fallback.className = "team-badge-fallback";
        fallback.textContent = row.team.slice(0, 3).toUpperCase();
        teamTd.appendChild(fallback);
      }

      const name = document.createElement("span");
      name.textContent = row.team;
      teamTd.appendChild(name);

      tr.appendChild(teamTd);
      tr.appendChild(td("Leikir", String(row.pld)));
      tr.appendChild(td("Stig", String(row.pts)));

      tbody.appendChild(tr);
    }

    // Top 4 list
    const topList = $("#topTeamsList");
    topList.innerHTML = "";
    league.slice(0, 4).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = `${t.team} — ${t.pts} stig`;
      topList.appendChild(li);
    });
  }

  function renderSimple(tableId, rows, cols) {
    // cols: [{key,label}]
    const tbody = document.querySelector(`${tableId} tbody`);
    tbody.innerHTML = "";

    for (const r of rows) {
      const tr = document.createElement("tr");
      tr.appendChild(td("#", String(r.pos)));

      for (const c of cols) {
        tr.appendChild(td(c.label, String(r[c.key])));
      }
      tbody.appendChild(tr);
    }
  }

  function setupTabs() {
    const btns = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-panel");

        btns.forEach((b) => b.setAttribute("aria-selected", "false"));
        btn.setAttribute("aria-selected", "true");

        panels.forEach((p) => p.classList.remove("is-active"));
        document.getElementById(target)?.classList.add("is-active");
      });
    });
  }

  function setupSearch() {
    const q = $("#q");
    const clearBtn = $("#clearBtn");
    const counter = $("#resultCount");

    function applyFilter() {
      const needle = (q.value || "").trim().toLowerCase();
      const rows = document.querySelectorAll("table tbody tr");

      let visible = 0;
      rows.forEach((tr) => {
        const text = tr.textContent.toLowerCase();
        const ok = !needle || text.includes(needle);
        tr.style.display = ok ? "" : "none";
        if (ok) visible++;
      });

      counter.textContent = needle
        ? `Sýni ${visible} línur sem passa við “${q.value}”.`
        : "Sýni allt efni.";
    }

    q.addEventListener("input", applyFilter);
    clearBtn.addEventListener("click", () => {
      q.value = "";
      q.focus();
      applyFilter();
    });

    applyFilter();
  }

  renderLeague();
  renderSimple("#scorersTable", scorers, [
    { key: "player", label: "Leikmaður" },
    { key: "goals", label: "Mörk" },
  ]);
  renderSimple("#assistsTable", assists, [
    { key: "player", label: "Leikmaður" },
    { key: "a", label: "Stoðsendingar" },
  ]);
  renderSimple("#csTable", cleanSheets, [
    { key: "player", label: "Markvörður" },
    { key: "team", label: "Lið" },
    { key: "cs", label: "Clean sheets" },
  ]);

  setupTabs();
  setupSearch();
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
