"use client";

import { useState } from "react";

const CHECKLIST_ITEMS = [
  "Export is JPEG, PNG, or PDF for website upload",
  "Filename includes version + date",
  "Front/back/sleeve intent stated in message",
  "Approximate print width noted (cm or in)",
  "Spot vs full-colour intent described",
  "Transparent vs solid background understood",
  "Small text checked for readability at print size",
  "You have rights to use the artwork",
  "Editable source kept offline if needed later",
  "Any mockup labelled as mockup, not production proof",
];

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function downloadFile(filename: string, type: string, contents: string) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ArtworkPreflightTool() {
  const [checked, setChecked] = useState(() => CHECKLIST_ITEMS.map(() => false));
  const [notes, setNotes] = useState("");
  const checkedCount = checked.filter(Boolean).length;

  const reset = () => {
    setChecked(CHECKLIST_ITEMS.map(() => false));
    setNotes("");
  };

  const downloadCsv = () => {
    const rows = [
      ["Artwork preflight checklist", "Checked"],
      ...CHECKLIST_ITEMS.map((item, index) => [item, checked[index] ? "Yes" : "No"]),
      ["Session notes", notes],
    ];
    downloadFile(
      "artwork-preflight-checklist.csv",
      "text/csv;charset=utf-8",
      `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`,
    );
  };

  const downloadPrintable = () => {
    const items = CHECKLIST_ITEMS.map(
      (item, index) =>
        `<li><span class="mark">${checked[index] ? "&#9745;" : "&#9744;"}</span>${escapeHtml(item)}</li>`,
    ).join("");
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Artwork preflight checklist</title>
  <style>
    body{font:16px/1.5 Arial,sans-serif;color:#14243a;max-width:760px;margin:40px auto;padding:0 20px}
    h1{font-size:28px}li{list-style:none;margin:12px 0}.mark{font-size:20px;margin-right:10px}
    .notes{white-space:pre-wrap;border:1px solid #dce2e8;border-radius:8px;padding:12px;min-height:60px}
    @media print{body{margin:0 auto}}
  </style>
</head>
<body>
  <h1>Artwork preflight checklist</h1>
  <p>${checkedCount} of ${CHECKLIST_ITEMS.length} checked</p>
  <ul>${items}</ul>
  <h2>Session notes</h2>
  <div class="notes">${escapeHtml(notes) || " "}</div>
  <p>Planning aid only — not a quotation, approval, or production ticket.</p>
</body>
</html>`;
    downloadFile(
      "artwork-preflight-checklist.html",
      "text/html;charset=utf-8",
      html,
    );
  };

  return (
    <section className="product-panel" aria-labelledby="preflight-tool-heading">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="section-eyebrow">Tool kind: checklist</p>
          <h2 id="preflight-tool-heading" className="m-0">
            Use this tool
          </h2>
          <p className="muted mt-2">
            This checklist helps you organise inputs before a Prints Empire enquiry.
            Outputs are planning aids — not quotations, approvals, or production tickets.
          </p>
        </div>
        <p
          className="rounded-full bg-[#f0ebe3] px-4 py-2 text-sm font-bold text-[#14243a]"
          aria-live="polite"
        >
          {checkedCount} of {CHECKLIST_ITEMS.length} checked
        </p>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {CHECKLIST_ITEMS.map((item, index) => (
          <label
            key={item}
            htmlFor={`artwork-preflight-${index}`}
            className="tool-check-label flex cursor-pointer items-start gap-3 rounded-xl border border-[#dce2e8] bg-[#f7f4ef] p-3.5 text-sm font-semibold text-[#14243a] transition hover:border-[#14243a]"
          >
            <input
              id={`artwork-preflight-${index}`}
              type="checkbox"
              checked={checked[index]}
              onChange={() =>
                setChecked((current) =>
                  current.map((value, itemIndex) =>
                    itemIndex === index ? !value : value,
                  ),
                )
              }
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#14243a]"
            />
            <span>{item}</span>
          </label>
        ))}
      </div>

      <label
        htmlFor="artwork-preflight-notes"
        className="mt-5 block text-sm font-bold text-[#14243a]"
      >
        Session notes (optional)
      </label>
      <textarea
        id="artwork-preflight-notes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        rows={3}
        maxLength={2000}
        className="mt-2 w-full rounded-xl border border-[#dce2e8] bg-white px-3.5 py-3 text-sm text-[#14243a]"
        placeholder="Note any open questions. Do not include private artwork links."
      />

      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn--ghost">
          Reset
        </button>
        <button type="button" onClick={downloadCsv} className="btn btn--outline">
          Download CSV
        </button>
        <button
          type="button"
          onClick={downloadPrintable}
          className="btn btn--outline"
        >
          Download printable HTML
        </button>
      </div>
    </section>
  );
}
