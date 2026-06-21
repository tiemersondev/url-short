"use client";

import { ShortenedLink } from "@/types";

interface LinkCardProps {
  link: ShortenedLink;
  onCopy: (id: string, url: string) => void;
  isCopied: boolean;
}

export default function LinkCard({ link, onCopy, isCopied }: LinkCardProps) {
  const truncate = (str: string, max = 60) =>
    str.length > max ? str.slice(0, max) + "…" : str;

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-sm">
      {/* Desktop layout */}
      <div className="hidden md:flex items-center justify-between px-8 py-5 gap-6">
        <span
          className="text-gray-900 text-base truncate flex-1 min-w-0"
          title={link.original}
        >
          {truncate(link.original, 70)}
        </span>

        <div className="flex items-center gap-6 flex-shrink-0">
          <a
            href={link.shortened}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-primary hover:text-cyan-light transition-colors focus:outline-none focus:underline text-base"
          >
            {link.shortened}
          </a>

          <button
            onClick={() => onCopy(link.id, link.shortened)}
            aria-label={
              isCopied
                ? `Copied ${link.shortened}`
                : `Copy ${link.shortened} to clipboard`
            }
            className={`px-8 py-2 rounded-lg font-bold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isCopied
                ? "bg-purple-dark text-white focus:ring-purple-dark"
                : "bg-cyan-primary text-white hover:bg-cyan-light focus:ring-cyan-primary"
            }`}
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden flex flex-col">
        <div className="px-5 py-4 border-b border-gray-400/30">
          <span
            className="text-gray-900 text-sm truncate block"
            title={link.original}
          >
            {truncate(link.original, 40)}
          </span>
        </div>

        <div className="px-5 py-4 flex flex-col gap-3">
          <a
            href={link.shortened}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-primary hover:text-cyan-light transition-colors focus:outline-none focus:underline text-sm"
          >
            {link.shortened}
          </a>

          <button
            onClick={() => onCopy(link.id, link.shortened)}
            aria-label={
              isCopied
                ? `Copied ${link.shortened}`
                : `Copy ${link.shortened} to clipboard`
            }
            className={`w-full py-2 rounded-lg font-bold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isCopied
                ? "bg-purple-dark text-white focus:ring-purple-dark"
                : "bg-cyan-primary text-white hover:bg-cyan-light focus:ring-cyan-primary"
            }`}
          >
            {isCopied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </article>
  );
}