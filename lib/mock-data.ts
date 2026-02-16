import type {
  Campaign,
  EmailList,
  Subscriber,
  EmailAccount,
  DashboardStats,
  ChartDataPoint,
  CampaignPerformance,
} from "@/types";

export const mockLists: EmailList[] = [
  {
    id: "1",
    name: "Newsletter Subscribers",
    description: "Main newsletter list",
    subscriberCount: 12450,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Product Updates",
    description: "Product and feature announcements",
    subscriberCount: 8320,
    createdAt: "2024-02-01",
  },
  {
    id: "3",
    name: "Webinar Attendees",
    description: "Past webinar signups",
    subscriberCount: 2100,
    createdAt: "2024-03-10",
  },
];

export const mockSubscribers: Subscriber[] = [
  {
    id: "s1",
    email: "alex@example.com",
    name: "Alex Johnson",
    status: "active",
    subscribedAt: "2024-06-01",
    listId: "1",
  },
  {
    id: "s2",
    email: "sam@company.com",
    name: "Sam Lee",
    status: "active",
    subscribedAt: "2024-05-15",
    listId: "1",
  },
  {
    id: "s3",
    email: "jordan@mail.com",
    name: "Jordan Smith",
    status: "unsubscribed",
    subscribedAt: "2024-04-20",
    listId: "1",
  },
];

export const mockEmailAccounts: EmailAccount[] = [
  {
    id: "ea1",
    email: "hello@mycompany.com",
    provider: "SendGrid",
    status: "connected",
    verified: true,
    connectedAt: "2024-01-10",
  },
  {
    id: "ea2",
    email: "support@mycompany.com",
    provider: "SMTP",
    status: "pending",
    verified: false,
  },
];

export const mockCampaigns: Campaign[] = [
  {
    id: "c1",
    name: "Q1 Product Launch",
    status: "sent",
    subject: "Introducing our new product line",
    listId: "1",
    listName: "Newsletter Subscribers",
    sentAt: "2024-04-01T09:00:00Z",
    openRate: 42.5,
    clickRate: 8.2,
    bounceRate: 1.2,
    recipients: 12450,
    createdAt: "2024-03-28",
  },
  {
    id: "c2",
    name: "Weekly Digest #12",
    status: "sent",
    subject: "Your weekly roundup",
    listId: "1",
    listName: "Newsletter Subscribers",
    sentAt: "2024-04-08T08:00:00Z",
    openRate: 38.1,
    clickRate: 6.5,
    bounceRate: 0.8,
    recipients: 12450,
    createdAt: "2024-04-05",
  },
  {
    id: "c3",
    name: "Flash Sale",
    status: "scheduled",
    subject: "24h only: 30% off",
    listId: "2",
    listName: "Product Updates",
    recipients: 8320,
    openRate: 0,
    clickRate: 0,
    bounceRate: 0,
    createdAt: "2024-04-10",
  },
  {
    id: "c4",
    name: "Draft Campaign",
    status: "draft",
    subject: "Untitled",
    listId: "1",
    listName: "Newsletter Subscribers",
    recipients: 0,
    openRate: 0,
    clickRate: 0,
    bounceRate: 0,
    createdAt: "2024-04-12",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalSubscribers: 22870,
  totalCampaigns: 24,
  avgOpenRate: 39.2,
  avgClickRate: 7.1,
};

export const mockOpenRateData: ChartDataPoint[] = [
  { date: "Apr 1", value: 42 },
  { date: "Apr 8", value: 38 },
  { date: "Apr 15", value: 41 },
  { date: "Apr 22", value: 36 },
  { date: "Apr 29", value: 44 },
];

export const mockClickRateData: ChartDataPoint[] = [
  { date: "Apr 1", value: 8.2 },
  { date: "Apr 8", value: 6.5 },
  { date: "Apr 15", value: 7.8 },
  { date: "Apr 22", value: 5.9 },
  { date: "Apr 29", value: 9.1 },
];

export const mockPerformanceTable: CampaignPerformance[] = [
  {
    campaignId: "c1",
    campaignName: "Q1 Product Launch",
    sentAt: "2024-04-01",
    opens: 5288,
    clicks: 1021,
    bounces: 149,
    recipients: 12450,
    openRate: 42.5,
    clickRate: 8.2,
    bounceRate: 1.2,
  },
  {
    campaignId: "c2",
    campaignName: "Weekly Digest #12",
    sentAt: "2024-04-08",
    opens: 4743,
    clicks: 809,
    bounces: 100,
    recipients: 12450,
    openRate: 38.1,
    clickRate: 6.5,
    bounceRate: 0.8,
  },
];
