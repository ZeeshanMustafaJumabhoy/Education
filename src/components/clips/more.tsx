import { at, Box, Bubble, Doc, Draw, Flash, floor, Icon, ink, Label, line, Move, Person, Pill, Pop, Rise, type Scene, Tick } from "./kit";

const gear = (x: number, y: number, r: number, t: number, color: string) => (
  <g className="clip-spin" style={at(t)}>
    {[0, 45, 90, 135].map((a) => <rect key={a} x={x - 6} y={y - r - 8} width={12} height={(r + 8) * 2} rx={3} fill={color} transform={`rotate(${a} ${x} ${y})`} />)}
    <circle cx={x} cy={y} r={r} fill={color} {...ink} />
    <circle cx={x} cy={y} r={r * 0.35} fill="#1f2937" />
  </g>
);

const columns = (x: number, y: number, t: number, heights: number[], color: string) =>
  heights.map((height, i) => <rect key={i} className="clip-up" style={at(t + i * 0.2)} x={x + i * 30} y={y - height} width={22} height={height} rx={3} fill={color} {...ink} />);

export const more: Record<string, Scene> = {
  "business/entrepreneurship": {
    captions: ["They spot a problem people face.", "They build a small first version.", "Customers like it and the business grows."],
    art: (
      <>
        {floor}
        <Person x={52} shirt="#7c3aed" />
        <Person x={310} shirt="#f97316" skin="#c68a5e" sad />
        <Flash t={0.3}><Bubble x={222} y={46} width={122} lines={["My water gets", "warm too fast!"]} tail={310} /></Flash>
        <Pop t={1.6}><Icon x={52} y={80} size={36}>💡</Icon></Pop>
        <Move t={2.9} x={-90}><Icon x={180} y={130} size={48}>🧊</Icon></Move>
        <Pop t={3.6}><Icon x={232} y={130} size={28}>🔧</Icon><Pill x={180} y={84} text="Version 1" fill="#fde047" color="#111827" /></Pop>
        <Pop t={5.4}><Icon x={310} y={80} size={34}>😍</Icon></Pop>
        {columns(138, 208, 5.6, [18, 30, 46], "#4ade80")}
        <Pop t={6.6}><Icon x={180} y={46} size={40}>🚀</Icon></Pop>
      </>
    ),
  },
  "business/actuarial-science": {
    captions: ["They study data about past events.", "They estimate how likely each risk is.", "Their advice sets fair insurance and savings."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#1d4ed8" />
        {["🚗", "🏠", "🏥"].map((item, i) => <Pop key={item} t={0.3 + i * 0.4}><circle cx={128 + i * 76} cy={50} r={24} fill="#fff" {...ink} /><Icon x={128 + i * 76} y={50}>{item}</Icon></Pop>)}
        {[["4%", 0.04], ["1%", 0.01], ["2%", 0.02]].map(([percent, share], i) => (
          <Pop key={String(percent)} t={2.9 + i * 0.4}>
            <circle cx={128 + i * 76} cy={118} r={28} fill="#334155" {...ink} />
            <circle cx={128 + i * 76} cy={118} r={21} {...line("#fbbf24", 8)} pathLength={1} strokeDasharray={`${Number(share) * 8} 1`} />
            <Label x={128 + i * 76} y={123}>{percent}</Label>
          </Pop>
        ))}
        <Pop t={5.4}><Icon x={158} y={182} size={42}>☂️</Icon></Pop>
        <Pop t={6}><Pill x={256} y={184} text="Fair price ✓" /></Pop>
      </>
    ),
  },
  "business/marketing": {
    captions: ["They find out what people really need.", "They design an honest message.", "They measure what worked and improve."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#db2777" long />
        {[["#0ea5e9", "#f6c9a0"], ["#22c55e", "#c68a5e"]].map(([shirt, skin], i) => <Person key={shirt} x={262 + i * 62} y={170} shirt={shirt} skin={skin} scale={0.66} />)}
        <Pop t={0.3}><Bubble x={232} y={78} width={112} lines={["Cheap school", "bags?"]} tail={262} /></Pop>
        <Rise t={2.9}><Box x={92} y={36} width={136} height={106} fill="#fde047" /><Icon x={160} y={76} size={42}>🎒</Icon><Label x={160} y={124} fill="#111827">Strong. Fair price.</Label></Rise>
        <Pop t={3.8}><Icon x={70} y={92} size={34}>📣</Icon></Pop>
        {columns(114, 208, 5.4, [18, 30, 48], "#38bdf8")}
        <Pop t={6.4}><Pill x={292} y={46} text="It works! ✓" /></Pop>
      </>
    ),
  },
  "accounts-finance/chartered-accountancy": {
    captions: ["They prepare a company's accounts.", "They check every record is true.", "They explain the numbers and advise on tax."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#1e3a8a" />
        <Rise t={0.3}>
          <Box x={104} y={30} width={140} height={150} fill="#fff" />
          <Label x={174} y={52} fill="#111827">Accounts</Label>
          {[["Sales", "900"], ["Costs", "600"], ["Profit", "300"]].map(([row, value], i) => (
            <g key={row}><Label x={136} y={82 + i * 30} fill="#475569">{row}</Label><Label x={208} y={82 + i * 30} fill="#111827">{value}</Label><path d={`M116 ${90 + i * 30}h116`} {...line("#cbd5e1", 2)} /></g>
          ))}
        </Rise>
        {[0, 1, 2].map((i) => <Pop key={i} t={2.9 + i * 0.6}><Tick x={246} y={78 + i * 30} r={12} /></Pop>)}
        <Move t={2.9} x={0} y={-50}><Icon x={106} y={128} size={32}>🔍</Icon></Move>
        <Person x={310} shirt="#059669" skin="#c68a5e" long />
        <Pop t={5.4}><Bubble x={258} y={40} width={88} lines={["Tax due:", "paid right."]} tail={310} fill="#dcfce7" /></Pop>
        <Pop t={6.2}><Pill x={174} y={198} text="True and fair ✓" /></Pop>
      </>
    ),
  },
  "accounts-finance/audit-and-financial-planning": {
    captions: ["They build a budget for the year.", "They compare the plan with real spending.", "They catch problems early and warn the team."],
    art: (
      <>
        {floor}
        <Person x={44} shirt="#0f766e" skin="#d9a074" />
        <path d="M96 30v164h244" {...line("#cbd5e1", 4)} />
        {[0, 1, 2, 3].map((i) => <rect key={i} className="clip-up" style={at(0.3 + i * 0.25)} x={112 + i * 56} y={106} width={22} height={88} rx={3} fill="#60a5fa" {...ink} />)}
        <Rise t={0.3}><Label x={130} y={44} fill="#93c5fd">■ Plan</Label></Rise>
        {[80, 86, 92, 140].map((height, i) => <rect key={i} className="clip-up" style={at(2.9 + i * 0.35)} x={136 + i * 56} y={194 - height} width={22} height={height} rx={3} fill={i === 3 ? "#f87171" : "#4ade80"} {...ink} />)}
        <Rise t={2.9}><Label x={196} y={44} fill="#86efac">■ Real</Label></Rise>
        <circle className="clip-pulse" style={at(5.4)} cx={315} cy={56} r={18} fill="#dc2626" {...ink} />
        <Pop t={5.4}><Label x={315} y={63} size={20}>!</Label></Pop>
        <Pop t={6}><Pill x={214} y={76} text="Over budget!" fill="#dc2626" /></Pop>
      </>
    ),
  },
  "engineering/mechanical-engineering": {
    captions: ["They sketch and model the parts.", "They calculate forces, then build and test.", "The machine moves just as designed."],
    art: (
      <>
        {floor}
        <Person x={46} shirt="#ea580c" cap="#fde047" />
        <Pop t={0.3}><Box x={92} y={28} width={112} height={86} fill="#1d4ed8" /></Pop>
        <Draw t={0.8} d="M118 52h60v38h-60zM132 71a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M118 102h60" color="#e0f2fe" width={2.5} />
        <Pop t={2.9}><Pill x={272} y={40} text="F = m × a" fill="#fff" color="#111827" /></Pop>
        <Pop t={3.4}>{gear(160, 160, 26, 5.4, "#94a3b8")}</Pop>
        <Pop t={3.8}>{gear(214, 144, 18, 5.4, "#fbbf24")}</Pop>
        <Move t={4.2} x={70}><Box x={252} y={136} width={78} height={60} fill="#cbd5e1" /><Icon x={291} y={166} size={36}>🤖</Icon></Move>
        <Pop t={5.8}><Icon x={292} y={96} size={34}>⚙️</Icon><Tick x={118} y={190} r={16} /></Pop>
      </>
    ),
  },
  "engineering/telecommunication": {
    captions: ["They plan where towers and cables go.", "Signals carry calls and internet through the air.", "They find faults and keep people connected."],
    art: (
      <>
        {floor}
        <Rise t={0.3}>
          <path d="M150 214 180 66l30 148M160 166h40M168 128h24M160 166l32-38M200 166l-32-38" {...line("#cbd5e1", 5)} />
          <circle cx={180} cy={62} r={8} fill="#f87171" {...ink} />
        </Rise>
        {[24, 42, 60].map((r, i) => <circle key={r} className="clip-wave" style={at(2.9 + i * 0.3)} cx={180} cy={62} r={r} {...line("#22d3ee", 3)} />)}
        <Pop t={2.9}><Icon x={46} y={72} size={46}>📱</Icon></Pop>
        <Pop t={3.4}><Icon x={314} y={72} size={46}>💻</Icon></Pop>
        <Draw t={3.8} d="M180 62Q120 20 66 62M180 62Q240 20 294 62" color="#fde047" />
        <Person x={76} shirt="#0e7490" cap="#f97316" />
        <Flash t={5.2}><Pill x={262} y={160} text="Fault! ✗" fill="#dc2626" /></Flash>
        <Pop t={6.4}><Icon x={232} y={188} size={28}>🔧</Icon><Pill x={298} y={188} text="Fixed ✓" /></Pop>
      </>
    ),
  },
  "emerging/interior-architecture": {
    captions: ["They listen and measure the space.", "They draw a plan of the room.", "The room becomes useful, safe and beautiful."],
    art: (
      <>
        {floor}
        <path d="M84 30h220v176H84Z" {...line("#cbd5e1", 4)} fill="#1e293b" />
        <Draw t={0.4} d="M96 196h196" color="#fde047" />
        <Pop t={1.1}><Pill x={194} y={182} text="4.5 m" fill="#fde047" color="#111827" /></Pop>
        <Flash t={2.9}><path d="M104 116h70v50h-70zM208 62h72v34h-72zM230 126h50v54h-50z" {...line("#67e8f9", 3)} strokeDasharray="8 6" /></Flash>
        <Move t={5.4} x={-80}><Icon x={140} y={144} size={58}>🛋️</Icon></Move>
        <Move t={5.7} x={0} y={-70}><Icon x={194} y={68} size={36}>💡</Icon></Move>
        <Move t={6} x={70}><Icon x={258} y={148} size={52}>🪴</Icon></Move>
        <Pop t={6.3}><Box x={214} y={56} width={64} height={46} fill="#7dd3fc" /><path d="M246 56v46M214 79h64" {...line("#111827", 3)} /></Pop>
        <Person x={42} shirt="#b45309" long />
      </>
    ),
  },
  "emerging/fine-arts": {
    captions: ["They sketch and try out ideas.", "They practise technique, layer by layer.", "Their work is shown to the world."],
    art: (
      <>
        {floor}
        <path d="M150 190l-20 26M250 190l20 26" {...line("#b45309", 7)} />
        <Box x={126} y={38} width={148} height={152} fill="#fff" />
        <Draw t={0.4} d="M140 170q30-50 56-20q22-44 62-10M206 82a18 18 0 1 0 36 0a18 18 0 1 0 -36 0" color="#475569" width={3} />
        <Rise t={2.9}><path d="M129 160q34-40 66-16q28-38 76-6v49H129Z" fill="#22c55e" /></Rise>
        <Pop t={3.6}><circle cx={224} cy={82} r={18} fill="#fbbf24" /></Pop>
        <Rise t={4.2}><path d="M129 176q40-20 70 0t72-4v15H129Z" fill="#0ea5e9" /></Rise>
        <Person x={60} shirt="#c026d3" long />
        <Move t={2.9} x={-40} y={30}><Icon x={112} y={130} size={34}>🖌️</Icon></Move>
        <Pop t={1}><Icon x={60} y={76} size={32}>🎨</Icon></Pop>
        <Pop t={5.4}><path d="M122 34h156v160H122Z" {...line("#fbbf24", 9)} /></Pop>
        {[0, 1].map((i) => <Pop key={i} t={5.9 + i * 0.3}><Person x={300 + i * 36} y={180} shirt={["#475569", "#be123c"][i]} scale={0.56} /><Icon x={300 + i * 36} y={136} size={20}>👏</Icon></Pop>)}
      </>
    ),
  },
  "emerging/criminology": {
    captions: ["They study where and when crime happens.", "They interview people with care.", "Their ideas help prevent crime fairly."],
    art: (
      <>
        {floor}
        <Box x={22} y={24} width={166} height={120} fill="#e2e8f0" />
        <path d="M22 66h166M22 106h166M76 24v120M134 24v120" {...line("#94a3b8", 4)} />
        {[[104, 86], [120, 74], [96, 70], [156, 126], [48, 46]].map(([x, y], i) => <Pop key={i} t={0.3 + i * 0.3}><circle cx={x} cy={y} r={7} fill="#dc2626" {...ink} /></Pop>)}
        <circle className="clip-wave" style={at(1.8)} cx={108} cy={78} r={30} {...line("#dc2626", 4)} />
        <Person x={250} shirt="#4338ca" />
        <Person x={326} shirt="#0f766e" skin="#c68a5e" />
        <Pop t={2.9}><Bubble x={226} y={44} width={118} lines={["It is very dark", "here at night."]} tail={326} /></Pop>
        <Pop t={5.4}><Icon x={106} y={60} size={38}>💡</Icon></Pop>
        <Pop t={6}><Pill x={104} y={172} text="Light the street ✓" /></Pop>
        <Pop t={6.5}><Icon x={104} y={208} size={30}>🏘️</Icon></Pop>
      </>
    ),
  },
  "media/media-and-journalism": {
    captions: ["They find a story and check the facts.", "They interview people and record.", "The truth reaches people before the deadline."],
    art: (
      <>
        {floor}
        <Person x={50} shirt="#b91c1c" long />
        <Pop t={0.3}><Doc x={122} y={38} width={60} height={70} /></Pop>
        <Move t={0.8} x={60} y={-20}><Icon x={182} y={104} size={32}>🔍</Icon></Move>
        <Pop t={2}><Pill x={152} y={136} text="Fact ✓" /></Pop>
        <Person x={308} shirt="#1d4ed8" skin="#c68a5e" />
        <Move t={2.9} x={-90}><Icon x={258} y={150} size={40}>🎤</Icon></Move>
        <Pop t={3.4}><Bubble x={236} y={48} width={108} lines={["I saw it", "myself."]} tail={308} /></Pop>
        <Flash t={3.6}><circle className="clip-pulse" style={at(3.6)} cx={104} cy={30} r={9} fill="#ef4444" /><Label x={136} y={35}>REC</Label></Flash>
        <Rise t={5.4}><Box x={118} y={154} width={112} height={56} fill="#f8fafc" /><Label x={174} y={174} fill="#111827">NEWS</Label><path d="M130 188h88M130 199h60" {...line("#64748b", 4)} /></Rise>
        <Pop t={6.3}><Icon x={212} y={36} size={36}>📡</Icon></Pop>
      </>
    ),
  },
};
