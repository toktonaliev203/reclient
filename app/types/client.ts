export type Client = {
  id: number;
  name: string;
  phone: string;
  last_order: string | null;
  next_follow_up: string | null;
  created_at?: string;
};