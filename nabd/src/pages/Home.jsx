import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Heart, HeartPulse, MapPin, ShieldCheck, Users, Activity,
  Clock, ChevronLeft, Droplet, Hospital, Zap, UserRoundPlus, Search,
  CalendarDays, CheckCircle2, Siren
} from 'lucide-react'
import { initialRequests, donors } from '../data/demo'
import { RequestCard } from '../components/UI'

const stats = [
  { value: '+12,480', label: 'متبرع مسجل', icon: Users },
  { value: '+8,300', label: 'حالة تم تلبيتها', icon: Droplet },
  { value: '+320', label: 'مستشفى ومركز دم متعاون', icon: Hospital },
]
const benefits = [
  { title: 'آمن وموثوق', desc: 'بياناتك محمية وخصوصيتك محفوظة دائمًا.', icon: ShieldCheck },
  { title: 'الأقرب إليك', desc: 'نساعدك في إيجاد متبرعين قريبين من موقعك.', icon: MapPin },
  { title: 'استجابة سريعة', desc: 'تنبيهات فورية لطلبات التبرع ومتابعة لحظية.', icon: Zap },
]
const steps = [
  { n: '1', title: 'أنشئ حسابك', desc: 'سجّل بياناتك في دقائق.', icon: UserRoundPlus },
  { n: '2', title: 'حدد دورك', desc: 'متبرع بالدم أو محتاج للتبرع.', icon: Droplet },
  { n: '3', title: 'ابحث أو استقبل طلبات', desc: 'اعثر على المتبرعين المناسبين أو استقبل طلبات التبرع.', icon: Search },
  { n: '4', title: 'أنقذ حياة', desc: 'بخطوة بسيطة منك يمكن أن تنقذ حياة شخص.', icon: CheckCircle2 },
]

function HeroDrop() {
  return <div className="hero-art" aria-label="قطرة دم تحمل نبض القلب">
    <div className="hero-art-glow" />
    <svg className="hero-drop-svg" viewBox="0 0 420 440" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="dropFill" x1="90" y1="30" x2="330" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#FF777A"/><stop offset=".32" stopColor="#D51F38"/><stop offset="1" stopColor="#72091F"/></linearGradient>
        <linearGradient id="handFill" x1="40" y1="300" x2="380" y2="430"><stop stopColor="#F6C9B5"/><stop offset="1" stopColor="#D99686"/></linearGradient>
        <filter id="dropShadow" x="20" y="0" width="390" height="440"><feGaussianBlur stdDeviation="12"/></filter>
      </defs>
      <ellipse cx="210" cy="390" rx="145" ry="22" fill="#26000A" opacity=".35" filter="url(#dropShadow)"/>
      <path d="M78 332c-35-28-44-6-28 22 24 43 75 67 130 67h60c55 0 106-24 130-67 16-28 7-50-28-22-34 27-58 34-104 34h-56c-46 0-70-7-104-34Z" fill="url(#handFill)"/>
      <path d="M210 25C177 91 92 180 92 258a118 118 0 0 0 236 0C328 180 243 91 210 25Z" fill="url(#dropFill)" stroke="#FF9A9C" strokeWidth="5"/>
      <path d="M180 80c-34 53-58 103-58 151 0 26 8 46 21 61" fill="none" stroke="#FFD5D2" strokeWidth="12" strokeLinecap="round" opacity=".45"/>
      <path d="M142 251h42l17-26 18 58 23-87 17 55h37" fill="none" stroke="#FFF7F1" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M210 228c-17-26-54-17-54 13 0 30 54 66 54 66s54-36 54-66c0-30-37-39-54-13Z" fill="none" stroke="#FFF7F1" strokeWidth="7"/>
      <path d="M73 334c-13-19-30-24-40-13-8 10 2 27 18 40m296-27c13-19 30-24 40-13 8 10-2 27-18 40" fill="none" stroke="#F6C9B5" strokeWidth="13" strokeLinecap="round"/>
    </svg>
    <div className="hero-art-caption"><HeartPulse size={17}/> قطرة منك.. حياة لغيرك</div>
  </div>
}

export default function Home() {
  const nav = useNavigate()
  return <>
    <section className="nabd-hero">
      <div className="hero-pulse-bg"><svg viewBox="0 0 900 120" preserveAspectRatio="none"><path d="M0 65H120l35-2 26-34 28 73 35-86 28 49h170l35-2 26-34 28 73 35-86 28 49h306"/></svg></div>
      <div className="hero-egypt" aria-hidden="true">𓂀　♜　𓃭</div>
      <div className="container nabd-hero-inner">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="pulse-dot"/> منصة التبرع بالدم في مصر</span>
          <h1>كل نبضة ممكن<br/><span>تنقذ حياة</span></h1>
          <p>نبض منصة للتبرع بالدم في مصر، تربط المحتاجين بالمتبرعين المتوافقين والأقرب جغرافيًا، بسرعة وأمان.</p>
          <div className="hero-actions">
            <Link to="/register" className="hero-btn hero-btn-light"><Heart size={19}/> تبرع بالدم الآن</Link>
            <Link to="/request" className="hero-btn hero-btn-outline"><Droplet size={19}/> اطلب دم عاجل</Link>
          </div>
        </div>
        <HeroDrop />
      </div>
      <div className="hero-wave" />
    </section>

    <section className="container benefit-grid" aria-label="مميزات نبض">
      {benefits.map(({title,desc,icon:Icon})=><article className="benefit-card" key={title}><span className="benefit-icon"><Icon size={25}/></span><div><h2>{title}</h2><p>{desc}</p></div></article>)}
    </section>

    <section className="container stats-strip">
      {stats.map(({value,label,icon:Icon})=><div className="stat-item" key={label}><Icon size={28}/><div><strong>{value}</strong><span>{label}</span></div></div>)}
    </section>

    <section className="container steps-section">
      <div className="center-heading"><span/> <h2>كيف تعمل المنصة؟</h2> <span/></div>
      <div className="steps-grid">{steps.map(({n,title,desc,icon:Icon})=><article className="step-card" key={n}><b className="step-number">{n}</b><Icon size={31}/><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>

    <section className="container urgent-section">
      <div className="section-heading-row"><div><span className="tag"><Siren size={14}/> محتاجينك دلوقتي</span><h2 className="section-title mt-2">طلبات دم قريبة</h2></div><Link to="/track" className="urgent-all">عرض كل الطلبات <ChevronLeft size={17}/></Link></div>
      <div className="grid md:grid-cols-3 gap-4">{initialRequests.slice(0,3).map(r=><RequestCard key={r.id} r={r} onOpen={()=>nav(`/request/${r.id}`)}/>)}</div>
    </section>

    <section className="container cta-band"><div className="cta-pulse"><Activity size={68}/></div><div><h2>كن جزءًا من الخير اليوم</h2><p>سجّل الآن كمتبرع بالدم وساعد في إنقاذ المزيد من الأرواح.</p></div><Link to="/register" className="cta-button">سجّل كمتبرع الآن <ArrowLeft size={18}/></Link></section>
    <section className="container py-8"><div className="flex items-end justify-between gap-3 mb-5"><div><span className="tag">خطوة بسيطة.. أثر كبير</span><h2 className="section-title mt-2">حياة ممكن تبدأ بقرار منك</h2></div><span className="muted text-sm hidden sm:block">{donors.length} متبرعين في النطاق التجريبي</span></div></section>
  </>
}
