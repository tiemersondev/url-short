export interface ShortenedLink {
  id: string;
  original: string;
  shortened: string;
  createdAt: number;
}

export interface ShortenApiResponse {
  ok: boolean;
  result_url?: string;
  error?: string;
}