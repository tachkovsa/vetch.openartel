export type Region = 'global' | 'ru' | 'kz' | 'kg' | 'by';

export interface SearchResult {
  url: string;
  title: string;
  snippet: string;
  source: 'brave' | 'exa' | 'yandex' | 'telegram' | 'vk';
  region?: Region;
  publishedAt?: string;
}

export interface SearchProvider {
  name: string;
  supports(region: Region): boolean;
  search(query: string, opts: { limit: number; region?: Region }): Promise<SearchResult[]>;
}

export interface ExtractedDoc {
  url: string;
  markdown: string;
  title?: string;
  lang?: string;
  fetchedAt: string;
}

export interface Extractor {
  extract(url: string): Promise<ExtractedDoc | null>;
}

export interface EmbeddingClient {
  model: string;
  dim: number;
  embed(texts: string[]): Promise<number[][]>;
}

export interface ChatMessage { role: 'system' | 'user' | 'assistant'; content: string; }

export interface LLMClient {
  complete(args: { tier: 'cheap' | 'synthesis'; messages: ChatMessage[]; maxTokens?: number }): Promise<string>;
  stream(args: { tier: 'cheap' | 'synthesis'; messages: ChatMessage[]; maxTokens?: number }): AsyncIterable<string>;
}
