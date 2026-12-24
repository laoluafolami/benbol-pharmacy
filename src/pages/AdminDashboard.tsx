import { useState, useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import {
  BarChart3,
  Calendar,
  Database,
  Download,
  Mail,
  MessageSquare,
  Newspaper,
  Pill,
  Stethoscope,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import Papa from 'papaparse';
import { signOutAdmin, getCurrentUser } from '../lib/auth';
import { logAdminAction, generateRecordSummary } from '../lib/auditLog';
import AdminLogin from './AdminLogin';
import AdminShell from '../components/admin/AdminShell';
import StatCard from '../components/admin/StatCard';
import RecordDrawer, {
  DrawerField,
  DrawerMessage,
  DrawerSection,
  RecordActionBar,
} from '../components/admin/RecordDrawer';
import {
  AppointmentsList,
  ContactsList,
  ListEmpty,
  MessagesList,
  RefillsList,
  StatusPill,
  SubscribersList,
} from '../components/admin/InboxLists';
import { formatClock, formatDay, initials } from '../components/admin/format';
import type {
  AdminTab,
  Appointment,
  ChatMessage,
  ChatSession,
  ContactSubmission,
  NewsletterSubscriber,
  PrescriptionRefill,
} from '../components/admin/types';

const EMAIL_LOGIN_URL = 'https://mail.hostinger.com/v2/auth/login?_user=info%40benbolpharmacy.com&_gl=1*1k97ttf*_gcl_aw*R0NMLjE3NzQ2ODgwMzIuQ2p3S0NBanctSjNPQmhCdUVpd0F3cVpfaDJFZEhWMTJmbTZoS2RORnFkczlENjBPaWh3T2ZPR1Jrb3NkdzYyeFlqYUdvaVlQRDJ3Qm1ob0NVc0lRQXZEX0J3RQ..*_gcl_au*NzU3OTk0NzU2LjE3NzE3NTg2MDYuMTI4NDcwNDgxLjE3NzYxNzQzNTAuMTc3NjE3NjA3MQ..*FPAU*NzU3OTk0NzU2LjE3NzE3NTg2MDY.*_ga*MTU1Mzc3NDI3Ni4xNzcxNzU4NjA2*_ga_73N1QWLEMH*czE3Nzg2MDMyNzgkbzQwJGcxJHQxNzc4NjAzOTg4JGoyOCRsMSRoOTU2NzM5MjA2JGRrVnM3YXowdU1ReV9mSGxuY2RtdElWRWtORTQxeHg3Y2JB*_fplc*MHdyUzNYRFJrSnllTm5jTmJ0NThzZ3FhNDV0VEdyZDhoOHoyZmE2MVptQTlnWFJpOEtRV0dJc1RaQk8zRnp1bEJSdDV6JTJCUk8zUGRKRmhOMzhNSyUyQlJyTG5NTWNHUm9WRFhJYiUyRiUyQmFNTXV1OHJMT0wwVURDZFBaT0dLUE83TFElM0QlM0Q.';

interface TabMeta {
  id: AdminTab;
  label: string;
  title: string;
  blurb: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  span: string;
}

const TABS: TabMeta[] = [
  {
    id: 'contacts',
    label: 'Contacts',
    title: 'Contact submissions',
    blurb: 'Questions, feedback and support requests from the website.',
    description: 'Customer inquiries and support requests',
    icon: Mail,
    accent: '#DFA045',
    span: 'lg:col-span-2',
  },
  {
    id: 'appointments',
    label: 'Appointments',
    title: 'Appointments',
    blurb: 'Consultation and service bookings made through the site.',
    description: 'Scheduled consultations and visits',
    icon: Calendar,
    accent: '#8FD3B6',
    span: 'lg:col-span-2',
  },
  {
    id: 'refills',
    label: 'Refills',
    title: 'Prescription refills',
    blurb: 'Refill requests waiting to be prepared or reviewed.',
    description: 'Prescription refill requests awaiting review',
    icon: Pill,
    accent: '#A5B4FC',
    span: 'lg:col-span-2',
  },
  {
    id: 'subscribers',
    label: 'Subscribers',
    title: 'Newsletter subscribers',
    blurb: 'People who signed up for pharmacy news and offers.',
    description: 'Newsletter sign-ups and audience growth',
    icon: Newspaper,
    accent: '#F0A58B',
    span: 'lg:col-span-3',
  },
  {
    id: 'messages',
    label: 'Chat',
    title: 'Chat conversations',
    blurb: 'Live chat transcripts, grouped by visitor session.',
    description: 'Live chat sessions and transcripts',
    icon: MessageSquare,
    accent: '#7DD3FC',
    span: 'sm:col-span-2 lg:col-span-3',
  },
];

const CONTACT_STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const BOOKING_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function ReadState({ isRead, isArchived }: { isRead?: boolean; isArchived?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {!isRead && !isArchived && (
        <span className="rounded-full bg-citrus px-2.5 py-1 text-[11px] font-bold text-[#06140f]">
          Unread
        </span>
      )}
      {isRead && (
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-sage">
          Read
        </span>
      )}
      {isArchived && (
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-sage">
          Archived
        </span>
      )}
    </div>
  );
}

function LoadingRows() {
  return (
    <div className="space-y-2 p-2" role="status" aria-label="Loading records">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-2xl px-3 py-3.5"
          style={{ opacity: 1 - i * 0.18 }}
        >
          <div className="h-11 w-11 shrink-0 animate-pulse rounded-2xl bg-white/[0.07]" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/5 animate-pulse rounded-full bg-white/[0.08]" />
            <div className="h-2.5 w-3/5 animate-pulse rounded-full bg-white/[0.05]" />
          </div>
          <div className="hidden h-6 w-20 animate-pulse rounded-full bg-white/[0.06] sm:block" />
        </div>
      ))}
    </div>
  );
}

interface AdminDashboardProps {
  onNavigateToUsers: () => void;
  onNavigateToBackup: () => void;
  onNavigateToAnalytics?: () => void;
}

export default function AdminDashboard({ onNavigateToUsers, onNavigateToBackup, onNavigateToAnalytics }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('contacts');
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [refills, setRefills] = useState<PrescriptionRefill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [expandedContactId, setExpandedContactId] = useState<number | null>(null);
  const [selectedSubscriber, setSelectedSubscriber] = useState<NewsletterSubscriber | null>(null);
  const [selectedAppointmentDetail, setSelectedAppointmentDetail] = useState<Appointment | null>(null);
  const [selectedRefillDetail, setSelectedRefillDetail] = useState<PrescriptionRefill | null>(null);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  // Keep the last selected record so drawers animate out with their content intact.
  const lastContactRef = useRef<ContactSubmission | null>(null);
  const lastSubscriberRef = useRef<NewsletterSubscriber | null>(null);
  const lastSessionRef = useRef<ChatSession | null>(null);
  const lastAppointmentRef = useRef<Appointment | null>(null);
  const lastRefillRef = useRef<PrescriptionRefill | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<'admin' | 'manager' | 'viewer' | null>(null);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [updateTrigger, setUpdateTrigger] = useState(0);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { user } = await getCurrentUser();
    if (user) {
      setIsAuthenticated(true);
      setCurrentUser(user);
      
      // Fetch user's role from admin_users table
      try {
        const { data: adminUserData, error } = await supabase
          .from('admin_users')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();
        
        if (error) {
          console.error('Error fetching user role:', error);
          // Default to viewer if there's an error (for security)
          console.warn('Defaulting to viewer role due to error');
          setUserRole('viewer');
        } else if (adminUserData) {
          console.log('User role fetched:', adminUserData.role);
          setUserRole(adminUserData.role);
        } else {
          // User not found in admin_users table, default to viewer
          console.warn('User not in admin_users table, defaulting to viewer');
          console.log('User ID:', user.id);
          setUserRole('viewer');
        }
      } catch (err) {
        console.error('Exception fetching user role:', err);
        // Default to viewer for security
        setUserRole('viewer');
      }
      
      fetchData();
    } else {
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAllData();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && activeTab) {
      fetchData();
    }
  }, [activeTab]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch all data in parallel for counts
      const [contactsRes, subscribersRes, messagesRes, appointmentsRes, refillsRes] = await Promise.all([
        supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
        supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false }),
        supabase.from('chat_messages').select('*').order('created_at', { ascending: false }),
        supabase.from('appointments').select('*').order('created_at', { ascending: false }),
        supabase.from('prescription_refills').select('*').order('created_at', { ascending: false }),
      ]);

      setContacts(contactsRes.data || []);
      setSubscribers(subscribersRes.data || []);
      setMessages(messagesRes.data || []);
      setAppointments(appointmentsRes.data || []);
      setRefills(refillsRes.data || []);
    } catch (error) {
      console.error('Error fetching all data:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      // Fetch all data in parallel for counts without showing loading spinner
      const [contactsRes, subscribersRes, messagesRes, appointmentsRes, refillsRes] = await Promise.all([
        supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
        supabase.from('newsletter_subscribers').select('*').order('created_at', { ascending: false }),
        supabase.from('chat_messages').select('*').order('created_at', { ascending: false }),
        supabase.from('appointments').select('*').order('created_at', { ascending: false }),
        supabase.from('prescription_refills').select('*').order('created_at', { ascending: false }),
      ]);

      setContacts(contactsRes.data || []);
      setSubscribers(subscribersRes.data || []);
      setMessages(messagesRes.data || []);
      setAppointments(appointmentsRes.data || []);
      setRefills(refillsRes.data || []);
    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  const fetchData = async () => {
    // Data is already loaded, no need to fetch again
    // This function is kept for compatibility but doesn't do anything
    // since all data is loaded on mount
  };

  const canDelete = () => {
    const hasPermission = userRole === 'admin';
    console.log('canDelete check - userRole:', userRole, 'hasPermission:', hasPermission);
    return hasPermission;
  };

  // Group messages by session
  const groupMessagesBySession = (msgs: ChatMessage[]) => {
    const grouped: { [key: string]: ChatMessage[] } = {};
    msgs.forEach(msg => {
      if (!grouped[msg.session_id]) {
        grouped[msg.session_id] = [];
      }
      grouped[msg.session_id].push(msg);
    });
    return Object.entries(grouped).map(([sessionId, sessionMessages]) => ({
      sessionId,
      messages: sessionMessages.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()),
      userName: sessionMessages[0]?.user_name || 'Unknown',
      userEmail: sessionMessages[0]?.user_email || 'Unknown',
      messageCount: sessionMessages.length,
      lastMessage: sessionMessages[sessionMessages.length - 1]?.message || '',
      lastMessageTime: sessionMessages[sessionMessages.length - 1]?.created_at || '',
      hasUnread: sessionMessages.some(m => !m.is_read),
      isArchived: sessionMessages[0]?.is_archived || false,
    }));
  };

  const canMarkAsRead = () => {
    return userRole === 'admin' || userRole === 'manager';
  };

  const canArchive = () => {
    return userRole === 'admin' || userRole === 'manager';
  };

  const canUpdateStatus = () => {
    return userRole === 'admin' || userRole === 'manager';
  };

  // Status management functions
  const toggleReadStatus = async (table: string, id: number, currentStatus?: boolean) => {
    if (!canMarkAsRead()) {
      alert('You do not have permission to mark items as read/unread. Only Admins and Managers can perform this action.');
      return;
    }

    try {
      // Optimistic update - update local state immediately
      const newReadStatus = !currentStatus;
      
      if (table === 'contact_submissions') {
        setContacts(prev => prev.map(item => 
          item.id === id ? { ...item, is_read: newReadStatus } : item
        ));
      } else if (table === 'newsletter_subscribers') {
        setSubscribers(prev => prev.map(item => 
          item.id === id ? { ...item, is_read: newReadStatus } : item
        ));
      } else if (table === 'chat_messages') {
        setMessages(prev => prev.map(item => 
          item.id === id ? { ...item, is_read: newReadStatus } : item
        ));
      } else if (table === 'appointments') {
        setAppointments(prev => prev.map(item => 
          item.id === id ? { ...item, is_read: newReadStatus } : item
        ));
      } else if (table === 'prescription_refills') {
        setRefills(prev => prev.map(item => 
          item.id === id ? { ...item, is_read: newReadStatus } : item
        ));
      }

      // Force re-render of stats cards
      setUpdateTrigger(prev => prev + 1);

      // Then update the database
      const { error } = await supabase
        .from(table)
        .update({ is_read: newReadStatus })
        .eq('id', id);

      if (error) {
        console.error('Error updating read status:', error);
        throw error;
      }

      // Log the action for all user roles (admin, manager, viewer)
      if (currentUser) {
        // Get the record data for better logging
        let recordData: any = null;
        if (table === 'contact_submissions') {
          recordData = contacts.find(c => c.id === id);
        } else if (table === 'newsletter_subscribers') {
          recordData = subscribers.find(s => s.id === id);
        } else if (table === 'chat_messages') {
          recordData = messages.find(m => m.id === id);
        } else if (table === 'appointments') {
          recordData = appointments.find(a => a.id === id);
        } else if (table === 'prescription_refills') {
          recordData = refills.find(r => r.id === id);
        }

        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'update',
          tableName: table,
          recordId: String(id),
          recordSummary: generateRecordSummary(table, 'mark as ' + (newReadStatus ? 'read' : 'unread'), id, recordData),
          changes: { is_read: newReadStatus },
          status: 'success',
        });
      }
    } catch (error) {
      console.error('Error toggling read status:', error);
      // If database update fails, refresh from server to revert optimistic update
      refreshData();
      // Show user-friendly error message
      alert('Failed to update read status. Please check your permissions and try again.');
    }
  };

  const markChatSessionAsRead = async (sessionId: string, messages: ChatMessage[], currentStatus?: boolean) => {
    if (!canMarkAsRead()) {
      alert('You do not have permission to mark items as read/unread. Only Admins and Managers can perform this action.');
      return;
    }

    try {
      const newReadStatus = !currentStatus;
      
      // Update local state for all messages in the session
      setMessages(prev => prev.map(item => 
        messages.some(msg => msg.id === item.id) 
          ? { ...item, is_read: newReadStatus } 
          : item
      ));

      // Force re-render of stats cards
      setUpdateTrigger(prev => prev + 1);

      // Update all messages in the database
      const { error } = await supabase
        .from('chat_messages')
        .update({ is_read: newReadStatus })
        .in('id', messages.map(msg => msg.id));

      if (error) {
        console.error('Error updating read status:', error);
        throw error;
      }

      // Log as a single session-level action instead of per-message
      if (currentUser) {
        // Get user info from the first message in the session
        const userInfo = messages.length > 0 ? {
          user_name: messages[0].user_name,
          user_email: messages[0].user_email,
        } : null;
        
        const summary = userInfo && (userInfo.user_name || userInfo.user_email)
          ? `Marked chat session as ${newReadStatus ? 'read' : 'unread'}: ${userInfo.user_name || 'Unknown'} (${userInfo.user_email || 'Unknown'}) - ${messages.length} message(s)`
          : `Marked chat session as ${newReadStatus ? 'read' : 'unread'} (${messages.length} message(s))`;
        
        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'update',
          tableName: 'chat_sessions',
          recordId: sessionId,
          recordSummary: summary,
          changes: { is_read: newReadStatus, message_count: messages.length },
          status: 'success',
        });
      }
    } catch (error) {
      console.error('Error marking chat session as read:', error);
      // If database update fails, refresh from server to revert optimistic update
      refreshData();
      // Show user-friendly error message
      alert('Failed to mark session as read. Please check your permissions and try again.');
    }
  };

  const toggleArchiveStatus = async (table: string, id: number, currentStatus?: boolean) => {
    if (!canArchive()) {
      alert('You do not have permission to archive/unarchive items. Only Admins and Managers can perform this action.');
      return;
    }

    try {
      // Optimistic update - update local state immediately
      const newArchivedStatus = !currentStatus;
      
      if (table === 'contact_submissions') {
        setContacts(prev => prev.map(item => 
          item.id === id ? { ...item, is_archived: newArchivedStatus } : item
        ));
      } else if (table === 'newsletter_subscribers') {
        setSubscribers(prev => prev.map(item => 
          item.id === id ? { ...item, is_archived: newArchivedStatus } : item
        ));
      } else if (table === 'chat_messages') {
        setMessages(prev => prev.map(item => 
          item.id === id ? { ...item, is_archived: newArchivedStatus } : item
        ));
      } else if (table === 'appointments') {
        setAppointments(prev => prev.map(item => 
          item.id === id ? { ...item, is_archived: newArchivedStatus } : item
        ));
      } else if (table === 'prescription_refills') {
        setRefills(prev => prev.map(item => 
          item.id === id ? { ...item, is_archived: newArchivedStatus } : item
        ));
      }

      // Force re-render of stats cards
      setUpdateTrigger(prev => prev + 1);

      // Then update the database
      const { error } = await supabase
        .from(table)
        .update({ is_archived: newArchivedStatus })
        .eq('id', id);

      if (error) {
        console.error('Error updating archive status:', error);
        throw error;
      }

      // Log the action for all user roles (admin, manager, viewer)
      if (currentUser) {
        // Get the record data for better logging
        let recordData: any = null;
        if (table === 'contact_submissions') {
          recordData = contacts.find(c => c.id === id);
        } else if (table === 'newsletter_subscribers') {
          recordData = subscribers.find(s => s.id === id);
        } else if (table === 'chat_messages') {
          recordData = messages.find(m => m.id === id);
        } else if (table === 'appointments') {
          recordData = appointments.find(a => a.id === id);
        } else if (table === 'prescription_refills') {
          recordData = refills.find(r => r.id === id);
        }

        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'update',
          tableName: table,
          recordId: String(id),
          recordSummary: generateRecordSummary(table, newArchivedStatus ? 'archive' : 'unarchive', id, recordData),
          changes: { is_archived: newArchivedStatus },
          status: 'success',
        });
      }
    } catch (error) {
      console.error('Error toggling archive status:', error);
      // If database update fails, refresh from server to revert optimistic update
      refreshData();
      // Show user-friendly error message
      alert('Failed to update archive status. Please check your permissions and try again.');
    }
  };

  const archiveChatSession = async (sessionId: string, messages: ChatMessage[], currentStatus?: boolean) => {
    if (!canArchive()) {
      alert('You do not have permission to archive/unarchive items. Only Admins and Managers can perform this action.');
      return;
    }

    try {
      const newArchivedStatus = !currentStatus;
      
      // Update local state for all messages in the session
      setMessages(prev => prev.map(item => 
        messages.some(msg => msg.id === item.id) 
          ? { ...item, is_archived: newArchivedStatus } 
          : item
      ));

      // Force re-render of stats cards
      setUpdateTrigger(prev => prev + 1);

      // Update all messages in the database
      const { error } = await supabase
        .from('chat_messages')
        .update({ is_archived: newArchivedStatus })
        .in('id', messages.map(msg => msg.id));

      if (error) {
        console.error('Error updating archive status:', error);
        throw error;
      }

      // Log as a single session-level action instead of per-message
      if (currentUser) {
        // Get user info from the first message in the session
        const userInfo = messages.length > 0 ? {
          user_name: messages[0].user_name,
          user_email: messages[0].user_email,
        } : null;
        
        const summary = userInfo && (userInfo.user_name || userInfo.user_email)
          ? `${newArchivedStatus ? 'Archived' : 'Unarchived'} chat session: ${userInfo.user_name || 'Unknown'} (${userInfo.user_email || 'Unknown'}) - ${messages.length} message(s)`
          : `${newArchivedStatus ? 'Archived' : 'Unarchived'} chat session with ${messages.length} message(s)`;
        
        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'update',
          tableName: 'chat_sessions',
          recordId: sessionId,
          recordSummary: summary,
          changes: { is_archived: newArchivedStatus, message_count: messages.length },
          status: 'success',
        });
      }
    } catch (error) {
      console.error('Error archiving chat session:', error);
      // If database update fails, refresh from server to revert optimistic update
      refreshData();
      // Show user-friendly error message
      alert('Failed to archive session. Please check your permissions and try again.');
    }
  };

  const updateStatus = async (table: string, id: number, newStatus: string) => {
    if (!canUpdateStatus()) {
      alert('You do not have permission to update status. Only Admins and Managers can perform this action.');
      return;
    }

    try {
      // Optimistic update - update local state immediately
      if (table === 'contact_submissions') {
        setContacts(prev => prev.map(item => 
          item.id === id ? { ...item, status: newStatus } : item
        ));
      } else if (table === 'appointments') {
        setAppointments(prev => prev.map(item => 
          item.id === id ? { ...item, status: newStatus } : item
        ));
      } else if (table === 'prescription_refills') {
        setRefills(prev => prev.map(item => 
          item.id === id ? { ...item, status: newStatus } : item
        ));
      }

      // Force re-render of stats cards
      setUpdateTrigger(prev => prev + 1);

      // Then update the database
      const { error } = await supabase
        .from(table)
        .update({ status: newStatus })
        .eq('id', id);

      if (error) {
        console.error('Error updating status:', error);
        throw error;
      }

      // Log the action for all user roles (admin, manager, viewer)
      if (currentUser) {
        // Get the record data for better logging
        let recordData: any = null;
        if (table === 'contact_submissions') {
          recordData = contacts.find(c => c.id === id);
        } else if (table === 'appointments') {
          recordData = appointments.find(a => a.id === id);
        } else if (table === 'prescription_refills') {
          recordData = refills.find(r => r.id === id);
        }

        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'update',
          tableName: table,
          recordId: String(id),
          recordSummary: generateRecordSummary(table, `update status to ${newStatus}`, id, recordData),
          changes: { status: newStatus },
          status: 'success',
        });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      // If database update fails, refresh from server to revert optimistic update
      refreshData();
      // Show user-friendly error message
      alert('Failed to update status. Please check your permissions and try again.');
    }
  };

  const getFilteredData = <T extends { is_read?: boolean; is_archived?: boolean }>(data: T[]): T[] => {
    let filtered = [...data];
    
    if (showUnreadOnly) {
      filtered = filtered.filter(item => !item.is_read);
    }
    
    if (!showArchived) {
      filtered = filtered.filter(item => !item.is_archived);
    } else {
      filtered = filtered.filter(item => item.is_archived);
    }
    
    return filtered;
  };

  const isActiveItem = (item: any): boolean => {
    if (!item.status) return true; // Items without status are considered active
    return !['completed', 'cancelled'].includes(item.status.toLowerCase());
  };

  const getUnreadCount = <T extends { is_read?: boolean; is_archived?: boolean }>(data: T[]): number => {
    return data.filter(item => !item.is_read && !item.is_archived).length;
  };

  const getActiveUnreadCount = <T extends { is_read?: boolean; is_archived?: boolean; status?: string }>(data: T[]): number => {
    return data.filter(item => !item.is_read && !item.is_archived && isActiveItem(item)).length;
  };

  // Memoized stats calculations to ensure they update when data changes
  const statsData = useMemo(() => {
    return {
      contacts: {
        total: contacts.filter(item => !item.is_archived && isActiveItem(item)).length,
        allTotal: contacts.length, // Keep track of all items for reference
        unread: getActiveUnreadCount(contacts),
        viewed: contacts.filter(item => item.is_read && !item.is_archived && isActiveItem(item)).length,
        archived: contacts.filter(item => item.is_archived).length,
        completed: contacts.filter(item => item.status === 'completed').length,
        cancelled: contacts.filter(item => item.status === 'cancelled').length,
      },
      appointments: {
        total: appointments.filter(item => !item.is_archived && isActiveItem(item)).length,
        allTotal: appointments.length,
        unread: getActiveUnreadCount(appointments),
        viewed: appointments.filter(item => item.is_read && !item.is_archived && isActiveItem(item)).length,
        archived: appointments.filter(item => item.is_archived).length,
        completed: appointments.filter(item => item.status === 'completed').length,
        cancelled: appointments.filter(item => item.status === 'cancelled').length,
      },
      refills: {
        total: refills.filter(item => !item.is_archived && isActiveItem(item)).length,
        allTotal: refills.length,
        unread: getActiveUnreadCount(refills),
        viewed: refills.filter(item => item.is_read && !item.is_archived && isActiveItem(item)).length,
        archived: refills.filter(item => item.is_archived).length,
        completed: refills.filter(item => item.status === 'completed').length,
        cancelled: refills.filter(item => item.status === 'cancelled').length,
      },
      subscribers: {
        total: subscribers.filter(item => !item.is_archived).length, // Subscribers don't have status
        allTotal: subscribers.length,
        unread: getUnreadCount(subscribers),
        viewed: subscribers.filter(item => item.is_read && !item.is_archived).length,
        archived: subscribers.filter(item => item.is_archived).length,
        completed: 0,
        cancelled: 0,
      },
      messages: {
        total: groupMessagesBySession(messages.filter(item => !item.is_archived)).length,
        allTotal: groupMessagesBySession(messages).length,
        unread: groupMessagesBySession(messages.filter(item => !item.is_archived)).filter(s => s.hasUnread).length,
        viewed: groupMessagesBySession(messages.filter(item => !item.is_archived && !item.is_read)).length,
        archived: groupMessagesBySession(messages.filter(item => item.is_archived)).length,
        completed: 0,
        cancelled: 0,
      },
    };
  }, [contacts, appointments, refills, subscribers, messages]);

  const deleteRecord = async (table: string, id: number) => {
    if (!canDelete()) {
      alert('You do not have permission to delete records. Only Admins can delete records from the database.');
      return false;
    }

    if (!confirm('Are you sure you want to delete this record?')) return false;
    
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      
      if (error) {
        console.error('Error deleting record:', error);
        throw error;
      }

      // Log the action for all user roles (admin, manager, viewer)
      if (currentUser) {
        // Get the record data for better logging
        let recordData: any = null;
        if (table === 'contact_submissions') {
          recordData = contacts.find(c => c.id === id);
        } else if (table === 'newsletter_subscribers') {
          recordData = subscribers.find(s => s.id === id);
        } else if (table === 'chat_messages') {
          recordData = messages.find(m => m.id === id);
        } else if (table === 'appointments') {
          recordData = appointments.find(a => a.id === id);
        } else if (table === 'prescription_refills') {
          recordData = refills.find(r => r.id === id);
        }

        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'delete',
          tableName: table,
          recordId: String(id),
          recordSummary: generateRecordSummary(table, 'delete', id, recordData),
          status: 'success',
        });
      }
      
      refreshData(); // Refresh all data after deletion
      return true;
    } catch (error) {
      console.error('Error deleting record:', error);
      // Show user-friendly error message
      alert('Failed to delete record. Please check your permissions and try again.');
      return false;
    }
  };

  const deleteChatSession = async (sessionId: string, messages: ChatMessage[]) => {
    if (!canDelete()) {
      alert('You do not have permission to delete records. Only Admins can delete records from the database.');
      return false;
    }

    if (!confirm('Delete this entire chat session?')) return false;
    
    try {
      // Delete all messages in the session
      const { error } = await supabase
        .from('chat_messages')
        .delete()
        .in('id', messages.map(msg => msg.id));
      
      if (error) {
        console.error('Error deleting chat session:', error);
        throw error;
      }

      // Log as a single session-level action instead of per-message
      if (currentUser) {
        // Get user info from the first message in the session
        const userInfo = messages.length > 0 ? {
          user_name: messages[0].user_name,
          user_email: messages[0].user_email,
        } : null;
        
        const summary = userInfo && (userInfo.user_name || userInfo.user_email)
          ? `Deleted chat session: ${userInfo.user_name || 'Unknown'} (${userInfo.user_email || 'Unknown'}) - ${messages.length} message(s)`
          : `Deleted chat session with ${messages.length} message(s)`;
        
        await logAdminAction(currentUser.id, currentUser.email, {
          action: 'delete',
          tableName: 'chat_sessions',
          recordId: sessionId,
          recordSummary: summary,
          changes: { message_count: messages.length },
          status: 'success',
        });
      }
      
      refreshData(); // Refresh all data after deletion
      return true;
    } catch (error) {
      console.error('Error deleting chat session:', error);
      // Show user-friendly error message
      alert('Failed to delete chat session. Please check your permissions and try again.');
      return false;
    }
  };

  const exportToCSV = (data: any[], filename: string) => {
    const csv = Papa.unparse(data);
    const link = document.createElement('a');
    link.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportToPDF = (data: any[], filename: string) => {
    try {
      const doc = new jsPDF();
      let yPosition = 20;

      doc.setFontSize(16);
      doc.text(`${filename} Report`, 20, yPosition);
      yPosition += 15;

      doc.setFontSize(10);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 20, yPosition);
      yPosition += 10;

      if (data.length === 0) {
        doc.text('No data available', 20, yPosition);
        doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
        return;
      }

      const columns = Object.keys(data[0] || {});
      const rows = data.map(item => 
        columns.map(col => {
          const value = item[col];
          if (value === null || value === undefined) return '';
          if (typeof value === 'object') return JSON.stringify(value);
          return String(value).substring(0, 100); // Limit cell content
        })
      );

      // Use autoTable if available
      if ((doc as any).autoTable) {
        (doc as any).autoTable({
          head: [columns.map(col => col.charAt(0).toUpperCase() + col.slice(1).replace(/_/g, ' '))],
          body: rows,
          startY: yPosition,
          margin: 10,
          styles: {
            fontSize: 9,
            cellPadding: 3,
          },
          headStyles: {
            fillColor: [20, 184, 166], // teal-600
            textColor: [255, 255, 255],
            fontStyle: 'bold',
          },
          alternateRowStyles: {
            fillColor: [240, 253, 250], // teal-50
          },
        });
      } else {
        // Fallback: simple text-based table
        doc.setFontSize(9);
        const columnWidth = (doc.internal.pageSize.getWidth() - 40) / columns.length;
        
        // Header
        columns.forEach((col, idx) => {
          doc.text(
            col.charAt(0).toUpperCase() + col.slice(1).replace(/_/g, ' '),
            20 + idx * columnWidth,
            yPosition
          );
        });
        yPosition += 7;
        
        // Rows
        rows.forEach(row => {
          row.forEach((cell, idx) => {
            doc.text(String(cell).substring(0, 30), 20 + idx * columnWidth, yPosition);
          });
          yPosition += 7;
          if (yPosition > 270) {
            doc.addPage();
            yPosition = 20;
          }
        });
      }

      doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={checkAuth} />;
  }

  lastContactRef.current = expandedContactId === null ? lastContactRef.current : contacts.find(c => c.id === expandedContactId) || lastContactRef.current;
  lastSubscriberRef.current = selectedSubscriber || lastSubscriberRef.current;
  lastAppointmentRef.current = selectedAppointmentDetail || lastAppointmentRef.current;
  lastRefillRef.current = selectedRefillDetail || lastRefillRef.current;

  const drawerContact = expandedContactId === null ? null : contacts.find(c => c.id === expandedContactId) || lastContactRef.current;
  const drawerSubscriber = selectedSubscriber || lastSubscriberRef.current;
  const drawerAppointment = selectedAppointmentDetail || lastAppointmentRef.current;
  const drawerRefill = selectedRefillDetail || lastRefillRef.current;

  const allSessions = groupMessagesBySession(messages);
  const drawerSession = expandedSessionId === null ? null : allSessions.find(s => s.sessionId === expandedSessionId) || lastSessionRef.current;
  if (expandedSessionId !== null && drawerSession) lastSessionRef.current = drawerSession;

  const tab = TABS.find(t => t.id === activeTab) || TABS[0];

  const filteredContacts = getFilteredData(contacts);
  const filteredSubscribers = getFilteredData(subscribers);
  const filteredAppointments = getFilteredData(appointments);
  const filteredRefills = getFilteredData(refills);
  const filteredMessages = getFilteredData(messages);
  const filteredSessions = groupMessagesBySession(filteredMessages);

  const navItems = TABS.map(t => ({
    id: t.id,
    label: t.label,
    icon: t.icon,
    count: statsData[t.id].total,
    unread: statsData[t.id].unread,
  }));

  const operations = [
    ...(userRole === 'admin' || userRole === 'manager'
      ? [{ label: 'Backup & restore', icon: Database, onClick: onNavigateToBackup }]
      : []),
    ...(userRole === 'admin' ? [{ label: 'Manage users', icon: Users, onClick: onNavigateToUsers }] : []),
    ...(userRole === 'admin' && onNavigateToAnalytics
      ? [{ label: 'Analytics', icon: BarChart3, onClick: onNavigateToAnalytics }]
      : []),
  ];

  const roleLabel = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : 'Viewer';

  const selectTab = (id: string) => {
    setActiveTab(id as AdminTab);
    setExpandedContactId(null);
    setSelectedSubscriber(null);
    setSelectedAppointmentDetail(null);
    setSelectedRefillDetail(null);
    setExpandedSessionId(null);
  };

  const filterMode: 'active' | 'unread' | 'archived' = showArchived
    ? 'archived'
    : showUnreadOnly
      ? 'unread'
      : 'active';

  const setFilterMode = (mode: 'active' | 'unread' | 'archived') => {
    setShowUnreadOnly(mode === 'unread');
    setShowArchived(mode === 'archived');
  };

  const visibleCount =
    activeTab === 'contacts'
      ? filteredContacts.length
      : activeTab === 'appointments'
        ? filteredAppointments.length
        : activeTab === 'refills'
          ? filteredRefills.length
          : activeTab === 'subscribers'
            ? filteredSubscribers.length
            : filteredSessions.length;

  const hasAnyRecords =
    activeTab === 'contacts'
      ? contacts.length > 0
      : activeTab === 'appointments'
        ? appointments.length > 0
        : activeTab === 'refills'
          ? refills.length > 0
          : activeTab === 'subscribers'
            ? subscribers.length > 0
            : messages.length > 0;

  const exportRows: any[] =
    activeTab === 'contacts' ? filteredContacts : activeTab === 'appointments' ? filteredAppointments : activeTab === 'refills' ? filteredRefills : activeTab === 'subscribers' ? filteredSubscribers : filteredMessages;
  const exportCsvName =
    activeTab === 'contacts' ? 'contact_submissions' : activeTab === 'appointments' ? 'appointments' : activeTab === 'refills' ? 'prescription_refills' : activeTab === 'subscribers' ? 'newsletter_subscribers' : 'chat_messages';
  const exportPdfTitle =
    activeTab === 'contacts' ? 'Contact Submissions' : activeTab === 'appointments' ? 'Appointments' : activeTab === 'refills' ? 'Prescription Refills' : activeTab === 'subscribers' ? 'Newsletter Subscribers' : 'Chat Messages';

  const emptyCopy =
    filterMode === 'archived'
      ? { title: 'Nothing archived here', hint: 'Records you archive will wait for you here.' }
      : filterMode === 'unread'
        ? { title: 'You are all caught up', hint: 'No unread records in this inbox right now.' }
        : { title: `No ${tab.title.toLowerCase()} yet`, hint: tab.blurb };

  const handleDeleteContact = async (id: number) => {
    if (await deleteRecord('contact_submissions', id)) setExpandedContactId(null);
  };
  const handleDeleteSubscriber = async (id: number) => {
    if (await deleteRecord('newsletter_subscribers', id)) setSelectedSubscriber(null);
  };
  const handleDeleteAppointment = async (id: number) => {
    if (await deleteRecord('appointments', id)) setSelectedAppointmentDetail(null);
  };
  const handleDeleteRefill = async (id: number) => {
    if (await deleteRecord('prescription_refills', id)) setSelectedRefillDetail(null);
  };
  const handleDeleteSession = async (sessionId: string, sessionMessages: ChatMessage[]) => {
    if (await deleteChatSession(sessionId, sessionMessages)) setExpandedSessionId(null);
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  return (
    <AdminShell
      navItems={navItems}
      operations={operations}
      activeTab={activeTab}
      onSelectTab={selectTab}
      userEmail={currentUser?.email}
      roleLabel={roleLabel}
      emailHref={EMAIL_LOGIN_URL}
      onRefresh={refreshData}
      onLogout={handleLogout}
    >
      <section aria-label="Inbox overview" data-refresh={updateTrigger} className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {TABS.map((t, i) => (
          <div key={t.id} className={t.span}>
            <StatCard
              label={t.title}
              description={t.description}
              icon={t.icon}
              stats={statsData[t.id]}
              accent={t.accent}
              active={activeTab === t.id}
              onSelect={() => selectTab(t.id)}
              index={i}
            />
          </div>
        ))}
      </section>

      <section
        aria-label={tab.title}
        className="overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#081c15]/75 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset ring-white/10"
              style={{ background: `${tab.accent}1f`, color: tab.accent }}
            >
              <tab.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl leading-tight text-[#F5EFE2]">{tab.title}</h2>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-sage">
                  {visibleCount}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-sage/60">{tab.blurb}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1"
              role="group"
              aria-label="Filter records"
            >
              {(['active', 'unread', 'archived'] as const).map(mode => {
                const on = filterMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFilterMode(mode)}
                    aria-pressed={on}
                    className={`relative rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors duration-200 ${
                      on ? 'text-[#06140f]' : 'text-sage/70 hover:text-[#F5EFE2]'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="admin-filter-pill"
                        className="absolute inset-0 rounded-full bg-citrus"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{mode}</span>
                  </button>
                );
              })}
            </div>

            {hasAnyRecords && (
              <>
                <button
                  type="button"
                  onClick={() => exportToCSV(exportRows, exportCsvName)}
                  title="Export to CSV"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#F2EDDF] transition-colors hover:border-citrus/50 hover:text-citrus"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden md:inline">CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => exportToPDF(exportRows, exportPdfTitle)}
                  title="Export to PDF"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#F2EDDF] transition-colors hover:border-citrus/50 hover:text-citrus"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden md:inline">PDF</span>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="p-2.5 sm:p-4">
          {loading ? (
            <LoadingRows />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -22 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                {activeTab === 'contacts' &&
                  (filteredContacts.length > 0 ? (
                    <ContactsList items={filteredContacts} onSelect={c => setExpandedContactId(c.id)} />
                  ) : (
                    <ListEmpty icon={Mail} title={emptyCopy.title} hint={emptyCopy.hint} />
                  ))}

                {activeTab === 'appointments' &&
                  (filteredAppointments.length > 0 ? (
                    <AppointmentsList
                      items={filteredAppointments}
                      onSelect={a => setSelectedAppointmentDetail(a)}
                    />
                  ) : (
                    <ListEmpty icon={Calendar} title={emptyCopy.title} hint={emptyCopy.hint} />
                  ))}

                {activeTab === 'refills' &&
                  (filteredRefills.length > 0 ? (
                    <RefillsList items={filteredRefills} onSelect={r => setSelectedRefillDetail(r)} />
                  ) : (
                    <ListEmpty icon={Pill} title={emptyCopy.title} hint={emptyCopy.hint} />
                  ))}

                {activeTab === 'subscribers' &&
                  (filteredSubscribers.length > 0 ? (
                    <SubscribersList
                      items={filteredSubscribers}
                      onSelect={s => setSelectedSubscriber(s)}
                    />
                  ) : (
                    <ListEmpty icon={Newspaper} title={emptyCopy.title} hint={emptyCopy.hint} />
                  ))}

                {activeTab === 'messages' &&
                  (filteredSessions.length > 0 ? (
                    <MessagesList
                      items={filteredSessions}
                      onSelect={s => setExpandedSessionId(s.sessionId)}
                    />
                  ) : (
                    <ListEmpty
                      icon={MessageSquare}
                      title={
                        filterMode === 'active' && messages.length > 0
                          ? 'No active conversations'
                          : emptyCopy.title
                      }
                      hint={
                        filterMode === 'active' && messages.length > 0
                          ? 'All chat sessions are archived. Switch to Archived to review them.'
                          : emptyCopy.hint
                      }
                    />
                  ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      <RecordDrawer
        open={expandedContactId !== null}
        onClose={() => setExpandedContactId(null)}
        eyebrow="Contact submission"
        title={drawerContact?.full_name || ''}
        subtitle={drawerContact ? `${drawerContact.email} · ${formatDay(drawerContact.created_at)}` : undefined}
        initials={initials(drawerContact?.full_name)}
        accent="#DFA045"
        footer={
          drawerContact && (
            <RecordActionBar
              canMarkAsRead={canMarkAsRead()}
              canArchive={canArchive()}
              canUpdateStatus={canUpdateStatus()}
              canDelete={canDelete()}
              isRead={!!drawerContact.is_read}
              isArchived={!!drawerContact.is_archived}
              status={drawerContact.status || 'new'}
              statusOptions={CONTACT_STATUS_OPTIONS}
              onToggleRead={() => toggleReadStatus('contact_submissions', drawerContact.id, drawerContact.is_read)}
              onToggleArchive={() => toggleArchiveStatus('contact_submissions', drawerContact.id, drawerContact.is_archived)}
              onUpdateStatus={s => updateStatus('contact_submissions', drawerContact.id, s)}
              onDelete={() => handleDeleteContact(drawerContact.id)}
            />
          )
        }
      >
        {drawerContact && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={drawerContact.status || 'new'} />
              <ReadState isRead={drawerContact.is_read} isArchived={drawerContact.is_archived} />
            </div>
            <DrawerSection title="Contact details" icon={User}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Email">
                  <a href={`mailto:${drawerContact.email}`} className="text-citrus hover:underline">
                    {drawerContact.email}
                  </a>
                </DrawerField>
                <DrawerField label="Phone">{drawerContact.phone}</DrawerField>
                <DrawerField label="Subject">{drawerContact.subject}</DrawerField>
                <DrawerField label="Received">
                  {formatDay(drawerContact.created_at)} · {formatClock(drawerContact.created_at)}
                </DrawerField>
              </dl>
            </DrawerSection>
            <DrawerSection title="Message" icon={MessageSquare}>
              <DrawerMessage text={drawerContact.message} />
            </DrawerSection>
          </div>
        )}
      </RecordDrawer>

      <RecordDrawer
        open={!!selectedSubscriber}
        onClose={() => setSelectedSubscriber(null)}
        eyebrow="Newsletter subscriber"
        title={drawerSubscriber?.full_name || drawerSubscriber?.email || ''}
        subtitle={drawerSubscriber ? `Subscribed ${formatDay(drawerSubscriber.created_at)}` : undefined}
        initials={initials(drawerSubscriber?.full_name || drawerSubscriber?.email, '@')}
        accent="#F0A58B"
        footer={
          drawerSubscriber && (
            <RecordActionBar
              canMarkAsRead={canMarkAsRead()}
              canArchive={canArchive()}
              canUpdateStatus={false}
              canDelete={canDelete()}
              isRead={!!drawerSubscriber.is_read}
              isArchived={!!drawerSubscriber.is_archived}
              onToggleRead={() =>
                toggleReadStatus('newsletter_subscribers', drawerSubscriber.id, drawerSubscriber.is_read)
              }
              onToggleArchive={() =>
                toggleArchiveStatus('newsletter_subscribers', drawerSubscriber.id, drawerSubscriber.is_archived)
              }
              onDelete={() => handleDeleteSubscriber(drawerSubscriber.id)}
            />
          )
        }
      >
        {drawerSubscriber && (
          <div className="space-y-6">
            <ReadState isRead={drawerSubscriber.is_read} isArchived={drawerSubscriber.is_archived} />
            <DrawerSection title="Subscriber details" icon={Mail}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Email">
                  <a href={`mailto:${drawerSubscriber.email}`} className="text-citrus hover:underline">
                    {drawerSubscriber.email}
                  </a>
                </DrawerField>
                <DrawerField label="Full name">{drawerSubscriber.full_name}</DrawerField>
                <DrawerField label="Subscribed on">
                  {formatDay(drawerSubscriber.created_at)} · {formatClock(drawerSubscriber.created_at)}
                </DrawerField>
              </dl>
            </DrawerSection>
          </div>
        )}
      </RecordDrawer>

      <RecordDrawer
        open={!!selectedAppointmentDetail}
        onClose={() => setSelectedAppointmentDetail(null)}
        eyebrow="Appointment request"
        title={drawerAppointment?.full_name || ''}
        subtitle={
          drawerAppointment
            ? `${drawerAppointment.email} · ${formatDay(drawerAppointment.created_at)}`
            : undefined
        }
        initials={initials(drawerAppointment?.full_name)}
        accent="#8FD3B6"
        footer={
          drawerAppointment && (
            <RecordActionBar
              canMarkAsRead={canMarkAsRead()}
              canArchive={canArchive()}
              canUpdateStatus={canUpdateStatus()}
              canDelete={canDelete()}
              isRead={!!drawerAppointment.is_read}
              isArchived={!!drawerAppointment.is_archived}
              status={drawerAppointment.status || 'pending'}
              statusOptions={BOOKING_STATUS_OPTIONS}
              onToggleRead={() =>
                toggleReadStatus('appointments', drawerAppointment.id, drawerAppointment.is_read)
              }
              onToggleArchive={() =>
                toggleArchiveStatus('appointments', drawerAppointment.id, drawerAppointment.is_archived)
              }
              onUpdateStatus={s => updateStatus('appointments', drawerAppointment.id, s)}
              onDelete={() => handleDeleteAppointment(drawerAppointment.id)}
            />
          )
        }
      >
        {drawerAppointment && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={drawerAppointment.status || 'pending'} />
              <ReadState isRead={drawerAppointment.is_read} isArchived={drawerAppointment.is_archived} />
            </div>
            <DrawerSection title="Booking details" icon={Calendar}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Service">{drawerAppointment.service_type}</DrawerField>
                <DrawerField label="Preferred date">{drawerAppointment.preferred_date}</DrawerField>
                <DrawerField label="Preferred time">{drawerAppointment.preferred_time}</DrawerField>
                <DrawerField label="Requested on">
                  {formatDay(drawerAppointment.created_at)} · {formatClock(drawerAppointment.created_at)}
                </DrawerField>
              </dl>
            </DrawerSection>
            <DrawerSection title="Patient details" icon={User}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Email">
                  <a href={`mailto:${drawerAppointment.email}`} className="text-citrus hover:underline">
                    {drawerAppointment.email}
                  </a>
                </DrawerField>
                <DrawerField label="Phone">{drawerAppointment.phone}</DrawerField>
              </dl>
            </DrawerSection>
            <DrawerSection title="Notes from the patient" icon={MessageSquare}>
              <DrawerMessage text={drawerAppointment.message} />
            </DrawerSection>
          </div>
        )}
      </RecordDrawer>

      <RecordDrawer
        open={!!selectedRefillDetail}
        onClose={() => setSelectedRefillDetail(null)}
        eyebrow="Prescription refill"
        title={drawerRefill?.full_name || ''}
        subtitle={
          drawerRefill
            ? `${drawerRefill.medication_name || 'Medication refill'} · ${formatDay(drawerRefill.created_at)}`
            : undefined
        }
        initials={initials(drawerRefill?.full_name)}
        accent="#A5B4FC"
        footer={
          drawerRefill && (
            <RecordActionBar
              canMarkAsRead={canMarkAsRead()}
              canArchive={canArchive()}
              canUpdateStatus={canUpdateStatus()}
              canDelete={canDelete()}
              isRead={!!drawerRefill.is_read}
              isArchived={!!drawerRefill.is_archived}
              status={drawerRefill.status || 'pending'}
              statusOptions={BOOKING_STATUS_OPTIONS}
              onToggleRead={() =>
                toggleReadStatus('prescription_refills', drawerRefill.id, drawerRefill.is_read)
              }
              onToggleArchive={() =>
                toggleArchiveStatus('prescription_refills', drawerRefill.id, drawerRefill.is_archived)
              }
              onUpdateStatus={s => updateStatus('prescription_refills', drawerRefill.id, s)}
              onDelete={() => handleDeleteRefill(drawerRefill.id)}
            />
          )
        }
      >
        {drawerRefill && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill status={drawerRefill.status || 'pending'} />
              <ReadState isRead={drawerRefill.is_read} isArchived={drawerRefill.is_archived} />
            </div>
            <DrawerSection title="Prescription" icon={Pill}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Medication">{drawerRefill.medication_name}</DrawerField>
                <DrawerField label="Prescription number">{drawerRefill.prescription_number}</DrawerField>
                <DrawerField label="Prescribing doctor">{drawerRefill.prescribing_doctor}</DrawerField>
                <DrawerField label="Requested on">
                  {formatDay(drawerRefill.created_at)} · {formatClock(drawerRefill.created_at)}
                </DrawerField>
              </dl>
            </DrawerSection>
            <DrawerSection title="Patient details" icon={User}>
              <dl className="grid gap-4 sm:grid-cols-2">
                <DrawerField label="Email">
                  <a href={`mailto:${drawerRefill.email}`} className="text-citrus hover:underline">
                    {drawerRefill.email}
                  </a>
                </DrawerField>
                <DrawerField label="Phone">{drawerRefill.phone}</DrawerField>
              </dl>
            </DrawerSection>
            <DrawerSection title="Additional notes" icon={Stethoscope}>
              <DrawerMessage text={drawerRefill.additional_notes} />
            </DrawerSection>
          </div>
        )}
      </RecordDrawer>

      <RecordDrawer
        open={expandedSessionId !== null}
        onClose={() => setExpandedSessionId(null)}
        eyebrow="Chat conversation"
        title={drawerSession?.userName || 'Conversation'}
        subtitle={
          drawerSession
            ? `${drawerSession.userEmail || 'No email on file'} · ${drawerSession.messageCount} messages`
            : undefined
        }
        initials={initials(drawerSession?.userName)}
        accent="#7DD3FC"
        footer={
          drawerSession && (
            <RecordActionBar
              canMarkAsRead={canMarkAsRead()}
              canArchive={canArchive()}
              canUpdateStatus={false}
              canDelete={canDelete()}
              isRead={!drawerSession.hasUnread}
              isArchived={drawerSession.isArchived}
              onToggleRead={() =>
                markChatSessionAsRead(
                  drawerSession.sessionId,
                  drawerSession.messages,
                  !drawerSession.hasUnread
                )
              }
              onToggleArchive={() =>
                archiveChatSession(
                  drawerSession.sessionId,
                  drawerSession.messages,
                  drawerSession.isArchived
                )
              }
              onDelete={() => handleDeleteSession(drawerSession.sessionId, drawerSession.messages)}
            />
          )
        }
      >
        {drawerSession && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {drawerSession.hasUnread && !drawerSession.isArchived && (
                <span className="rounded-full bg-citrus px-2.5 py-1 text-[11px] font-bold text-[#06140f]">
                  Unread
                </span>
              )}
              {drawerSession.isArchived && (
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-sage">
                  Archived
                </span>
              )}
              <span className="text-[11px] text-sage/60">
                Started {formatDay(drawerSession.messages[0]?.created_at)}
              </span>
            </div>

            <div className="space-y-3">
              {drawerSession.messages.map((msg, i) => {
                const fromVisitor = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3), ease: EASE }}
                    className={`flex ${fromVisitor ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        fromVisitor
                          ? 'rounded-tl-md border border-white/10 bg-white/[0.05] text-[#F2EDDF]'
                          : 'rounded-tr-md bg-citrus/15 text-[#F5EFE2] ring-1 ring-inset ring-citrus/25'
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                      <p className="mt-1 text-[10px] text-sage/60">
                        {fromVisitor ? 'Visitor' : 'Assistant'} · {formatClock(msg.created_at)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </RecordDrawer>
    </AdminShell>
  );
}
