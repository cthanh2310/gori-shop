"use client";

// BASELINE (intentionally unoptimized), Smart School style gradebook:
// - 2,000 students x 10 columns = 20,000 inputs rendered at once (no virtualization)
// - one big state object: typing in ONE cell re-renders EVERY cell
// - "autosave" fires on every keystroke (no debounce)
import { useState } from "react";

const STUDENTS = 2000;
const COLUMNS = 10;

function initialGrades(): number[][] {
  return Array.from({ length: STUDENTS }, (_, r) =>
    Array.from({ length: COLUMNS }, (_, c) => (r * 7 + c * 3) % 10),
  );
}

let saveCalls = 0;
function fakeSave(row: number, col: number, value: number) {
  saveCalls += 1;
  console.log(`[autosave] call #${saveCalls}: row ${row}, col ${col} = ${value}`);
}

export default function GradebookPage() {
  const [grades, setGrades] = useState(initialGrades);

  const update = (row: number, col: number, value: number) => {
    setGrades((prev) => prev.map((r, ri) => (ri === row ? r.map((v, ci) => (ci === col ? value : v)) : r)));
    fakeSave(row, col, value);
  };

  return (
    <main style={{ padding: 16 }}>
      <h1>Gradebook ({STUDENTS} students)</h1>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            {Array.from({ length: COLUMNS }, (_, c) => (
              <th key={c}>Test {c + 1}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grades.map((row, r) => (
            <tr key={r}>
              <td>Student {r + 1}</td>
              {row.map((value, c) => (
                <td key={c}>
                  <input
                    type="number"
                    value={value}
                    style={{ width: 56 }}
                    onChange={(e) => update(r, c, Number(e.target.value))}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
