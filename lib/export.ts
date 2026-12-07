import type { AnalysisReport } from "./types";

/** Base64 (URL-safe) encode/decode for shareable links. */
export function encodeReport(report: AnalysisReport): string {
  const json = JSON.stringify(report);
  const b64 =
    typeof window === "undefined"
      ? Buffer.from(json).toString("base64")
      : btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeReport(encoded: string): AnalysisReport | null {
  try {
    let b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json = decodeURIComponent(escape(atob(b64)));
    return JSON.parse(json) as AnalysisReport;
  } catch {
    return null;
  }
}

export function buildShareUrl(report: AnalysisReport): string {
  const base =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "";
  return `${base}?r=${encodeReport(report)}`;
}

/** Export a DOM node to a downloadable, multi-page A4 PDF. */
export async function exportToPdf(
  node: HTMLElement,
  fileName: string
): Promise<void> {
  const [{ default: html2canvas }, jspdfMod] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  const jsPDF = (jspdfMod as any).jsPDF ?? (jspdfMod as any).default;

  document.body.classList.add("pdf-capturing");
  try {
    const canvas = await html2canvas(node, {
      backgroundColor: "#f7ede2",
      scale: Math.min(2, window.devicePixelRatio || 1.5),
      useCORS: true,
      logging: false,
      windowWidth: node.scrollWidth,
    });

    const pdf = new jsPDF("p", "mm", "a4");
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const imgW = pageW;
    const imgH = (canvas.height * imgW) / canvas.width;
    const imgData = canvas.toDataURL("image/jpeg", 0.92);

    // Total pages (guard against a trailing near-blank page from rounding).
    const pages = Math.max(1, Math.ceil((imgH - 0.5) / pageH));
    for (let i = 0; i < pages; i++) {
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "JPEG", 0, -i * pageH, imgW, imgH);
    }

    // Make [data-pdf-link] elements (e.g. "Book a Strategy Call") clickable.
    try {
      const nodeRect = node.getBoundingClientRect();
      const pxToMm = pageW / nodeRect.width;
      node.querySelectorAll<HTMLElement>("[data-pdf-link]").forEach((el) => {
        const url = el.getAttribute("data-pdf-link");
        if (!url) return;
        const r = el.getBoundingClientRect();
        const xMm = (r.left - nodeRect.left) * pxToMm;
        const yMm = (r.top - nodeRect.top) * pxToMm;
        const wMm = r.width * pxToMm;
        const hMm = r.height * pxToMm;
        const page = Math.floor(yMm / pageH);
        if (page < 0 || page >= pages) return;
        pdf.setPage(page + 1);
        pdf.link(xMm, yMm - page * pageH, wMm, hMm, { url });
      });
    } catch {
      /* link overlay is best-effort */
    }

    pdf.save(fileName);
  } finally {
    document.body.classList.remove("pdf-capturing");
  }
}
