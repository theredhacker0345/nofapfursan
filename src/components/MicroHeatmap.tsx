"use client";

import React from "react";

/**
 * Fursan stores only what the user types for an entry: a name, calories,
 * protein, carbs and fat. It has never captured sodium, potassium, iron,
 * calcium or vitamins — these numbers used to be synthesised from protein and
 * `Math.random()`, so an untouched week looked like a measured one. There is
 * nothing real to draw, so the panel says exactly that.
 */
const MicroHeatmap: React.FC = () => (
  <div className="surface-group rounded-lg p-6 text-center">
    <h3 className="text-label font-medium uppercase text-ink-faint">Micronutrients</h3>
    <p className="mx-auto mt-2 max-w-prose text-body-s text-ink-muted">
      Not tracked. Entries store calories, protein, carbs and fat only, so Fursan
      has no sodium, potassium, iron, calcium or vitamin data for your meals.
    </p>
  </div>
);

export default MicroHeatmap;
