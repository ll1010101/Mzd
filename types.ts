
export interface Source {
  title: string;
  uri: string;
}

export interface Quote {
  content: string;
  source: string;
  year?: string;
  context?: string;
  urls?: Source[];
}

export interface QuoteResponse {
  quote: Quote;
}
