import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, stagger, scaleIn } from '../utils/animation';
import { FileText, Wallet, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, Receipt, Store, Smartphone, AlertTriangle, ChevronDown, Menu, X, CheckCircle } from 'lucide-react';
import { enContent, enSections } from '../data/termsEn';
import { myContent, mySections } from '../data/termsMy';
import { SEO } from '../components/SEO';

type Section = { title: string; content: string };

export function Terms() {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language?.split('-')[0] || 'en') as 'en' | 'my';
  const content = currentLang === 'en' ? enContent : myContent;
  const sections = currentLang === 'en' ? enSections : mySections;

  const [activeSection, setActiveSection] = useState<number>(-1);
  const [tocOpen, setTocOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, sections.length);
  }, [sections.length]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const scrollPos = currentScrollY + 150;
      let active = -1;
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const el = sectionRefs.current[i];
        if (el && el.offsetTop <= scrollPos) {
          active = i;
        }
      }
      setActiveSection(active);

      if (currentScrollY <= 50) {
        setHeaderVisible(true);
      } else if (currentScrollY < lastScrollY) {
        setHeaderVisible(true);
      } else {
        setHeaderVisible(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections.length]);

  const scrollToSection = (index: number) => {
    const el = sectionRefs.current[index];
    if (el) {
      const rect = el.getBoundingClientRect();
      const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      const headerH = headerVisible ? (isTablet ? 80 : 64) : 0;
      const offset = window.innerWidth < 1024 ? headerH + 56 : 80;
      window.scrollTo({ top: rect.top + window.scrollY - offset, behavior: 'smooth' });
    }
    setTocOpen(false);
  };

  const serviceCards = [
    { icon: ArrowDownToLine, labelEn: 'Cash In', labelMy: 'ငွေသွင်းခြင်း' },
    { icon: ArrowUpFromLine, labelEn: 'Cash Out', labelMy: 'ငွေထုတ်ခြင်း' },
    { icon: ArrowRightLeft, labelEn: 'Transfer', labelMy: 'ငွေပေးပို့ခြင်း' },
    { icon: Receipt, labelEn: 'Bill Payment', labelMy: 'ဘေလ်ပေးချေမှုများ' },
    { icon: Store, labelEn: 'Merchant Payment', labelMy: 'Merchant ငွေပေးချေခြင်း' },
    { icon: Smartphone, labelEn: 'Mobile Top-up', labelMy: 'ဖုန်းငွေဖြည့်ခြင်း' },
  ];

  const refundTableDataEn = [
    {
      case: 'Merchant requests to refund to customer',
      description: 'Transaction is redeemed or refunded by Merchant\'s request.',
      solution: 'MytelPay will refund as request of Merchant',
    },
    {
      case: 'Transaction is claimed or disputed under Section 19',
      description: 'Customer/buyer paying by MytelPay does not received goods/services of Merchant.',
      solution: 'MytelPay will cooperate with the Merchant to check and verify transaction information.\nThe result after verification -\nIf refund is not required: close the claim/dispute.\nIf refund is required: Merchant shall perform a request of refund for customers as normal.',
    },
    {
      case: 'Transaction error',
      description: 'The Transaction was identified by MytelPay as an error or failure on the System.',
      solution: 'MytelPay will cooperate with the Merchant to check and verify transaction information:\nIf the Merchant and the Customer agree to continue to make transaction: MytelPay resolves the transaction error to finish the transaction, the case is closed, no refund is required.\nIf the Merchant and Customer agree cancel the transaction: MytelPay will refund to Customer.',
    },
    {
      case: 'Fraudulent, illegal transactions',
      description: 'Customer/MytelPay Account holder detects fraudulent or unauthorized transactions and notifies MytelPay.',
      solution: 'MytelPay will check and verify information related to the transaction and process according to this Agreement, or regulations.',
    },
  ];

  const refundTableDataMy = [
    {
      case: 'သုံးစွဲသူသို့ ငွေပြန်အမ်းရန် Merchant မှ တောင်းဆိုခြင်း',
      description: 'လုပ်ငန်းဆောင်ရွက်မှုကို Merchant ၏ တောင်းဆိုမှုဖြင့် ပြန်ပေးခြင်း သို့မဟုတ် ငွေပြန်အမ်းခြင်း',
      solution: 'Merchant မှ တောင်းဆိုသည့်အတိုင်း MytelPay က ငွေပြန်အမ်းပါမည်။',
    },
    {
      case: 'အပိုဒ် ၁၉ အရ လုပ်ငန်းဆောင်ရွက်မှုကို တောင်းဆိုခြင်း သို့မဟုတ် အငြင်းပွားခြင်း',
      description: 'MytelPay ဖြင့်ပေးချေသည့် သုံးစွဲသူ/ဝယ်ယူသူသည် Merchant ၏ ကုန်စည်/ဝန်ဆောင်မှုကို မရရှိခြင်း',
      solution: 'MytelPay သည် လုပ်ငန်းဆောင်ရွက်မှု အချက်အလက်များကို စစ်ဆေးရန်၊ အတည်ပြုရန် Merchant နှင့်ပူးပေါင်းဆောင်ရွက်ပါမည်။ အတည်ပြုပြီးနောက် ရလဒ်ကို- ငွေပြန်အမ်းရန် မလိုအပ်ပါက တောင်းဆိုမှု/အငြင်းပွားမှုကို ပိတ်သိမ်းမည်။ ငွေပြန်အမ်းရန်လိုအပ်ပါက - Merchant သည် သုံးစွဲသူများအတွက် ပုံမှန်အတိုင်း ငွေပြန်အမ်းရန်တောင်းဆိုမှုကို လုပ်ဆောင်ရမည်။',
    },
    {
      case: 'လုပ်ငန်းဆောင်ရွက်မှု မှားယွင်းခြင်း',
      description: 'စနစ်မှားယွင်းမှုကြောင့် သို့မဟုတ် ချွတ်ယွင်းမှုဖြစ်သည်ဟု MytelPay က ဖော်ထုတ်ထားသည့် လုပ်ငန်းဆောင်ရွက်မှု',
      solution: 'MytelPay သည် လုပ်ငန်းဆောင်ရွက်မှု အချက်အလက်များကို စစ်ဆေးအတည်ပြုရန် Merchant နှင့် ပူးပေါင်းလုပ်ဆောင်ရမည်။ Merchant နှင့် သုံးစွဲသူက လုပ်ငန်းဆောင်ရွက်မှု ဆက်လက်သဘောတူပါက - လုပ်ငန်းဆောင်ရွက်မှုကိုပြီးမြောက်စေရန် အမှားပါသော လုပ်ငန်းဆောင်ရွက်မှုကို MytelPay ကဖြေရှင်းမည်။ ကိစ္စပြီးဆုံးပါက ငွေပြန်အမ်းရန် မလိုအပ်ပါ။ Merchant နှင့် သုံးစွဲသူက လုပ်ငန်းဆောင်ရွက်မှုကို ဖျက်သိမ်းရန် သဘောတူပါက MytelPay သည် သုံးစွဲသူထံသို့ ငွေပြန်အမ်းပါမည်။',
    },
    {
      case: 'လိမ်လည်ခြင်း၊ တရားမဝင် လုပ်ငန်းဆောင်ရွက်မှုများ',
      description: 'သုံးစွဲသူ/MytelPay စာရင်းကိုင်ဆောင်သူသည် လိမ်လည်သော သို့မဟုတ် အခွင့်မရှိသော လုပ်ငန်းဆောင်ရွက်မှုကို သိရှိ၍ MytelPay အားအကြောင်းကြားခြင်း',
      solution: 'MytelPay သည် လုပ်ငန်းဆောင်ရွက်မှုနှင့်သက်ဆိုင်သော အချက်အလက်ကို စစ်ဆေးအတည်ပြုမည်ဖြစ်ပြီး ဤသဘောတူစာချုပ် သို့မဟုတ် စည်းမျဉ်းစည်းကမ်းများနှင့်အညီ ဆက်လက်ဆောင်ရွက်မည်။',
    },
  ];

  const refundNoteEn = 'Note: Where the refund is received by you through the involvement of a payment service provider/Merchant, we shall not be responsible for the refund(s) payment once the funds are received by your payment service provider/Merchant.';
  const refundNoteMy = 'မှတ်ချက် - ငွေပေးချေသည့်ဝန်ဆောင်မှု ဆောင်ရွက်သူ/Merchant မှတစ်ဆင့် ငွေလွှဲပို့မှုကို လူကြီးမင်းက လက်ခံရရှိမည်ဆိုပါက လူကြီးမင်း၏ ငွေပေးချေသည့်ဝန်မှုဆောင်ရွက်သူ/Merchant က ငွေကိုရရှိပြီးသည်နှင့် ကျွနု်ပ်တို့ဘက်မှ ပြန်အမ်းငွေပေးရန်မလိုအပ်ပါ။';

  const limitTableData = [
    {
      tier: 'Level 2 (individuals only)',
      kyc: 'SIM registration or (the national ID is first priority, driving license is second priority or passport) is required to submit',
      daily: '1,000,000 Kyat',
      monthly: '25,000,000 Kyat',
      maxBalance: '2,000,000 Kyat',
    },
    {
      tier: 'Level 3 (for registered businesses only)',
      kyc: 'Business registration certificate, identification requirements for opening bank accounts',
      daily: '2,000,000 Kyat',
      monthly: '50,000,000 Kyat',
      maxBalance: '20,000,000 Kyat',
    },
  ];

  const isServicesSection = (title: string) =>
    title.includes('USE OF MYTELPAY') || title.includes('MytelPay ဝန်ဆောင်မှု');
  const isLimitsSection = (title: string) =>
    title.includes('APPLICABLE LIMITS') || title.includes('အကန့်အသတ်');
  const isRefundSection = (title: string) =>
    title.includes('REFUND') || title.includes('ငွေပြန်အမ်း');

  const subsectionRegex = /^(\s*)((?:\d+\.)+\d+|\d+\.|[a-z]\.|\([ivxlcdm]+\)|[\u1040-\u1049]+(?:\.[\u1040-\u1049]+)+|\([\u1000-\u1021]\))\s*/;
  const renderBoldSubsection = (content: string, extraClass = '') => {
    const lines = content.split('\n');
    return (
      <div className={`text-muted-foreground whitespace-pre-wrap leading-relaxed ${extraClass}`}>
        {lines.map((line, i) => {
          const m = line.match(subsectionRegex);
          if (m) {
            const suffix = m[2].endsWith('.') ? '' : '.';
            const isSubItem = /^[a-z]\.$/.test(m[2]) || /^\([ivxlcdm]+\)$/.test(m[2]) || /^\([\u1000-\u1021]\)$/.test(m[2]);
            return <p key={i} className={isSubItem ? 'ml-5' : ''}>{m[1]}<strong>{m[2]}{suffix}</strong>{line.slice(m[1].length + m[2].length)}</p>;
          }
          return <p key={i}>{line || '\u00A0'}</p>;
        })}
      </div>
    );
  };

  const renderSectionContent = (section: Section, index: number) => {
    if (isRefundSection(section.title)) {
      const refundData = currentLang === 'en' ? refundTableDataEn : refundTableDataMy;
      const note = currentLang === 'en' ? refundNoteEn : refundNoteMy;
      const headPart = section.content.indexOf('b. Other situations:') > -1
        ? section.content.substring(0, section.content.indexOf('b. Other situations:'))
        : section.content.indexOf('(ခ)') > -1
          ? section.content.substring(0, section.content.indexOf('(ခ)'))
          : section.content;
      const tailPart = section.content.indexOf('b. Other situations:') > -1
        ? 'b. Other situations:' + section.content.substring(section.content.indexOf('b. Other situations:') + 'b. Other situations:'.length)
        : section.content.indexOf('(ခ)') > -1
          ? section.content.substring(section.content.indexOf('(ခ)'))
          : '';
      return (
        <div>
          {renderBoldSubsection(headPart, 'mb-6')}
          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[var(--primary-soft)] to-pink-50">
                  <th className="text-left p-4 font-semibold w-1/4 text-[var(--primary)]">{currentLang === 'en' ? 'Case' : 'ကိစ္စရပ်'}</th>
                  <th className="text-left p-4 font-semibold w-1/3 text-[var(--primary)]">{currentLang === 'en' ? 'Description' : 'ဖော်ပြချက်'}</th>
                  <th className="text-left p-4 font-semibold text-[var(--primary)]">{currentLang === 'en' ? 'Solution' : 'ဖြေရှင်းချက်'}</th>
                </tr>
              </thead>
              <tbody>
                {refundData.map((row, ri) => (
                  <tr key={ri} className={`${ri < refundData.length - 1 ? 'border-b border-border' : ''} hover:bg-gray-50/50 transition-colors`}>
                    <td className="p-4 font-medium text-xs align-top leading-relaxed">{row.case}</td>
                    <td className="p-4 text-muted-foreground text-xs align-top leading-relaxed">{row.description}</td>
                    <td className="p-4 text-muted-foreground text-xs align-top leading-relaxed whitespace-pre-wrap">{row.solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-start gap-2 p-4 rounded-lg bg-amber-50 border border-amber-200 mb-4">
            <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-muted-foreground text-xs italic">{note}</p>
          </div>
          {tailPart && renderBoldSubsection(tailPart)}
        </div>
      );
    }
    if (isLimitsSection(section.title)) {
      return (
        <div>
          {renderBoldSubsection(section.content, 'mb-6')}
          <div className="bg-gradient-to-r from-[var(--primary-soft)]/30 to-transparent rounded-xl p-4 mb-6">
            <p className="text-muted-foreground text-sm leading-relaxed">
              {currentLang === 'en'
                ? 'Except for the payments to Merchants, financial institutions, payment of utility bills, taxes or governments fees, the following limits will apply with respect to MytelPay Account:'
                : 'Merchant များ၊ ဘဏ္ဍာရေးအဖွဲ့အစည်းများ၊ အခြေခံအထောက်အပံ့များအတွက် ဘေလ်များ၊ အခွန်များ သို့မဟုတ် အစိုးရဆိုင်ရာ ကုန်ကျငွေများမှ အပ MytelPay စာရင်းနှင့်စပ်လျဉ်း၍ အောက်ပါအကန့်သတ်များ အတိုင်းလိုက်နာဆောင်ရွက်ရမည်။'}
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-[var(--primary-soft)] to-pink-50">
                  <th className="text-left p-4 font-semibold text-[var(--primary)]"></th>
                  {limitTableData.map((d, i) => {
                    const parenIdx = d.tier.indexOf('(');
                    const top = parenIdx > -1 ? d.tier.substring(0, parenIdx).trim() : d.tier;
                    const sub = parenIdx > -1 ? d.tier.substring(parenIdx) : '';
                    return (
                      <th key={i} className="text-center p-4 font-semibold whitespace-nowrap text-[var(--primary)]">
                        <div className="text-sm">{top}</div>
                        <div className="text-xs font-normal opacity-70 mt-0.5">{sub}</div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {([
                  { key: 'daily' as const, label: 'Limit Per Day', align: 'text-center' as const },
                  { key: 'monthly' as const, label: 'Limit Per Month', align: 'text-center' as const },
                  { key: 'maxBalance' as const, label: 'Maximum Balance\nLimit', align: 'text-center' as const },
                  { key: 'kyc' as const, label: 'KYC/CDD', align: 'text-left' as const },
                ]).map((row, ri) => (
                  <tr key={row.key} className={`${ri < 3 ? 'border-b border-border' : ''} hover:bg-gray-50/50 transition-colors`}>
                    <td className={`p-4 font-semibold align-top whitespace-nowrap`}>{row.label}</td>
                    {limitTableData.map((d, ci) => (
                      <td key={ci} className={`p-4 text-muted-foreground align-top text-xs leading-relaxed ${row.align} ${row.key === 'kyc' ? '' : 'whitespace-nowrap'}`}>
                        {d[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
    if (isServicesSection(section.title)) {
      const isMy = currentLang === 'my';
      const parts = section.content.split(/\n(?=\d+\.\d+\s)|\n(?=[\u1040-\u1049]+\.[\u1040-\u1049]+\s)/).filter(Boolean);
      const firstPart = parts[0] || '';
      const restParts = parts.slice(1);
      const firstText = firstPart.replace(/^\d+\.\d+\s+/, '').replace(/^[\u1040-\u1049]+\.[\u1040-\u1049]+\s+/, '');
      const firstColon = firstText.indexOf(':');
      let firstTitle: string, firstBody: string;
      if (firstColon > -1) {
        firstTitle = firstText.substring(0, firstColon).trim();
        firstBody = firstText.substring(firstColon + 1).trim();
      } else {
        const firstDash = firstText.indexOf(' - ');
        if (firstDash > -1) {
          firstTitle = firstText.substring(0, firstDash).trim();
          firstBody = firstText.substring(firstDash + 3).trim();
        } else {
          firstTitle = firstText;
          firstBody = '';
        }
      }
      const firstIntro = firstBody.split(/\n/)[0];
      const firstNum = firstPart.match(/^(\d+\.\d+)\s/) || firstPart.match(/^([\u1040-\u1049]+\.[\u1040-\u1049]+)\s/);
      const firstPrefix = firstNum ? firstNum[1] + ' ' : '';
      return (
        <div>
          {firstBody && (
            <div className="bg-gradient-to-br from-card to-[var(--primary-soft)]/20 rounded-xl p-6 border border-border mb-8">
              <h3 className="font-semibold mb-2">{firstPrefix}{firstTitle}</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">{firstIntro}</p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {serviceCards.map((svc, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="group bg-card rounded-xl p-5 border border-border hover:shadow-lg hover:shadow-[var(--primary)]/5 hover:border-[var(--primary)]/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0 bg-gradient-to-br from-[var(--primary-soft)] to-pink-50 group-hover:scale-110 transition-transform duration-300">
                    <svc.icon className="h-6 w-6" style={{ color: 'var(--primary)' }} />
                  </div>
                  <h3 className="font-semibold text-base group-hover:text-[var(--primary)] transition-colors">{isMy ? svc.labelMy : svc.labelEn}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          {restParts.length > 0 && (
            <div className="bg-card rounded-xl border border-border p-6 space-y-6">
              {restParts.map((part, i) => {
                const numMatch = part.match(/^(\d+\.\d+)\s/) || part.match(/^([\u1040-\u1049]+\.[\u1040-\u1049]+)\s/);
                const numPrefix = numMatch ? numMatch[1] + ' ' : '';
                const cleaned = part.replace(/^\d+\.\d+\s+/, '').replace(/^[\u1040-\u1049]+\.[\u1040-\u1049]+\s+/, '');
                let colonIdx = cleaned.indexOf(':');
                let title: string, text: string;
                if (colonIdx > -1) {
                  title = cleaned.substring(0, colonIdx).trim();
                  text = cleaned.substring(colonIdx + 1).trim();
                } else {
                  const dashIdx = cleaned.indexOf(' - ');
                  if (dashIdx > -1) {
                    title = cleaned.substring(0, dashIdx).trim();
                    text = cleaned.substring(dashIdx + 3).trim();
                  } else {
                    title = cleaned;
                    text = '';
                  }
                }
                const letterItems = text.split(/(?=[a-z]\.\s)|(?=\([\u1000-\u1021]\)\s)/).filter(Boolean);
                const hasLetterItems = letterItems.length > 1 && (
                  letterItems.every(l => /^[a-z]\.\s/.test(l.trim())) ||
                  letterItems.every(l => /^\([\u1000-\u1021]\)\s/.test(l.trim()))
                );
                const isMyLetterItems = hasLetterItems && /^\([\u1000-\u1021]\)/.test(letterItems[0].trim());
                return (
                  <div key={i}>
                    <h3 className="font-semibold mb-2 text-base">{numPrefix}{title}</h3>
                    {hasLetterItems ? (
                      <ul className="space-y-1">
                        {letterItems.map((line, li) => {
                          const clean = line.trim();
                          if (isMyLetterItems) {
                            const match = clean.match(/^\([\u1000-\u1021]\)/);
                            return (
                              <li key={li} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="font-medium text-nowrap text-[var(--primary)]">{match?.[0]}</span>
                                <span>{clean.replace(/^\([\u1000-\u1021]\)\s*/, '')}</span>
                              </li>
                            );
                          }
                          return (
                            <li key={li} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="font-medium text-nowrap text-[var(--primary)]">{clean.match(/^[a-z]\./)?.[0]}</span>
                              <span>{clean.replace(/^[a-z]\.\s*/, '')}</span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">{text}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }
    return renderBoldSubsection(section.content);
  };

  return (
    <>
    <SEO title="Terms & Conditions" description="Terms and conditions for using MytelPay..." canonicalPath="/terms" />
    <div className="w-full min-h-0 flex-1 flex flex-col">
      {/* ───── HERO ───── */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden bg-cover bg-center bg-no-repeat flex-shrink-0" style={{ backgroundImage: 'url("https://cdn.mytelpay.com.mm/website/banner/toc.png")' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/40" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'1\'%3E%3Ccircle cx=\'20\' cy=\'20\' r=\'1\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-sm mb-8 shadow-lg border border-white/10"
            >
              <FileText className="h-10 w-10" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">{t('terms.title')}</h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {t('terms.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      {/* ───── MOBILE TOC TOGGLE ───── */}
      <div className={`sticky z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 flex-shrink-0 lg:hidden transition-[top] duration-300 ${headerVisible ? 'top-16 md:top-20' : 'top-0'}`}>
        <button
          onClick={() => setTocOpen(!tocOpen)}
          className="flex items-center gap-2 w-full px-4 py-3 text-sm font-semibold text-gray-700"
        >
          {tocOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          {currentLang === 'en' ? 'Jump to Section' : 'အပိုင်းသို့သွားရန်'}
          <ChevronDown className={`h-4 w-4 ml-auto transition-transform ${tocOpen ? 'rotate-180' : ''}`} />
        </button>
        {tocOpen && (
          <div className="max-h-64 overflow-y-auto border-t border-gray-100 bg-white">
            <div className="px-2 py-2 space-y-0.5">
              <button
                onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setTocOpen(false); }}
                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-[var(--primary-soft)] transition-colors font-semibold text-[var(--primary)]"
              >
                {currentLang === 'en' ? 'Introduction' : 'နိဒါန်း'}
              </button>
              {sections.map((section, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSection(i)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${activeSection === i ? 'bg-[var(--primary-soft)] text-[var(--primary)] font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {section.title.length > 50 ? section.title.substring(0, 50) + '...' : section.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ───── MAIN CONTENT ───── */}
      <section className="flex-1 min-h-0 flex flex-col bg-gradient-to-b from-white to-gray-50/30">
        <div className="container mx-auto px-4 flex-1 min-h-0 py-6">
          <div className="flex gap-8 max-w-7xl mx-auto">
            {/* ─── DESKTOP TOC SIDEBAR ─── */}
            <aside className="hidden lg:block w-72 flex-shrink-0 overflow-y-auto pr-2 sticky top-20 self-start max-h-[calc(100vh-5rem)]">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 pl-3">
                {currentLang === 'en' ? 'Sections' : 'အပိုင်းများ'}
              </div>
              <button
                onClick={() => scrollToSection(0)}
                className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 ${activeSection === -1 ? 'bg-[var(--primary-soft)] text-[var(--primary)] font-semibold shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
              >
                {currentLang === 'en' ? '📄 Introduction' : '📄 နိဒါန်း'}
              </button>
              {sections.map((section, i) => (
                <button
                  key={i}
                  onClick={() => scrollToSection(i)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 truncate ${activeSection === i ? 'bg-[var(--primary-soft)] text-[var(--primary)] font-semibold shadow-sm border-l-2 border-[var(--primary)]' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 border-l-2 border-transparent'}`}
                >
                  <span className="font-medium text-[var(--primary)] mr-1.5">{i + 1}.</span>
                  {section.title.length > 40 ? section.title.substring(0, 40) + '…' : section.title}
                </button>
              ))}
            </aside>

            {/* ─── CONTENT ─── */}
            <div className="flex-1 min-w-0 max-w-4xl">
              {/* NOTICE */}
              <motion.div variants={fadeUp} className="bg-gradient-to-r from-[var(--primary-soft)] to-pink-50 border border-[var(--primary)]/20 rounded-xl p-6 mb-10 shadow-sm">
                <div className="flex gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/60 flex-shrink-0">
                    <AlertTriangle className="h-5 w-5" style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--primary)' }}>{t('terms.notice')}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {t('terms.noticeText')}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* ABOUT */}
              <motion.div variants={fadeUp} className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">{content.aboutTitle}</h2>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <p className="text-muted-foreground leading-relaxed mb-4">{content.visionMission}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">{content.description}</p>
                  <div className="bg-gradient-to-r from-[var(--primary-soft)]/30 to-transparent rounded-lg p-4">
                    <h3 className="font-bold text-lg mb-3">{content.tagline}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {content.features.map((f, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--primary)' }} />
                          <span className="text-sm text-muted-foreground">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* TERMS INTRO */}
              <motion.div variants={fadeUp} className="mb-12">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">{content.termsTitle}</h2>
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100">
                  <p className="text-muted-foreground leading-relaxed">{content.termsIntro}</p>
                </div>
              </motion.div>

              {/* SECTIONS */}
              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
                {sections.map((section, index) => (
                  <motion.section
                    key={index}
                    ref={(el) => { sectionRefs.current[index] = el; }}
                    variants={fadeUp}
                    id={`section-${index}`}
                    className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm hover:shadow-md hover:border-[var(--primary)]/10 transition-all duration-300 scroll-mt-20"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--primary-soft)] to-pink-50 flex-shrink-0 shadow-sm">
                        <span className="text-sm font-bold" style={{ color: 'var(--primary)' }}>{index + 1}</span>
                      </div>
                      <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight pt-1">{section.title}</h2>
                    </div>
                    {renderSectionContent(section, index)}
                  </motion.section>
                ))}
              </motion.div>

              {/* COMPANY FOOTER */}
              <motion.div variants={fadeUp} className="mt-12 p-8 rounded-xl bg-gradient-to-br from-[var(--primary-soft)]/40 to-pink-50 border border-[var(--primary)]/10 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-sm mb-4">
                  <Wallet className="h-7 w-7" style={{ color: 'var(--primary)' }} />
                </div>
                <p className="text-sm font-semibold text-gray-600">
                  Mytel Wallet International Myanmar Company Limited
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
