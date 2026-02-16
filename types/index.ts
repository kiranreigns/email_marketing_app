// Campaign & analytics
export interface Campaign {
  id: string;
  name: string;
  status: "draft" | "scheduled" | "sending" | "sent";
  subject: string;
  listId: string;
  listName: string;
  sentAt?: string;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  recipients: number;
  createdAt: string;
}

export interface CampaignPerformance {
  campaignId: string;
  campaignName: string;
  sentAt: string;
  opens: number;
  clicks: number;
  bounces: number;
  recipients: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
}

// Lists & subscribers
export interface EmailList {
  id: string;
  name: string;
  description: string;
  subscriberCount: number;
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  status: "active" | "unsubscribed" | "bounced";
  subscribedAt: string;
  listId: string;
}

// Email accounts
export interface EmailAccount {
  id: string;
  email: string;
  provider: string;
  status: "connected" | "pending" | "error";
  verified: boolean;
  connectedAt?: string;
}

// Dashboard
export interface DashboardStats {
  totalSubscribers: number;
  totalCampaigns: number;
  avgOpenRate: number;
  avgClickRate: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

// Auth (mock)
export interface User {
  id: string;
  email: string;
  name: string;
}
