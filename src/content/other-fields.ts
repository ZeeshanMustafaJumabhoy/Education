import type { SubField } from "../lib/schema";
import type { Tag } from "../lib/tags";

// Drafted content. Set `verified: true` only after someone working in the field has checked it.

type Draft = Omit<SubField, "studyPath" | "sources" | "updatedOn" | "verified" | "tryTask" | "tags"> & {
  task: [title: string, ...steps: string[]];
  onet: [code: string, label: string];
  tags: [Tag, Tag, Tag, Tag];
};

const build = (studyPath: SubField["studyPath"], { task: [title, ...steps], onet: [code, label], ...rest }: Draft): SubField => ({
  ...rest,
  studyPath,
  tryTask: { title, steps },
  sources: [{ label: `O*NET: ${label}`, url: `https://www.onetonline.org/link/summary/${code}` }],
  updatedOn: "2026-12-27",
  verified: false,
});

const lawPath = [
  { stage: "Classes 9-10", detail: "Any group is a start. Build strong English, Urdu and reading habits." },
  { stage: "Classes 11-12", detail: "Any intermediate group is commonly accepted. Check each law college's rules." },
  { stage: "University", detail: "LLB, usually five years. Check the current admission test and that the college is recognised." },
  { stage: "After the degree", detail: "Enrol with a Bar Council and train under a senior lawyer." },
];

const medicalPath = (degree: string, after: string) => [
  { stage: "Classes 9-10", detail: "Matric Science with Biology." },
  { stage: "Classes 11-12", detail: "FSc Pre-Medical or an accepted equivalent." },
  { stage: "University", detail: `${degree}. Admission needs a national entry test (MDCAT). Check this year's rules with PMDC.` },
  { stage: "After the degree", detail: after },
];

const psychologyPath = (further: string) => [
  { stage: "Classes 9-10", detail: "Science or Arts. Practise reading and writing clearly." },
  { stage: "Classes 11-12", detail: "Most intermediate groups are accepted. Check each university." },
  { stage: "University", detail: "BS Psychology, usually four years." },
  { stage: "After the degree", detail: further },
];

const teachingPath = (degree: string) => [
  { stage: "Classes 9-10", detail: "Do well in the subjects you might like to teach." },
  { stage: "Classes 11-12", detail: "Choose the group that matches your subject." },
  { stage: "University", detail: degree },
  { stage: "Alongside study", detail: "Tutor a younger student or help at a community class." },
];

export const law: SubField[] = [
  build(lawPath, {
    slug: "corporate-law",
    name: "Corporate Law",
    summary: "Advise businesses on contracts, rules and agreements before problems start.",
    day: ["Read and draft contracts.", "Explain legal risks to business owners.", "Check that a company is following the rules.", "Negotiate terms with the other side."],
    skills: ["Very careful reading", "Clear writing", "Negotiation", "Understanding how businesses work"],
    likeIf: ["You spot the catch in the small print.", "You like planning ahead.", "You are interested in business."],
    hardParts: ["Long documents and tight deadlines.", "One missed sentence can cost a lot.", "Much of the work is at a desk, not in court."],
    task: ["Find the catch", "Read the terms of an app or offer you know.", "Note three rules that surprised you.", "Rewrite one of them so a ten year old understands it."],
    onet: ["23-1011.00", "lawyers"],
    tags: ["organising", "logic", "speaking", "explaining"],
  }),
  build(lawPath, {
    slug: "family-law",
    name: "Family Law",
    summary: "Help families through matters such as marriage, separation, custody and inheritance.",
    day: ["Listen to a client's situation.", "Explain their rights and options.", "Prepare documents for court.", "Help two sides reach an agreement."],
    skills: ["Patient listening", "Fairness", "Keeping information private", "Staying calm"],
    likeIf: ["Friends come to you to settle arguments.", "You care about fairness at home.", "You can keep a secret."],
    hardParts: ["People are often upset.", "Cases can take a long time.", "Not every ending feels fair."],
    task: ["Be the fair listener", "Ask two people about a small disagreement, one at a time.", "Write each side without taking one.", "Suggest a solution both could accept."],
    onet: ["23-1011.00", "lawyers"],
    tags: ["justice", "listening", "helping", "children"],
  }),
  build(lawPath, {
    slug: "criminal-law",
    name: "Criminal Law",
    summary: "Argue for the prosecution or the defence when someone is accused of a crime.",
    day: ["Study evidence and witness statements.", "Meet clients or investigators.", "Argue in court.", "Look up earlier cases."],
    skills: ["Speaking with confidence", "Logical argument", "Checking facts", "Handling pressure"],
    likeIf: ["You enjoy debates.", "You want to know what really happened.", "You believe everyone deserves a fair hearing."],
    hardParts: ["Some cases are upsetting.", "Court dates are often delayed.", "You may defend someone others dislike."],
    task: ["Run a two minute debate", "Choose a school rule.", "Argue for it for one minute.", "Argue against it for one minute.", "Which side was harder, and why?"],
    onet: ["23-1011.00", "lawyers"],
    tags: ["justice", "speaking", "investigating", "protecting"],
  }),
];

export const medical: SubField[] = [
  build(medicalPath("MBBS, usually five years", "A house job, then registration to practise."), {
    slug: "general-practice",
    name: "General Practice",
    summary: "Be the first doctor people visit, for all ages and many kinds of problems.",
    day: ["Listen to symptoms and ask questions.", "Examine patients.", "Treat common illnesses.", "Refer serious cases to specialists."],
    skills: ["Biology", "Listening", "Explaining simply", "Making decisions"],
    likeIf: ["You like meeting different people.", "You enjoy variety.", "You want to be trusted by a community."],
    hardParts: ["Many patients in a day.", "Years of study.", "You will not always have a clear answer."],
    task: ["Take a health history", "Interview a family member about their daily habits.", "Write it up in five lines.", "What question did you forget to ask?"],
    onet: ["29-1215.00", "family medicine physicians"],
    tags: ["science", "helping", "listening", "explaining"],
  }),
  build(medicalPath("MBBS, usually five years", "A house job, then specialist training in surgery (for example FCPS)."), {
    slug: "surgery",
    name: "Surgery",
    summary: "Treat injuries and diseases by operating.",
    day: ["Check patients before an operation.", "Operate with a team.", "Follow up on recovery.", "Handle emergencies."],
    skills: ["Steady, careful hands", "Anatomy", "Focus for long hours", "Teamwork"],
    likeIf: ["You enjoy fine, detailed handwork.", "You stay calm in emergencies.", "You like seeing clear results."],
    hardParts: ["Very long training.", "Night duties.", "Mistakes can be serious."],
    task: ["Test your steady hands", "Draw a winding path on paper.", "Trace inside it slowly without touching the edges.", "Try again with someone talking to you. Did focus change?"],
    onet: ["29-1249.00", "surgeons"],
    tags: ["science", "hands", "protecting", "organising"],
  }),
  build(medicalPath("MBBS, usually five years", "A house job, then specialist training in paediatrics (for example FCPS)."), {
    slug: "paediatrics",
    name: "Paediatrics",
    summary: "Look after the health of babies, children and teenagers.",
    day: ["Check growth and vaccinations.", "Treat childhood illnesses.", "Comfort nervous children.", "Guide worried parents."],
    skills: ["Patience", "Gentle communication", "Observation", "Biology"],
    likeIf: ["Children feel at ease with you.", "You notice when someone is unwell.", "You are patient."],
    hardParts: ["Small children cannot always say what hurts.", "Parents can be very anxious.", "Sick children are hard to see."],
    task: ["Explain to a child", "Choose a health habit, such as washing hands.", "Explain it to a younger child as a short story.", "Ask them to tell it back to you."],
    onet: ["29-1221.00", "paediatricians"],
    tags: ["science", "children", "helping", "protecting"],
  }),
  build(medicalPath("MBBS, usually five years", "A house job, then specialist training in psychiatry (for example FCPS)."), {
    slug: "psychiatry",
    name: "Psychiatry",
    summary: "A medical doctor for mental health, who can diagnose and prescribe medicine.",
    day: ["Talk with patients about mood and thoughts.", "Make a diagnosis.", "Plan treatment, including medicine when needed.", "Work with psychologists and families."],
    skills: ["Deep listening", "Medical knowledge", "Patience", "Keeping information private"],
    likeIf: ["You are curious about the mind and the body.", "People open up to you.", "You do not judge quickly."],
    hardParts: ["Progress can be slow.", "Some conversations are heavy.", "Stigma around mental health."],
    task: ["Track what lifts your mood", "For five days, write your mood in one word each evening.", "Note sleep and time outdoors.", "What seems to help you? Tell a trusted adult if you often feel low."],
    onet: ["29-1223.00", "psychiatrists"],
    tags: ["science", "listening", "investigating", "helping"],
  }),
  build(medicalPath("BDS, usually four years", "A house job, then registration to practise."), {
    slug: "dentistry",
    name: "Dentistry",
    summary: "Prevent and treat problems of teeth and gums. It has its own degree, BDS.",
    day: ["Examine teeth and gums.", "Fill, clean or remove teeth.", "Calm nervous patients.", "Teach good habits."],
    skills: ["Precise handwork", "Biology", "An eye for shape", "Reassuring people"],
    likeIf: ["You like detailed craft or model making.", "You care how things look and work.", "You want regular contact with patients."],
    hardParts: ["Bending over small spaces strains the back.", "Many people fear the dentist.", "Equipment is costly."],
    task: ["Carve a shape", "Take a bar of soap and a blunt tool, with an adult nearby.", "Carve it into the shape of a tooth.", "Did you enjoy the fine detail?"],
    onet: ["29-1021.00", "dentists"],
    tags: ["science", "hands", "creating", "helping"],
  }),
];

export const psychology: SubField[] = [
  build(psychologyPath("Postgraduate training in clinical psychology with supervised practice."), {
    slug: "clinical-psychology",
    name: "Clinical Psychology",
    summary: "Help people with emotional and mental difficulties through talking therapies.",
    day: ["Hold therapy sessions.", "Use assessments to understand a problem.", "Plan goals with the client.", "Write private notes."],
    skills: ["Listening without judging", "Patience", "Observation", "Boundaries"],
    likeIf: ["Friends trust you with worries.", "You wonder why people behave as they do.", "You are patient."],
    hardParts: ["It takes further study after the degree.", "You hear painful stories.", "Change takes time."],
    task: ["Practise listening", "Ask a friend about their week.", "Only listen for three minutes, without advice.", "Repeat back what you heard. Did they agree?"],
    onet: ["19-3033.00", "clinical and counselling psychologists"],
    tags: ["listening", "helping", "investigating", "protecting"],
  }),
  build(psychologyPath("Postgraduate study in educational or school psychology."), {
    slug: "educational-psychology",
    name: "Educational Psychology",
    summary: "Understand how children learn and help those who are struggling.",
    day: ["Observe a child in class.", "Assess learning needs.", "Suggest changes to teachers and parents.", "Follow up on progress."],
    skills: ["Observation", "Explaining clearly", "Working with families", "Patience"],
    likeIf: ["You notice who is left out.", "You like working with children.", "You wonder why people learn differently."],
    hardParts: ["Schools may have few resources.", "Progress is gradual.", "Not everyone follows advice."],
    task: ["How do you learn best?", "Learn five new words by reading them.", "Learn five more by drawing them.", "Test yourself tomorrow. Which worked?"],
    onet: ["19-3034.00", "school psychologists"],
    tags: ["children", "listening", "explaining", "investigating"],
  }),
  build(psychologyPath("Postgraduate study in organisational psychology or human resources."), {
    slug: "organisational-psychology",
    name: "Organisational Psychology",
    summary: "Make workplaces fairer and better for the people in them.",
    day: ["Survey how staff feel.", "Study the answers.", "Improve hiring and training.", "Advise managers."],
    skills: ["Research", "Statistics", "Communication", "Planning"],
    likeIf: ["You like improving how a team works.", "You enjoy both people and numbers.", "You plan things well."],
    hardParts: ["Leaders may ignore findings.", "People may not answer honestly.", "Results are not instant."],
    task: ["Improve a group", "Pick a team or family routine that causes friction.", "Ask three people what would help.", "Suggest one small change and try it for a week."],
    onet: ["19-3032.00", "industrial and organisational psychologists"],
    tags: ["organising", "maths", "listening", "justice"],
  }),
];

export const education: SubField[] = [
  build(teachingPath("BS or BA in your subject with a B.Ed, or a four year B.Ed."), {
    slug: "school-teaching",
    name: "School Teaching",
    summary: "Teach children and teenagers and help them grow.",
    day: ["Plan lessons.", "Teach and answer questions.", "Check work and give feedback.", "Talk with parents."],
    skills: ["Explaining", "Patience", "Organising a class", "Knowing your subject"],
    likeIf: ["You enjoy it when someone finally understands.", "You like children.", "You can speak to a group."],
    hardParts: ["Large classes.", "Marking takes evenings.", "Every child learns differently."],
    task: ["Teach a ten minute lesson", "Choose something you know well.", "Teach it to someone younger.", "Ask them one question to check they understood."],
    onet: ["25-2031.00", "secondary school teachers"],
    tags: ["children", "explaining", "speaking", "helping"],
  }),
  build(teachingPath("A degree in your subject, then usually MS or MPhil, and often a PhD."), {
    slug: "university-teaching",
    name: "University Teaching",
    summary: "Teach adults and carry out research in one subject.",
    day: ["Give lectures.", "Research a question.", "Guide students' projects.", "Write papers."],
    skills: ["Deep subject knowledge", "Research", "Public speaking", "Writing"],
    likeIf: ["You keep reading after the class ends.", "You like asking new questions.", "You enjoy discussion."],
    hardParts: ["Many years of study.", "Pressure to publish research.", "Posts can be competitive."],
    task: ["Mini research talk", "Pick a question you are curious about.", "Read two reliable sources.", "Explain what you found in three minutes, including what is still unknown."],
    onet: ["25-1081.00", "university education teachers"],
    tags: ["explaining", "speaking", "investigating", "creating"],
  }),
  build(teachingPath("B.Ed or a subject degree, then study in education or curriculum design."), {
    slug: "curriculum-design",
    name: "Curriculum Design",
    summary: "Decide what students learn and design lessons and materials that work.",
    day: ["Plan what to teach and in what order.", "Create activities and tests.", "Try them with teachers.", "Improve them using feedback."],
    skills: ["Creative planning", "Clear writing", "Understanding learners", "Using feedback"],
    likeIf: ["You think of better ways to teach a lesson.", "You like designing things.", "You are organised."],
    hardParts: ["You rarely see the classroom result yourself.", "Many people want changes.", "Work is revised again and again."],
    task: ["Redesign a lesson", "Pick a lesson you found boring.", "Write what students should be able to do after it.", "Design one game or activity that gets them there."],
    onet: ["25-9031.00", "instructional coordinators"],
    tags: ["creating", "organising", "explaining", "building"],
  }),
];
