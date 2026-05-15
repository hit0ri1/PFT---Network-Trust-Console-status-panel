const stateVocabulary = [
  {
    state: "trustworthy",
    color: "var(--trustworthy)",
    meaning: "Evidence is current, unique, observable, and reviewer-ready."
  },
  {
    state: "watch",
    color: "var(--watch)",
    meaning: "Evidence is acceptable but needs near-term reviewer attention."
  },
  {
    state: "stale",
    color: "var(--stale)",
    meaning: "Evidence age or missing refresh blocks a confident trust call."
  },
  {
    state: "duplicate-risk",
    color: "var(--duplicate-risk)",
    meaning: "Evidence overlaps another artifact or task area and needs dedup review."
  },
  {
    state: "blocked",
    color: "var(--blocked)",
    meaning: "A required evidence input is missing or contradicted."
  },
  {
    state: "manual-review",
    color: "var(--manual-review)",
    meaning: "Automated evidence labels are inconclusive and require human review."
  }
];

const stateColors = Object.fromEntries(stateVocabulary.map((item) => [item.state, item.color]));

function renderTags(values) {
  return values.map((value) => `<span class="tag">${value}</span>`).join("");
}

function renderVocabulary() {
  const stateList = document.getElementById("state-list");
  stateList.innerHTML = stateVocabulary
    .map(
      (item) => `
        <article class="state-chip" style="--state-color: ${item.color}">
          <strong>${item.state}</strong>
          <span>${item.meaning}</span>
        </article>
      `
    )
    .join("");
}

function renderRows(rows) {
  const rowTarget = document.getElementById("trust-rows");
  document.getElementById("row-count").textContent = rows.length;

  rowTarget.innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>
            <div class="subject">
              <strong>${row.subject}</strong>
              <span>${row.scope}</span>
            </div>
          </td>
          <td>${row.type}</td>
          <td>
            <span class="status" style="--state-color: ${stateColors[row.status]}">
              ${row.status}
            </span>
          </td>
          <td><div class="tag-list">${renderTags(row.evidenceInputs)}</div></td>
          <td><div class="tag-list">${renderTags(row.reasonCodes)}</div></td>
          <td>${row.nextAction}</td>
        </tr>
      `
    )
    .join("");
}

async function loadConsole() {
  renderVocabulary();
  const response = await fetch("fixtures/network-trust-console.json");
  const payload = await response.json();
  renderRows(payload.rows);
}

loadConsole().catch((error) => {
  document.getElementById("trust-rows").innerHTML = `
    <tr>
      <td colspan="6">Unable to load fixture-backed trust evidence: ${error.message}</td>
    </tr>
  `;
});
