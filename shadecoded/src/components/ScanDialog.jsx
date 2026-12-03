import { useEffect, useRef, useState } from "react";
import { findRow, swatchColor } from "../data/shadecodedData";

export default function ScanDialog({ isOpen, onClose, onApplyMatch, returnFocusRef }) {
  const dialogRef = useRef(null);
  const uploadInputRef = useRef(null);
  const canvasRef = useRef(null);
  const objectUrlRef = useRef(null);

  const [previewUrl, setPreviewUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [scanMatch, setScanMatch] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      uploadInputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
      returnFocusRef?.current?.focus();
    }
  }, [isOpen, returnFocusRef]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select an image file (JPG, PNG, or WebP).");
      setScanMatch(null);
      return;
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setPreviewUrl(url);
    setErrorMessage("");
    setIsAnalyzing(true);
    setScanMatch(null);
  };

  const handleImageLoad = (event) => {
    const img = event.currentTarget;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      setErrorMessage("Unable to analyze image pixels in this browser.");
      setIsAnalyzing(false);
      return;
    }

    const sampleSize = Math.max(1, Math.floor(Math.min(img.naturalWidth, img.naturalHeight) * 0.2));
    const sourceX = Math.floor((img.naturalWidth - sampleSize) / 2);
    const sourceY = Math.floor((img.naturalHeight - sampleSize) / 2);

    canvas.width = sampleSize;
    canvas.height = sampleSize;
    context.drawImage(img, sourceX, sourceY, sampleSize, sampleSize, 0, 0, sampleSize, sampleSize);

    const pixels = context.getImageData(0, 0, sampleSize, sampleSize).data;
    let red = 0;
    let green = 0;
    let blue = 0;
    let count = 0;

    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 200) continue;
      red += pixels[i];
      green += pixels[i + 1];
      blue += pixels[i + 2];
      count += 1;
    }

    if (count === 0) {
      setErrorMessage("No opaque skin pixels found in the center region. Try another photo.");
      setIsAnalyzing(false);
      return;
    }

    const avgRed = red / count;
    const avgGreen = green / count;
    const avgBlue = blue / count;
    const brightness = avgRed * 0.299 + avgGreen * 0.587 + avgBlue * 0.114;
    const warmth = avgRed - avgBlue;

    const tone =
      brightness > 215
        ? "Fair"
        : brightness > 185
          ? "Light"
          : brightness > 155
            ? "Light-Medium"
            : brightness > 125
              ? "Medium"
              : brightness > 92
                ? "Tan"
                : "Deep";

    const undertone = warmth > 32 ? "Warm" : warmth < 12 ? "Cool" : "Neutral";
    const row = findRow(tone, undertone);

    setScanMatch({ tone, undertone, row });
    setIsAnalyzing(false);
  };

  const handleImageError = () => {
    setErrorMessage("That image could not be decoded. Please try a different photo.");
    setIsAnalyzing(false);
    setScanMatch(null);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="scanDialogTitle"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[min(92vw,680px)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--lighting-bg)] p-0 text-[var(--lighting-ink)] shadow-[0_24px_64px_rgba(26,26,26,0.24)]"
    >
      <div className="flex items-start justify-between gap-5 border-b border-[var(--line)] px-6 pb-4 pt-6">
        <div>
          <span className="inline-block rounded-full bg-[var(--rose-subtle)] px-3 py-1 font-[var(--font-mono)] text-[0.7rem] font-semibold uppercase tracking-[0.03em] text-[var(--rose)]">
            Photo shade scan
          </span>
          <h2 id="scanDialogTitle" className="mt-2 font-[var(--font-serif)] text-[1.6rem] font-bold">
            Find your closest shade
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close scan dialog"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-0 bg-transparent text-2xl leading-none text-[var(--lighting-ink)] hover:bg-[var(--lighting-card)]"
        >
          ×
        </button>
      </div>

      <div className="px-6 pb-6 pt-5">
        <div className="mb-4 flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] p-3.5 text-[0.84rem] text-[var(--lighting-ink-soft)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="mt-0.5 h-4 w-4 flex-none fill-none stroke-[var(--rose)]"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <span>
            Use natural daylight when possible. Your photo is analyzed locally in this browser via HTML5 Canvas pixel
            sampling and is never uploaded.
          </span>
        </div>

        <label
          htmlFor="scanUpload"
          className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[var(--rose)] bg-[var(--lighting-card)] p-5 text-center"
        >
          <strong className="text-[0.95rem]">Upload a well-lit face or jawline photo</strong>
          <span className="text-[0.82rem] text-[var(--lighting-ink-soft)]">
            Select a JPG, PNG, or WebP image from your device
          </span>
          <input
            ref={uploadInputRef}
            id="scanUpload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-1.5 text-[0.88rem] file:mr-3 file:min-h-[38px] file:rounded-full file:border file:border-[var(--line)] file:bg-[var(--lighting-bg)] file:px-4 file:py-1 file:text-[0.82rem] file:font-semibold file:text-[var(--lighting-ink)]"
          />
        </label>

        <canvas ref={canvasRef} width={1} height={1} hidden />

        {previewUrl && (
          <img
            src={previewUrl}
            alt="Uploaded skin photo preview"
            onLoad={handleImageLoad}
            onError={handleImageError}
            className="mx-auto mt-4 block max-h-[260px] w-full rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] object-contain"
          />
        )}

        <div
          aria-live="polite"
          className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--lighting-card)] p-4 text-[0.92rem]"
        >
          {isAnalyzing && <p className="m-0 text-[var(--lighting-ink-soft)]">Analyzing center skin tone sample...</p>}
          {!isAnalyzing && errorMessage && (
            <p role="alert" className="m-0 font-medium text-[var(--rose)]">
              {errorMessage}
            </p>
          )}
          {!isAnalyzing && !errorMessage && scanMatch && (
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="h-11 w-11 flex-none rounded-full border border-[var(--line)]"
                style={{ backgroundColor: swatchColor(scanMatch.tone, scanMatch.undertone) }}
              />
              <div>
                <strong className="mb-0.5 block font-[var(--font-serif)] text-[1.25rem]">
                  {scanMatch.tone} · {scanMatch.undertone}
                </strong>
                <span className="text-[0.84rem] text-[var(--lighting-ink-soft)]">
                  Closest reference: MAC {scanMatch.row?.mac} · Fenty {scanMatch.row?.fenty} · NARS{" "}
                  {scanMatch.row?.nars}
                </span>
              </div>
            </div>
          )}
          {!isAnalyzing && !errorMessage && !scanMatch && (
            <p className="m-0 text-[var(--lighting-ink-soft)]">
              Upload a photo above to estimate your tone depth and undertone.
            </p>
          )}
        </div>

        <p className="mt-3 text-[0.8rem] leading-relaxed text-[var(--lighting-ink-soft)]">
          This is a computational visual estimate, not a colorimetry measurement. Check the result against your jawline
          before purchasing.
        </p>

        <div className="mt-5 flex flex-wrap justify-end gap-2.5 border-t border-[var(--line)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-full border border-[var(--lighting-ink)] bg-transparent px-5 py-2.5 text-[0.88rem] font-semibold text-[var(--lighting-ink)] hover:border-[var(--rose)] hover:text-[var(--rose)]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!scanMatch || isAnalyzing}
            onClick={() => scanMatch && onApplyMatch(scanMatch.tone, scanMatch.undertone)}
            className="min-h-[44px] rounded-full bg-[var(--rose)] px-6 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:bg-[var(--rose-hover)] disabled:opacity-45"
          >
            Use this match
          </button>
        </div>
      </div>
    </dialog>
  );
}
