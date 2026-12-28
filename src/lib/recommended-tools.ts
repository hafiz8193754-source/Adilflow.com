export type ToolCategory = "web" | "apps";

export type RecommendedTool = {
  name: string;
  category: ToolCategory;
  description: string;
  href?: string;
  platform?: string;
  image: string;
};

export const webTools: RecommendedTool[] = [
  { name: "Carrd", category: "web", href: "https://carrd.co", description: "One-page website builder (solo maker)" , image: "/images/recommended-tools/carrd.webp" },
  { name: "ShipFast", category: "web", href: "https://shipfa.st", description: "Next.js SaaS boilerplate (Marc Lou)" , image: "/images/recommended-tools/shipfast.webp" },
  { name: "Plausible", category: "web", href: "https://plausible.io", description: "Privacy-friendly analytics" , image: "/images/recommended-tools/plausible.webp" },
  { name: "Voicy", category: "web", href: "https://usevoicy.com", description: "AI voice-to-text dictation", image: "/images/recommended-tools/voicy-web.webp" },
  { name: "TypingMind", category: "web", href: "https://www.typingmind.com", description: "ChatGPT interface (Tony Dinh)" , image: "/images/recommended-tools/typingmind.webp" },
  { name: "DataFast", category: "web", href: "https://datafa.st", description: "Revenue analytics for makers" , image: "/images/recommended-tools/datafast.webp" },
  { name: "Nomads.com", category: "web", href: "https://nomads.com", description: "Digital nomad city data (Pieter Levels)" , image: "/images/recommended-tools/nomads.webp" },
  { name: "Remote OK", category: "web", href: "https://remoteok.com", description: "Remote job board" , image: "/images/recommended-tools/remote-ok.webp" },
  { name: "Ghost", category: "web", href: "https://ghost.org", description: "Open-source publishing platform" , image: "/images/recommended-tools/ghost.webp" },
  { name: "Buttondown", category: "web", href: "https://buttondown.com", description: "Simple newsletter tool" , image: "/images/recommended-tools/buttondown.webp" },
  { name: "draw.io", category: "web", href: "https://app.diagrams.net", description: "Free diagram tool" , image: "/images/recommended-tools/drawio.webp" },
  { name: "Element", category: "web", href: "https://element.io", description: "Secure messaging (Matrix)" , image: "/images/recommended-tools/element.webp" },
  { name: "IndieMakerList", category: "web", href: "https://indiemakerlist.com", description: "Directory of indie makers" , image: "/images/recommended-tools/indiemakerlist.webp" },
  { name: "Awesome Indie", category: "web", href: "https://awesomeindie.com", description: "Indie products discovery" , image: "/images/recommended-tools/awesome-indie.webp" },
  { name: "Hacking with Swift", category: "web", href: "https://www.hackingwithswift.com", description: "Free Swift/SwiftUI learning (Paul Hudson, UK)" , image: "/images/recommended-tools/hacking-with-swift.webp" },
  { name: "PropertyData", category: "web", href: "https://propertydata.co.uk", description: "UK property analytics SaaS" , image: "/images/recommended-tools/propertydata.webp" },
  { name: "Postiz", category: "web", href: "https://postiz.com", description: "Open-source social media scheduler" , image: "/images/recommended-tools/postiz.webp" },
  { name: "Alertly", category: "web", href: "https://alertly.io", description: "Uptime monitoring (UK maker)" , image: "/images/recommended-tools/alertly.webp" },
  { name: "Hovercode", category: "web", href: "https://hovercode.com", description: "QR code generator" , image: "/images/recommended-tools/hovercode.webp" },
  { name: "Sizzy", category: "web", href: "https://sizzy.co", description: "Browser for developers" , image: "/images/recommended-tools/sizzy.webp" },
];

export const appTools: RecommendedTool[] = [
  { name: "Voicy", category: "apps", platform: "App Store / Play Store", description: "AI dictation app", image: "/images/recommended-tools/voicy-app.webp" },
  { name: "Alfred", category: "apps", href: "https://www.alfredapp.com", description: "Mac productivity launcher (UK makers)" , image: "/images/recommended-tools/alfred.webp" },
  { name: "Structured", category: "apps", platform: "App Store", description: "Day planner app" , image: "/images/recommended-tools/structured.webp" },
  { name: "Haven", category: "apps", platform: "App Store", description: "HomeKit pairing codes" , image: "/images/recommended-tools/haven.webp" },
  { name: "Scrappy", category: "apps", platform: "App Store", description: "All-in-one capture app" , image: "/images/recommended-tools/scrappy.webp" },
  { name: "Capture", category: "apps", platform: "App Store", description: "Inbox for notes/links" , image: "/images/recommended-tools/capture.webp" },
  { name: "Journeybot", category: "apps", platform: "App Store", description: "Travel packing list" , image: "/images/recommended-tools/journeybot.webp" },
  { name: "Fortissimo", category: "apps", platform: "App Store", description: "Offline music player" , image: "/images/recommended-tools/fortissimo.webp" },
  { name: "Hibi", category: "apps", platform: "App Store", description: "Japanese-style daily planner" , image: "/images/recommended-tools/hibi.webp" },
  { name: "BasicClips", category: "apps", platform: "App Store / Mac", description: "Smart bookmark app" , image: "/images/recommended-tools/basicclips.webp" },
  { name: "TinyLittleOffice", category: "apps", platform: "Web + App", description: "Document in URL (no account)" , image: "/images/recommended-tools/tinylittleoffice.webp" },
  { name: "Keymeow", category: "apps", platform: "App Store", description: "Mechanical keyboard sounds" , image: "/images/recommended-tools/keymeow.webp" },
  { name: "Country Days Tracker", category: "apps", platform: "App Store", description: "Visa/tax day counter" , image: "/images/recommended-tools/country-days.webp" },
  { name: "Moshi", category: "apps", platform: "App Store", description: "Phone terminal for coding agents" , image: "/images/recommended-tools/moshi.webp" },
  { name: "Plastic", category: "apps", platform: "App Store", description: "Discogs record collection" , image: "/images/recommended-tools/plastic.webp" },
  { name: "Nowdex", category: "apps", platform: "App Store", description: "AI usage limits tracker" , image: "/images/recommended-tools/nowdex.webp" },
  { name: "Screeny", category: "apps", platform: "App Store", description: "Device mockups" , image: "/images/recommended-tools/screeny.webp" },
  { name: "Hacking with Swift (related apps)", category: "apps", platform: "App Store", description: "Learning apps by Paul Hudson (UK)" , image: "/images/recommended-tools/hws-apps.webp" },
  { name: "PuTTY", category: "apps", href: "https://www.putty.org", description: "Free SSH client (desktop)" , image: "/images/recommended-tools/putty.webp" },
  { name: "Last.fm", category: "apps", href: "https://www.last.fm", platform: "Web + Apps", description: "Music scrobbling (long-running indie)" , image: "/images/recommended-tools/lastfm.webp" },
];

export const recommendedTools = [...webTools, ...appTools];
