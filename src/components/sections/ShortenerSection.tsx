"use client";

import ShortenerForm from "@/components/ui/ShortenerForm";
import LinkCard from "@/components/ui/LinkCard";
import { useLinks } from "@/hooks/useLinks";

export default function ShortenerSection() {
  const { links, isLoading, error, shortenUrl, copyLink, copiedId } =
    useLinks();

  return (
    <section
      id="shorten"
      className="bg-stats-bg pb-20 md:pb-24"
    >
      <div className="max-w-[1110px] mx-auto px-6">
        {/* Form box — overlaps hero */}
        <div className="-translate-y-20 md:-translate-y-28">
          <ShortenerForm
            onSubmit={shortenUrl}
            isLoading={isLoading}
            error={error}
          />

          {/* Link cards list */}
          {links.length > 0 && (
            <ul className="flex flex-col gap-4 mt-6" aria-label="Shortened links">
              {links.map((link) => (
                <li key={link.id}>
                  <LinkCard
                    link={link}
                    onCopy={copyLink}
                    isCopied={copiedId === link.id}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}