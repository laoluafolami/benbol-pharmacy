export interface ContactSubmission {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
  is_read?: boolean;
  is_archived?: boolean;
  status?: string;
}

export interface NewsletterSubscriber {
  id: number;
  email: string;
  full_name: string;
  created_at: string;
  is_read?: boolean;
  is_archived?: boolean;
}

export interface ChatMessage {
  id: number;
  message: string;
  sender: string;
  session_id: string;
  user_name?: string;
  user_email?: string;
  created_at: string;
  is_read?: boolean;
  is_archived?: boolean;
}

export interface ChatSession {
  sessionId: string;
  messages: ChatMessage[];
  userName: string;
  userEmail: string;
  messageCount: number;
  lastMessage: string;
  lastMessageTime: string;
  hasUnread: boolean;
  isArchived: boolean;
}

export interface Appointment {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  service_type: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  created_at: string;
  is_read?: boolean;
  is_archived?: boolean;
  status?: string;
}

export interface PrescriptionRefill {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  prescription_number: string;
  medication_name: string;
  prescribing_doctor: string;
  additional_notes: string;
  created_at: string;
  is_read?: boolean;
  is_archived?: boolean;
  status?: string;
}

export type AdminTab = 'contacts' | 'appointments' | 'refills' | 'subscribers' | 'messages';

export interface RecordStats {
  total: number;
  allTotal: number;
  unread: number;
  viewed: number;
  archived: number;
  completed: number;
  cancelled: number;
}
