function renderQuantCoreCharts(report) {
  const t = siteLanguage.translate;
  let activeHorizon = 15;
  const relativeReturns = [
    { horizon: 15, model: "Historical mean", ic: -0.00493, r2: -0.13, accuracy: 49.65, baseline: true },
    { horizon: 15, model: "Ridge", ic: 0.00048, r2: -0.029, accuracy: 50.00 },
    { horizon: 15, model: "LightGBM", ic: 0.00035, r2: -0.558, accuracy: 49.86 },
    { horizon: 60, model: "Historical mean", ic: -0.01295, r2: -0.46, accuracy: 49.25, baseline: true },
    { horizon: 60, model: "Ridge", ic: -0.02651, r2: -0.622, accuracy: 48.70 },
    { horizon: 60, model: "LightGBM", ic: 0.00640, r2: -1.671, accuracy: 50.35 },
  ];

  const variance = [
    { model: "Ridge", scores: { 15: -10.3917, 60: -9.0619 } },
    { model: "LightGBM", scores: { 15: -11.0221, 60: -9.5754 } },
    { model: "GARCH", scores: { 15: -11.0357, 60: -9.5928 } },
    { model: "HAR", scores: { 15: -11.0407, 60: -9.5942 } },
    { model: "EWMA", scores: { 15: -11.0150, 60: -9.5672 } },
    { model: "HMM Ridge", scores: { 15: -10.9653, 60: -9.4042 } },
    { model: "Markov Ridge", scores: { 15: -10.8654, 60: -9.4747 } },
  ];

  const risk = [
    { index: 1, values: [59.2, 47.7] },
    { index: 2, values: [45.3, 35.4] },
    { index: 3, values: [48.1, 34.7] },
  ];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function signed(value, digits, suffix = "") {
    const sign = value < 0 ? "−" : value > 0 ? "+" : "";
    return `${sign}${Math.abs(value).toFixed(digits)}${suffix}`;
  }

  function renderPlot(host, { title, rows, ticks, format, formatTick, reference, bars = false }) {
    const [min, max] = [ticks[0], ticks[ticks.length - 1]];
    const percent = (value) => `${(value - min) / (max - min) * 100}%`;
    const heading = element("h4", "quantcore-metric-heading", title);
    const chart = element("ul", "quantcore-chart");
    chart.setAttribute("aria-label", title);

    rows.forEach(({ name, value, tone = "" }) => {
      const row = element("li", "quantcore-chart-row");
      const track = element("span", "quantcore-chart-track");
      track.setAttribute("aria-hidden", "true");

      ticks.forEach((tick) => {
        const line = element("span", tick === reference ? "quantcore-tick is-reference" : "quantcore-tick");
        line.style.left = percent(tick);
        track.append(line);
      });

      const marker = element("span", bars ? "quantcore-bar" : "quantcore-dot");
      if (tone) marker.classList.add(tone);
      if (bars) marker.style.width = percent(value);
      else marker.style.left = percent(value);
      track.append(marker);
      row.append(element("span", "quantcore-chart-name", name), track,
        element("span", "quantcore-chart-value", format(value)));
      chart.append(row);
    });

    const axis = element("div", "quantcore-chart-row quantcore-chart-axis");
    axis.setAttribute("aria-hidden", "true");
    const axisLabels = element("span", "quantcore-axis-labels");
    ticks.forEach((tick) => {
      const label = element("span", tick === reference ? "is-reference" : "", formatTick(tick));
      label.style.left = percent(tick);
      axisLabels.append(label);
    });
    axis.append(axisLabels);
    host.replaceChildren(heading, chart, axis);
  }

  const buttons = [...report.querySelectorAll("[data-horizon]")];
  function setHorizon(horizon) {
    activeHorizon = horizon;
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(Number(button.dataset.horizon) === horizon)));
    const returns = relativeReturns.filter((row) => row.horizon === horizon);
    renderPlot(report.querySelector("#qc-rank-plot"), {
      title: t("Rank IC · {minutes} min", { minutes: horizon }),
      rows: returns.map(({ model, ic, baseline }) => ({ name: t(model), value: ic, tone: baseline ? "is-neutral" : "" })),
      ticks: [-0.03, -0.02, -0.01, 0, 0.01],
      reference: 0,
      format: (value) => signed(value, 5),
      formatTick: (value) => signed(value, value ? 2 : 0),
    });
    renderPlot(report.querySelector("#qc-r2-plot"), {
      title: t("OOS R² vs historical mean · {minutes} min", { minutes: horizon }),
      rows: returns.filter((row) => !row.baseline).map(({ model, r2 }) => ({ name: t(model), value: r2, tone: "is-negative" })),
      ticks: [-2, -1.5, -1, -0.5, 0],
      reference: 0,
      format: (value) => signed(value, 3, "%"),
      formatTick: (value) => signed(value, Number.isInteger(value) ? 0 : 1, "%"),
    });
    renderPlot(report.querySelector("#qc-qlike-plot"), {
      title: t("QLIKE · {minutes} min · Lower is better", { minutes: horizon }),
      rows: variance.map(({ model, scores }) => ({ name: t(model), value: scores[horizon] }))
        .sort((first, second) => first.value - second.value),
      ticks: horizon === 15 ? [-11.1, -10.9, -10.7, -10.5, -10.3] : [-9.7, -9.5, -9.3, -9.1, -8.9],
      format: (value) => signed(value, 4),
      formatTick: (value) => signed(value, 1),
    });
  }

  buttons.forEach((button) => button.addEventListener("click", () => setHorizon(Number(button.dataset.horizon))));
  setHorizon(15);

  function renderTableAndRisk() {
    const table = report.querySelector("#qc-metrics-table");
    const rows = relativeReturns.map(({ horizon, model, ic, r2, accuracy, baseline }) => {
      const row = element("tr");
      const modelCell = element("th", null, t(model));
      modelCell.scope = "row";
      row.append(element("td", null, t("{minutes} min", { minutes: horizon })),
        modelCell, element("td", null, signed(ic, 5)),
        element("td", null, signed(r2, baseline ? 2 : 3, baseline ? "%¹" : "%")),
        element("td", null, `${accuracy.toFixed(2)}%`));
      return row;
    });
    table.replaceChildren(...rows);

    renderPlot(report.querySelector("#qc-risk-plot"), {
      title: t("Covariance minimum variance vs benchmarks"),
      rows: risk.flatMap(({ index, values }) => [
        { name: t("Fold {index} · vs equal weight", { index }), value: values[0] },
        { name: t("Fold {index} · vs GARCH", { index }), value: values[1], tone: "is-secondary" },
      ]),
      ticks: [0, 20, 40, 60, 70],
      reference: 0,
      bars: true,
      format: (value) => `${value.toFixed(1)}%`,
      formatTick: (value) => `${value}%`,
    });
  }

  renderTableAndRisk();
  document.addEventListener("site-language-change", () => {
    setHorizon(activeHorizon);
    renderTableAndRisk();
  });
}
