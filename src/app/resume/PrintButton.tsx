"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      className="button is-link"
      onClick={() => window.print()}
    >
      Print or save as PDF
    </button>
  );
}
