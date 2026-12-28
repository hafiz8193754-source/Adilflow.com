export type ToolCategory = "web" | "apps";

export type RecommendedTool = {
  name: string;
  category: ToolCategory;
  description: string;
  href?: string;
  platform?: string;
};

export const webTools: RecommendedTool[] = [
  { name: "Carrd", category: "web", href: "https://carrd.co", description: "One-page website builder (solo maker)" },
  { name: "ShipFast", category: "web", href: "https://shipfa.st", description: "Next.js SaaS boilerplate (Marc Lou)" },
  { name: "Plausible", category: "web", href: "https://plausible.io", description: "Privacy-friendly analytics" },
  { name: "Voicy", category: "web", href: "https://usevoicy.com", description: "AI voice-to-text dictation" },
  { name: "TypingMind", category: "web", href: "https://www.typingmind.com", description: "ChatGPT interface (Tony Dinh)" },
  { name: "DataFast", category: "web", href: "https://datafa.st", description: "Revenue analytics for makers" },
  { name: "Nomads.com", category: "web", href: "https://nomads.com", description: "Digital nomad city data (Pieter Levels)" },
  { name: "Remote OK", category: "web", href: "https://remoteok.com", description: "Remote job board" },
  { name: "Ghost", category: "web", href: "https://ghost.org", description: "Open-source publishing platform" },
  { name: "Buttondown", category: "web", href: "https://buttondown.com", description: "Simple newsletter tool" },
  { name: "draw.io", category: "web", href: "https://app.diagrams.net", description: "Free diagram tool" },
  { name: "Element", category: "web", href: "https://element.io", description: "Secure messaging (Matrix)" },
  { name: "IndieMakerList", category: "web", href: "https://indiemakerlist.com", description: "Directory of indie makers" },
  { name: "Awesome Indie", category: "web", href: "https://awesomeindie.com", description: "Indie products discovery" },
  { name: "Hacking with Swift", category: "web", href: "https://www.hackingwithswift.com", description: "Free Swift/SwiftUI learning (Paul Hudson, UK)" },
  { name: "PropertyData", category: "web", href: "https://propertydata.co.uk", description: "UK property analytics SaaS" },
  { name: "Postiz", category: "web", href: "https://postiz.com", description: "Open-source social media scheduler" },
  { name: "Alertly", category: "web", href: "https://alertly.io", description: "Uptime monitoring (UK maker)" },
  { name: "Hovercode", category: "web", href: "https://hovercode.com", description: "QR code generator" },
  { name: "Sizzy", category: "web", href: "https://sizzy.co", description: "Browser for developers" },
];

export const appTools: RecommendedTool[] = [
  { name: "Voicy", category: "apps", platform: "App Store / Play Store", description: "AI dictation app" },
  { name: "Alfred", category: "apps", href: "https://www.alfredapp.com", description: "Mac productivity launcher (UK makers)" },
  { name: "Structured", category: "apps", platform: "App Store", description: "Day planner app" },
  { name: "Haven", category: "apps", platform: "App Store", description: "HomeKit pairing codes" },
  { name: "Scrappy", category: "apps", platform: "App Store", description: "All-in-one capture app" },
  { name: "Capture", category: "apps", platform: "App Store", description: "Inbox for notes/links" },
  { name: "Journeybot", category: "apps", platform: "App Store", description: "Travel packing list" },
  { name: "Fortissimo", category: "apps", platform: "App Store", description: "Offline music player" },
  { name: "Hibi", category: "apps", platform: "App Store", description: "Japanese-style daily planner" },
  { name: "BasicClips", category: "apps", platform: "App Store / Mac", description: "Smart bookmark app" },
  { name: "TinyLittleOffice", category: "apps", platform: "Web + App", description: "Document in URL (no account)" },
  { name: "Keymeow", category: "apps", platform: "App Store", description: "Mechanical keyboard sounds" },
  { name: "Country Days Tracker", category: "apps", platform: "App Store", description: "Visa/tax day counter" },
  { name: "Moshi", category: "apps", platform: "App Store", description: "Phone terminal for coding agents" },
  { name: "Plastic", category: "apps", platform: "App Store", description: "Discogs record collection" },
  { name: "Nowdex", category: "apps", platform: "App Store", description: "AI usage limits tracker" },
  { name: "Screeny", category: "apps", platform: "App Store", description: "Device mockups" },
  { name: "Hacking with Swift (related apps)", category: "apps", platform: "App Store", description: "Learning apps by Paul Hudson (UK)" },
  { name: "PuTTY", category: "apps", href: "https://www.putty.org", description: "Free SSH client (desktop)" },
  { name: "Last.fm", category: "apps", href: "https://www.last.fm", platform: "Web + Apps", description: "Music scrobbling (long-running indie)" },
];

export const recommendedTools = [...webTools, ...appTools];
