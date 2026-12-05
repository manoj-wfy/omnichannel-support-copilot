export interface Ticket {
  id: string;
  customerName: string;
  message: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  suggestedReply?: string;
}

export interface AIResponse {
  sentiment: string;
  suggestedReply: string;
}