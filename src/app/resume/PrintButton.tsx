"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      className="button is-dark"
      onClick={() => window.print()}
    >
      Print or save as PDF
    </button>
  );
}
