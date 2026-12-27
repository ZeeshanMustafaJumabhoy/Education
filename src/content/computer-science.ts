import type { SubField } from "../lib/schema";

// Drafted content. Set `verified: true` only after someone working in the field has checked it.

const studyPath = (degree: string) => [
  { stage: "Classes 9-10", detail: "Matric Science, with Computer Science if your school offers it. Keep maths strong." },
  { stage: "Classes 11-12", detail: "ICS or Pre-Engineering is the usual route. Other groups: check each university's rules." },
  { stage: "University", detail: `${degree}. Check entry tests and HEC recognition before you apply.` },
  { stage: "Alongside study", detail: "Build small projects and keep them in a portfolio you can show." },
];

export const computerScience: SubField[] = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    summary: "Build programs that learn from examples, such as ones that recognise pictures or answer questions.",
    day: [
      "Collect and clean the examples a model will learn from.",
      "Train a model, then measure where it gets things wrong.",
      "Read about new methods and try them on a small problem.",
      "Explain to the team what the model can and cannot do.",
    ],
    skills: ["Maths, especially statistics and algebra", "Programming, often in Python", "Patience with experiments", "Questioning your own results"],
    likeIf: ["You enjoy puzzles that take days, not minutes.", "You like finding patterns.", "You want to know why something works."],
    hardParts: ["Many experiments fail.", "A lot of the work is cleaning data.", "The field changes fast, so you never stop studying."],
    studyPath: studyPath("BS Artificial Intelligence or BS Computer Science"),
    tryTask: {
      title: "Teach a friend to sort, using only examples",
      steps: [
        "Pick two groups, such as fruit and vegetables.",
        "Show a friend 10 labelled examples without explaining the rule.",
        "Give them 5 new items and count the mistakes.",
        "Think: which examples would have helped them more?",
      ],
    },
    sources: [{ label: "O*NET: computer and information research scientists", url: "https://www.onetonline.org/link/summary/15-1221.00" }],
    tags: ["logic", "maths", "creating", "computers"],
    updatedOn: "2026-12-27",
    verified: false,
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    summary: "Design, build and look after the apps and websites people use every day.",
    day: [
      "Plan a feature with designers and teammates.",
      "Write code and tests.",
      "Find out why something broke and fix it.",
      "Review a teammate's code and get yours reviewed.",
    ],
    skills: ["Programming", "Breaking a big problem into small ones", "Working in a team", "Writing clearly"],
    likeIf: ["You like making things other people use.", "You keep trying until it works.", "You enjoy organising steps."],
    hardParts: ["Bugs can take hours to find.", "Long hours at a screen.", "Plans change while you are building."],
    studyPath: studyPath("BS Software Engineering or BS Computer Science"),
    tryTask: {
      title: "Write instructions a computer could follow",
      steps: [
        "Write the steps to make a cup of tea.",
        "Ask someone to follow them exactly, adding nothing.",
        "Note where they got stuck.",
        "Fix your steps and try again. That is debugging.",
      ],
    },
    sources: [{ label: "O*NET: software developers", url: "https://www.onetonline.org/link/summary/15-1252.00" }],
    tags: ["building", "logic", "organising", "computers"],
    updatedOn: "2026-12-27",
    verified: false,
  },
  {
    slug: "cyber-security",
    name: "Cyber Security",
    summary: "Protect computers, networks and people's information from attackers, always with permission.",
    day: [
      "Watch alerts and decide which ones are real problems.",
      "Test a system for weak points, with written permission.",
      "Help fix weaknesses and write a report.",
      "Teach colleagues how to spot scams.",
    ],
    skills: ["How networks and operating systems work", "Careful, detailed checking", "Staying calm under pressure", "Honesty and responsibility"],
    likeIf: ["You like solving mysteries.", "You notice small things others miss.", "You want to protect people."],
    hardParts: ["Urgent problems can arrive at night.", "Good work often goes unnoticed.", "Testing a system without permission is against the law."],
    studyPath: studyPath("BS Cyber Security or BS Computer Science"),
    tryTask: {
      title: "Spot the scam",
      steps: [
        "Find a suspicious message in your spam folder. Do not tap any link or reply.",
        "List what makes it look fake: sender, spelling, urgency, the request.",
        "Write three rules that would help your family avoid it.",
      ],
    },
    sources: [{ label: "O*NET: information security analysts", url: "https://www.onetonline.org/link/summary/15-1212.00" }],
    tags: ["logic", "investigating", "protecting", "computers"],
    updatedOn: "2026-12-27",
    verified: false,
  },
  {
    slug: "data-science",
    name: "Data Science",
    summary: "Use numbers and code to answer real questions and help people decide what to do.",
    day: [
      "Ask what question actually needs answering.",
      "Gather and clean data.",
      "Make charts and test whether a pattern is real.",
      "Present the findings in simple words.",
    ],
    skills: ["Statistics", "Programming", "Telling a clear story with charts", "Curiosity"],
    likeIf: ["You like asking why.", "You enjoy maths that connects to real life.", "You like explaining things."],
    hardParts: ["Data is often messy or incomplete.", "A pattern can look true and be wrong.", "People may not like the answer."],
    studyPath: studyPath("BS Data Science, BS Computer Science or BS Statistics"),
    tryTask: {
      title: "Study your own week",
      steps: [
        "For seven days, write down your sleep hours and how focused you felt from 1 to 5.",
        "Draw both on one chart.",
        "Is there a pattern? What else could explain it?",
      ],
    },
    sources: [{ label: "O*NET: data scientists", url: "https://www.onetonline.org/link/summary/15-2051.00" }],
    tags: ["maths", "investigating", "explaining", "computers"],
    updatedOn: "2026-12-27",
    verified: false,
  },
];
