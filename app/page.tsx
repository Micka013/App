"use client";

import { useState, useCallback, useRef } from "react";

type AppState = "import" | "processing" | "result";
type UpscaleFactor = 2 | 4 | 8;

export default function Home() {
  const [state, setState] = useState<AppState>("import");
  const [factor, setFactor] = useState<UpscaleFactor>(2);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.match(/^image\/(jpeg|png|webp)$/)) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleUpscale = async () => {
    if (!imageFile) return;
    setState("processing");

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("factor", String(factor));

      const res = await fetch("/api/upscale", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upscale failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setResultUrl(url);
      setState("result");
    } catch {
      setState("import");
    }
  };

  const handleDownload = () => {
    if (!resultUrl || !imageFile) return;
    const a = document.createElement("a");
    a.href = resultUrl;
    const ext = imageFile.name.split(".").pop() ?? "png";
    a.download = `upscaled-x${factor}.${ext}`;
    a.click();
  };

  const handleReset = () => {
    setImageFile(null);
    setImagePreview(null);
    setResultUrl(null);
    setState("import");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 flex justify-center">
        <span
          style={{ color: "#1d1d1f", fontWeight: 600, fontSize: "1.1rem", letterSpacing: "-0.01em" }}
        >
          Upscale Image
        </span>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-16">
        {state === "import" && (
          <ImportScreen
            imagePreview={imagePreview}
            factor={factor}
            isDragging={isDragging}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onInputChange={handleInputChange}
            onFactorChange={setFactor}
            onUpscale={handleUpscale}
            onFileInputClick={() => fileInputRef.current?.click()}
            fileInputRef={fileInputRef}
          />
        )}
        {state === "processing" && (
          <ProcessingScreen imagePreview={imagePreview} factor={factor} />
        )}
        {state === "result" && (
          <ResultScreen
            resultUrl={resultUrl}
            factor={factor}
            onDownload={handleDownload}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

/* ─── Import Screen ─────────────────────────────────────────── */

function ImportScreen({
  imagePreview,
  factor,
  isDragging,
  onDrop,
  onDragOver,
  onDragLeave,
  onInputChange,
  onFactorChange,
  onUpscale,
  onFileInputClick,
  fileInputRef,
}: {
  imagePreview: string | null;
  factor: 2 | 4 | 8;
  isDragging: boolean;
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFactorChange: (f: 2 | 4 | 8) => void;
  onUpscale: () => void;
  onFileInputClick: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="animate-fade-in w-full max-w-md flex flex-col items-center gap-8">
      <div className="text-center">
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 700,
            color: "#1d1d1f",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: "0.5rem",
          }}
        >
          Agrandis ton image IA
        </h1>
        <p style={{ fontSize: "1rem", color: "#86868b", lineHeight: 1.5 }}>
          Choisis une image, sélectionne x2, x4 ou x8,<br className="hidden sm:block" /> puis télécharge le résultat.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        style={{
          width: "100%",
          borderRadius: "20px",
          border: isDragging ? "2px solid #007AFF" : "2px dashed #d1d1d6",
          background: isDragging ? "#f0f7ff" : imagePreview ? "#fff" : "#f5f5f7",
          transition: "all 0.2s ease",
          cursor: "pointer",
          overflow: "hidden",
          minHeight: "220px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={!imagePreview ? onFileInputClick : undefined}
      >
        {imagePreview ? (
          <div style={{ position: "relative", width: "100%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="Aperçu"
              style={{
                width: "100%",
                maxHeight: "320px",
                objectFit: "contain",
                display: "block",
                borderRadius: "18px",
              }}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFileInputClick();
              }}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                background: "rgba(0,0,0,0.55)",
                color: "#fff",
                border: "none",
                borderRadius: "20px",
                padding: "6px 14px",
                fontSize: "0.78rem",
                fontWeight: 500,
                cursor: "pointer",
                backdropFilter: "blur(8px)",
              }}
            >
              Changer
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              padding: "40px 24px",
            }}
          >
            <ImageIcon />
            <p style={{ color: "#1d1d1f", fontWeight: 500, fontSize: "1rem", margin: 0 }}>
              Dépose ton image ici
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFileInputClick();
              }}
              style={{
                background: "#fff",
                color: "#1d1d1f",
                border: "1.5px solid #d1d1d6",
                borderRadius: "20px",
                padding: "8px 20px",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
            >
              Choisir une image
            </button>
            <p style={{ color: "#aeaeb2", fontSize: "0.78rem", margin: 0 }}>
              PNG, JPG ou WEBP
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={onInputChange}
        style={{ display: "none" }}
      />

      {/* Factor selector */}
      <div style={{ display: "flex", gap: "10px" }}>
        {([2, 4, 8] as const).map((f) => (
          <button
            key={f}
            onClick={() => onFactorChange(f)}
            style={{
              width: "72px",
              height: "48px",
              borderRadius: "14px",
              border: factor === f ? "2px solid #1d1d1f" : "1.5px solid #d1d1d6",
              background: factor === f ? "#1d1d1f" : "#fff",
              color: factor === f ? "#fff" : "#1d1d1f",
              fontSize: "0.95rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.18s ease",
              letterSpacing: "-0.01em",
            }}
          >
            x{f}
          </button>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={onUpscale}
        disabled={!imagePreview}
        style={{
          width: "100%",
          height: "56px",
          borderRadius: "16px",
          border: "none",
          background: imagePreview ? "#1d1d1f" : "#e5e5ea",
          color: imagePreview ? "#fff" : "#aeaeb2",
          fontSize: "1rem",
          fontWeight: 600,
          cursor: imagePreview ? "pointer" : "not-allowed",
          transition: "all 0.2s ease",
          letterSpacing: "-0.01em",
        }}
        onMouseEnter={(e) => {
          if (imagePreview) e.currentTarget.style.background = "#3a3a3c";
        }}
        onMouseLeave={(e) => {
          if (imagePreview) e.currentTarget.style.background = "#1d1d1f";
        }}
      >
        Améliorer l&apos;image
      </button>
    </div>
  );
}

/* ─── Processing Screen ─────────────────────────────────────── */

function ProcessingScreen({
  imagePreview,
  factor,
}: {
  imagePreview: string | null;
  factor: 2 | 4 | 8;
}) {
  return (
    <div className="animate-fade-in w-full max-w-md flex flex-col items-center gap-8">
      <div
        style={{
          width: "100%",
          background: "#f5f5f7",
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {imagePreview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imagePreview}
            alt="Image en cours"
            style={{
              width: "100%",
              maxHeight: "280px",
              objectFit: "contain",
              display: "block",
              opacity: 0.5,
              filter: "blur(1px)",
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <SpinnerIcon />
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <h2
          style={{
            fontSize: "1.4rem",
            fontWeight: 700,
            color: "#1d1d1f",
            letterSpacing: "-0.02em",
            margin: "0 0 8px",
          }}
        >
          Amélioration en cours…
        </h2>
        <p style={{ color: "#86868b", fontSize: "0.95rem", margin: "0 0 4px" }}>
          Ton image est agrandie en haute qualité.
        </p>
        <p style={{ color: "#aeaeb2", fontSize: "0.82rem", margin: 0 }}>
          Upscale x{factor}
        </p>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: "100%",
          height: "4px",
          background: "#e5e5ea",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div
          className="animate-progress-bar"
          style={{
            height: "100%",
            background: "#007AFF",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  );
}

/* ─── Result Screen ─────────────────────────────────────────── */

function ResultScreen({
  resultUrl,
  factor,
  onDownload,
  onReset,
}: {
  resultUrl: string | null;
  factor: 2 | 4 | 8;
  onDownload: () => void;
  onReset: () => void;
}) {
  return (
    <div className="animate-fade-in w-full max-w-md flex flex-col items-center gap-8">
      <div style={{ textAlign: "center" }}>
        <h2
          style={{
            fontSize: "1.8rem",
            fontWeight: 700,
            color: "#1d1d1f",
            letterSpacing: "-0.03em",
            margin: "0 0 6px",
          }}
        >
          Image prête
        </h2>
        <p style={{ color: "#86868b", fontSize: "0.95rem", margin: 0 }}>
          Ton image a été agrandie avec succès.
        </p>
      </div>

      {resultUrl && (
        <div
          style={{
            width: "100%",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resultUrl}
            alt="Résultat"
            style={{
              width: "100%",
              maxHeight: "360px",
              objectFit: "contain",
              display: "block",
              background: "#f5f5f7",
            }}
          />
        </div>
      )}

      <p
        style={{
          fontSize: "0.85rem",
          color: "#aeaeb2",
          margin: "-4px 0 0",
          fontWeight: 500,
        }}
      >
        Résultat x{factor}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
        <button
          onClick={onDownload}
          style={{
            width: "100%",
            height: "56px",
            borderRadius: "16px",
            border: "none",
            background: "#1d1d1f",
            color: "#fff",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 0.2s ease",
            letterSpacing: "-0.01em",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#3a3a3c")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#1d1d1f")}
        >
          Télécharger l&apos;image
        </button>

        <button
          onClick={onReset}
          style={{
            width: "100%",
            height: "48px",
            borderRadius: "14px",
            border: "1.5px solid #d1d1d6",
            background: "#fff",
            color: "#1d1d1f",
            fontSize: "0.95rem",
            fontWeight: 500,
            cursor: "pointer",
            transition: "background 0.15s",
            letterSpacing: "-0.01em",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f7")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
        >
          Nouvelle image
        </button>
      </div>
    </div>
  );
}

/* ─── Icons ─────────────────────────────────────────────────── */

function ImageIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="14" fill="#e5e5ea" />
      <path
        d="M14 32L20 24L25 29L30 22L34 32H14Z"
        stroke="#aeaeb2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="20" cy="19" r="2.5" stroke="#aeaeb2" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      className="animate-spin-slow"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="20" stroke="#e5e5ea" strokeWidth="3.5" />
      <path
        d="M44 24C44 13 35 4 24 4"
        stroke="#1d1d1f"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
