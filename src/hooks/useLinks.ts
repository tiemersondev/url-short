"use client";

import { useState, useEffect, useCallback } from "react";
import { ShortenedLink } from "@/types";

const STORAGE_KEY = "shortly_links";

export function useLinks() {
  const [links, setLinks] = useState<ShortenedLink[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setLinks(JSON.parse(stored));
    } catch {
      console.warn("Erro ao ler localStorage.");
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    } catch {
      console.warn("Erro ao gravar no localStorage.");
    }
  }, [links, hydrated]);

  const shortenUrl = useCallback(async (url: string) => {
    if (!url.trim()) {
      setError("Please add a link");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok || !data.result_url) {
        throw new Error(data.error || "Failed to shorten URL");
      }

      const newLink: ShortenedLink = {
        id: crypto.randomUUID(),
        original: url.trim(),
        shortened: data.result_url,
        createdAt: Date.now(),
      };

      setLinks((prev) => [newLink, ...prev]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const copyLink = useCallback((id: string, url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 3000);
    }).catch(() => {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 3000);
    });
  }, []);

  return { links, isLoading, error, shortenUrl, copyLink, copiedId };
}