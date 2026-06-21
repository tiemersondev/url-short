"use client";

import { useState, FormEvent, useRef } from "react";

interface ShortenerFormProps {
  onSubmit: (url: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export default function ShortenerForm({
  onSubmit,
  isLoading,
  error,
}: ShortenerFormProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(value);
    if (!error && value) {
      setValue("");
    }
  };

  return (
    <div
      className="bg-purple-dark rounded-xl p-6 md:p-14 bg-hero-circles-mobile md:bg-hero-circles bg-cover bg-right-top"
      role="region"
      aria-label="URL shortener"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col md:flex-row gap-4 md:gap-6"
      >
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="url"
            id="url-input"
            name="url"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Shorten a link here..."
            aria-label="URL to shorten"
            aria-describedby={error ? "url-error" : undefined}
            aria-invalid={!!error}
            className={`w-full px-6 py-4 rounded-xl text-gray-900 text-base placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all ${
              error
                ? "ring-[3px] ring-red-error focus:ring-red-error placeholder:text-red-error/60"
                : "ring-0 focus:ring-cyan-primary/30"
            }`}
            disabled={isLoading}
            autoComplete="off"
          />
          {error && (
            <p
              id="url-error"
              role="alert"
              className="mt-2 text-red-error text-sm italic absolute -bottom-7 left-0"
            >
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary-square md:self-start whitespace-nowrap px-10 disabled:opacity-70 disabled:cursor-not-allowed mt-4 md:mt-0"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2 justify-center">
              <LoadingSpinner />
              Shortening...
            </span>
          ) : (
            "Shorten It!"
          )}
        </button>
      </form>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}