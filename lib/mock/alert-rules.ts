// the same three conditions the backend checks after every event
export type AlertCondition = "new_issue" | "regression" | "event_threshold";

export type AlertRule = {
  id: string;
  project: string;
  name: string;
  condition: AlertCondition;
  // only for event_threshold: this many events in this many minutes
  threshold: number | null;
  windowMinutes: number | null;
  // null means any environment
  environment: string | null;
  emailTo: string[];
  webhookUrl: string | null;
  // at most one alert for each issue in this many minutes
  throttleMinutes: number;
  isActive: boolean;
};

export const ALERT_RULES: AlertRule[] = [
  {
    id: "a1",
    project: "web-storefront",
    name: "New in production",
    condition: "new_issue",
    threshold: null,
    windowMinutes: null,
    environment: "production",
    emailTo: ["sara@acme.io", "tom@acme.io"],
    webhookUrl: null,
    throttleMinutes: 60,
    isActive: true,
  },
  {
    id: "a2",
    project: "web-storefront",
    name: "The same error again and again",
    condition: "event_threshold",
    threshold: 100,
    windowMinutes: 5,
    environment: null,
    emailTo: ["dev@acme.io"],
    webhookUrl: "https://hooks.acme.io/obsly",
    throttleMinutes: 360,
    isActive: true,
  },
  {
    id: "a3",
    project: "checkout-api",
    name: "A fix did not hold",
    condition: "regression",
    threshold: null,
    windowMinutes: null,
    environment: "production",
    emailTo: ["dev@acme.io"],
    webhookUrl: "https://hooks.acme.io/obsly",
    throttleMinutes: 1440,
    isActive: true,
  },
  {
    id: "a4",
    project: "mobile-ios",
    name: "New in staging",
    condition: "new_issue",
    threshold: null,
    windowMinutes: null,
    environment: "staging",
    emailTo: [],
    webhookUrl: null,
    throttleMinutes: 60,
    isActive: false,
  },
];
