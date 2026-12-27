import type { SubField } from "../lib/schema";
import type { Tag } from "../lib/tags";

// Drafted content. Set `verified: true` only after someone working in the field has checked it.

const words = (value: string) => value.split("|");

type Entry = {
  slug: string;
  name: string;
  summary: string;
  /** Each list is one string, items separated by `|`. */
  day: string;
  skills: string;
  likeIf: string;
  hard: string;
  /** Title first, then the steps. */
  task: string;
  /** Intermediate group, degree, and what comes after. */
  path: [group: string, degree: string, after: string];
  onet: [code: string, label: string];
  tags: [Tag, Tag, Tag, Tag];
};

const build = ({ path: [group, degree, after], onet: [code, label], task, hard, day, skills, likeIf, ...rest }: Entry): SubField => {
  const [title, ...steps] = words(task);
  return {
    ...rest,
    day: words(day),
    skills: words(skills),
    likeIf: words(likeIf),
    hardParts: words(hard),
    studyPath: [
      { stage: "Classes 9-10", detail: "Build strong basics in English, maths and the subjects closest to this path." },
      { stage: "Classes 11-12", detail: group },
      { stage: "University", detail: degree },
      { stage: "After the degree", detail: after },
    ],
    tryTask: { title, steps },
    sources: [{ label: `O*NET: ${label}`, url: `https://www.onetonline.org/link/summary/${code}` }],
    updatedOn: "2026-12-27",
    verified: false,
  };
};

const preMedical = "FSc Pre-Medical or an accepted equivalent. Check each university.";
const anyGroup = "Most intermediate groups are accepted. Check each university.";

export const moreHealth: SubField[] = [
  build({
    slug: "speech-language-therapy",
    name: "Speech and Language Therapy",
    summary: "Help people who find it hard to speak, understand or swallow.",
    day: "Check how a child says sounds.|Play speech games.|Guide someone relearning words after a stroke.|Coach families to practise at home.",
    skills: "Patient listening|Clear speaking|Observation|Encouraging people",
    likeIf: "You enjoy helping someone improve step by step.|You notice how people pronounce words.|You are good with children and elders.",
    hard: "Progress can be slow.|Families may expect quick results.|Detailed notes are needed.",
    task: "Sound detective|Say 'sa', 'sha' and 'ta' slowly.|Notice where your tongue goes each time.|Explain one of them to a younger person.",
    path: [preMedical, "BS in Speech and Language Therapy or an allied health degree. Confirm the current length and recognition.", "Supervised practice in a hospital, clinic or school."],
    onet: ["29-1127.00", "speech-language pathologists"],
    tags: ["helping", "listening", "children", "speaking"],
  }),
  build({
    slug: "pharmacy",
    name: "Pharmacy and Pharmacology",
    summary: "Know how medicines work and help people use them safely.",
    day: "Check prescriptions for mistakes.|Explain how to take a medicine.|Look for medicines that clash.|Test or research drugs.",
    skills: "Chemistry|Attention to detail|Explaining clearly|Record keeping",
    likeIf: "You like chemistry.|You double-check things.|You want to work in health without surgery.",
    hard: "A small mistake can harm someone.|A lot to memorise.|Long hours on your feet in some jobs.",
    task: "Label reader|Pick a medicine box at home, with an adult.|Find the name, strength and expiry date.|Write why each one matters. Do not take any medicine.",
    path: [preMedical, "Pharm-D, usually five years. Check that the Pharmacy Council of Pakistan recognises it.", "Register, then work in hospitals, industry, community pharmacy or research."],
    onet: ["29-1051.00", "pharmacists"],
    tags: ["science", "helping", "investigating", "explaining"],
  }),
  build({
    slug: "occupational-therapy",
    name: "Occupational Therapy",
    summary: "Help people do daily activities again, like dressing, writing and playing.",
    day: "See what a person finds hard.|Practise hand and movement skills.|Suggest tools that make tasks easier.|Adjust a home or classroom.",
    skills: "Creative problem solving|Patience|Observation|Teamwork",
    likeIf: "You invent easier ways to do things.|You like working with your hands.|You want to help people become independent.",
    hard: "Improvement takes time.|It can be physically tiring.|Many people do not know the job yet.",
    task: "One-hand challenge|Try buttoning a shirt with one hand.|Note what made it hard.|Design a tool or trick that would help.",
    path: [preMedical, "BS in Occupational Therapy. Confirm the current length and recognition.", "Supervised practice in rehabilitation centres, hospitals or schools."],
    onet: ["29-1122.00", "occupational therapists"],
    tags: ["helping", "hands", "creating", "children"],
  }),
  build({
    slug: "nursing",
    name: "Nursing",
    summary: "Care for patients around the clock and watch for changes.",
    day: "Check temperature and blood pressure.|Give medicines as prescribed.|Comfort patients and families.|Tell doctors about changes quickly.",
    skills: "Care and empathy|Quick noticing|Calm under pressure|Teamwork",
    likeIf: "You stay calm when someone is unwell.|You like caring for people.|You are dependable.",
    hard: "Night shifts.|Physically and emotionally demanding.|Respect for the job is not always fair.",
    task: "Care check|With permission, ask a family member how they slept and ate.|Write it down with the time.|Say what you would report to a doctor.",
    path: [preMedical, "BSN, usually four years. Check that the Pakistan Nursing and Midwifery Council recognises it.", "Get a licence, then specialise, for example in critical care."],
    onet: ["29-1141.00", "registered nurses"],
    tags: ["helping", "protecting", "hands", "science"],
  }),
  build({
    slug: "radiology",
    name: "Radiology and Medical Imaging",
    summary: "Make and read pictures of the inside of the body.",
    day: "Prepare patients for scans.|Run X-ray, ultrasound or MRI machines.|Study images for signs of illness.|Follow radiation safety rules.",
    skills: "Sharp eyes for detail|Anatomy|Using machines|Reassuring patients",
    likeIf: "You like technology and biology together.|You spot small differences in pictures.|You follow safety rules carefully.",
    hard: "Missing a small sign matters.|Radiation safety is strict.|Much work is in dim rooms at screens.",
    task: "Spot the difference|Find a spot-the-difference picture.|Time how you scan it.|Describe your method for not missing anything.",
    path: [preMedical, "Two routes: a BS in Medical Imaging to operate scanners, or MBBS to become a radiologist.", "Radiologists train for several more years after MBBS."],
    onet: ["29-1224.00", "radiologists"],
    tags: ["science", "computers", "investigating", "hands"],
  }),
];

export const computing: SubField = build({
  slug: "computer-science",
  name: "Computer Science",
  summary: "Learn how computers solve problems, from algorithms to whole systems.",
  day: "Design steps that solve a problem.|Write and test programs.|Work out why something is slow.|Read about new ideas and try them.",
  skills: "Logical thinking|Maths|Programming|Patience with problems",
  likeIf: "You ask how apps work inside.|You enjoy puzzles.|You like a broad base before choosing a speciality.",
  hard: "Theory and maths can feel heavy.|Errors can take hours to find.|Technology keeps changing.",
  task: "Sorting by steps|Shuffle ten number cards.|Write exact steps to sort them.|Ask a friend to follow your steps without guessing.",
  path: ["Pre-Engineering or ICS with maths is common. Check each university.", "BS Computer Science, usually four years.", "Choose a direction such as AI, software or security, and keep building projects."],
  onet: ["15-1221.00", "computer and information research scientists"],
  tags: ["logic", "computers", "maths", "building"],
});

export const sociology: SubField = build({
  slug: "sociology",
  name: "Sociology",
  summary: "Study how families, communities and societies work and change.",
  day: "Interview people.|Run surveys.|Look for patterns in society.|Write reports that guide programmes or policy.",
  skills: "Asking good questions|Listening|Writing|Reading data",
  likeIf: "You wonder why people behave differently in groups.|You care about social problems.|You enjoy talking to many kinds of people.",
  hard: "Change is slow.|Lots of reading and writing.|Job titles are varied, so you shape your own path.",
  task: "Family interview|Ask an elder how school was different for them.|Note two changes and one thing that stayed.|Suggest why, and say you might be wrong.",
  path: [anyGroup, "BS Sociology, usually four years.", "Research, development organisations, teaching or social policy."],
  onet: ["19-3041.00", "sociologists"],
  tags: ["investigating", "listening", "justice", "explaining"],
});

export const legalStudies: SubField = build({
  slug: "legal-studies",
  name: "Law and Legal Studies",
  summary: "Get a broad base in how laws are made, read and used.",
  day: "Read laws and past cases.|Write clear arguments.|Research a question.|Explain rights in simple words.",
  skills: "Careful reading|Reasoning|Writing|Speaking",
  likeIf: "You like rules and why they exist.|You enjoy debate.|You want to decide on a speciality later.",
  hard: "Very heavy reading.|Admission tests to pass.|Early career pay can be low.",
  task: "Rule maker|Write three rules for a class phone box.|Ask a friend to find a gap in them.|Fix the gap.",
  path: ["Any intermediate group is commonly accepted. Check each law college's rules.", "LLB, usually five years. Check the current admission test and that the college is recognised.", "Enrol with a Bar Council, or work in companies, NGOs or research."],
  onet: ["23-1011.00", "lawyers"],
  tags: ["justice", "speaking", "logic", "investigating"],
});

export const specialEducation: SubField = build({
  slug: "special-education",
  name: "Special Education",
  summary: "Teach learners who need a different way, a different pace or extra support.",
  day: "Plan a lesson for each learner.|Use pictures, touch and play.|Track small improvements.|Work with parents and therapists.",
  skills: "Patience|Creative teaching|Observation|Kindness with firmness",
  likeIf: "You do not give up on people.|You find new ways to explain.|You enjoy being with children.",
  hard: "Progress can be very small.|Emotionally tiring.|Resources are often limited.",
  task: "Three ways|Pick one simple idea, such as 'bigger'.|Teach it with words, with objects and with a drawing.|Notice which worked best and why.",
  path: [anyGroup, "BS or B.Ed in Special Education.", "Work in special or inclusive schools, and keep training."],
  onet: ["25-2056.00", "special education teachers"],
  tags: ["children", "helping", "explaining", "creating"],
});

export const business: SubField[] = [
  build({
    slug: "entrepreneurship",
    name: "Entrepreneurship",
    summary: "Spot a problem and build a business that solves it.",
    day: "Talk to customers.|Try a small version of an idea.|Manage money and time.|Lead a small team.",
    skills: "Taking sensible risks|Communication|Money basics|Not giving up",
    likeIf: "You notice things that could work better.|You like starting things.|You can handle hearing 'no'.",
    hard: "Income is uncertain.|Many ideas fail.|You are responsible for others.",
    task: "Ten-rupee idea|Ask three people about a small daily annoyance.|Suggest one fix and a price.|Write what would make them say no.",
    path: [anyGroup, "BBA or any degree. A business can start from many subjects.", "Test ideas small, find a mentor and learn from each attempt."],
    onet: ["11-1021.00", "general and operations managers"],
    tags: ["creating", "organising", "speaking", "building"],
  }),
  build({
    slug: "actuarial-science",
    name: "Actuarial Science",
    summary: "Use maths to measure risk, for insurance, pensions and savings.",
    day: "Study past data.|Estimate how likely events are.|Build spreadsheet models.|Explain risk to managers.",
    skills: "Strong maths|Statistics|Programming basics|Clear explaining",
    likeIf: "Maths is your favourite subject.|You like working out chances.|You are happy with long study.",
    hard: "A long series of professional exams.|Much desk work.|Few training places locally.",
    task: "Umbrella stall|Guess the chance of rain for seven days.|Say how many umbrellas you would stock.|Check the real weather and compare.",
    path: ["Pre-Engineering, ICS or another group with maths.", "BS Actuarial Science, maths or statistics.", "Pass exams from a professional actuarial body while working."],
    onet: ["15-2011.00", "actuaries"],
    tags: ["maths", "logic", "investigating", "protecting"],
  }),
  build({
    slug: "marketing",
    name: "Marketing",
    summary: "Understand what people need and tell them about it honestly.",
    day: "Research customers.|Plan campaigns.|Write and design messages.|Measure what worked.",
    skills: "Creativity|Writing|Understanding people|Reading numbers",
    likeIf: "You notice adverts and judge them.|You like ideas and people.|You enjoy trying and measuring.",
    hard: "Targets and deadlines.|Ideas are often rejected.|Honesty must not be traded for sales.",
    task: "Honest poster|Pick a school event.|Make a poster with one clear reason to come.|Ask two friends what they understood.",
    path: [anyGroup, "BBA with marketing, or a related degree.", "Internships and a portfolio of work."],
    onet: ["11-2021.00", "marketing managers"],
    tags: ["creating", "speaking", "investigating", "organising"],
  }),
];

export const finance: SubField[] = [
  build({
    slug: "chartered-accountancy",
    name: "ACCA and Chartered Accountancy",
    summary: "Become a professional accountant trusted to check and explain money.",
    day: "Prepare accounts.|Check records are true.|Advise on tax and rules.|Explain results to clients.",
    skills: "Accuracy|Honesty|Maths|Knowing rules",
    likeIf: "You keep careful records.|You like clear rules.|You can study while working.",
    hard: "Tough exams with many retakes.|Busy seasons with long hours.|Fees add up, so check them early.",
    task: "Pocket money book|Write every rupee in and out for a week.|Total both sides.|Find where the biggest share went.",
    path: ["ICom, ICS or any group. Check entry rules for the qualification.", "ACCA, or CA through ICAP, sometimes after or alongside a degree.", "Complete supervised training and membership requirements."],
    onet: ["13-2011.00", "accountants and auditors"],
    tags: ["maths", "investigating", "organising", "justice"],
  }),
  build({
    slug: "audit-and-financial-planning",
    name: "Audit, Budgeting and Financial Planning",
    summary: "Plan an organisation's money, track costs and catch problems early.",
    day: "Build budgets.|Compare plan with real spending.|Forecast what comes next.|Check controls and report risks.",
    skills: "Spreadsheets|Analysis|Planning|Explaining numbers simply",
    likeIf: "You plan before spending.|You ask where money went.|You like seeing the whole picture.",
    hard: "Month-end pressure.|People may dislike being checked.|Plans change often.",
    task: "Party budget|Set a total for a small party.|Divide it into food, decoration and extras.|Decide what to cut if food costs more.",
    path: ["ICom, ICS or a group with maths.", "A degree in accounting, finance or business, or a professional accounting qualification.", "Gain experience in finance teams and add certifications if useful."],
    onet: ["13-2051.00", "financial and investment analysts"],
    tags: ["maths", "organising", "protecting", "logic"],
  }),
];

const engineeringPath = (degree: string): Entry["path"] => [
  "FSc Pre-Engineering or an accepted equivalent.",
  `${degree}, usually four years. Check accreditation by the Pakistan Engineering Council and this year's entry test.`,
  "Register as an engineer and gain supervised experience.",
];

export const engineering: SubField[] = [
  build({
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    summary: "Design machines that move, from fans to engines and robots.",
    day: "Sketch and model parts.|Calculate forces and heat.|Build and test prototypes.|Fix machines that fail.",
    skills: "Physics|Maths|Design|Hands-on testing",
    likeIf: "You open things to see how they work.|You enjoy physics.|You like building.",
    hard: "Heavy maths and physics.|Testing often fails first.|Some work is in noisy plants.",
    task: "Paper bridge|Make a bridge from one sheet of paper between two books.|Add coins until it bends.|Fold it differently and compare.",
    path: engineeringPath("BE or BSc Mechanical Engineering"),
    onet: ["17-2141.00", "mechanical engineers"],
    tags: ["building", "hands", "maths", "science"],
  }),
  build({
    slug: "telecommunication",
    name: "Telecommunication Engineering",
    summary: "Keep phones, internet and signals travelling.",
    day: "Plan where towers and cables go.|Measure signal strength.|Set up network equipment.|Find and fix faults.",
    skills: "Electronics|Maths|Networking|Troubleshooting",
    likeIf: "You wonder how a call crosses the world.|You like fixing connections.|You enjoy physics and computers.",
    hard: "Faults need fixing at odd hours.|Field work in heat or at height.|Technology changes fast.",
    task: "Signal map|Walk through your home with a phone, with permission.|Note Wi-Fi bars in each room.|Suggest why some spots are weak.",
    path: engineeringPath("BE or BSc Telecommunication Engineering"),
    onet: ["15-1241.01", "telecommunications engineering specialists"],
    tags: ["computers", "hands", "protecting", "science"],
  }),
];

export const emerging: SubField[] = [
  build({
    slug: "interior-architecture",
    name: "Interior Architecture",
    summary: "Shape indoor spaces so they are useful, safe and beautiful.",
    day: "Listen to what a client needs.|Measure spaces.|Draw plans and 3D views.|Visit sites and check work.",
    skills: "Drawing|Spatial thinking|Design software|Budgeting",
    likeIf: "You rearrange rooms in your head.|You notice light and colour.|You like art and measurement together.",
    hard: "Clients change their minds.|Long design nights.|Budgets limit ideas.",
    task: "Room redesign|Measure one small room.|Draw it from above with the furniture.|Move things to make more walking space.",
    path: [anyGroup, "A degree in interior architecture or design. Many places ask for a drawing test.", "Build a portfolio and learn on real sites."],
    onet: ["27-1025.00", "interior designers"],
    tags: ["creating", "building", "maths", "listening"],
  }),
  build({
    slug: "fine-arts",
    name: "Fine Arts",
    summary: "Express ideas through drawing, painting, sculpture and digital art.",
    day: "Sketch and experiment.|Practise a technique.|Prepare work for a show or client.|Study other artists.",
    skills: "Observation|Practice|Imagination|Accepting feedback",
    likeIf: "You draw without being asked.|You see beauty in ordinary things.|You can practise the same skill for hours.",
    hard: "Income can be irregular.|Work is judged openly.|You must promote yourself.",
    task: "Same object, three ways|Draw a cup as you see it.|Draw it with only straight lines.|Draw how it feels in the morning.",
    path: [anyGroup, "BFA. Admission usually needs a portfolio or drawing test.", "Exhibit, teach, illustrate or join a design studio."],
    onet: ["27-1013.00", "fine artists"],
    tags: ["creating", "hands", "explaining", "speaking"],
  }),
  build({
    slug: "criminology",
    name: "Criminology",
    summary: "Study why crime happens and how to prevent it fairly.",
    day: "Study crime patterns.|Interview people carefully.|Suggest prevention ideas.|Write reports.",
    skills: "Research|Fair judgement|Listening|Reading data",
    likeIf: "You ask why people break rules.|You care about safe communities.|You prefer evidence to guesses.",
    hard: "Some cases are upsetting.|Real work is slower than on TV.|Career paths are still growing.",
    task: "Safer street|With an adult, walk a familiar street.|Note places that feel unsafe, such as dark corners.|Suggest one fair fix.",
    path: [anyGroup, "BS Criminology. Check which universities offer it.", "Research, police or justice services, NGOs or further study."],
    onet: ["33-3021.00", "detectives and criminal investigators"],
    tags: ["investigating", "justice", "protecting", "logic"],
  }),
];

export const media: SubField[] = [
  build({
    slug: "media-and-journalism",
    name: "Media Studies and Journalism",
    summary: "Find out what is true and share it through news, video and sound.",
    day: "Find and check stories.|Interview people.|Write, record or edit.|Meet deadlines.",
    skills: "Curiosity|Writing|Checking facts|Speaking",
    likeIf: "You ask 'is that really true?'.|You like telling stories.|You follow what is happening around you.",
    hard: "Tight deadlines.|Pressure and criticism.|Some assignments can be unsafe.",
    task: "Three-source rule|Pick a claim you saw online.|Look for two other trustworthy places that report it.|Say whether you would share it, and why.",
    path: [anyGroup, "BS Media Studies, Mass Communication or Journalism.", "Internships and a portfolio of published work."],
    onet: ["27-3023.00", "news analysts, reporters and journalists"],
    tags: ["speaking", "investigating", "creating", "justice"],
  }),
];
