import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Slider } from './Slider';

/* Electricity - Tanintharyi */
import tImg1 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-15-225x400-2.jpg';
import tImg2 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-11-225x400-2.jpg';
import tImg3 from '@/assets/images/easy-to-use/Picture3-2-184x400-2.png';
import tImg4 from '@/assets/images/easy-to-use/Picture4-3-185x400-2.png';
import tImg5 from '@/assets/images/easy-to-use/Picture5-3-194x400-2.png';
import tImg6 from '@/assets/images/easy-to-use/Picture6-1-191x400-2.png';
import tImg7 from '@/assets/images/easy-to-use/Picture7-191x400-2.png';
import tImg8 from '@/assets/images/easy-to-use/Picture8-1-191x400-2.png';
import tImg9 from '@/assets/images/easy-to-use/Picture9-1-194x400-2.png';

/* Electricity - YESC */
import yImg1 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-15-1-225x400-2.jpg';
import yImg2 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-11-1-225x400-2.jpg';
import yImg3 from '@/assets/images/easy-to-use/IMG_9417-225x400-2.png';
import yImg4 from '@/assets/images/easy-to-use/5-1-187x400-2.png';
import yImg5 from '@/assets/images/easy-to-use/6-2-187x400-2.png';
import yImg6 from '@/assets/images/easy-to-use/7-189x400-2.png';
import yImg7 from '@/assets/images/easy-to-use/8-188x400-2.png';

/* FTTH Postpaid */
import ftthPost1 from '@/assets/images/easy-to-use/IMG_9418.png';
import ftthPost2 from '@/assets/images/easy-to-use/3-4.jpg';
import ftthPost3 from '@/assets/images/easy-to-use/4-4.jpg';
import ftthPost4 from '@/assets/images/easy-to-use/5.png';
import ftthPost5 from '@/assets/images/easy-to-use/6-2.jpg';
import ftthPost6 from '@/assets/images/easy-to-use/7-1.jpg';

/* FTTH Prepaid */
import ftthPre1 from '@/assets/images/easy-to-use/IMG_9418-1.png';
import ftthPre2 from '@/assets/images/easy-to-use/3-5.jpg';
import ftthPre3 from '@/assets/images/easy-to-use/4-5.jpg';
import ftthPre4 from '@/assets/images/easy-to-use/5-4.jpg';
import ftthPre5 from '@/assets/images/easy-to-use/6-3.jpg';
import ftthPre6 from '@/assets/images/easy-to-use/7-2.jpg';
import ftthPre7 from '@/assets/images/easy-to-use/8-1.jpg';

/* Skynet */
import skynet1 from '@/assets/images/easy-to-use/IMG_9421-225x400-1.png';
import skynet2 from '@/assets/images/easy-to-use/IMG_9422-225x400-1.png';
import skynet3 from '@/assets/images/easy-to-use/IMG_9423-225x400-1.png';
import skynet4 from '@/assets/images/easy-to-use/image5-201x400-1.png';
import skynet5 from '@/assets/images/easy-to-use/Picture5-5-201x400-1.png';
import skynet6 from '@/assets/images/easy-to-use/Picture6-3-200x400-1.png';
import skynet7 from '@/assets/images/easy-to-use/Picture7-2-200x400-1.png';

/* Canal New */
import canalNew1 from '@/assets/images/easy-to-use/IMG_9421-2.png';
import canalNew2 from '@/assets/images/easy-to-use/IMG_9426.png';
import canalNew4 from '@/assets/images/easy-to-use/Picture9-2.png';
import canalNew5 from '@/assets/images/easy-to-use/Picture11.png';
import canalNew6 from '@/assets/images/easy-to-use/Picture16.png';
import canalNew7 from '@/assets/images/easy-to-use/Picture3-3.jpg';
import canalNew8 from '@/assets/images/easy-to-use/Picture17.png';

/* Canal Renew */
import canalRen1 from '@/assets/images/easy-to-use/IMG_9421-1.png';
import canalRen2 from '@/assets/images/easy-to-use/photo_2021-06-10_16-40-49.jpg';
import canalRen3 from '@/assets/images/easy-to-use/Picture16-1.png';
import canalRen4 from '@/assets/images/easy-to-use/Picture3-3-1.jpg';
import canalRen5 from '@/assets/images/easy-to-use/Picture17-1.png';
import canalRen6 from '@/assets/images/easy-to-use/Picture14-1.png';

/* Top Up */
import top1 from '@/assets/images/easy-to-use/IMG_9418-2-1-225x400-1.png';
import top2 from '@/assets/images/easy-to-use/photo_2021-06-10_16-43-10-225x400-1.jpg';
import top3 from '@/assets/images/easy-to-use/photo_2021-06-10_16-44-59-225x400-1.jpg';
import top4 from '@/assets/images/easy-to-use/5-8-180x400-1.jpg';
import top5 from '@/assets/images/easy-to-use/6-4-181x400-1.png';

/* QR Pay */
import qr1 from '@/assets/images/easy-to-use/IMG_9418-2-2.png';
import qr2 from '@/assets/images/easy-to-use/3-8.jpg';
import qr3 from '@/assets/images/easy-to-use/4-8.jpg';
import qr4 from '@/assets/images/easy-to-use/5-7.jpg';
import qr5 from '@/assets/images/easy-to-use/6-5.jpg';
import qr6 from '@/assets/images/easy-to-use/7-3.jpg';
import qr7 from '@/assets/images/easy-to-use/IMG_9418-2-3.png';
import qr8 from '@/assets/images/easy-to-use/5032438d-f2a6-4963-84f6-051acec62847.png';
import qr9 from '@/assets/images/easy-to-use/8095cdf0-f352-45fa-9187-63a6ded8ceba.jpg';

/* Transfer Money */
import tfr1 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-27.jpg';
import tfr2 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-22.jpg';
import tfr3 from '@/assets/images/easy-to-use/photo_2021-06-10_13-54-19.jpg';
import tfr4 from '@/assets/images/easy-to-use/5-5.jpg';
import tfr5 from '@/assets/images/easy-to-use/6-4.jpg';
import tfr6 from '@/assets/images/easy-to-use/photo_2021-06-10_14-05-33.jpg';
import tfr7 from '@/assets/images/easy-to-use/photo_2021-06-10_14-05-28.jpg';
import tfr8 from '@/assets/images/easy-to-use/5-6.jpg';
import tfr9 from '@/assets/images/easy-to-use/6-3.png';
import tfr10 from '@/assets/images/easy-to-use/2-2.jpg';
import tfr11 from '@/assets/images/easy-to-use/5-2.jpg';
import tfr12 from '@/assets/images/easy-to-use/4-2.jpg';
import tfr13 from '@/assets/images/easy-to-use/2-8.jpg';
import tfr14 from '@/assets/images/easy-to-use/3-3.jpg';
import tfr15 from '@/assets/images/easy-to-use/4-3.jpg';
import tfr16 from '@/assets/images/easy-to-use/Picture17-2.png';
import tfr17 from '@/assets/images/easy-to-use/2-9.jpg';
import tfr18 from '@/assets/images/easy-to-use/6.png';

const TanintharyiBill = [
  { no: 1, text: 'Enter "Electric bill".', textMm: 'Electric bill ကိုနှိပ်ပါ။', image: tImg1 },
  { no: 2, text: 'Enter "Tanintharyi electric bill".', textMm: 'Tanintharyi electric bill ကိုနှိပ်ပါ။', image: tImg2 },
  { no: 3, text: 'Enter "Account number". In order to sample, please "click here to see sample".', textMm: 'Account number ကိုနှိပ်ပါ။', image: tImg3 },
  { no: 4, text: 'Enter "Account number".', textMm: 'Account number ကိုရိုက်ထည့်ပါ။', image: tImg4 },
  { no: 5, text: 'Please choose & check your account to pay bill.', textMm: 'ဘေလ်ပေးဆောင်ရန် အကောင့်အားရွေးချယ်ခြင်း နှင့် စစ်ဆေးခြင်းပြုလုပ်ပါ။', image: tImg5 },
  { no: 6, text: 'After check for all data, please click "Confirm"', textMm: 'အချက်အလက်များအား စစ်ဆေးပြီးပါက "Confirm" ကိုနှိပ်ပါ။', image: tImg6 },
  { no: 7, text: 'Please enter your PIN number.', textMm: 'သင်၏ PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: tImg7 },
  { no: 8, text: 'Please enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: tImg8 },
  { no: 9, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီးဖြစ်ပါသည်။', image: tImg9 },
  { no: 10, text: 'You can share screen by clicking "Share the screen" to other app.', textMm: 'Share the screen ကိုနှိပ်ပြီး share လုပ်နိုင်ပါသည်။', image: tImg9 },
];

const YESCBill = [
  { no: 1, text: 'Click "Electric bill".', textMm: 'Electric bill ကိုနှိပ်ပါ။', image: yImg1 },
  { no: 2, text: 'Click "Electric bill (Yangon)".', textMm: 'Electric bill (Yangon) ကိုနှိပ်ပါ။', image: yImg2 },
  { no: 3, text: 'Fill "Subscriber No".', textMm: 'Subscriber No ကိုရိုက်ထည့်ပါ။', image: yImg3 },
  { no: 4, text: 'Click "Confirm bill payment".', textMm: 'Confirm bill payment ကိုနှိပ်ပါ။', image: yImg4 },
  { no: 5, text: 'Click "Proceed".', textMm: 'Proceed ကိုနှိပ်ပါ။', image: yImg5 },
  { no: 6, text: 'Enter password.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: yImg6 },
  { no: 7, text: 'Enter OTP.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: yImg7 },
];

const POSTPAID = [
  { no: 1, text: 'Enter "Mytel FTTH".', textMm: 'Mytel FTTH သို့ဝင်ပါ။', image: ftthPost1 },
  { no: 2, text: 'Select FTTH account, Phone number, NRC and Contract ID to make payment.', textMm: 'ငွေပေးချေရန် FTTH အကောင့်၊ ဖုန်းနံပါတ်၊ NRC နှင့် စာချုပ် ID ကို ရွေးပါ။', image: ftthPost2 },
  { no: 3, text: 'Choose Postpaid and click "Postpaid".', textMm: 'Postpaid ကိုရွေးချယ်ပြီး Postpaid ကိုနှိပ်ပါ။', image: ftthPost3 },
  { no: 4, text: 'Select duration (12 month, 6 month, 3 month, 1 month).', textMm: 'ကြာချိန် (၁၂လ၊ ၆လ၊ ၃လ၊ ၁လ)ကို ရွေးပါ။', image: ftthPost4 },
  { no: 5, text: 'Enter your PIN number.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: ftthPost5 },
  { no: 6, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကို ထည့်ပါ။', image: ftthPost6 },
];

const PREPAID = [
  { no: 1, text: 'Enter "Mytel FTTH".', textMm: 'Mytel FTTH သို့ဝင်ပါ။', image: ftthPre1 },
  { no: 2, text: 'Select FTTH account, Phone number, NRC and Contract ID to make payment.', textMm: 'ငွေပေးချေရန် FTTH အကောင့်၊ ဖုန်းနံပါတ်၊ NRC နှင့် စာချုပ် ID ကို ရွေးပါ။', image: ftthPre2 },
  { no: 3, text: 'Choose Postpaid and click "Prepaid".', textMm: 'Postpaid ကိုရွေးချယ်ပြီး Postpaid ကိုနှိပ်ပါ။', image: ftthPre3 },
  { no: 4, text: 'Select duration (12 month, 6 month, 3 month, 1 month).', textMm: 'ကြာချိန် (၁၂လ၊ ၆လ၊ ၃လ၊ ၁လ)ကို ရွေးပါ။', image: ftthPre4 },
  { no: 5, text: 'Enter your PIN number.', textMm: 'စကားဝှက် ကိုရိုက်ထည့်ပါ။', image: ftthPre5 },
  { no: 6, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ', image: ftthPre6 },
  { no: 7, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီးဖြစ်ပါသည်။', image: ftthPre7 },
];

const SKYNET = [
  { no: 1, text: 'Choose "Skynet".', textMm: 'Skynet ကိုရွေးချယ်ပါ။', image: skynet1 },
  { no: 2, text: 'Enter card number.', textMm: 'ကဒ်နံပါတ်ကိုရိုက်ထည့်ပါ။', image: skynet2 },
  { no: 3, text: 'Choose the package that you want to buy.', textMm: 'ဝယ်ယူလိုသော ပက်ကေ့ချ် ကိုရွေးချယ်ပါ။', image: skynet3 },
  { no: 4, text: 'After checking information, please click "Proceed".', textMm: 'အချက်အလက်များအားစစ်ဆေးပြီးပါက "Proceed" ကိုနှိပ်ပါ။', image: skynet4 },
  { no: 5, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: skynet5 },
  { no: 6, text: 'Enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: skynet6 },
  { no: 7, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: skynet7 },
];

const CANAL_NEW = [
  { no: 1, text: 'Enter "Canal plus".', textMm: 'Canal plus သို့ဝင်ပါ။', image: canalNew1 },
  { no: 2, text: 'To buy package, please enter "Canal New".', textMm: 'ပက်ကေ့ချ်ဝယ်ရန် "Canal New" ကိုနှိပ်ပါ။', image: canalNew2 },
  { no: 3, text: 'After checking all data, please click "Proceed".', textMm: 'အချက်အလက်များကိုစစ်ဆေးပြီးပါက "Proceed" ကိုနှိပ်ပါ။', image: canalNew2 },
  { no: 4, text: 'Choose the package that you want to buy.', textMm: 'ဝယ်ယူလိုသော ပက်ကေ့ချ် ကိုရွေးချယ်ပါ။', image: canalNew4 },
  { no: 5, text: 'Select the duration of package that you want to buy.', textMm: 'ဝယ်ယူလိုသော ပက်ကေ့ချ်၏ သက်တမ်းကိုရွေးချယ်ပါ။', image: canalNew5 },
  { no: 6, text: 'After checking all data, please click "Pay" to make payment.', textMm: 'အချက်အလက်များစစ်ဆေးပြီးပါက ငွေပေးချေရန် အတွက် "Pay" နှိပ်ပါ။', image: canalNew6 },
  { no: 7, text: 'Please enter your PIN number.', textMm: 'သင်၏ PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: canalNew7 },
  { no: 8, text: 'Please enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: canalNew8 },
];

const CANAL_RENEW = [
  { no: 1, text: 'Enter "Canal plus".', textMm: 'Canal plus သို့ဝင်ပါ။', image: canalRen1 },
  { no: 2, text: 'To renewal package, please choose "Canal Renewal".', textMm: 'ပက်ကေ့ချ် သက်တမ်းတိုးရန် "Canal Renewal" ကိုနှိပ်ပါ။', image: canalRen2 },
  { no: 3, text: 'After checking all data, please click "Proceed".', textMm: 'အချက်အလက်အားလုံးကိုစစ်ဆေးပြီးနောက် "ဆက်လက်ဆောင်ရွက်ပါ" ကိုနှိပ်ပါ။', image: canalRen3 },
  { no: 4, text: 'Please enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: canalRen4 },
  { no: 5, text: 'Please enter OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: canalRen5 },
  { no: 6, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: canalRen6 },
];

const TransferAccToAcc = [
  { no: 1, text: 'Click "Transfer"', textMm: 'Transfer ကိုနှိပ်ပါ။', image: tfr1 },
  { no: 2, text: 'Select "Enter phone number & amount" to transfer.', textMm: 'ငွေလွှဲရန် ဖုန်းနံပါတ်နှင့်ငွေပမာဏ အားဖြည့်စွက်ပါ။', image: tfr2 },
  { no: 3, text: 'Enter your PIN number.', textMm: 'PIN နံပါတ်ကိုရိုက်ထည့်ပါ။', image: tfr3 },
  { no: 4, text: 'Enter your OTP code.', textMm: 'OTP ကုဒ်ကိုရိုက်ထည့်ပါ။', image: tfr4 },
  { no: 5, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီးဖြစ်ပါသည်။', image: tfr5 },
];

const TransferAccToNonAcc = [
  { no: 1, text: 'Click "Transfer"', textMm: 'Transfer ကိုနှိပ်ပါ။', image: tfr1 },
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
  { no: 3, text: 'Enter your PIN number.', textMm: 'မိမိ၏ PIN နံပါတ်အားရိုက်ထည့်ပါ။', image: top3 },
  { no: 4, text: 'Enter your OTP code.', textMm: 'မိမိဖုန်းသို့ပေးပို့သော OTP ကုဒ်အားရိုက်ထည့်ပါ။', image: top4 },
  { no: 5, text: 'Transaction done successfully.', textMm: 'လုပ်ဆောင်ချက် အောင်မြင်ပြီဖြစ်ပါသည်။', image: top5 },
];


type StepItem = {
  no: number;
  text: string;
  textMm: string;
  image: string;
};

type ServiceType = 'electricity' | 'ftth' | 'skynet' | 'canal' | 'transfer' | 'qr' | 'topup';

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
        <div className="w-[29.751%] flex-col flex justify-center px-4" />
        <div className="w-[70.249%]">{children}</div>
      </div>
    </div>
  );
}

function WhiteSliderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-12 pt-6">
      <div className="px-1 rounded-md bg-white">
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
    <div className={`flex justify-center ${className || ''}`}>
      <Tabs
        value={value === -1 ? 0 : value}
        onChange={(_, index) => onChange(tabs[index].key)}
        textColor="inherit"
        sx={{
          '& .MuiTabs-indicator': { backgroundColor: '#D93079' },
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.85rem',
            color: '#6b7280',
            '&.Mui-selected': { color: '#D93079' },
          },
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
    <><div className="flex justify-center pt-5">{tabBar}</div><PrimarySliderWrapper>{slider}</PrimarySliderWrapper></>,
    <><div className="flex justify-center">{tabBar}</div><SimpleSliderWrapper>{slider}</SimpleSliderWrapper></>,
    <><div className="flex justify-center">{tabBar}</div><SimpleSliderWrapper>{slider}</SimpleSliderWrapper></>,
  );
}

type TransferService = 'TRANSFER' | 'RECIEVE';
type TransferUsage = 'ACCOUNT_TO_ACCOUNT' | 'ACCOUNT_TO_NON_ACCOUNT' | 'NON_ACCOUNT_TO_NON_ACCOUNT' | 'RECIEVE_ACCOUNT_TO_NON_ACCOUNT' | 'RECIEVE_NON_ACCOUNT_TO_NON_ACCOUNT';

const transferUsageTabs: Record<TransferService, { key: TransferUsage; label: string }[]> = {
  TRANSFER: [
    { key: 'ACCOUNT_TO_ACCOUNT', label: 'Transfer from Account to Account' },
    { key: 'ACCOUNT_TO_NON_ACCOUNT', label: 'Transfer from Account to Non-Account' },
    { key: 'NON_ACCOUNT_TO_NON_ACCOUNT', label: 'Transfer from Non-Account to Non-Account' },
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
    { key: 'RECIEVE', label: 'Receive' },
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
      <div className="pt-5 flex justify-center">{svcTabBar}</div>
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
  return (
    <TabbedSliderContent
      tabs={[
        { key: 'Tanintharyi', label: 'Tanintharyi' },
        { key: 'YESC', label: 'YESC' },
      ]}
      sliders={{
        Tanintharyi: { title: 'How to Tanintharyi bill payment', titleMm: 'တနင်္သာရီ လျှပ်စစ်မီတာဘေလ် ဘယ်လိုပေးဆောင်မလဲ?', steps: TanintharyiBill },
        YESC: { title: 'How to YESC bill payment', titleMm: 'YESC ဘေလ်ဘယ်လိုဆောင်မလဲ?', steps: YESCBill },
      }}
    />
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
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
  );
}

function CanalContent() {
  return (
    <TabbedSliderContent
      tabs={[
        { key: 'NEW', label: 'Canal New' },
        { key: 'RENEW', label: 'Canal Renew' },
      ]}
      sliders={{
        NEW: { title: 'How to Canal New payment', titleMm: 'ပက်ကေ့ချ် အသစ်ဝယ်ယူခြင်းအတွက် ဘယ်လိုပေးဆောင်မလဲ?', steps: CANAL_NEW },
        RENEW: { title: 'How to Canal Renewal bill payment', titleMm: 'သက်တမ်းတိုးခြင်းအတွက် ဘယ်လိုပေးဆောင်မလဲ?', steps: CANAL_RENEW },
      }}
    />
  );
}

function TopupContent() {
  const slider = <Slider title="How to Top up" titleMm="ဘယ်လိုဘေလ်ဖြည့်မလဲ?" steps={TopUpSteps} />;
  return renderBreakpoints(
    <div className="px-12 pt-6">
      <div className="flex px-5 py-12 rounded-2xl bg-white/80 backdrop-blur-md border border-white/30 shadow-sm">
        <div className="w-[29.751%] flex-col flex justify-center px-4" />
        <div className="w-[70.249%]">{slider}</div>
      </div>
    </div>,
    <SimpleSliderWrapper>{slider}</SimpleSliderWrapper>,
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
  canal: CanalContent,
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
