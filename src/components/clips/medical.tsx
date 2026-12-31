import { at, Box, Bubble, Doc, Draw, Flash, floor, Icon, ink, Label, line, Move, Person, Pill, Pop, Rise, type Scene, Tick } from "./kit";

const heartbeat = (x: number, y: number) => `M${x} ${y}h18l6-16 9 30 8-22 5 8h26`;

export const medical: Record<string, Scene> = {
  "medical/general-practice": {
    captions: ["A patient explains what feels wrong.", "The doctor listens and examines them.", "They treat it, or send them to a specialist."],
    art: (
      <>
        {floor}
        <Person x={55} shirt="#f97316" sad />
        <Person x={275} shirt="#0f766e" coat skin="#d9a074" />
        <Pop t={0.3}><Bubble x={18} y={40} width={130} lines={["I have a fever", "and a cough."]} tail={55} /></Pop>
        <Rise t={2.9}>
          <path d="M255 168q-34 6-40 34q-4 20 30 14" {...line("#cbd5e1", 5)} />
          <circle cx={248} cy={216} r={10} fill="#94a3b8" {...ink} />
        </Rise>
        <Pop t={3.3}><g transform="translate(150 98)"><Box x={0} y={0} width={66} height={40} fill="#020617" /><Draw t={3.6} d="M6 22h12l5-12 8 22 7-16 4 6h18" color="#4ade80" width={3} /></g></Pop>
        <Pop t={5.4}><Doc x={292} y={38} height={66} color="#0f766e" /><Label x={315} y={32}>Medicine</Label></Pop>
        <Pop t={6.2}><Pill x={206} y={54} text="Care plan ✓" /></Pop>
      </>
    ),
  },
  "medical/surgery": {
    captions: ["The team checks the patient first.", "They operate together with great care.", "Then they watch the patient recover."],
    art: (
      <>
        {floor}
        <Pop t={0.3}><path d="M150 12h60l18 26h-96Z" fill="#cbd5e1" {...ink} /></Pop>
        <path className="clip-caption" style={at(2.9)} d="M132 40h96l34 130H98Z" fill="#fde047" opacity={0.16} />
        <Person x={60} y={128} shirt="#0d9488" cap="#14b8a6" />
        <Person x={300} y={128} shirt="#0d9488" cap="#14b8a6" skin="#c68a5e" />
        <Box x={92} y={172} width={176} height={18} fill="#94a3b8" />
        <path d="M112 190v24M248 190v24" {...line("#94a3b8", 8)} />
        <circle cx={120} cy={156} r={15} fill="#e5b48a" {...ink} />
        <path d="M135 172q4-26 50-24t68 24Z" fill="#38bdf8" {...ink} />
        <Move t={2.9} x={-60} y={-30}><Icon x={150} y={138} size={24}>✂️</Icon></Move>
        <Move t={3.3} x={60} y={-30}><Icon x={214} y={138} size={24}>🩹</Icon></Move>
        <Pop t={0.6}><Box x={258} y={20} width={88} height={54} fill="#020617" /><Draw t={1} d={heartbeat(264, 48)} color="#4ade80" width={3} /></Pop>
        <Pop t={5.4}><Pill x={66} y={40} text="Recovering ✓" /></Pop>
      </>
    ),
  },
  "medical/paediatrics": {
    captions: ["A nervous child comes with a parent.", "The doctor checks growth and vaccines.", "The child feels safe and grows up healthy."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#7c3aed" long />
        <Move t={0.3} x={-50}><Person x={112} y={170} shirt="#f59e0b" scale={0.66} /></Move>
        <Person x={300} shirt="#0f766e" coat />
        <g transform="translate(206 0)">
          <Rise t={2.9}>
            <Box x={-13} y={62} width={26} height={152} fill="#fef3c7" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-13 ${80 + i * 20}h${i % 2 ? 10 : 15}`} {...line("#b45309", 3)} />)}
          </Rise>
        </g>
        <Draw t={3.6} d="M150 176h36" color="#4ade80" />
        <Pop t={3.9}><Icon x={160} y={76} size={30}>💉</Icon></Pop>
        <Pop t={5.4}><Icon x={108} y={96} size={30}>🎈</Icon></Pop>
        <Pop t={5.8}><Pill x={270} y={46} text="Healthy ✓" /></Pop>
      </>
    ),
  },
  "medical/psychiatry": {
    captions: ["A patient shares heavy, tangled thoughts.", "The doctor listens and makes a diagnosis.", "Talk and medicine help the mind feel clearer."],
    art: (
      <>
        {floor}
        <Person x={70} shirt="#64748b" sad />
        <Person x={290} shirt="#0f766e" coat long />
        <Flash t={0.3}>
          <ellipse cx={80} cy={66} rx={52} ry={36} fill="#475569" {...ink} />
          <path d="M48 66q10-26 26-6t-4 18q-18-6 8-24t34 6q4 18-20 14t4-22" {...line("#e2e8f0", 3)} />
        </Flash>
        <Pop t={2.9}><Doc x={240} y={28} width={60} height={62} color="#6d28d9" /><Label x={270} y={22}>Notes</Label></Pop>
        <Pop t={3.6}><Icon x={178} y={122} size={34}>👂</Icon></Pop>
        <Pop t={5.4}><Icon x={80} y={64} size={60}>☀️</Icon><circle cx={70} cy={160} r={9} fill="#f6c9a0" /><path d="M62 156q8 10 16 0" {...line("#111827", 3)} /></Pop>
        <Pop t={5.9}><Icon x={168} y={66} size={30}>💊</Icon><Pill x={182} y={186} text="Feeling better" /></Pop>
      </>
    ),
  },
  "medical/dentistry": {
    captions: ["They examine teeth and gums.", "They clean and fill a damaged tooth.", "They teach habits that keep smiles healthy."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#0ea5e9" coat cap="#0ea5e9" />
        <Pop t={0.3}>
          <path d="M132 62q22-20 48-4 26-16 48 4 18 24 2 58-8 18-12 52-4 20-16 4-6-40-22-40t-22 40q-12 16-16-4-4-34-12-52-16-34 2-58Z" fill="#f8fafc" {...ink} />
        </Pop>
        <Flash t={0.9}><circle cx={200} cy={88} r={13} fill="#57534e" /></Flash>
        <Flash t={3}><Icon x={214} y={76} size={34}>🪥</Icon></Flash>
        <Pop t={4.6}><circle cx={200} cy={88} r={11} fill="#cbd5e1" {...ink} /></Pop>
        <Move t={0.8} x={-60} y={30}><path d="M80 150 150 104" {...line("#cbd5e1", 6)} /><circle cx={156} cy={100} r={10} {...line("#cbd5e1", 5)} /></Move>
        <Pop t={5.4}><Icon x={300} y={78} size={44}>🪥</Icon><Pill x={300} y={130} text="Twice a day" fill="#0284c7" /></Pop>
        <Pop t={6}><Icon x={130} y={48} size={24}>✨</Icon><Icon x={240} y={140} size={24}>✨</Icon></Pop>
      </>
    ),
  },
  "medical/speech-language-therapy": {
    captions: ["A child finds some sounds hard to say.", "They practise through speech games.", "Soon the words come out clearly."],
    art: (
      <>
        {floor}
        <Person x={80} y={156} shirt="#f59e0b" scale={0.85} />
        <Person x={290} shirt="#be185d" long />
        <Flash t={0.4}><Bubble x={28} y={46} width={110} lines={["Wa… wabbit?"]} tail={80} /></Flash>
        {[["R", "#f472b6"], ["S", "#38bdf8"], ["L", "#4ade80"]].map(([letter, colour], i) => (
          <Pop key={letter} t={2.9 + i * 0.4}><Box x={130 + i * 38} y={150} width={32} height={32} fill={colour} /><Label x={146 + i * 38} y={172} fill="#111827" size={18}>{letter}</Label></Pop>
        ))}
        <Pop t={3.2}><Bubble x={226} y={48} width={104} lines={["Rrr… rabbit"]} tail={290} /></Pop>
        <Pop t={5.4}><Bubble x={28} y={46} width={110} lines={["Rabbit! 🐇"]} tail={80} fill="#dcfce7" /></Pop>
        <Pop t={6}><Icon x={182} y={76} size={38}>⭐</Icon></Pop>
      </>
    ),
  },
  "medical/pharmacy": {
    captions: ["They check every prescription for mistakes.", "They spot medicines that clash.", "They explain how to take it safely."],
    art: (
      <>
        {floor}
        {[0, 1].map((row) => (
          <g key={row}>
            <path d={`M186 ${66 + row * 50}h154`} {...line("#cbd5e1", 5)} />
            {[0, 1, 2, 3].map((i) => <Box key={i} x={196 + i * 36} y={36 + row * 50} width={24} height={28} rx={5} fill={["#f87171", "#60a5fa", "#4ade80", "#fbbf24"][(i + row) % 4]} />)}
          </g>
        ))}
        <Person x={285} shirt="#0f766e" coat />
        <Person x={45} shirt="#8b5cf6" skin="#c68a5e" />
        <Rise t={0.3}><Doc x={118} y={46} width={54} height={70} color="#0f766e" /></Rise>
        <Move t={0.9} x={-20} y={-30}><Icon x={168} y={108} size={30}>🔍</Icon></Move>
        <Flash t={2.9}><Pill x={140} y={146} text="💊 + 💊 clash!" fill="#dc2626" width={120} /></Flash>
        <Pop t={5.4}><Bubble x={208} y={56} width={130} lines={["One tablet", "after food."]} tail={285} fill="#dcfce7" /></Pop>
        <Pop t={6.2}><Tick x={176} y={186} r={18} /></Pop>
      </>
    ),
  },
  "medical/occupational-therapy": {
    captions: ["Daily tasks can feel hard after an injury.", "They practise movements step by step.", "The person can dress, write and play again."],
    art: (
      <>
        {floor}
        <Person x={60} shirt="#0284c7" />
        <Person x={300} shirt="#0f766e" skin="#d9a074" long />
        <Box x={112} y={174} width={136} height={12} fill="#b45309" />
        <Flash t={0.3}><Icon x={150} y={150} size={38}>👕</Icon><Icon x={206} y={150} size={34}>🥄</Icon><Label x={180} y={70} size={22} fill="#fca5a5">?</Label></Flash>
        {[0, 1, 2].map((i) => (
          <Pop key={i} t={2.9 + i * 0.6}><circle cx={124 + i * 56} cy={94} r={22} fill="#fde047" {...ink} /><Label x={124 + i * 56} y={101} fill="#111827" size={18}>{i + 1}</Label></Pop>
        ))}
        <Draw t={3.2} d="M146 94h12M202 94h12" color="#fde047" />
        <Pop t={5.4}><Icon x={140} y={150} size={36}>✏️</Icon><Icon x={186} y={150} size={36}>🧩</Icon><Icon x={228} y={152} size={30}>👕</Icon></Pop>
        <Pop t={6}><Pill x={180} y={42} text="I can do it! ✓" /></Pop>
      </>
    ),
  },
  "medical/nursing": {
    captions: ["They check temperature and blood pressure.", "They give medicine on time, day and night.", "They spot changes and tell the doctor fast."],
    art: (
      <>
        {floor}
        <Box x={20} y={176} width={150} height={20} fill="#94a3b8" />
        <path d="M24 160v54M166 196v18" {...line("#94a3b8", 8)} />
        <circle cx={54} cy={154} r={18} fill="#e5b48a" {...ink} />
        <path d="M70 176q0-30 46-26t52 26Z" fill="#38bdf8" {...ink} />
        <Person x={214} shirt="#0891b2" cap="#f8fafc" long />
        <Pop t={0.3}><Box x={30} y={46} width={104} height={62} fill="#020617" /><Label x={82} y={68}>37.0 °C</Label><Draw t={0.8} d={heartbeat(46, 90)} color="#4ade80" width={3} /></Pop>
        <Pop t={2.9}><Icon x={160} y={130} size={30}>💊</Icon><Icon x={188} y={44} size={28}>🌙</Icon><Icon x={226} y={44} size={28}>🕘</Icon></Pop>
        <Move t={5.4} x={60}><Person x={322} shirt="#0f766e" coat /></Move>
        <Pop t={6.1}><Bubble x={196} y={66} width={104} lines={["BP has risen!"]} tail={228} /></Pop>
      </>
    ),
  },
  "medical/radiology": {
    captions: ["They prepare the patient for a scan.", "The machine takes pictures inside the body.", "They study the images to find the problem."],
    art: (
      <>
        {floor}
        <circle cx={100} cy={120} r={76} fill="#cbd5e1" {...ink} />
        <circle cx={100} cy={120} r={46} fill="#0f172a" {...ink} />
        <Move t={0.3} x={-90}>
          <Box x={40} y={150} width={130} height={14} fill="#64748b" />
          <circle cx={110} cy={136} r={13} fill="#e5b48a" {...ink} />
          <path d="M122 150q10-20 44 0Z" fill="#38bdf8" {...ink} />
        </Move>
        <circle className="clip-wave" style={at(2.9)} cx={100} cy={120} r={62} {...line("#22d3ee", 5)} />
        <Pop t={3.3}>
          <Box x={198} y={36} width={100} height={130} fill="#020617" />
          <path d="M248 52v98" {...line("#e2e8f0", 7)} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M214 ${74 + i * 17}q14-16 34-6q20-10 34 6`} {...line("#e2e8f0", 4)} />)}
        </Pop>
        <circle className="clip-pulse" style={at(5.4)} cx={272} cy={104} r={15} {...line("#f87171", 5)} />
        <Person x={326} shirt="#0f766e" coat cap="#0f766e" />
        <Pop t={6}><Pill x={226} y={194} text="Found it ✓" /></Pop>
      </>
    ),
  },
};
