export type Task = {
  id: number;
  title: string;
  due_date: string | null;
  priority: string;
  status: string;
  client_name: string | null;
  created_at: string;
};