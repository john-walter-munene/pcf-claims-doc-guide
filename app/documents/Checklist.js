'use client';

import { useMemo, useState } from 'react';

export default function Checklist({ categories }) {
  const [checked, setChecked] = useState({});

  const total = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.documents.length, 0),
    [categories]
  );

  const done = Object.values(checked).filter(Boolean).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  const toggle = (key) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <>
      <div className="progressbar">
        <span className="progress" aria-live="polite">
          {done} of {total} prepared
        </span>
        <progress value={done} max={total} aria-label={`${percent}% of documents prepared`} />
        <span className="progress">{percent}%</span>
      </div>

      {categories.map((cat) => (
        <section key={cat.id} aria-labelledby={cat.id}>
          <h2 id={cat.id}>{cat.name}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Supporting document</th>
                  <th scope="col">When it is required</th>
                </tr>
              </thead>
              <tbody>
                {cat.documents.map((d) => {
                  const key = `${cat.id}-${d.name}`;
                  return (
                    <tr key={key}>
                      <td>
                        <label className="doc-list">
                          <input
                            type="checkbox"
                            checked={Boolean(checked[key])}
                            onChange={() => toggle(key)}
                          />
                          <span>{d.name}</span>
                        </label>
                      </td>
                      <td>{d.when}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}
