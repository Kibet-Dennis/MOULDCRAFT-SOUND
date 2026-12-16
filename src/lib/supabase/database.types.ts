export type QuoteStatus =
  | "new"
  | "contacted"
  | "in_progress"
  | "completed"
  | "archived";

export type QuoteRequestRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string;
  event_date: string | null;
  venue: string | null;
  message: string;
  status: QuoteStatus;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      admins: {
        Row: {
          user_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      quote_requests: {
        Row: QuoteRequestRow;
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          service: string;
          event_date?: string | null;
          venue?: string | null;
          message: string;
          status?: QuoteStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          service?: string;
          event_date?: string | null;
          venue?: string | null;
          message?: string;
          status?: QuoteStatus;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
