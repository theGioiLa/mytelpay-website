import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Slider } from './Slider';

/* Electricity */
const eImg1 = '/assets/images/easy-to-use/electric/1.jpg';
const eImg2 = '/assets/images/easy-to-use/electric/2.jpg';
const eImg3 = '/assets/images/easy-to-use/electric/3.jpg';
const eImg4 = '/assets/images/easy-to-use/electric/4.jpg';
const eImg5 = '/assets/images/easy-to-use/electric/5.jpg';
const eImg6 = '/assets/images/easy-to-use/electric/6.jpg';

const ElectricBill = [
  { no: 1, text: 'Click "Electric bill".', textMm: 'Electric bill ကိုနှိပ်ပါ။', image: eImg1 },
  { no: 2, text: 'Enter "Subscriber No".', textMm: 'Subscriber No ကိုရိုက်ထည့်ပါ။', image: eImg2 },
  { no: 3, text: 'Enter password.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: eImg3 },
  { no: 4, text: 'Enter OTP.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: eImg4 },
  { no: 5, text: 'Click "Confirm".', textMm: 'Confirm ကိုနှိပ်ပါ။', image: eImg5 },
  { no: 6, text: 'Transaction successful.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပါသည်။', image: eImg6 },
];

/* FTTH Postpaid */
const ftthPost1 = '/assets/images/easy-to-use/ftth/1.jpg';
const ftthPost2 = '/assets/images/easy-to-use/ftth/2.jpg';
const ftthPost3 = '/assets/images/easy-to-use/ftth/3.jpg';
const ftthPost4 = '/assets/images/easy-to-use/ftth/4.jpg';
const ftthPost5 = '/assets/images/easy-to-use/ftth/5.jpg';
const ftthPost6 = '/assets/images/easy-to-use/ftth/6.jpg';
const ftthPost7 = '/assets/images/easy-to-use/ftth/7.jpg';
const ftthPost8 = '/assets/images/easy-to-use/ftth/8.jpg';

/* FTTH Prepaid */
const ftthPre1 = '/assets/images/easy-to-use/ftth/1.jpg';
const ftthPre2 = '/assets/images/easy-to-use/ftth/2.jpg';
const ftthPre3 = '/assets/images/easy-to-use/ftth/3.jpg';
const ftthPre4 = '/assets/images/easy-to-use/ftth/4.jpg';
const ftthPre5 = '/assets/images/easy-to-use/ftth/5.jpg';
const ftthPre6 = '/assets/images/easy-to-use/ftth/6.jpg';
const ftthPre7 = '/assets/images/easy-to-use/ftth/7.jpg';
const ftthPre8 = '/assets/images/easy-to-use/ftth/8.jpg';

const POSTPAID = [
  { no: 1, text: 'Click "Mytel FTTH".', textMm: 'Mytel FTTH ကိုနှိပ်ပါ။', image: ftthPost1 },
  { no: 2, text: 'Select FTTH account and Contract ID to make payment.', textMm: 'ငွေပေးချေရန် FTTH အကောင့် နှင့် စာချုပ် ID ကို ရွေးပါ။', image: ftthPost2 },
  { no: 3, text: 'Confirm your account.', textMm: 'Postpaid ကိုရွေးချယ်ပြီး Postpaid ကိုနှိပ်ပါ။', image: ftthPost3 },
  { no: 4, text: 'Select duration (12 month, 6 month, 3 month, 1 month).', textMm: 'ကြာချိန် (၁၂လ၊ ၆လ၊ ၃လ၊ ၁လ)ကို ရွေးပါ။', image: ftthPost4 },
  { no: 5, text: 'Click "Confirm".', textMm: 'Confirm ကိုနှိပ်ပါ။', image: ftthPost5 },
  { no: 6, text: 'Enter your PIN number.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: ftthPost6 },
  { no: 7, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကို ထည့်ပါ။', image: ftthPost7 },
  { no: 8, text: 'Transaction successful.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပါသည်။', image: ftthPost8 },
];

const PREPAID = [
  { no: 1, text: 'Click "Mytel FTTH".', textMm: 'Mytel FTTH ကိုနှိပ်ပါ။', image: ftthPre1 },
  { no: 2, text: 'Select FTTH account and Contract ID to make payment.', textMm: 'ငွေပေးချေရန် FTTH အကောင့် နှင့် စာချုပ် ID ကို ရွေးပါ။', image: ftthPre2 },
  { no: 3, text: 'Confirm your account.', textMm: 'Postpaid ကိုရွေးချယ်ပြီး Postpaid ကိုနှိပ်ပါ။', image: ftthPre3 },
  { no: 4, text: 'Select duration (12 month, 6 month, 3 month, 1 month).', textMm: 'ကြာချိန် (၁၂လ၊ ၆လ၊ ၃လ၊ ၁လ)ကို ရွေးပါ။', image: ftthPre4 },
  { no: 5, text: 'Click "Confirm".', textMm: 'Confirm ကိုနှိပ်ပါ။', image: ftthPre5 },
  { no: 6, text: 'Enter your PIN number.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: ftthPre6 },
  { no: 7, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကို ထည့်ပါ။', image: ftthPre7 },
  { no: 8, text: 'Transaction successful.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပါသည်။', image: ftthPre8 },
];

/* Skynet */
const skynet1 = '/assets/images/easy-to-use/skynet/1.jpg';
const skynet2 = '/assets/images/easy-to-use/skynet/2.jpg';
const skynet3 = '/assets/images/easy-to-use/skynet/3.jpg';
const skynet4 = '/assets/images/easy-to-use/skynet/4.jpg';
const skynet5 = '/assets/images/easy-to-use/skynet/5.jpg';
const skynet6 = '/assets/images/easy-to-use/skynet/6.jpg';
const skynet7 = '/assets/images/easy-to-use/skynet/7.jpg';

const SKYNET = [
  { no: 1, text: 'Choose "Skynet".', textMm: 'Skynet ကိုရွေးချယ်ပါ။', image: skynet1 },
  { no: 2, text: 'Enter card number.', textMm: 'ကဒ်နံပါတ်ကိုရိုက်ထည့်ပါ။', image: skynet2 },
  { no: 3, text: 'Choose the package that you want to buy.', textMm: 'ဝယ်ယူလိုသော ပက်ကေ့ချ် ကိုရွေးချယ်ပါ။', image: skynet3 },
  { no: 4, text: 'Click "Confirm".', textMm: 'Confirm ကိုနှိပ်ပါ။', image: skynet4 },
  { no: 5, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: skynet5 },
  { no: 6, text: 'Enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: skynet6 },
  { no: 7, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: skynet7 },
];

/* TV360 New */
const tv360New1 = '/assets/images/easy-to-use/tv360/1.jpg';
const tv360New2 = '/assets/images/easy-to-use/tv360/2.jpg';
const tv360New3 = '/assets/images/easy-to-use/tv360/3.jpg';
const tv360New4 = '/assets/images/easy-to-use/tv360/4.jpg';
const tv360New5 = '/assets/images/easy-to-use/tv360/5.jpg';
const tv360New6 = '/assets/images/easy-to-use/tv360/6.jpg';

const TV360 = [
  { no: 1, text: 'Click "TV360" and enter Beneficiary phone', textMm: 'TV360 သို့ဝင်ပါ။', image: tv360New1 },
  { no: 2, text: 'Choose the package that you want to buy.', textMm: 'ဝယ်ယူလိုသော ပက်ကေ့ချ် ကိုရွေးချယ်ပါ။', image: tv360New2 },
  { no: 3, text: 'Click "Confirm".', textMm: 'Confirm ကိုနှိပ်ပါ။', image: tv360New3 },
  { no: 4, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: tv360New4 },
  { no: 5, text: 'Enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: tv360New5 },
  { no: 6, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: tv360New6 },
];

/* Top Up */
const top1 = '/assets/images/easy-to-use/topup/1.jpg';
const top2 = '/assets/images/easy-to-use/topup/2.jpg';
const top3 = '/assets/images/easy-to-use/topup/3.jpg';
const top4 = '/assets/images/easy-to-use/topup/4.jpg';
const top5 = '/assets/images/easy-to-use/topup/5.jpg';
const top6 = '/assets/images/easy-to-use/topup/6.jpg';

/* QR Pay */
const qr1 = '/assets/images/easy-to-use/IMG_9418-2-2.png';
const qr2 = '/assets/images/easy-to-use/3-8.jpg';
const qr3 = '/assets/images/easy-to-use/4-8.jpg';
const qr4 = '/assets/images/easy-to-use/5-7.jpg';
const qr5 = '/assets/images/easy-to-use/6-5.jpg';
const qr6 = '/assets/images/easy-to-use/7-3.jpg';
const qr7 = '/assets/images/easy-to-use/IMG_9418-2-3.png';
const qr8 = '/assets/images/easy-to-use/5032438d-f2a6-4963-84f6-051acec62847.png';
const qr9 = '/assets/images/easy-to-use/8095cdf0-f352-45fa-9187-63a6ded8ceba.jpg';

/* Transfer Money */
const tw1 = '/assets/images/easy-to-use/transferww/1.jpg';
const tw2 = '/assets/images/easy-to-use/transferww/2.jpg';
const tw3 = '/assets/images/easy-to-use/transferww/3.jpg';
const tw4 = '/assets/images/easy-to-use/transferww/4.jpg';
const tw5 = '/assets/images/easy-to-use/transferww/5.jpg';
const tw6 = '/assets/images/easy-to-use/transferww/6.jpg';
const tw7 = '/assets/images/easy-to-use/transferww/7.jpg';
const tw8 = '/assets/images/easy-to-use/transferww/8.jpg';

const tfr6 = '/assets/images/easy-to-use/photo_2021-06-10_14-05-33.jpg';
const tfr7 = '/assets/images/easy-to-use/photo_2021-06-10_14-05-28.jpg';
const tfr8 = '/assets/images/easy-to-use/5-6.jpg';
const tfr9 = '/assets/images/easy-to-use/6-3.png';
const tfr10 = '/assets/images/easy-to-use/2-2.jpg';
const tfr11 = '/assets/images/easy-to-use/5-2.jpg';
const tfr12 = '/assets/images/easy-to-use/4-2.jpg';
const tfr13 = '/assets/images/easy-to-use/2-8.jpg';
const tfr14 = '/assets/images/easy-to-use/3-3.jpg';
const tfr15 = '/assets/images/easy-to-use/4-3.jpg';
const tfr16 = '/assets/images/easy-to-use/Picture17-2.png';
const tfr17 = '/assets/images/easy-to-use/2-9.jpg';
const tfr18 = '/assets/images/easy-to-use/6.png';

const TransferAccToAcc = [
  { no: 1, text: 'Click "Money Out".', textMm: 'Money Out ကိုနှိပ်ပါ။', image: tw1 },
  { no: 2, text: 'Click phone number field.', textMm: 'ဖုန်းနံပါတ်နေရာကိုနှိပ်ပါ။', image: tw2 },
  { no: 3, text: 'Select beneficiary phone.', textMm: 'လက်ခံမည့်သူဖုန်းကိုရွေးပါ။', image: tw3 },
  { no: 4, text: 'Enter amount.', textMm: 'ငွေပမာဏရိုက်ထည့်ပါ။', image: tw4 },
  { no: 5, text: 'Click "Confirm".', textMm: 'Confirm နှိပ်ပါ။', image: tw5 },
  { no: 6, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ရိုက်ထည့်ပါ။', image: tw6 },
  { no: 7, text: 'Enter OTP code.', textMm: 'OTP ကုဒ်ရိုက်ထည့်ပါ။', image: tw7 },
  { no: 8, text: 'Transaction successful.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပါသည်။', image: tw8 },
];

const TransferAccToNonAcc = [
  { no: 1, text: 'Click "Transfer"', textMm: 'Transfer ကိုနှိပ်ပါ။', image: tw1 },
  { no: 2, text: 'Fill necessary information and click "Transfer"', textMm: 'လိုအပ်သောအချက်အလက်များအားဖြည့်စွက်ပြီး "Transfer" ကိုနှိပ်ပါ။', image: tfr6 },
  { no: 3, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: tfr7 },
  { no: 4, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: tfr8 },
  { no: 5, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီးဖြစ်ပါသည်။', image: tfr9 },
];

const TransferNonAccToNonAcc = [
  { no: 1, text: 'Go to nearest MytelPay agents.', textMm: 'အနီးဆုံး MytelPay အေးဂျင့်သို့သွားပါ။', image: tfr10 },
  { no: 2, text: 'Provide the customer information to agent to transfer money.', textMm: 'ငွေလွှဲသူ၏အချက်အလက်များ အေးဂျင့်သို့ပြောပြပေးပါ။', image: tfr11 },
  { no: 3, text: 'Secret code (6 digit code) will receive via SMS & send this code to receiver to withdrawal money.', textMm: 'လျှို့ဝှက်ကုဒ်၆လုံးကိုSMSမှတစ်ဆင့်ရရှိမည်ဖြစ်ပြီးငွေထုတ်ရန်၎င်းကုဒ်အားငွေလက်ခံရရှိသူသို့ပေးပါ။', image: tfr12 },
];

const RecieveAccToNonAcc = [
  { no: 1, text: 'Go to nearest MytelPay agents.', textMm: 'အနီးဆုံး MytelPay အေးဂျင့်သို့သွားပါ။', image: tfr13 },
  { no: 2, text: 'Request secret code (4 digit code) from sender.', textMm: 'ငွေလွှဲသူထံမှ လျှို့ဝှက်ကုဒ် ၄ လုံးအား တောင်းပါ။', image: tfr14 },
  { no: 3, text: 'Provide necessary information (Receiver phone & Secret code) to withdraw money.', textMm: 'ငွေထုတ်ရန်လိုအပ်သောအချက်အလက်များကိုအေးဂျင့်သို့ပြောပါ(ငွေလက်ခံသူ၏ဖုန်းနှင့်လျှို့ဝှက်ကုဒ်)။', image: tfr15 },
];

const RecieveNonAccToNonAcc = [
  { no: 1, text: 'Request secret code (4 digit code) from sender.', textMm: 'ငွေလွှဲသူထံမှ လျှို့ဝှက်ကုဒ် ၄ လုံးအား တောင်းပါ။', image: tfr16 },
  { no: 2, text: 'Go to nearest MytelPay Agent.', textMm: 'အနီးဆုံး MytelPay အေးဂျင့်သို့သွားပါ။', image: tfr17 },
  { no: 3, text: 'Provide necessary information (Receiver phone & Secret code) to withdraw money.', textMm: 'ငွေထုတ်ရန် လိုအပ်သောအချက်အလက်များကိုအေးဂျင့်သို့ပြောပါ(ငွေလက်ခံသူ၏ဖုန်း နှင့်လျှို့ဝှက်ကုဒ်)။', image: tfr18 },
];

const PayWithQR = [
  { no: 1, text: 'Click "QR Pay".', textMm: 'QR Pay ကိုနှိပ်ပါ။', image: qr1 },
  { no: 2, text: 'Scan QR code to pay.', textMm: 'QR code ကို Scan ဖတ်ပြီး ပေးချေပါ။', image: qr2 },
  { no: 3, text: 'Provide necessary information (Receiver phone & Secret code) to withdraw money.', textMm: 'ပေးချေရန် ငွေပမာဏ ကိုရိုက်ထည့်ပါ။', image: qr3 },
  { no: 4, text: 'Enter your PIN number.', textMm: 'သင်၏ PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: qr4 },
  { no: 5, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: qr5 },
  { no: 6, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: qr6 },
];

const ReceiveMoneyWithQR = [
  { no: 1, text: 'Click "QR Pay".', textMm: 'QR Pay ကိုနှိပ်ပါ။', image: qr7 },
  { no: 2, text: 'Enter amount you want.', textMm: 'သင်လိုချင်သည့် ငွေပမာဏ အားရိုက်ထည့်ပါ။', image: qr8 },
  { no: 3, text: 'Click "Share".', textMm: 'Share ကိုနှိပ်ပါ။', image: qr9 },
];

const TopUpSteps = [
  { no: 1, text: 'Select "Top Up".', textMm: '"ဖုန်းငွေ ဖြည့်ရန်" သို့ဝင်ပါ။', image: top1 },
  { no: 2, text: 'Enter "Phone number & amount".', textMm: 'ဖြည့်သွင်းလိုသော ဖုန်းနံပါတ် နှင့် ငွေပမာဏ ကိုရိုက်ထည့်ပါ။', image: top2 },
  { no: 3, text: 'Confirm your info and press "Confirm".', textMm: 'အချက်အလက်များကိုစစ်ဆေးပြီး Confirm နှိပ်ပါ။', image: top3 },
  { no: 4, text: 'Enter your PIN number.', textMm: 'မိမိ၏ PIN နံပါတ်အားရိုက်ထည့်ပါ။', image: top4 },
  { no: 5, text: 'Enter your OTP code.', textMm: 'မိမိဖုန်းသို့ပေးပို့သော OTP ကုဒ်အားရိုက်ထည့်ပါ။', image: top5 },
  { no: 6, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: top6 },
];


type StepItem = {
  no: number;
  text: string;
  textMm: string;
  image: string;
};

type ServiceType = 'electricity' | 'ftth' | 'skynet' | 'tv360' | 'transfer' | 'qr' | 'topup';

type EasyToUseProps = {
  service?: ServiceType;
};

function DesktopLayout({ children }: { children: React.ReactNode }) {
  return <div className="hidden md:block">{children}</div>;
}

function TabletLayout({ children }: { children: React.ReactNode }) {
  return <div className="hidden sm:block md:hidden">{children}</div>;
}

function MobileLayout({ children }: { children: React.ReactNode }) {
  return <div className="block sm:hidden">{children}</div>;
}

function PrimarySliderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-12 pt-6">
      <div className="flex px-5 py-12 rounded-2xl bg-white/80 backdrop-blur-md border border-white/30 shadow-sm">
        <div className="hidden md:flex lg:w-[25%] flex-col justify-center" />
        <div className="w-full lg:w-[75%]">{children}</div>
      </div>
    </div>
  );
}

function WhiteSliderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-6">
      <div className="py-6 px-1 rounded-md bg-white">
        <div className="w-full h-auto items-center">{children}</div>
      </div>
    </div>
  );
}

function TransferSliderInWhite({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2 pt-6">
      <div className="px-12 pt-2">
        <div className="px-1 rounded-md bg-white">
          <div className="w-full h-auto items-center">{children}</div>
        </div>
      </div>
    </div>
  );
}

function SimpleSliderWrapper({ children }: { children: React.ReactNode }) {
  return <div className="px-5 pt-2"><div className="w-full h-auto items-center">{children}</div></div>;
}

function TabBar({ tabs, active, onChange, className }: { tabs: { key: string; label: string }[]; active: string; onChange: (key: string) => void; className?: string }) {
  const value = tabs.findIndex(t => t.key === active);
  return (
    <div className={`w-full ${className || ''}`}>
      <Tabs
        value={value === -1 ? 0 : value}
        onChange={(_, index) => onChange(tabs[index].key)}
        variant="standard"
        textColor="inherit"
        centered
        sx={{
          '& .MuiTabs-indicator': { backgroundColor: '#D93079' },
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.85rem',
            color: '#6b7280',
            '&.Mui-selected': { color: '#D93079' },
          },
          '& .MuiTabs-scrollButtons': { color: '#D93079' },
          '& .MuiTabs-scrollButtons.Mui-disabled': { opacity: 0.3 },
        }}
      >
        {tabs.map((tab) => (
          <Tab key={tab.key} label={tab.label} />
        ))}
      </Tabs>
    </div>
  );
}

function SlideContainer({ activeKey, direction, children }: { activeKey: string; direction: 'left' | 'right'; children: React.ReactNode }) {
  const slideClass = direction === 'right' ? 'slide-in-from-right-1/4 animate-in duration-300' : 'slide-in-from-left-1/4 animate-in duration-300';
  return (
    <div key={activeKey} className={slideClass}>
      {children}
    </div>
  );
}

function renderBreakpoints(desktop: React.ReactNode, tablet: React.ReactNode, mobile: React.ReactNode) {
  return (
    <>
      <DesktopLayout>{desktop}</DesktopLayout>
      <TabletLayout>{tablet}</TabletLayout>
      <MobileLayout>{mobile}</MobileLayout>
    </>
  );
}

type TabSliderConfig = {
  tabs: { key: string; label: string }[];
  sliders: Record<string, { title: string; titleMm: string; steps: StepItem[] }>;
};

function TabbedSliderContent({ tabs, sliders }: TabSliderConfig) {
  const [active, setActive] = useState(tabs[0].key);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const tabKeys = tabs.map(t => t.key);
  const handleTabChange = (key: string) => {
    const fromIdx = tabKeys.indexOf(active);
    const toIdx = tabKeys.indexOf(key);
    setDirection(toIdx > fromIdx ? 'right' : 'left');
    setActive(key);
  };

  const tabBar = <TabBar tabs={tabs} active={active} onChange={handleTabChange} />;

  const slider = (
    <SlideContainer activeKey={active} direction={direction}>
      <Slider title={sliders[active].title} titleMm={sliders[active].titleMm} steps={sliders[active].steps} />
    </SlideContainer>
  );

  return renderBreakpoints(
    <><div className="pt-5">{tabBar}</div><PrimarySliderWrapper>{slider}</PrimarySliderWrapper></>,
    <><div className="">{tabBar}</div><PrimarySliderWrapper>{slider}</PrimarySliderWrapper></>,
    <><div className="">{tabBar}</div><SimpleSliderWrapper>{slider}</SimpleSliderWrapper></>,
  );
}

type TransferService = 'TRANSFER' | 'RECIEVE';
type TransferUsage = 'ACCOUNT_TO_ACCOUNT' | 'ACCOUNT_TO_NON_ACCOUNT' | 'NON_ACCOUNT_TO_NON_ACCOUNT' | 'RECIEVE_ACCOUNT_TO_NON_ACCOUNT' | 'RECIEVE_NON_ACCOUNT_TO_NON_ACCOUNT';

const transferUsageTabs: Record<TransferService, { key: TransferUsage; label: string }[]> = {
  TRANSFER: [
    { key: 'ACCOUNT_TO_ACCOUNT', label: 'Transfer from Account to Account' },
  ],
  RECIEVE: [
    { key: 'RECIEVE_ACCOUNT_TO_NON_ACCOUNT', label: 'Receive from Account to Non-Account' },
    { key: 'RECIEVE_NON_ACCOUNT_TO_NON_ACCOUNT', label: 'Receive from Non-Account to Non-Account' },
  ],
};

const sliderMap: Record<TransferUsage, { title: string; titleMm: string; steps: typeof TransferAccToAcc }> = {
  ACCOUNT_TO_ACCOUNT: {
    title: 'How to Transfer from Account to Account',
    titleMm: 'အကောင့်ရှိသူအချင်းချင်း ငွေဘယ်လိုလွှဲမလဲ?',
    steps: TransferAccToAcc,
  },
  ACCOUNT_TO_NON_ACCOUNT: {
    title: 'How to transfer from Account to Non-Account',
    titleMm: 'အကောင့်ရှိသူမှ အကောင့်မရှိသူသို့ ငွေဘယ်လိုလွှဲမလဲ?',
    steps: TransferAccToNonAcc,
  },
  NON_ACCOUNT_TO_NON_ACCOUNT: {
    title: 'How to transfer from Non-Account to Non-Account',
    titleMm: 'အကောင့်မရှိသူမှ အကောင့်မရှိသူသို့ ငွေဘယ်လိုလွှဲမလဲ?',
    steps: TransferNonAccToNonAcc,
  },
  RECIEVE_ACCOUNT_TO_NON_ACCOUNT: {
    title: 'How to receive from Account to Non-Account',
    titleMm: 'အကောင့်ရှိသူမှ အကောင့်မရှိသူသို့ငွေလွှဲခြင်းအားလက်ခံရရှိခြင်းအတွက် ဘယ်လိုလက်ခံရရှိမလဲ',
    steps: RecieveAccToNonAcc,
  },
  RECIEVE_NON_ACCOUNT_TO_NON_ACCOUNT: {
    title: 'How to receive from Non-Account to Non-Account',
    titleMm: 'အကောင့်မရှိသူမှ အကောင့်မရှိသူသို့ငွေလွှဲခြင်းအတွက် ဘယ်လိုလက်ခံရရှိမလဲ',
    steps: RecieveNonAccToNonAcc,
  },
};

function TransferMoneyContent() {
  const { t } = useTranslation();
  const [svc, setSvc] = useState<TransferService>('TRANSFER');
  const [usageTab, setUsageTab] = useState<TransferUsage>('ACCOUNT_TO_ACCOUNT');
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const usageTabs = transferUsageTabs[svc];

  const handleSvcChange = (s: TransferService) => {
    setSvc(s);
    setUsageTab(s === 'TRANSFER' ? 'ACCOUNT_TO_ACCOUNT' : 'RECIEVE_ACCOUNT_TO_NON_ACCOUNT');
  };

  const handleUsageChange = (key: string) => {
    const fromIdx = usageTabs.findIndex(t => t.key === usageTab);
    const toIdx = usageTabs.findIndex(t => t.key === key);
    setDirection(toIdx > fromIdx ? 'right' : 'left');
    setUsageTab(key as TransferUsage);
  };

  const svcTabs = [
    { key: 'TRANSFER', label: 'Transfer' },
  ];

  const activeSlider = sliderMap[usageTab];

  const svcTabBar = <TabBar tabs={svcTabs} active={svc} onChange={(k) => handleSvcChange(k as TransferService)} />;

  const usageTabBar = <TabBar tabs={usageTabs.map(t => ({ key: t.key, label: t.label }))} active={usageTab} onChange={handleUsageChange} />;

  const slider = (
    <SlideContainer activeKey={usageTab} direction={direction}>
      <Slider title={activeSlider.title} titleMm={activeSlider.titleMm} steps={activeSlider.steps} />
    </SlideContainer>
  );

  return renderBreakpoints(
    <>
      <div className="pt-6">
        <h2 className="text-2xl font-bold">{t('paymentBilling.chooseServices')}</h2>
      </div>
      <div className="pt-5">{svcTabBar}</div>
      <h2 className="pt-7 text-2xl font-bold text-center text-primary">
        Instructions for transfer money in MytelPay
      </h2>
      <div className="py-2">
        <div className="px-12 pt-6">{usageTabBar}</div>
        <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>
      </div>
    </>,
    <>
      <div className="pt-5">{svcTabBar}</div>
      <h2 className="pt-7 text-2xl font-bold text-center text-primary">
        Instructions for transfer money in MytelPay
      </h2>
      <div className="py-2">
        <div className="px-6 pt-2">{usageTabBar}</div>
        <TransferSliderInWhite>{slider}</TransferSliderInWhite>
      </div>
    </>,
    <>
      <div className="space-y-4 px-6">{svcTabBar}</div>
      <h2 className="pt-7 text-xl font-bold text-center text-primary">
        Instructions for transfer money in MytelPay
      </h2>
      <div className="py-2">
        <div className="px-6 pt-2">{usageTabBar}</div>
        <TransferSliderInWhite>{slider}</TransferSliderInWhite>
      </div>
    </>,
  );
}

function ElectricityContent() {
  const title = 'How to Electric bill payment';
  const titleMm = 'လျှပ်စစ်မီး ဘေလ် ဘယ်လိုပေးဆောင်မလဲ?';

  const slider = <Slider title={title} titleMm={titleMm} steps={ElectricBill} />;

  return renderBreakpoints(
    <><PrimarySliderWrapper>{slider}</PrimarySliderWrapper></>,
    <><SimpleSliderWrapper>{slider}</SimpleSliderWrapper></>,
    <><SimpleSliderWrapper>{slider}</SimpleSliderWrapper></>,
  );
}
function FtthContent() {
  return (
    <TabbedSliderContent
      tabs={[
        { key: 'POSTPAID', label: 'FTTH bill (postpaid)' },
        { key: 'PREPAID', label: 'FTTH bill (prepaid)' },
      ]}
      sliders={{
        POSTPAID: { title: 'How to FTTH bill (postpaid) bill payment', titleMm: 'FTTH ဘေလ် (postpaid) ဘေလ်ပေးချေနည်း', steps: POSTPAID },
        PREPAID: { title: 'How to FTTH bill (prepaid) bill payment', titleMm: 'FTTH ဘေလ် (ကြိုတင်ငွေဖြည့်) ဘေလ်ပေးချေနည်း', steps: PREPAID },
      }}
    />
  );
}

function SkynetContent() {
  const slider = <Slider title="How to SKYNET bill payment" titleMm="Skynet ဘေလ်ဘယ်လိုပေးဆောင်မလဲ?" steps={SKYNET} />;
  return renderBreakpoints(
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
  );
}

function Tv360Content() {
  const slider = <Slider title="How to TV360 payment" titleMm="TV360 ငွေပေးချေနည်း" steps={TV360} />;
  return renderBreakpoints(
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
  );
}

function TopupContent() {
  const slider = <Slider title="How to Top up" titleMm="ဘယ်လိုဘေလ်ဖြည့်မလဲ?" steps={TopUpSteps} />;
  return renderBreakpoints(
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <PrimarySliderWrapper>{slider}</PrimarySliderWrapper>,
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
  );
}

function QrContent() {
  const { t } = useTranslation();
  const [usageTab, setUsageTab] = useState<'Pay_with_QR' | 'Receive_Money_With_QR'>('Pay_with_QR');
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const tabKeys = ['Pay_with_QR', 'Receive_Money_With_QR'] as const;
  const handleTabChange = (key: string) => {
    const fromIdx = tabKeys.indexOf(usageTab);
    const toIdx = tabKeys.indexOf(key as typeof tabKeys[number]);
    setDirection(toIdx > fromIdx ? 'right' : 'left');
    setUsageTab(key as typeof tabKeys[number]);
  };

  const tabs = [
    { key: 'Pay_with_QR', label: 'Pay with QR' },
    { key: 'Receive_Money_With_QR', label: 'Receive money with QR' },
  ];

  const qrSliders: Record<string, { title: string; titleMm: string; steps: typeof PayWithQR }> = {
    Pay_with_QR: { title: 'Pay with QR', titleMm: 'QR နဲ့ ဘယ်လိုပေးချေမလဲ?', steps: PayWithQR },
    Receive_Money_With_QR: { title: 'Receive money with QR', titleMm: 'QR ဖြင့်ငွေလက်ခံရရှိပါ။', steps: ReceiveMoneyWithQR },
  };

  const tabBar = <div className="px-12 pt-6"><TabBar tabs={tabs} active={usageTab} onChange={handleTabChange} /></div>;

  const slider = (
    <SlideContainer activeKey={usageTab} direction={direction}>
      <Slider title={qrSliders[usageTab].title} titleMm={qrSliders[usageTab].titleMm} steps={qrSliders[usageTab].steps} />
    </SlideContainer>
  );

  return renderBreakpoints(
    <>{tabBar}<PrimarySliderWrapper>{slider}</PrimarySliderWrapper></>,
    <>{tabBar}<div className="py-8"><WhiteSliderWrapper>{slider}</WhiteSliderWrapper></div></>,
    <>{tabBar}<div className="py-8"><WhiteSliderWrapper>{slider}</WhiteSliderWrapper></div></>,
  );
}

const serviceComponents: Record<ServiceType, React.ComponentType> = {
  electricity: ElectricityContent,
  ftth: FtthContent,
  skynet: SkynetContent,
  tv360: Tv360Content,
  transfer: TransferMoneyContent,
  qr: QrContent,
  topup: TopupContent,
};

export function EasyToUse({ service = 'electricity' }: EasyToUseProps) {
  const Component = serviceComponents[service];
  return (
    <div className="container px-5 mx-auto">
      <Component />
    </div>
  );
}
