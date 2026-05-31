import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp } from '../utils/animation';
import { FileText, Wallet, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, Receipt, Store, Smartphone, AlertTriangle } from 'lucide-react';
import { enContent, enSections } from '../data/termsEn';
import { myContent, mySections } from '../data/termsMy';

export function Terms() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'my';
  const content = currentLang === 'en' ? enContent : myContent;
  const sections = currentLang === 'en' ? enSections : mySections;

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
      tier: 'Level 1 (individuals only)',
      kyc: 'Presentation of ID (the national ID is first priority, driving license is second priority or passport) is required if and when necessary',
      daily: '100,000 Kyat',
      monthly: '2,500,000 Kyat',
      maxBalance: '400,000 Kyat',
    },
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

  return (
    <div className="w-full">
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/assets/images/toc.png")' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FileText className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('terms.title')}</h1>
            <p className="text-lg text-white/90">
              {t('terms.subtitle')}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">

            <div className="bg-[var(--primary-soft)] border border-[var(--primary)]/30 rounded-[var(--radius-card)] p-6 mb-8">
              <div className="flex gap-3">
                <AlertTriangle className="h-6 w-6 flex-shrink-0" style={{ color: 'var(--primary)' }} />
                <div>
                  <h3 className="font-semibold mb-2">{t('terms.notice')}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t('terms.noticeText')}
                  </p>
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">{content.aboutTitle}</h2>
                <p className="text-muted-foreground">{content.visionMission}</p>
                <p className="text-muted-foreground mt-4">{content.description}</p>
              </section>

              <section>
                <h3 className="font-bold text-xl">{content.tagline}</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  {content.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">{content.termsTitle}</h2>
                <p className="text-muted-foreground">{content.termsIntro}</p>
              </section>

              {sections.map((section, index) => {
                const isServices = section.title.includes('USE OF MYTELPAY') || section.title.includes('MytelPay ဝန်ဆောင်မှု');
                const isLimits = section.title.includes('APPLICABLE LIMITS') || section.title.includes('အကန့်အသတ်');
                const isRefund = section.title.includes('REFUND') || section.title.includes('ငွေပြန်အမ်း');
                if (isRefund) {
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
                    <section key={index}>
                      <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                      <p className="text-muted-foreground whitespace-pre-wrap mb-6">{headPart}</p>
                      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border bg-white mb-6">
                        <table className="w-full text-sm">
                          <thead>
                            <tr style={{ backgroundColor: 'var(--primary-soft)' }}>
                              <th className="text-left p-4 font-semibold w-1/4">{currentLang === 'en' ? 'Case' : 'ကိစ္စရပ်'}</th>
                              <th className="text-left p-4 font-semibold w-1/3">{currentLang === 'en' ? 'Description' : 'ဖော်ပြချက်'}</th>
                              <th className="text-left p-4 font-semibold">{currentLang === 'en' ? 'Solution' : 'ဖြေရှင်းချက်'}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {refundData.map((row, ri) => (
                              <tr key={ri} className={ri < refundData.length - 1 ? 'border-b border-border' : ''}>
                                <td className="p-4 font-medium text-xs align-top leading-relaxed">{row.case}</td>
                                <td className="p-4 text-muted-foreground text-xs align-top leading-relaxed">{row.description}</td>
                                <td className="p-4 text-muted-foreground text-xs align-top leading-relaxed whitespace-pre-wrap">{row.solution}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-muted-foreground text-xs italic mb-4">{note}</p>
                      {tailPart && <p className="text-muted-foreground whitespace-pre-wrap">{tailPart}</p>}
                    </section>
                  );
                }
                if (isLimits) {
                  return (
                    <section key={index}>
                      <h2 className="text-xl font-bold mb-6">{section.title}</h2>
                      <p className="text-muted-foreground whitespace-pre-wrap mb-8">{section.content}</p>
                      <p className="text-muted-foreground mb-6 whitespace-pre-wrap">{currentLang === 'en' ? 'Except for the payments to Merchants, financial institutions, payment of utility bills, taxes or governments fees, the following limits will apply with respect to MytelPay Account:' : 'Merchant များ၊ ဘဏ္ဍာရေးအဖွဲ့အစည်းများ၊ အခြေခံအထောက်အပံ့များအတွက် ဘေလ်များ၊ အခွန်များ သို့မဟုတ် အစိုးရဆိုင်ရာ ကုန်ကျငွေများမှ အပ MytelPay စာရင်းနှင့်စပ်လျဉ်း၍ အောက်ပါအကန့်သတ်များ အတိုင်းလိုက်နာဆောင်ရွက်ရမည်။'}</p>
                      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border bg-white">
                        <table className="w-full text-sm">
                          <thead>
                            <tr style={{ backgroundColor: 'var(--primary-soft)' }}>
                              <th className="text-left p-4 font-semibold"></th>
                              {limitTableData.map((d, i) => {
                                const parenIdx = d.tier.indexOf('(');
                                const top = parenIdx > -1 ? d.tier.substring(0, parenIdx).trim() : d.tier;
                                const sub = parenIdx > -1 ? d.tier.substring(parenIdx) : '';
                                return (
                                  <th key={i} className="text-center p-4 font-semibold whitespace-nowrap">
                                    <div>{top}</div>
                                    <div className="text-xs font-normal opacity-70">{sub}</div>
                                  </th>
                                );
                              })}
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { key: 'daily' as const, label: 'Limit Per Day', align: 'text-center' as const, wrap: true, labelNoWrap: true },
                              { key: 'monthly' as const, label: 'Limit Per Month', align: 'text-center' as const, wrap: true, labelNoWrap: true },
                              { key: 'maxBalance' as const, label: 'Maximum Balance\nLimit', align: 'text-center' as const, wrap: true, labelNoWrap: false },
                              { key: 'kyc' as const, label: 'KYC/CDD', align: 'text-left' as const, wrap: false, labelNoWrap: true },
                            ].map((row, ri) => (
                              <tr key={row.key} className={ri < 3 ? 'border-b border-border' : ''}>
                                <td className={`p-4 font-semibold align-top ${row.labelNoWrap ? 'whitespace-nowrap' : 'whitespace-pre-line'}`}>{row.label}</td>
                                {limitTableData.map((d, ci) => (
                                  <td key={ci} className={`p-4 text-muted-foreground align-top text-xs leading-relaxed ${row.align} ${row.wrap ? 'whitespace-nowrap' : ''}`}>
                                    {d[row.key]}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                }
                if (isServices) {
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
                    <section key={index}>
                      <h2 className="text-xl font-bold mb-6">{section.title}</h2>
                      {firstBody && (
                        <div className="bg-card rounded-[var(--radius-card)] p-6 border border-border mb-8">
                          <h3 className="font-semibold mb-2">{firstPrefix}{firstTitle}</h3>
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{firstIntro}</p>
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                        {serviceCards.map((svc, i) => (
                          <div key={i} className="bg-card rounded-[var(--radius-card)] p-6 border border-border hover:shadow-[var(--shadow-md)] hover:scale-105 transition-all duration-300">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0" style={{ backgroundColor: 'var(--primary-soft)' }}>
                                <svc.icon className="h-6 w-6" style={{ color: 'var(--primary)' }} />
                              </div>
                              <h3 className="font-semibold text-base">{isMy ? svc.labelMy : svc.labelEn}</h3>
                            </div>
                          </div>
                        ))}
                      </div>
                      {restParts.length > 1 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                              <div key={i} className="bg-card rounded-[var(--radius-card)] p-6 border border-border">
                                <h3 className="font-semibold mb-2">{numPrefix}{title}</h3>
                                {hasLetterItems ? (
                                  <ul className="space-y-1">
                                    {letterItems.map((line, li) => {
                                      const clean = line.trim();
                                      if (isMyLetterItems) {
                                        const match = clean.match(/^\([\u1000-\u1021]\)/);
                                        return (
                                          <li key={li} className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <span className="font-medium text-nowrap">{match?.[0]}</span>
                                            <span>{clean.replace(/^\([\u1000-\u1021]\)\s*/, '')}</span>
                                          </li>
                                        );
                                      }
                                      return (
                                        <li key={li} className="flex items-start gap-2 text-sm text-muted-foreground">
                                          <span className="font-medium text-nowrap">{clean.match(/^[a-z]\./)?.[0]}</span>
                                          <span>{clean.replace(/^[a-z]\.\s*/, '')}</span>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                ) : (
                                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{text}</p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="bg-card rounded-[var(--radius-card)] p-6 border border-border">
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">{section.content}</p>
                        </div>
                      )}
                    </section>
                  );
                }
                return (
                  <section key={index}>
                    <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground whitespace-pre-wrap">{section.content}</p>
                  </section>
                );
              })}
            </div>

            <div className="mt-12 p-6 bg-muted/30 rounded-[var(--radius-card)]">
              <p className="text-sm text-muted-foreground text-center">
                Mytel Wallet International Myanmar Company Limited
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
