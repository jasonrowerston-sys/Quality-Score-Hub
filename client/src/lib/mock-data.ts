
import { 
  ShieldAlert, 
  ShieldCheck, 
  Globe, 
  Smartphone, 
  Mail, 
  FileWarning, 
  Activity, 
  Search,
  Server,
  Lock
} from "lucide-react";

export const stats = [
  {
    title: "Total Scans",
    value: "14,230",
    change: "+12%",
    icon: Activity,
    color: "text-blue-500",
  },
  {
    title: "High Risk Detected",
    value: "1,245",
    change: "+4.5%",
    icon: ShieldAlert,
    color: "text-red-500",
  },
  {
    title: "Proxies Blocked",
    value: "892",
    change: "+18%",
    icon: Server,
    color: "text-purple-500",
  },
  {
    title: "Avg Fraud Score",
    value: "12.4",
    change: "-2.1%",
    icon: ShieldCheck,
    color: "text-green-500",
  }
];

export const trafficData = [
  { time: "00:00", valid: 400, malicious: 240 },
  { time: "04:00", valid: 300, malicious: 139 },
  { time: "08:00", valid: 200, malicious: 580 },
  { time: "12:00", valid: 278, malicious: 390 },
  { time: "16:00", valid: 189, malicious: 480 },
  { time: "20:00", valid: 239, malicious: 380 },
  { time: "24:00", valid: 349, malicious: 430 },
];

export const recentScans = [
  {
    id: "SCN-10234",
    type: "IP Proxy",
    target: "192.168.1.45",
    score: 85,
    status: "High Risk",
    time: "2 mins ago",
  },
  {
    id: "SCN-10233",
    type: "Email Verify",
    target: "j.doe@temp-mail.org",
    score: 92,
    status: "Disposable",
    time: "5 mins ago",
  },
  {
    id: "SCN-10232",
    type: "URL Scan",
    target: "http://secure-login.xy",
    score: 99,
    status: "Phishing",
    time: "12 mins ago",
  },
  {
    id: "SCN-10231",
    type: "Device Print",
    target: "iOS 16.2 / iPhone 13",
    score: 12,
    status: "Clean",
    time: "25 mins ago",
  },
  {
    id: "SCN-10230",
    type: "IP Proxy",
    target: "45.32.11.2",
    score: 45,
    status: "VPN",
    time: "32 mins ago",
  },
];

export const proxyMockResult = {
  ip: "185.23.12.1",
  fraud_score: 88,
  country_code: "RU",
  region: "Moscow",
  city: "Moscow",
  ISP: "Example ISP Network",
  ASN: 12345,
  organization: "VPN Service Ltd",
  is_crawler: false,
  timezone: "Europe/Moscow",
  mobile: false,
  host: "vpn-node-1.example.com",
  proxy: true,
  vpn: true,
  tor: false,
  active_vpn: true,
  active_tor: false,
  recent_abuse: true,
  bot_status: true,
  connection_type: "Datacenter"
};

export const emailMockResult = {
  valid: true,
  disposable: true,
  smtp_score: 1,
  overall_score: 3,
  first_name: "John",
  domain_age: {
    human: "2 weeks",
    timestamp: 1672531200,
    iso: "2023-01-01T00:00:00+00:00"
  },
  sanitized_email: "test@example.com",
  deliverability: "low",
  spam_trap_score: "high",
  catch_all: false,
  leaked: true
};

export const urlMockResult = {
  unsafe: true,
  domain: "suspicious-bank-login.com",
  ip_address: "103.21.44.1",
  country_code: "CN",
  language_code: "zh",
  server: "Nginx",
  content_type: "text/html",
  risk_score: 95,
  status_code: 200,
  page_size: 14502,
  category: "Phishing",
  phishing: true,
  malware: false,
  spamming: false,
  adult: false,
  dns_valid: true,
  parking: false
};
