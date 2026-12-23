// how the events of each issue split, in percent
export const DIMENSIONS = ["Browser", "Device", "Region", "Page"] as const;

export type Dimension = (typeof DIMENSIONS)[number];

export const SHARES: Record<Dimension, Record<string, Record<string, number>>> = {
  Browser: {
    "OBS-4821": { Safari: 58, Chrome: 31, Firefox: 7, Edge: 4 },
    "OBS-4815": { Chrome: 61, Safari: 24, Edge: 9, Firefox: 6 },
    "OBS-4790": { Chrome: 55, Safari: 30, Firefox: 9, Edge: 6 },
    "OBS-4772": { Chrome: 88, Firefox: 12 },
    "OBS-4760": { Firefox: 72, Safari: 18, Chrome: 10 },
    "OBS-4711": { Safari: 64, Chrome: 36 },
  },
  Device: {
    "OBS-4821": { Phone: 67, Desktop: 26, Tablet: 7 },
    "OBS-4815": { Desktop: 54, Phone: 41, Tablet: 5 },
    "OBS-4790": { Desktop: 59, Phone: 37, Tablet: 4 },
    "OBS-4772": { Desktop: 100 },
    "OBS-4760": { Desktop: 81, Phone: 16, Tablet: 3 },
    "OBS-4711": { Desktop: 70, Phone: 30 },
  },
  Region: {
    "OBS-4821": { "us-east": 52, "eu-west": 33, "ap-south": 15 },
    "OBS-4815": { "us-east": 57, "eu-west": 25, "ap-south": 18 },
    "OBS-4790": { "eu-west": 62, "us-east": 30, "ap-south": 8 },
    "OBS-4772": { "us-east": 100 },
    "OBS-4760": { "eu-west": 68, "us-east": 24, "ap-south": 8 },
    "OBS-4711": { "us-east": 74, "eu-west": 26 },
  },
  Page: {
    "OBS-4821": { "/checkout": 78, "/cart": 22 },
    "OBS-4815": { "/checkout": 100 },
    "OBS-4790": { "/orders": 71, "/checkout/success": 29 },
    "OBS-4772": { "/admin": 100 },
    "OBS-4760": { "/products/:slug": 64, "/": 36 },
    "OBS-4711": { "/cart": 100 },
  },
};
