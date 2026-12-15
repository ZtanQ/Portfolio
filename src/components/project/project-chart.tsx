import type { Chart } from "@/data/projects";

/** Height in px of the tallest column; the rest of the box is its label. */
const COLUMN_MAX = 200;

/**
 * Charts in plain HTML. Every bar carries its value as text. Columns only
 * show the highest one and the one under the cursor, so the full list is in
 * the disclosure below, which is also what a screen reader gets.
 */
export function ProjectChart({
  chart,
  numbers,
}: {
  chart: Chart;
  /** Label of the disclosure with the full list. */
  numbers: string;
}) {
  return (
    <figure className="chart">
      <figcaption>
        <p className="chart-title">{chart.title}</p>
        <p className="chart-note">{chart.note}</p>
      </figcaption>
      {chart.kind === "bars" ? (
        <Bars chart={chart} />
      ) : (
        <Columns chart={chart} numbers={numbers} />
      )}
    </figure>
  );
}

function Bars({ chart }: { chart: Extract<Chart, { kind: "bars" }> }) {
  return (
    <ul>
      {chart.rows.map((row) => (
        <li
          key={row.label}
          className={row.highlight ? "bar-row bar-highlight" : "bar-row"}
        >
          <span>{row.label}</span>
          <span
            aria-hidden="true"
            className="bar-mark"
            style={{ width: `${(row.value / chart.max) * 100}%` }}
          />
          <span className="bar-value">{row.display}</span>
        </li>
      ))}
    </ul>
  );
}

function Columns({
  chart,
  numbers,
}: {
  chart: Extract<Chart, { kind: "columns" }>;
  numbers: string;
}) {
  const max = Math.max(...chart.rows.map((r) => r.value));
  return (
    <>
      <div aria-hidden="true">
        <ul className="columns">
          {chart.rows.map((row) => (
            <li
              key={row.label}
              className={row.value === max ? "column-highlight" : undefined}
            >
              <span className="column-value">{row.display}</span>
              <span
                className="column-mark"
                style={{ height: (row.value / max) * COLUMN_MAX }}
              />
            </li>
          ))}
        </ul>
        <div className="column-labels">
          {chart.rows.map((row) => (
            <span key={row.label}>{row.label}</span>
          ))}
        </div>
      </div>
      <details>
        <summary>{numbers}</summary>
        <ul className="chart-table">
          {chart.rows.map((row) => (
            <li key={row.label}>
              <span>{row.label}</span>
              <span className="font-mono tabular">{row.display}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
