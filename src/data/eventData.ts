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

export const ROSTER_CODENAMES: readonly string[] = [
  "Snowy Comet",
  "Cocoa Reindeer",
  "Starry Elf",
  "Candy Cane Moose",
  "Chestnut Hare",
  "Nutmeg Sparrow",
  "Jingle Panda",
  "Icicle Hedgehog",
  "Pinecone Robin",
  "Silver Pine Wolf",
  "Cinnamon Otter",
  "Gingerbread Jay",
  "Fireside Dove",
  "Winterberry Swan",
  "Peppermint Lynx",
  "Frosty Fox",
  "Cranberry Wren",
  "Bells Squirrel",
  "Holly Badger",
  "Sugarplum Seal",
  "Garland Falcon",
  "Evergreen Stag",
  "Mistletoe Finch",
  "Tinsel Owl",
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
