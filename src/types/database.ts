// Types — RifaOnline Database Models

export type TicketStatus = 'available' | 'reserved' | 'sold' | 'winner';
export type PaymentProvider = 'stripe' | 'paypal';
export type DrawStatus = 'pending' | 'drawn' | 'winner_announced' | 'completed';
export type ConsentType = 'privacy_policy' | 'terms' | 'marketing' | 'cookies';

export interface Ticket {
  id: string;
  number: number;
  status: TicketStatus;
  buyer_name: string | null;
  buyer_email: string | null;
  reserved_by: string | null;
  reserved_at: string | null;
  payment_provider: PaymentProvider | null;
  payment_intent_id: string | null;
  paid_at: string | null;
  amount_paid: number | null;
  currency: string;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface TicketPublic {
  number: number;
  status: TicketStatus;
  buyer_name: string | null; // Only first name initial for privacy
}

export interface TicketStats {
  available: number;
  reserved: number;
  sold: number;
  total: number;
}

export interface Draw {
  id: string;
  draw_date: string;
  superenalotto_numbers: number[] | null;
  jolly_number: number | null;
  superstar_number: number | null;
  winning_ticket_number: number | null;
  calculation_method: string;
  status: DrawStatus;
  verification_url: string | null;
  created_by: string;
  created_at: string;
}

export interface RaffleConfig {
  id: string;
  title: string;
  description: string | null;
  price_per_ticket: number;
  total_numbers: number;
  currency: string;
  draw_date: string | null;
  prize_description: string | null;
  prize_amount: number | null;
  prize_image_url: string | null;
  organizer_name: string;
  organizer_email: string;
  reservation_timeout_minutes: number;
  is_active: boolean;
  created_at: string;
}

export interface GdprConsent {
  id: string;
  user_identifier: string;
  consent_type: ConsentType;
  granted: boolean;
  ip_hash: string | null;
  user_agent: string | null;
  granted_at: string;
}

// Supabase Database type helper
export interface Database {
  public: {
    Tables: {
      tickets: {
        Row: Ticket;
        Insert: Omit<Ticket, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Ticket, 'id' | 'created_at'>>;
      };
      draws: {
        Row: Draw;
        Insert: Omit<Draw, 'id' | 'created_at'>;
        Update: Partial<Omit<Draw, 'id' | 'created_at'>>;
      };
      raffle_config: {
        Row: RaffleConfig;
        Insert: Omit<RaffleConfig, 'id' | 'created_at'>;
        Update: Partial<Omit<RaffleConfig, 'id' | 'created_at'>>;
      };
      gdpr_consents: {
        Row: GdprConsent;
        Insert: Omit<GdprConsent, 'id' | 'granted_at'>;
        Update: Partial<Omit<GdprConsent, 'id'>>;
      };
    };
    Functions: {
      reserve_number: {
        Args: {
          p_number: number;
          p_user_id: string;
          p_user_name: string;
          p_user_email: string;
        };
        Returns: boolean;
      };
      confirm_payment: {
        Args: {
          p_number: number;
          p_payment_intent_id: string;
          p_payment_provider: string;
          p_amount: number;
        };
        Returns: boolean;
      };
      release_expired_reservations: {
        Args: Record<string, never>;
        Returns: number;
      };
    };
  };
}
