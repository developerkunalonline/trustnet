import { NewsScenario, EmailScenario, RiskLevel } from './types';

export const MOCK_NEWS_SCENARIOS: NewsScenario[] = [
  {
    headline: "Scientists Discover Water on Mars Surface",
    content: "NASA rover confirms liquid water lakes beneath the southern polar ice cap.",
    source: "SpaceNews Daily",
    isFake: false,
    confidence: 98
  },
  {
    headline: "Celebrity X Admits to Being an Alien in Secret Interview",
    content: "Shocking leaked footage shows the star revealing their true extraterrestrial form.",
    source: "TruthSeeker Blog",
    isFake: true,
    confidence: 95
  }
];

export const MOCK_EMAIL_SCENARIOS: EmailScenario[] = [
  {
    subject: "Urgent: Verify Your Bank Account Now",
    sender: "support@secure-bank-verify.com",
    body: "Dear Customer, We noticed suspicious activity. Click here to verify your account immediately or it will be locked.",
    isPhishing: true,
    riskScore: 92
  },
  {
    subject: "Project Update: Q4 Goals",
    sender: "manager@company.com",
    body: "Hi Team, Please review the attached slide deck for our Q4 goals meeting on Monday.",
    isPhishing: false,
    riskScore: 12
  }
];

export const MOCK_ALERTS = [
  { id: '1', type: 'Phishing', message: 'Malicious domain detected in inbound mail', severity: RiskLevel.HIGH, timestamp: '10:42 AM' },
  { id: '2', type: 'Code', message: 'SQL Injection vulnerability found in login.ts', severity: RiskLevel.CRITICAL, timestamp: '10:38 AM' },
  { id: '3', type: 'Fraud', message: 'Unusual transaction volume from IP 192.168.x.x', severity: RiskLevel.MEDIUM, timestamp: '10:15 AM' },
  { id: '4', type: 'News', message: 'Disinformation spike detected in region US-East', severity: RiskLevel.MEDIUM, timestamp: '09:55 AM' },
];

export const CODE_SNIPPET_BAD = `function login(user, pass) {
  // TODO: Fix this insecure query
  const query = "SELECT * FROM users WHERE user='" + user + "' AND pass='" + pass + "'";
  db.execute(query);
}`;

export const CODE_SNIPPET_GOOD = `function login(user, pass) {
  // Secure implementation using prepared statements
  const query = "SELECT * FROM users WHERE user = ? AND pass = ?";
  db.execute(query, [user, pass]);
}`;
