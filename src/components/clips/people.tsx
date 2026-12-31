import { at, Box, Bubble, Doc, Draw, Flash, floor, Icon, ink, Label, line, Move, Person, Pill, Pop, Rise, type Scene, Tick } from "./kit";

const scales = (x: number, y: number) => (
  <g {...line("#fbbf24", 5)}>
    <path d={`M${x} ${y}v70M${x - 30} ${y + 72}h60M${x - 46} ${y + 10}h92`} />
    <path d={`M${x - 62} ${y + 40}l16-30 16 30M${x + 30} ${y + 40}l16-30 16 30`} strokeWidth={3} />
    <path d={`M${x - 64} ${y + 40}q18 20 36 0ZM${x + 28} ${y + 40}q18 20 36 0Z`} fill="#fbbf24" />
  </g>
);

const bars = (x: number, y: number, t: number, heights: number[], color: string) =>
  heights.map((height, i) => <rect key={i} className="clip-up" style={at(t + i * 0.2)} x={x + i * 22} y={y - height} width={16} height={height} rx={3} fill={color} {...ink} />);

export const people: Record<string, Scene> = {
  "psychology/clinical-psychology": {
    captions: ["Someone feels worried and stuck.", "Through talking, they untangle the problem.", "Together they set goals and feel stronger."],
    art: (
      <>
        {floor}
        <Person x={60} shirt="#475569" sad />
        <Person x={300} shirt="#7c3aed" long />
        <Flash t={0.3}><path d="M38 78q8-34 30-12t-10 24q-22-4 8-32t44 4q6 26-22 18t8-30" {...line("#cbd5e1", 4)} /></Flash>
        <Pop t={2.9}><Bubble x={206} y={38} width={130} lines={["What happens", "before you worry?"]} tail={300} /></Pop>
        <Draw t={3.6} d="M26 68q20-18 40 0t40 0t40 0" color="#f0abfc" />
        {["Sleep on time", "Talk to a friend", "One small step"].map((goal, i) => (
          <Rise key={goal} t={5.4 + i * 0.4}><Pill x={180} y={108 + i * 36} text={`✓ ${goal}`} fill="#dcfce7" color="#14532d" width={134} /></Rise>
        ))}
      </>
    ),
  },
  "psychology/educational-psychology": {
    captions: ["They notice a child struggling in class.", "They find out how this child learns best.", "Teachers and parents change how they help."],
    art: (
      <>
        {floor}
        <Box x={106} y={30} width={150} height={86} fill="#14532d" />
        <Label x={181} y={62} size={20}>b  d  p  q</Label>
        <Person x={60} y={158} shirt="#f59e0b" scale={0.85} sad />
        <Box x={28} y={196} width={74} height={10} fill="#b45309" />
        <Person x={310} shirt="#7c3aed" />
        <Flash t={0.6}><Label x={96} y={112} size={26} fill="#fca5a5">?</Label></Flash>
        <Move t={2.9} x={50}><Icon x={262} y={140} size={34}>🔍</Icon></Move>
        {["👀", "👂", "✋"].map((sense, i) => <Pop key={sense} t={3.4 + i * 0.35}><circle cx={136 + i * 44} cy={146} r={19} fill="#fff" {...ink} /><Icon x={136 + i * 44} y={146} size={20}>{sense}</Icon></Pop>)}
        <Pop t={5.4}><Icon x={60} y={100} size={34}>💡</Icon><Pill x={181} y={96} text="Learn by touch!" /></Pop>
        <Pop t={6.2}><Pill x={196} y={192} text="Teacher + parents" fill="#6d28d9" /></Pop>
      </>
    ),
  },
  "psychology/organisational-psychology": {
    captions: ["They ask staff how work feels.", "They study the answers carefully.", "Managers make the workplace fairer."],
    art: (
      <>
        {floor}
        {[["#0ea5e9", "#f6c9a0"], ["#f43f5e", "#c68a5e"], ["#22c55e", "#e5b48a"]].map(([shirt, skin], i) => <Person key={shirt} x={40 + i * 58} y={166} shirt={shirt} skin={skin} scale={0.72} />)}
        {["😐", "😟", "😕"].map((face, i) => <Flash key={face} t={0.3 + i * 0.3}><Icon x={40 + i * 58} y={112} size={28}>{face}</Icon></Flash>)}
        <Pop t={2.9}><Box x={208} y={42} width={136} height={110} fill="#fff" /><Label x={276} y={64} fill="#111827">Survey</Label>{bars(226, 140, 3.2, [34, 62, 24, 50, 42], "#8b5cf6")}</Pop>
        <Move t={3.6} x={-30}><Icon x={326} y={56} size={28}>🔍</Icon></Move>
        {[0, 1, 2].map((i) => <Pop key={i} t={5.4 + i * 0.25}><Icon x={40 + i * 58} y={112} size={28}>😊</Icon></Pop>)}
        <Pop t={6.2}><Pill x={276} y={184} text="Fairer rules ✓" /></Pop>
      </>
    ),
  },
  "psychology/sociology": {
    captions: ["They interview people and run surveys.", "They look for patterns across a community.", "Their report helps plan better programmes."],
    art: (
      <>
        {floor}
        {[[40, 70], [112, 40], [186, 82], [262, 44], [318, 96], [110, 122], [262, 134]].map(([x, y], i) => (
          <Pop key={i} t={0.3 + i * 0.22}><circle cx={x} cy={y} r={18} fill="#fff" {...ink} /><Icon x={x} y={y} size={19}>{["👵", "👨", "👩", "🧒", "👴", "🧕", "👦"][i]}</Icon></Pop>
        ))}
        {["M58 66 94 48", "M129 47 169 74", "M203 74 245 52", "M279 54 304 84", "M55 82 96 112", "M128 118 169 92", "M203 92 246 126"].map((d, i) => <Draw key={d} t={2.9 + i * 0.2} d={d} color="#f0abfc" width={3} />)}
        <Person x={46} y={164} shirt="#6d28d9" scale={0.75} />
        <Rise t={5.4}><Doc x={158} y={140} width={52} height={66} color="#6d28d9" /></Rise>
        <Draw t={5.8} d="M216 176h36" color="#4ade80" />
        <Pop t={6.1}><Icon x={286} y={182} size={40}>🏘️</Icon></Pop>
      </>
    ),
  },
  "law/corporate-law": {
    captions: ["A business is about to sign a deal.", "The lawyer reads the contract and finds risks.", "The deal is fixed before trouble starts."],
    art: (
      <>
        {floor}
        <Person x={48} shirt="#1e3a8a" />
        <Person x={312} shirt="#9f1239" long />
        <Rise t={0.3}>
          <Box x={126} y={30} width={108} height={146} fill="#fff" />
          <Label x={180} y={52} fill="#111827">CONTRACT</Label>
          {[68, 84, 100, 116, 132].map((y) => <path key={y} d={`M140 ${y}h80`} {...line("#94a3b8", 4)} />)}
        </Rise>
        <Flash t={2.9}><Box x={134} y={92} width={92} height={18} rx={4} fill="#fecaca" /><Label x={180} y={106} fill="#991b1b" size={12}>⚠ Risky line</Label></Flash>
        <Move t={2.9} x={60} y={-20}><Icon x={232} y={90} size={32}>🔍</Icon></Move>
        <Pop t={5.2}><Box x={134} y={92} width={92} height={18} rx={4} fill="#bbf7d0" /><Label x={180} y={106} fill="#14532d" size={12}>Fair line ✓</Label></Pop>
        <Draw t={5.6} d="M142 160q8-18 14-4t14-6q4 12 22 2" color="#1d4ed8" width={3} />
        <Pop t={6.3}><Icon x={180} y={197} size={36}>🤝</Icon></Pop>
      </>
    ),
  },
  "law/family-law": {
    captions: ["A family faces a painful disagreement.", "The lawyer listens and explains their rights.", "Both sides reach a fair agreement."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#0369a1" sad />
        <Person x={314} shirt="#be185d" long sad />
        <Person x={180} y={174} shirt="#f59e0b" scale={0.6} />
        <Flash t={0.3}><path d="M186 34l-20 34h20l-12 34" {...line("#f87171", 7)} /></Flash>
        <Move t={2.9} x={0} y={70}><Person x={116} y={162} shirt="#111827" skin="#d9a074" scale={0.8} /></Move>
        <Pop t={3.3}><Bubble x={118} y={40} width={124} lines={["The child comes", "first."]} tail={134} /></Pop>
        <Pop t={5.4}><Doc x={224} y={112} width={44} height={54} color="#9f1239" /><Tick x={266} y={162} r={14} /></Pop>
        <Pop t={6}><Icon x={46} y={80} size={32}>🙂</Icon><Icon x={314} y={80} size={32}>🙂</Icon></Pop>
        <Pop t={6.4}><Pill x={180} y={22} text="Agreed ✓" /></Pop>
      </>
    ),
  },
  "law/criminal-law": {
    captions: ["They study evidence and witness statements.", "They argue the case in court.", "The judge decides fairly, on proof."],
    art: (
      <>
        {floor}
        <Box x={122} y={62} width={116} height={54} fill="#78350f" />
        <Person x={180} y={50} shirt="#111827" hair="#e2e8f0" scale={0.8} />
        <Box x={112} y={96} width={136} height={20} fill="#92400e" />
        <Person x={50} shirt="#111827" />
        <Person x={310} shirt="#111827" long skin="#c68a5e" />
        {["🔎", "🧾", "🗝️"].map((item, i) => <Pop key={item} t={0.3 + i * 0.5}><Box x={116 + i * 46} y={158} width={36} height={36} fill="#fff" /><Icon x={134 + i * 46} y={176} size={20}>{item}</Icon></Pop>)}
        <Pop t={2.9}><Bubble x={14} y={52} width={92} lines={["The proof", "says…"]} tail={50} /></Pop>
        <Pop t={3.9}><Bubble x={254} y={52} width={92} lines={["But look", "here!"]} tail={310} /></Pop>
        <Move t={5.4} x={0} y={-50}><Icon x={258} y={114} size={38}>🔨</Icon></Move>
        <Pop t={6.2}><Pill x={180} y={140} text="Verdict" fill="#9f1239" /></Pop>
      </>
    ),
  },
  "law/legal-studies": {
    captions: ["They read laws and past cases.", "They build a clear, strong argument.", "They explain people's rights in simple words."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#9f1239" />
        {["#f87171", "#60a5fa", "#fbbf24", "#4ade80"].map((colour, i) => <Rise key={colour} t={0.3 + i * 0.3}><Box x={90 + (i % 2) * 6} y={190 - i * 20} width={74} height={20} rx={4} fill={colour} /></Rise>)}
        <Pop t={1.6}><Icon x={130} y={108} size={34}>📖</Icon></Pop>
        {["Law", "Case", "Reason"].map((part, i) => <Pop key={part} t={2.9 + i * 0.5}><Box x={172} y={130 - i * 40} width={76 - i * 8} height={34} fill="#fde047" /><Label x={210 - i * 4} y={152 - i * 40} fill="#111827">{part}</Label></Pop>)}
        <g transform="translate(300 12) scale(0.6)">{<Pop t={4.4}>{scales(0, 0)}</Pop>}</g>
        <Person x={316} shirt="#0ea5e9" skin="#c68a5e" />
        <Pop t={5.4}><Bubble x={234} y={62} width={110} lines={["You have a", "right to this."]} tail={300} fill="#dcfce7" /></Pop>
      </>
    ),
  },
  "education/school-teaching": {
    captions: ["They plan a lesson that sparks curiosity.", "They teach and answer questions.", "They give feedback and watch students grow."],
    art: (
      <>
        {floor}
        <Box x={98} y={24} width={170} height={96} fill="#14532d" />
        <Rise t={0.3}><Label x={183} y={52}>Today: Plants 🌱</Label></Rise>
        <Draw t={1} d="M133 100q10-34 34-34M167 66q26 0 22 22q-22 6-22-22M205 100h40" color="#86efac" />
        <Person x={46} shirt="#be185d" long />
        {[["#0ea5e9", "#f6c9a0"], ["#f59e0b", "#c68a5e"], ["#22c55e", "#e5b48a"]].map(([shirt, skin], i) => <Person key={shirt} x={152 + i * 72} y={176} shirt={shirt} skin={skin} scale={0.62} />)}
        <Pop t={2.9}><Icon x={152} y={140} size={26}>✋</Icon></Pop>
        <Pop t={3.6}><Bubble x={224} y={118} width={92} lines={["Why green?"]} tail={240} /></Pop>
        {[0, 1, 2].map((i) => <Pop key={i} t={5.4 + i * 0.4}><Icon x={152 + i * 72} y={202} size={24}>⭐</Icon></Pop>)}
        <Pop t={6.4}><Tick x={316} y={60} /></Pop>
      </>
    ),
  },
  "education/university-teaching": {
    captions: ["They lecture adults on their subject.", "They research questions nobody has solved.", "They guide projects and publish papers."],
    art: (
      <>
        {floor}
        <Box x={104} y={22} width={150} height={88} fill="#e2e8f0" />
        <Rise t={0.3}><Label x={179} y={48} fill="#111827">Lecture 7</Label><Draw t={0.8} d="M124 92l30-24 26 12 30-28 24 18" color="#6d28d9" /></Rise>
        <Person x={48} shirt="#1e3a8a" hair="#94a3b8" />
        {["#0ea5e9", "#f43f5e", "#22c55e"].map((shirt, i) => <Person key={shirt} x={122 + i * 48} y={188} shirt={shirt} scale={0.46} />)}
        <Pop t={2.9}><Icon x={300} y={62} size={48}>🔬</Icon></Pop>
        <Flash t={3.4}><Label x={336} y={30} size={28} fill="#fde047">?</Label></Flash>
        <Pop t={4.4}><Icon x={336} y={30} size={28}>💡</Icon></Pop>
        {[0, 1, 2].map((i) => <Rise key={i} t={5.4 + i * 0.3}><Doc x={272 + i * 10} y={118 - i * 8} color="#6d28d9" /></Rise>)}
        <Pop t={6.4}><Pill x={302} y={196} text="Published ✓" /></Pop>
      </>
    ),
  },
  "education/curriculum-design": {
    captions: ["They decide what to teach, and in what order.", "They create activities and try them out.", "Feedback makes the lessons better."],
    art: (
      <>
        {floor}
        <Person x={44} shirt="#0f766e" long />
        {["Count", "Add", "Multiply"].map((step, i) => (
          <Move key={step} t={0.3 + i * 0.5} x={(1 - i) * 70} y={-60}><Box x={94 + i * 84} y={126 - i * 36} width={78} height={36} fill={["#fde047", "#67e8f9", "#f9a8d4"][i]} /><Label x={133 + i * 84} y={149 - i * 36} fill="#111827">{step}</Label></Move>
        ))}
        <Draw t={2} d="M134 112q4-16 34-16M218 76q4-16 34-16" color="#fff" width={3} />
        {["🎲", "🧩", "📝"].map((item, i) => <Pop key={item} t={2.9 + i * 0.4}><circle cx={132 + i * 84} cy={188} r={22} fill="#fff" {...ink} /><Icon x={132 + i * 84} y={188}>{item}</Icon></Pop>)}
        <Pop t={5.4}><Bubble x={22} y={36} width={96} lines={["More games!"]} tail={44} /></Pop>
        <Pop t={6}><Icon x={158} y={42} size={30}>🔁</Icon><Pill x={216} y={42} text="Better ✓" width={76} /></Pop>
      </>
    ),
  },
  "education/special-education": {
    captions: ["Every learner learns in their own way.", "They teach with pictures, touch and play.", "Small wins are noticed and celebrated."],
    art: (
      <>
        {floor}
        <Person x={70} y={156} shirt="#f59e0b" scale={0.86} />
        <Person x={296} shirt="#0891b2" long skin="#d9a074" />
        <Pop t={0.3}><Icon x={70} y={92} size={34}>🧩</Icon></Pop>
        {[["🖼️", "See"], ["✋", "Touch"], ["⚽", "Play"]].map(([icon, word], i) => (
          <Pop key={word} t={2.9 + i * 0.45}><Box x={120 + i * 46} y={118} width={40} height={56} fill="#fff" /><Icon x={140 + i * 46} y={138} size={22}>{icon}</Icon><Label x={140 + i * 46} y={166} fill="#111827" size={11}>{word}</Label></Pop>
        ))}
        <path d="M112 80h200" {...line("#64748b", 10)} />
        <rect className="clip-grow" style={at(5.4)} x={112} y={75} width={160} height={10} rx={5} fill="#4ade80" />
        {[0, 1, 2].map((i) => <Pop key={i} t={5.8 + i * 0.3}><Icon x={150 + i * 56} y={46} size={32}>🌟</Icon></Pop>)}
        <Pop t={6.6}><Pill x={188} y={196} text="I did it!" /></Pop>
      </>
    ),
  },
};
