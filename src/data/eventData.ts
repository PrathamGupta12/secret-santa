export interface SantaMatchProfile {
  codename: string;
  clues: string[];
  vibeNote: string;
}

export interface AssignedGifteeMatch {
  codename: string;
  name: string;
  className: string;
  clues: string[];
  bioHint: string;
  cluesLocked: boolean;
}

export interface DrawStats {
  total: number;
  drawn: number;
  remaining: number;
}

export interface VerifiedSantaSession {
  regNo: string;
  fullName: string;
  firstName: string;
  className: string;
  myCodename: string;
  clueTags: string[];
  bioHint: string;
  cluesLocked: boolean;
  hasDrawn: boolean;
  hasRevealed: boolean;
  giftStatus: GiftStatus;
  assignedGiftee: AssignedGifteeMatch;
  mySantaMessages: ChatMessage[];
  myGifteeMessages: ChatMessage[];
  drawStats: DrawStats;
}

export const VERIFICATION_ERROR_MESSAGE =
  "Student details not found in the Eulim Secret Santa roster. Please check your First Name and Registration No.";

export interface SecretSantaRule {
  number: string;
  title: string;
  description: string;
  iconName: "EyeOff" | "Sparkles" | "Gift" | "MessageCircleHeart";
}

export interface ChatMessage {
  id: string;
  sender: "me" | "them";
  text: string;
  timestamp: string;
}

export type GiftStatus = "Picking Idea" | "Wrapped" | "Ready to Gift";

export interface SecretSantaRegistration {
  fullName: string;
  campusEmail: string;
  clueTags: string[];
  participantCode: string;
  myCodename: string;
  assignedGiftee: SantaMatchProfile;
}

export const SAMPLE_MATCHES: SantaMatchProfile[] = [
  {
    codename: "Starry Elf",
    clues: ["Fairy Lights", "Hot Cocoa", "Novels"],
    vibeNote: "Loves warm cozy vibes and thoughtful handwritten notes!",
  },
  {
    codename: "Jingle Panda",
    clues: ["Soft Toys", "Chocolates", "Keychains"],
    vibeNote: "Always happy with cute desk buddies and sweet treats.",
  },
  {
    codename: "Frosty Fox",
    clues: ["Diaries & Pens", "Coffee", "Cozy Socks"],
    vibeNote: "Enjoys journaling, winter mornings, and warm drinks.",
  },
  {
    codename: "Santa's Chai Buddy",
    clues: ["Mugs", "Scented Candles", "Surprise Me"],
    vibeNote: "Big fan of warm festive scents and fun surprises!",
  },
  {
    codename: "Cocoa Reindeer",
    clues: ["Cookies", "Desk Plants", "Stickers"],
    vibeNote: "Loves little green plants and anything Christmas themed.",
  },
  {
    codename: "Snowy Comet",
    clues: ["Mystery Gift", "Gadgets", "Chocolates"],
    vibeNote: "Loves riddles and unwrapping unexpected little trinkets!",
  },
];

export const SUGGESTED_CLUE_TAGS: string[] = [
  "Coffee & Cocoa",
  "Chocolates",
  "Soft Toys",
  "Diaries & Pens",
  "Keychains",
  "Desk Plants",
  "Scented Candles",
  "Cozy Socks",
  "Fairy Lights",
  "Novels & Books",
  "Mugs",
  "Surprise Me",
];

export const SANTA_RULES: SecretSantaRule[] = [
  {
    number: "01",
    title: "Keep Your Identity Secret",
    description:
      "Never sign your real name in chat or on the gift wrap. Use your Santa codename and let the mystery build!",
    iconName: "EyeOff",
  },
  {
    number: "02",
    title: "Drop Playful Clues",
    description:
      "Share 3 honest clue tags when you join and chat warmly so your Secret Santa can pick something you'll truly enjoy.",
    iconName: "Sparkles",
  },
  {
    number: "03",
    title: "Wrap with Christmas Cheer",
    description:
      "Use festive or simple kraft paper wrapping, add a cute ribbon, and label only your recipient's codename on top.",
    iconName: "Gift",
  },
  {
    number: "04",
    title: "Keep Chat Kind & Festive",
    description:
      "Use the anonymous Santa Chat to tease riddles, check allergies or preferences, and spread holiday joy!",
    iconName: "MessageCircleHeart",
  },
];

export const INITIAL_MY_SANTA_CHAT: ChatMessage[] = [
  {
    id: "santa-1",
    sender: "them",
    text: "Ho ho ho! I'm your Secret Santa this year 🎅 Checking in — are you more of a sweet-treats person or cozy-desk-stuff person?",
    timestamp: "Just now",
  },
];

export const INITIAL_MY_GIFTEE_CHAT: ChatMessage[] = [
  {
    id: "giftee-1",
    sender: "them",
    text: "Hey Secret Santa!! Excited to guess who you are 👀 Drop me a tiny clue if you want!",
    timestamp: "Just now",
  },
];

export const SANTA_QUICK_PROMPTS: string[] = [
  "Any tiny hint who you are? 👀",
  "I love warm Christmas surprises!",
  "No allergies here — surprise me!",
  "Thank you in advance, Santa! 🎄",
];

export const GIFTEE_QUICK_PROMPTS: string[] = [
  "Ho ho ho! Thinking of something cozy for you 🎁",
  "Do you have any snack allergies?",
  "Your gift is going to match your clues!",
  "Guess who I am — clue coming soon ✨",
];

export const SANTA_AUTO_REPLIES: string[] = [
  "Hehe, no spoilers yet! Let's just say I know you from around campus 😉",
  "Noted! Already hunting for something super festive that fits your clues 🎄",
  "Ho ho ho! That helps a lot — get ready for a cozy Christmas unwrap ✨",
  "You'll never guess who I am until the big reveal! Keep smiling 🎅",
];

export const GIFTEE_AUTO_REPLIES: string[] = [
  "Omg thank you Secret Santa!! Now I'm even more curious 👀",
  "No allergies at all — I love surprises! 🎁",
  "Wait was that a hint?! Haha can't wait for the reveal!! 🎄",
  "Aww that's so sweet of you, Santa! Merry Christmas in advance ✨",
];
