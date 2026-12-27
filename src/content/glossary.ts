export type Picture =
  | "network" | "address" | "router" | "log" | "key" | "hook" | "robot" | "scale" | "blocks"
  | "bug" | "chart" | "clue" | "paper" | "health" | "heart" | "coin";

export type Word = {
  term: string;
  /** Every spelling that should offer this explanation. */
  match: string[];
  plain: string;
  example: string;
  picture: Picture;
  link: string;
};

const wiki = (page: string, host = "simple") => `https://${host}.wikipedia.org/wiki/${page}`;

const word = (term: string, match: string[], plain: string, example: string, picture: Picture, link: string): Word => ({
  term, match, plain, example, picture, link,
});

export const glossary: Word[] = [
  word("Network", ["network"], "Devices joined together so they can share information.", "The phones and laptops on your home Wi-Fi.", "network", wiki("Computer_network")),
  word("IP address", ["IP address", "IP addresses"], "A number that tells a network which device is which.", "Like a house number, so post reaches the right home.", "address", wiki("IP_address")),
  word("Router", ["router"], "The box that connects your devices to each other and to the internet.", "The Wi-Fi box at home.", "router", wiki("Router")),
  word("Log", ["log"], "A diary a computer keeps of what happened and when.", "A school gate register of who came in.", "log", wiki("Log_file")),
  word("Password", ["password", "passphrase"], "A secret that proves it is really you.", "A key that only you should hold.", "key", wiki("Password")),
  word("Scam message", ["scam", "phishing"], "A trick message that tries to steal your password or money.", "A text saying you won a prize you never entered.", "hook", wiki("Phishing")),
  word("Model", ["model"], "A program that learned a skill from many examples.", "A child learns what a cat is after seeing many cats.", "robot", wiki("Machine_learning")),
  word("Training photos", ["training photos", "variety in training"], "The examples a program learns from.", "The practice questions you study before an exam.", "robot", wiki("Test_data")),
  word("Fair test", ["fair test"], "A check that uses new examples, not the ones already practised.", "An exam with new questions shows if you understood or only memorised.", "scale", wiki("Scientific_control", "en")),
  word("Bias", ["bias", "biased"], "Being unfair to some because of what was, or was not, learned.", "A robot shown only white cats may miss black cats.", "scale", wiki("Algorithmic_bias", "en")),
  word("Command", ["command", "commands"], "One instruction that a computer follows exactly.", "Saying 'turn left' to someone with closed eyes.", "blocks", wiki("Algorithm")),
  word("Bug", ["bug"], "A mistake in a program that makes it do the wrong thing.", "A recipe that says salt where it meant sugar.", "bug", wiki("Software_bug")),
  word("Average", ["average"], "Add everything up, then divide by how many there are.", "Marks 2, 4 and 6 have an average of 4.", "chart", wiki("Average")),
  word("Middle value", ["middle value", "median"], "Line numbers up from small to big and take the one in the middle.", "In 2, 3, 98 the middle value is 3.", "chart", wiki("Median")),
  word("Cause", ["cause", "causes"], "One thing making another thing happen.", "Rain causes wet roads. Wet roads do not cause rain.", "chart", wiki("Correlation")),
  word("Evidence", ["evidence"], "Facts or objects that help show what really happened.", "A dated receipt showing where you were.", "clue", wiki("Evidence")),
  word("Witness", ["witness"], "A person who saw or heard what happened.", "A shopkeeper who saw who took the bicycle.", "clue", wiki("Witness")),
  word("Contract", ["contract"], "A promise two sides agree on, which the law can enforce.", "An agreement to rent a house.", "paper", wiki("Contract")),
  word("Symptom", ["symptom", "symptoms"], "Something a sick person notices in their body.", "A cough, a fever or a headache.", "health", wiki("Symptom")),
  word("Diagnosis", ["diagnosis"], "A doctor's best explanation of what is causing the problem.", "Deciding a cough is from a cold, not from dust.", "health", wiki("Medical_diagnosis")),
  word("Empathy", ["empathy"], "Trying to understand how another person feels.", "Saying 'that sounds hard' before giving advice.", "heart", wiki("Empathy")),
  word("Private (confidential)", ["confidential", "confidentiality"], "Kept private, and shared only when someone's safety needs it.", "A counsellor does not tell your classmates what you said.", "key", wiki("Confidentiality", "en")),
  word("Budget", ["budget"], "A plan for how much money to spend on what.", "Splitting pocket money between snacks and savings.", "coin", wiki("Budget")),
  word("Profit", ["profit"], "The money left after you pay what it cost.", "Buy for 30, sell for 50: the profit is 20.", "coin", wiki("Profit")),
  word("Load", ["load"], "The weight something has to carry.", "The books are the load on a shelf.", "scale", wiki("Structural_load")),
  word("Source", ["source", "sources"], "Where a piece of information comes from.", "The school office is the source for holiday dates.", "paper", wiki("Primary_source")),
  word("Operating theatre", ["operating theatre"], "A very clean hospital room where surgeons operate.", "Everyone inside wears masks and gloves.", "health", wiki("Operating_theater")),
];

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The hard words that appear in `text`, in glossary order. */
export function wordsIn(text: string): Word[] {
  return glossary.filter((entry) => entry.match.some((m) => new RegExp(`\\b${escape(m)}\\b`, "i").test(text)));
}
