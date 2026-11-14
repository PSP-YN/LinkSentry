import { useMemo, useState } from 'react'
import { ShieldCheck, ShieldAlert, Search, Link2, FileText, Clock3, Activity, ArrowUpRight, Copy, Download, RotateCcw, Zap, ChevronRight, LockKeyhole, Globe2, ScanLine } from 'lucide-react'

type Finding = { title: string; detail: string; severity: 'high'|'medium'|'low'; points: number }
type Report = { input: string; score: number; level: string; findings: Finding[]; host: string; kind: string; time: string }

const shorteners = ['bit.ly','tinyurl.com','t.co','cutt.ly','is.gd','rb.gy','shorturl.at']
const riskyTlds = ['.zip','.mov','.click','.top','.xyz','.work','.country','.gq','.tk']
const brands = ['google','microsoft','apple','amazon','paypal','netflix','instagram','facebook','sbi','hdfc','icici','axis']
const urgency = ['urgent','immediately','within 24 hours','suspended','blocked','verify now','act now','limited time','final warning','account will be closed']
const credential = ['password','otp','one-time password','pin','cvv','card number','bank details','login',' sign in','verify your account']

function analyze(raw: string): Report {
  const input = raw.trim()
  const urlMatch = input.match(/(?:https?:\/\/|www\.)[^\s<>"']+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s<>"']*)?/i)
  const candidate = urlMatch?.[0] || ''
  let parsed: URL | null = null
  try { parsed = new URL(/^https?:\/\//i.test(candidate) ? candidate : 'https://' + candidate) } catch {}
  const host = parsed?.hostname.toLowerCase() || 'No URL detected'
  const lower = input.toLowerCase()
  const findings: Finding[] = []
  const add = (title:string, detail:string, severity:Finding['severity'], points:number) => findings.push({title,detail,severity,points})
  if (!candidate) add('No URL found','Paste a full link or a message containing a URL to inspect its destination.','low',0)
  if (parsed && parsed.protocol !== 'https:') add('Unencrypted connection','This link uses HTTP. Data sent to the site may not be protected in transit.','high',22)
  if (parsed && (parsed.username || parsed.password || candidate.includes('@'))) add('Misleading URL structure','An @ symbol or embedded credentials can disguise the destination host.','high',28)
  if (parsed && /^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.hostname)) add('IP address used as destination','The link points directly to an IP address instead of a recognizable domain.','medium',16)
  if (parsed && shorteners.includes(parsed.hostname)) add('Shortened destination','The final destination is hidden behind a URL shortener. Expand it before trusting it.','medium',14)
  if (parsed && riskyTlds.some(t => parsed!.hostname.endsWith(t))) add('Unusual top-level domain',`The domain ends in ${riskyTlds.find(t => parsed!.hostname.endsWith(t))}, which deserves additional scrutiny.`,'medium',12)
  if (parsed && (parsed.hostname.split('.').length > 4 || parsed.hostname.length > 40)) add('Unusual domain structure','The hostname is unusually long or deeply nested. Check the registered domain carefully.','medium',10)
  if (parsed && /xn--/i.test(parsed.hostname)) add('Internationalized domain encoding','Punycode can be used in lookalike domains. Verify the exact spelling.','high',22)
  const brand = brands.find(b => parsed && parsed.hostname.includes(b) && ![b + '.com', b + '.in', b + '.co.in', b + '.org'].some(root => parsed!.hostname === root || parsed!.hostname.endsWith('.' + root)))
  if (brand && parsed) add('Possible brand impersonation',`The hostname contains “${brand}” but is not an obvious official ${brand} domain.`,'high',24)
  const urgent = urgency.find(w => lower.includes(w))
  if (urgent) add('Urgency or pressure language',`The message uses “${urgent}”, a common pressure tactic used to rush decisions.`,'medium',12)
  const cred = credential.find(w => lower.includes(w))
  if (cred) add('Sensitive information requested',`The message references “${cred.trim()}”. Never share passwords, OTPs, PINs or card security codes through an unsolicited link.`,'high',24)
  if (/\b(prize|winner|claim reward|free gift|cashback)\b/i.test(input)) add('Unexpected reward claim','Unexpected prizes and rewards are commonly used as lures. Verify through the official app or website.','medium',10)
  if (findings.length === 0) add('No obvious red flags detected','This quick heuristic scan did not find the listed warning patterns. It does not prove the link is safe.','low',0)
  const score = Math.min(100, findings.reduce((n,f)=>n+f.points,0))
  const level = score >= 55 ? 'High risk' : score >= 25 ? 'Suspicious' : 'Lower risk'
  return {input,score,level,findings,host,kind:candidate?'URL + message':'Message only',time:new Date().toLocaleString()}
}
const examples = [
  {label:'Suspicious bank SMS',text:'URGENT: Your SBI account will be suspended. Verify now at http://sbi-secure-check.xyz/login and enter your OTP immediately.'},
  {label:'Lookalike payment link',text:'Your PayPal payment failed. Sign in to restore access: http://paypaI-security-check.xyz/login?verify=account'},
  {label:'Ordinary website',text:'https://www.wikipedia.org/'}
]

export default function App() {
  const [value,setValue] = useState('')
  const [report,setReport] = useState<Report|null>(null)
  const [history,setHistory] = useState<Report[]>([])
  const [tab,setTab] = useState<'scan'|'how'>('scan')
  const [copied,setCopied] = useState(false)
  const risk = report?.score ?? 0
  const gauge = useMemo(()=>({background:`conic-gradient(${risk>=55?'#ff5b62':risk>=25?'#ffb454':'#55d6a0'} ${risk*3.6}deg, #1b2a34 0deg)`}),[risk])
  function runScan(text=value){ if(!text.trim()) return; const next=analyze(text); setReport(next); setHistory(old=>[next,...old].slice(0,6)); setTab('scan') }
  async function downloadReport(){ if(!report) return; const { jsPDF } = await import('jspdf'); const doc=new jsPDF(); let y=18; doc.setFont('helvetica','bold'); doc.setFontSize(18); doc.text('LINKSENTRY SECURITY REPORT',14,y); y+=10; doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.text(`Generated: ${report.time}`,14,y); y+=9; doc.setFont('helvetica','bold'); doc.text('ASSESSMENT',14,y); y+=7; doc.setFont('helvetica','normal'); doc.text(`Risk indicator: ${report.score}/100 — ${report.level}`,14,y); y+=6; doc.text(`Destination: ${report.host}`,14,y); y+=6; doc.text(`Input type: ${report.kind}`,14,y); y+=10; doc.setFont('helvetica','bold'); doc.text('EVIDENCE & SIGNALS',14,y); y+=7; report.findings.forEach(f=>{ const lines=doc.splitTextToSize(`[${f.severity.toUpperCase()}] ${f.title} (+${f.points}) — ${f.detail}`,180); if(y+lines.length*5>275){doc.addPage();y=18} doc.setFont('helvetica','normal');doc.text(lines,14,y);y+=lines.length*5+4 }); if(y+24>275){doc.addPage();y=18} doc.setFont('helvetica','bold');doc.text('LIMITATIONS',14,y);y+=6;doc.setFont('helvetica','normal');doc.text(doc.splitTextToSize('Heuristic analysis only. This report does not prove that a destination is safe or malicious. LinkSentry does not query live threat-intelligence feeds or inspect the destination website. Verify important requests through the organisation’s official app or known website.',180),14,y); doc.save('linksentry-security-report.pdf') }
  async function copyReport(){ if(!report) return; await navigator.clipboard.writeText(`LinkSentry: ${report.level} (${report.score}/100)\nDestination: ${report.host}\n\n${report.findings.map(f=>f.title+': '+f.detail).join('\n')}\n\nHeuristic scan only — not a guarantee of safety.`); setCopied(true); setTimeout(()=>setCopied(false),1600) }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><div><b>LINKSENTRY</b><small>THREAT EXPLAINER</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <button className={tab==='scan'?'nav active':'nav'} onClick={()=>setTab('scan')}><ScanLine size={17}/> Link analysis</button>
      <button className={tab==='how'?'nav active':'nav'} onClick={()=>setTab('how')}><Activity size={17}/> How it works</button>
      <div className="side-label history-label">RECENT SCANS</div>
      {history.length===0?<p className="empty-history">Your recent scans will appear here.</p>:history.map((h,i)=><button className="history-item" key={i} onClick={()=>{setReport(h);setValue(h.input);setTab('scan')}}><span className={h.score>=55?'dot red':h.score>=25?'dot amber':'dot green'}/><span>{h.host==='No URL detected'?'Message analysis':h.host}</span><small>{h.score}</small></button>)}
      <div className="sidebar-bottom"><div className="privacy"><LockKeyhole size={15}/><span><b>Privacy-first</b><small>Analysis runs in your browser</small></span></div><small className="version">LINKSENTRY / PROTOTYPE 1.0</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{tab==='scan'?'Link analysis':'Methodology'}</b></div><div className="top-right"><span className="live-dot"/> LOCAL ANALYSIS <span className="avatar">LS</span></div></header>
      {tab==='scan'?<div className="content">
        <div className="eyebrow"><span/> PERSONAL CYBER DEFENCE</div>
        <h1>Know before<br/><em>you click.</em></h1>
        <p className="intro">Inspect suspicious links and messages. Get a transparent risk assessment, understand the warning signs, and make a safer decision.</p>
        <section className="scan-card">
          <div className="card-heading"><div><div className="section-kicker">NEW ANALYSIS</div><h2>Inspect a link or message</h2></div><span className="secure-pill"><LockKeyhole size={13}/> PRIVATE BY DESIGN</span></div>
          <textarea value={value} onChange={e=>setValue(e.target.value)} placeholder="Paste a suspicious URL or the full message you received..." />
          <div className="scan-actions"><span><Link2 size={14}/> URL + text supported</span><button className="scan-btn" onClick={()=>runScan()} disabled={!value.trim()}><Search size={16}/> Analyse threat <ArrowUpRight size={15}/></button></div>
          <div className="examples"><span>TRY A SAMPLE</span>{examples.map(ex=><button key={ex.label} onClick={()=>{setValue(ex.text);runScan(ex.text)}}>{ex.label}</button>)}</div>
        </section>
        {report?<section className="results">
          <div className="result-head"><div><div className="section-kicker">ANALYSIS COMPLETE</div><h2>Threat assessment</h2></div><div className="result-tools"><button onClick={copyReport}><Copy size={14}/>{copied?'Copied':'Copy summary'}</button><button onClick={downloadReport}><Download size={14}/> Export report</button><button onClick={()=>{setReport(null);setValue('')}}><RotateCcw size={14}/></button></div></div>
          <div className="result-grid">
            <div className="score-card"><div className="score-ring" style={gauge}><div><strong>{report.score}</strong><small>/ 100</small></div></div><div className={report.score>=55?'risk high':report.score>=25?'risk medium':'risk low'}>{report.level}</div><p>Heuristic risk indicator</p></div>
            <div className="details-card"><div className="detail-line"><span><Globe2 size={15}/> Detected destination</span><b>{report.host}</b></div><div className="detail-line"><span><FileText size={15}/> Input type</span><b>{report.kind}</b></div><div className="detail-line"><span><Clock3 size={15}/> Analysed</span><b>{report.time}</b></div><div className="recommendation"><ShieldAlert size={17}/><span><b>{report.score>=55?'Do not open this link':report.score>=25?'Verify before proceeding':'Stay cautious'}</b><small>{report.score>=55?'Avoid entering information. Visit the service using its official app or a known address.':report.score>=25?'Check the registered domain independently. Do not provide credentials or payment details.':'No listed red flags were found. This scan cannot establish that a website is safe.'}</small></span></div></div>
          </div>
          <div className="findings"><div className="findings-title"><h3>Evidence & signals</h3><span>{report.findings.length} signals evaluated</span></div>{report.findings.map((f,i)=><div className="finding" key={i}><span className={`severity ${f.severity}`}>{f.severity}</span><div><b>{f.title}</b><p>{f.detail}</p></div><strong>+{f.points}</strong></div>)}</div>
          <p className="disclaimer">Important: LinkSentry uses transparent client-side heuristics. It does not query threat-intelligence feeds, verify domain ownership, or guarantee that a link is safe. When uncertain, navigate to the organisation through its official app or a saved bookmark.</p>
        </section>:<div className="empty-state"><div className="empty-icon"><Activity size={20}/></div><div><b>Your analysis will appear here</b><p>Paste a link or message above, or choose a sample to see the scanner in action.</p></div></div>}
      </div>:<div className="content how-content"><div className="eyebrow"><span/> TRANSPARENT BY DESIGN</div><h1>Signals, not<br/><em>black boxes.</em></h1><p className="intro">LinkSentry explains the observable indicators behind its assessment. It is a first-pass screening aid, not a substitute for a security product or human investigation.</p><div className="method-grid">{[['01','URL structure','Protocol, IP-based hosts, embedded credentials, URL shorteners and unusual domain patterns.'],['02','Domain signals','Unusual top-level domains, punycode and possible brand-name impersonation.'],['03','Message language','Urgency, threats, account suspension claims, unexpected rewards and requests for sensitive data.'],['04','Explainable scoring','Each signal contributes a visible weight. The score is capped at 100 and every finding is shown.']].map(x=><div className="method" key={x[0]}><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div><div className="method-note"><Zap size={18}/><p><b>What this prototype deliberately does not claim</b><br/>It does not crawl websites, execute links, inspect certificates, or call a live threat-intelligence service. A low score means no configured warning patterns were detected — not that a link is safe.</p></div></div>}
      <footer><span>LINKSENTRY © 2026</span><span>EXPLAINABLE SECURITY FOR EVERYONE</span></footer>
    </main>
  </div>
}