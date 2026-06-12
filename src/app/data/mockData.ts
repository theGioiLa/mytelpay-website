// Mock data for when API is unavailable
export const mockPromotions = [
  {
    id: 'promo-1',
    name: 'Welcome Bonus',
    type: 'Promotions',
    title: 'Get 10% Cashback on Your First Transaction',
    titleMm: 'ပထမဆုံးငွေပေးချေမှုတွင် 10% ပြန်အမ်းရယူပါ',
    thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop',
    objectName: 'welcome-bonus',
    status: true,
    createdAt: '2024-01-15 10:00:00',
    updatedAt: '2024-01-15 10:00:00',
    userId: 'system',
    hot: true,
    shortDescription: 'New users get 10% cashback on their first transaction up to 5,000 MMK. Start your MytelPay journey today!',
    shortDescriptionMm: 'ပထမဆုံးငွေပေးချေမှုတွင် 10% ပြန်အမ်းရယူပြီး သင်၏ MytelPay ခရီးကို စတင်လိုက်ပါ။',
    content: '<p>Welcome to MytelPay! Enjoy 10% cashback on your first transaction.</p>',
    contentMm: '<p>MytelPay မှကြိုဆိုပါသည်။ သင်၏ပထမဆုံးငွေပေးချေမှုတွင် 10% ပြန်အမ်းရယူလိုက်ပါ။</p>',
  },
  {
    id: 'promo-2',
    name: 'QR Payment Promo',
    type: 'Promotions',
    title: 'Scan & Win: QR Payment Campaign',
    titleMm: 'QR ငွေပေးချေမှုဖြင့် ဆုများရယူပါ',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    objectName: 'qr-payment-promo',
    status: true,
    createdAt: '2024-01-10 09:00:00',
    updatedAt: '2024-01-10 09:00:00',
    userId: 'system',
    hot: true,
    shortDescription: 'Pay with QR code at participating merchants and get a chance to win exciting prizes every day!',
    shortDescriptionMm: 'ပါဝင်သောကုန်သည်များတွင် QR ကုဒ်ဖြင့်ငွေပေးချေကာ နေ့စဉ်ဆုများရရှိရန် အခွင့်အရေးရယူလိုက်ပါ။',
    content: '<p>Use MytelPay QR payment and win daily prizes.</p>',
    contentMm: '<p>MytelPay QR ငွေပေးချေမှုကိုအသုံးပြုကာ နေ့စဉ်ဆုများရယူလိုက်ပါ။</p>',
  },
  {
    id: 'promo-3',
    name: 'Bill Payment Rewards',
    type: 'Promotions',
    title: 'Pay Bills & Earn Rewards',
    titleMm: 'ငွေတောင်းခံလွှာများပေးချေ၍ ဆုလာဘ်များရယူပါ',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=600&fit=crop',
    objectName: 'bill-payment-rewards',
    status: true,
    createdAt: '2024-01-05 08:00:00',
    updatedAt: '2024-01-05 08:00:00',
    userId: 'system',
    hot: false,
    shortDescription: 'Pay your utility bills through MytelPay and collect reward points. Redeem for exciting gifts!',
    shortDescriptionMm: 'MytelPay မှတစ်ဆင့် သင့်အသုံးဝန်ဆောင်မှုဘေလ်များကို ပေးချေကာ ဆုမှတ်များစုဆောင်းပါ။',
    content: '<p>Earn points with every bill payment and redeem for rewards.</p>',
    contentMm: '<p>ဘေလ်ပေးချေမှုတိုင်းတွင် မှတ်များရယူကာ ဆုလာဘ်များအတွက် လဲလှယ်လိုက်ပါ။</p>',
  },
];

export const mockNews = [
  {
    id: 'news-1',
    name: 'Service Expansion',
    type: 'News',
    hot: true,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    objectName: 'service-expansion-2024',
    title: 'MytelPay Expands Services to All Major Cities',
    titleMm: 'MytelPay မြို့ကြီးများတွင် ဝန်ဆောင်မှုများတိုးချဲ့',
    shortDescription: 'We are excited to announce the expansion of MytelPay services to all major cities across Myanmar, making digital payments more accessible than ever.',
    shortDescriptionMm: 'MytelPay သည် မြန်မာနိုင်ငံတစ်ဝှမ်းရှိ မြို့ကြီးများတွင် ဝန်ဆောင်မှုများကို တိုးချဲ့နေပါပြီ',
    content: `
      <h2>Nationwide Expansion</h2>
      <p>MytelPay is proud to announce a major expansion of our digital payment services across Myanmar. Starting this month, our services will be available in all major cities, including Yangon, Mandalay, Naypyidaw, and beyond.</p>
      
      <h3>What This Means for You</h3>
      <ul>
        <li>More agent locations for cash-in and cash-out</li>
        <li>Increased merchant acceptance nationwide</li>
        <li>24/7 customer support in your area</li>
        <li>Faster transaction processing</li>
      </ul>
      
      <p>Our commitment is to make digital payments accessible to everyone in Myanmar. With this expansion, millions more users can enjoy the convenience and security of MytelPay.</p>
      
      <p>Download the MytelPay app today and join the digital payment revolution!</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-20 14:30:00',
    updatedAt: '2024-01-20 14:30:00',
  },
  {
    id: 'news-2',
    name: 'New Features',
    type: 'News',
    hot: true,
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    objectName: 'new-features-update',
    title: 'Introducing Split Bill and Group Payment Features',
    titleMm: 'ငွေတောင်းခံလွှာခွဲခြင်းနှင့် အဖွဲ့လိုက်ငွေပေးချေခြင်း လုပ်ဆောင်ချက်များ',
    shortDescription: 'Make group expenses easier with our new Split Bill and Group Payment features. Share costs effortlessly with friends and family.',
    shortDescriptionMm: 'မိတ်ဆွေများနှင့် မိသားစုများနှင့် ကုန်ကျစရိတ်များကို လွယ်ကူစွာ ခွဲဝေနိုင်ပါပြီ',
    content: `
      <h2>New Payment Features</h2>
      <p>We're excited to introduce two powerful new features that make group payments simpler than ever:</p>
      
      <h3>Split Bill</h3>
      <p>Dining out with friends? Shopping together? Our Split Bill feature lets you divide expenses equally or customize amounts for each person. No more awkward calculations!</p>
      
      <h3>Group Payment</h3>
      <p>Organizing a group trip or event? Create a group payment request and collect money from multiple people in one go. Track who has paid and send reminders automatically.</p>
      
      <h3>How to Use</h3>
      <ol>
        <li>Open MytelPay app</li>
        <li>Select "Split Bill" or "Group Payment"</li>
        <li>Add participants and amounts</li>
        <li>Send payment requests</li>
      </ol>
      
      <p>Update your app to the latest version to access these features!</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-18 11:00:00',
    updatedAt: '2024-01-18 11:00:00',
  },
  {
    id: 'news-3',
    name: 'Security Update',
    type: 'News',
    hot: false,
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop',
    objectName: 'security-enhancement',
    title: 'Enhanced Security Features Now Available',
    titleMm: 'လုံခြုံရေးစနစ်များ မြှင့်တင်ပြီးပါပြီ',
    shortDescription: 'Your security is our priority. We have implemented advanced security measures including biometric authentication and real-time fraud detection.',
    shortDescriptionMm: 'သင့်လုံခြုံရေးသည် ကျွန်ုပ်တို့၏ ဦးစားပေးဖြစ်ပါသည်',
    content: `
      <h2>Security Enhancements</h2>
      <p>At MytelPay, protecting your financial information is our top priority. We've implemented several new security features:</p>
      
      <h3>Biometric Authentication</h3>
      <p>Use your fingerprint or face recognition to log in and authorize transactions. It's faster and more secure than passwords.</p>
      
      <h3>Real-time Fraud Detection</h3>
      <p>Our AI-powered system monitors transactions 24/7 to detect and prevent suspicious activities.</p>
      
      <h3>Two-Factor Authentication</h3>
      <p>Add an extra layer of security with SMS or app-based verification codes.</p>
      
      <h3>Transaction Alerts</h3>
      <p>Receive instant notifications for all account activities, so you're always in control.</p>
      
      <p>These features are automatically enabled for all users. Visit your app settings to customize your security preferences.</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-15 09:00:00',
    updatedAt: '2024-01-15 09:00:00',
  },
  {
    id: 'news-4',
    name: 'Partnership',
    type: 'News',
    hot: false,
    thumbnail: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&h=500&fit=crop',
    objectName: 'merchant-partnership',
    title: 'MytelPay Partners with 10,000+ Merchants Nationwide',
    titleMm: 'MytelPay သည် ကုန်သည်ပေါင်း ၁၀,၀၀၀ ကျော်နှင့် ပူးပေါင်း',
    shortDescription: 'Shop, dine, and pay at over 10,000 merchants across Myanmar using MytelPay. From restaurants to retail stores, we have you covered.',
    shortDescriptionMm: 'မြန်မာနိုင်ငံတစ်ဝှမ်းရှိ ကုန်သည်ပေါင်း ၁၀,၀၀၀ ကျော်တွင် MytelPay ဖြင့် ပေးချေနိုင်ပါပြီ',
    content: `
      <h2>Growing Merchant Network</h2>
      <p>We're thrilled to announce that MytelPay now partners with over 10,000 merchants nationwide, making it easier than ever to pay with your digital wallet.</p>
      
      <h3>Where You Can Pay</h3>
      <ul>
        <li>Restaurants and cafes</li>
        <li>Retail stores and supermarkets</li>
        <li>Gas stations</li>
        <li>Pharmacies</li>
        <li>Online shopping platforms</li>
        <li>Entertainment venues</li>
      </ul>
      
      <h3>Benefits for Users</h3>
      <p>Pay quickly and securely with QR codes, earn cashback on purchases, and track all your spending in one place.</p>
      
      <h3>Benefits for Merchants</h3>
      <p>Join our growing network and accept digital payments from millions of MytelPay users. Zero setup fees and competitive transaction rates.</p>
      
      <p>Look for the MytelPay logo at participating merchants or ask if they accept MytelPay!</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-12 16:00:00',
    updatedAt: '2024-01-12 16:00:00',
  },
  {
    id: 'news-5',
    name: 'Mobile App Update',
    type: 'News',
    hot: false,
    thumbnail: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&h=500&fit=crop',
    objectName: 'app-update-v2',
    title: 'MytelPay App Version 2.5 Released',
    titleMm: 'MytelPay အက်ပ်ဗားရှင်း 2.5 ထွက်ရှိပြီ',
    shortDescription: 'Download the latest version of MytelPay app with improved performance, new UI design, and faster transaction processing.',
    shortDescriptionMm: 'စွမ်းဆောင်ရည် ပိုမိုကောင်းမွန်သော MytelPay အက်ပ်ဗားရှင်းအသစ်ကို ဒေါင်းလုဒ်လုပ်ပါ',
    content: `
      <h2>What's New in Version 2.5</h2>
      <p>We've been working hard to make your MytelPay experience even better. Here's what's new:</p>
      
      <h3>Performance Improvements</h3>
      <ul>
        <li>50% faster app launch time</li>
        <li>Instant transaction processing</li>
        <li>Reduced data usage</li>
        <li>Better offline mode support</li>
      </ul>
      
      <h3>New User Interface</h3>
      <p>Enjoy a fresh, modern design that makes navigation easier and more intuitive. All your favorite features are now just a tap away.</p>
      
      <h3>Enhanced Features</h3>
      <ul>
        <li>Quick access shortcuts on home screen</li>
        <li>Improved transaction history with search and filters</li>
        <li>Better QR code scanner with auto-focus</li>
        <li>Dark mode support</li>
      </ul>
      
      <h3>Bug Fixes</h3>
      <p>We've also fixed several bugs and improved overall stability based on your feedback.</p>
      
      <p>Update now from App Store or Google Play Store!</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-08 10:00:00',
    updatedAt: '2024-01-08 10:00:00',
  },
  {
    id: 'news-6',
    name: 'Customer Support',
    type: 'News',
    hot: false,
    thumbnail: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=500&fit=crop',
    objectName: 'support-247',
    title: '24/7 Customer Support Now Available',
    titleMm: '24/7 ဖောက်သည်များအတွက် ပံ့ပိုးမှုဝန်ဆောင်မှု',
    shortDescription: 'Get help anytime, anywhere. Our customer support team is now available 24/7 via phone, chat, and email.',
    shortDescriptionMm: 'အချိန်မရွေး အကူအညီရယူနိုင်ပါြီ',
    content: `
      <h2>Round-the-Clock Support</h2>
      <p>We're excited to announce that MytelPay customer support is now available 24 hours a day, 7 days a week!</p>
      
      <h3>How to Reach Us</h3>
      <ul>
        <li><strong>Phone:</strong> Call 123 (free from Mytel numbers)</li>
        <li><strong>In-App Chat:</strong> Get instant responses from our support team</li>
        <li><strong>Email:</strong> support@mytelpay.com.mm</li>
        <li><strong>Facebook:</strong> @MytelPayOfficial</li>
      </ul>
      
      <h3>What We Can Help With</h3>
      <p>Our support team can assist you with:</p>
      <ul>
        <li>Account issues and verification</li>
        <li>Transaction problems</li>
        <li>App troubleshooting</li>
        <li>Security concerns</li>
        <li>General questions about services</li>
      </ul>
      
      <h3>Self-Service Options</h3>
      <p>Visit our Help Center in the app for instant answers to common questions, video tutorials, and step-by-step guides.</p>
      
      <p>We're here to help you anytime you need us!</p>
    `,
    contentMm: null,
    userId: 'admin',
    status: true,
    createdAt: '2024-01-05 13:00:00',
    updatedAt: '2024-01-05 13:00:00',
  },
];

export const mockServices = [
  {
    servicesId: 'srv-1',
    serviceCode: 'MONEY_TRANSFER',
    name: 'Transfer Money',
    description: 'Use MytelPay to transfer money quickly, conveniently, easily at anytime and anywhere. Send money to any MytelPay user via phone number with instant processing and zero fees.',
    iconUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/transfer-money',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-2',
    serviceCode: 'QR_PAYMENT',
    name: 'QR Pay',
    description: 'Scan and share QR code to transfer easily and receive quickly via MytelPay. Pay at supermarkets, restaurants, cafes and thousands of merchants nationwide with just one scan.',
    iconUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/qr-pay',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-3',
    serviceCode: 'BILL_PAYMENT',
    name: 'Bill Payment',
    description: 'Pay mobile bills, electricity, water, internet FTTH, Skynet, TV360, loan repayments, bank services, and more. One app for all your bill payments with fast and easy process.',
    iconUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/bill-payment',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-4',
    serviceCode: 'MOBILE_TOPUP',
    name: 'Topup',
    description: 'Super speed phone top up for all operators: Mytel, MPT, Telenor, Ooredoo, and MEC. Perfect choice for the quickest and easiest phone bill purchase. Enjoy discounts and money-back incentives.',
    iconUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/top-up',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-5',
    serviceCode: 'GAME_CARDS',
    name: 'Games & Utility',
    description: 'Purchase game cards, gift cards, and digital content including E-Gift Mall, Giftcard.com.mm, PUBG, Mobile Legends, Steam wallet, iTunes and more. Coming soon: full game utility services.',
    iconUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/game-utility',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-10',
    serviceCode: 'E_COMMERCE',
    name: 'E-Commerce',
    description: 'Shop and pay online with MytelPay at partner merchants including Budozar, Puppy Paradise, and SeinGayHar.com. Secure e-commerce payments for all your online shopping needs.',
    iconUrl: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: '/services/e-commerce',
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-6',
    serviceCode: 'CASH_IN',
    name: 'Cash-in',
    description: 'Add money to your wallet from banks, cards, or agent locations across Myanmar.',
    iconUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: null,
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-7',
    serviceCode: 'CASH_OUT',
    name: 'Cash-out',
    description: 'Withdraw money from your wallet at agent locations or transfer to your bank account.',
    iconUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: null,
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-8',
    serviceCode: 'MERCHANT_PAYMENT',
    name: 'Merchant Payment',
    description: 'Shop and pay at thousands of partner merchants. Earn cashback and rewards.',
    iconUrl: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: null,
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
  {
    servicesId: 'srv-9',
    serviceCode: 'SAVINGS',
    name: 'Digital Savings',
    description: 'Save money digitally with competitive interest rates. Secure and flexible savings options.',
    iconUrl: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=100&h=100&fit=crop',
    isActive: true,
    targetLink: null,
    routePath: null,
    createdAt: '2024-01-01 10:00:00',
    lastUpdatedAt: '2024-01-01 10:00:00',
  },
];

export const mockGuidelines: Record<string, { title: string; titleMm: string; subtitle: string; subtitleMm: string; image: string; steps: { no: number; title: string; titleMm: string; image: string }[] }[]> = {
  CashInOut: [
    {
      title: "Transfer From KBZ Mobile Banking",
      titleMm: "KBZ Mobile Banking မှ ငွေလွှဲခြင်း",
      subtitle: "Step-by-step instructions for Deposit",
      subtitleMm: "ငွေဖြည့်သွင်းရန် အဆင့်ဆင့် လုပ်ဆောင်ချက်များ",
      image: "https://s3.mytel.com.mm/mytelpay-website/a0f1df19-ff69-4559-ab6b-df431615fb72-KBZ.png",
      steps: [
        { no: 1, title: "After logging into KBZ mobileBanking, tap QuickPay", titleMm: "KBZ mobileBanking ထဲကို login ဝင်ပြီးနောက် QuickPay ကို နှိပ်ပါ။", image: "" },
        { no: 2, title: "Type 'Mytelpay' in the search bar, tap search, and then select the MytelPay(Mytel Wallet) option", titleMm: "Search bar ထဲမှာ 'Mytelpay' လို့ရိုက်ပါ၊ search ကိုနှိပ်ပါ၊ ပြီးရင် MytelPay(Mytel Wallet) ကို ရွေးပါ", image: "" },
        { no: 3, title: "Select your account and enter the details into the fields indicated by the arrows. After verifying the information, click 'SUBMIT'", titleMm: "အကောင့်ကို ရွေးပါ၊ မြှားပြထားသော အကွက်များတွင် အသေးစိတ်အချက်အလက်များ ထည့်ပါ။ အချက်အလက်များကို စစ်ဆေးပြီးနောက် 'SUBMIT' ကို နှိပ်ပါ။", image: "" },
        { no: 4, title: "Please check the information and if it is correct, click 'CONFIRM' to confirm.", titleMm: "အချက်အလက်များကို စစ်ဆေးပြီး မှန်ကန်ပါက 'CONFIRM' ကို နှိပ်၍ အတည်ပြုပါ။", image: "" },
        { no: 5, title: "Please enter the OTP sent to your linked mobile number.", titleMm: "သင့်ဘဏ်အကောင့်နှင့် ချိတ်ဆက်ထားသော ဖုန်းနံပါတ်ထံသို့ ပေးပို့ထားသည့် တစ်ခါသုံးကုဒ် (OTP) ကို ရိုက်ထည့်ပါ။", image: "" },
        { no: 6, title: "Your MytelPay top-up was successful.", titleMm: "သင်၏ MytelPay အကောင့်အတွင်းသို့ ငွေဖြည့်သွင်းမှု အောင်မြင်ပါသည်။", image: "" },
      ]
    },
    {
      title: "Transfer From CB Mobile Banking",
      titleMm: "CB Mobile Banking မှ ငွေလွှဲခြင်း။",
      subtitle: "Step-by-step instructions for Deposit",
      subtitleMm: "အပ်ငွေအတွက် အဆင့်ဆင့် ညွှန်ကြားချက်များ",
      image: "https://s3.mytel.com.mm/mytelpay-website/2e0f1956-76b4-4637-9727-b6a476e8ae79-CB.webp",
      steps: [
        { no: 1, title: "Log in to the CB mobile banking app and tap Pay Bill.", titleMm: "CB mobile banking သို၀င်ရောက်ပီးနောက် Pay Bill ကိုနိပ်ပါ", image: "" },
        { no: 2, title: "Select Mobile Money Payment.", titleMm: "Mobile Money Payment ကိုရွေးချယ်ပါ", image: "" },
        { no: 3, title: "Choose the Bill Type, select MytelPay under Biller, and then tap Pay Bill.", titleMm: "Bill Type ရွေးချယ်ပီးနောက် Biller တွင် MytelPay ကိုရွေးချယ်ပီး Pay Bill ကိုနှိပ်ပါ", image: "" },
        { no: 4, title: "Click NEXT to proceed", titleMm: "NEXT ကိုထပ်နှိပ်ပါ", image: "" },
        { no: 5, title: "Enter the transfer amount and press NEXT.", titleMm: "မိမိလွဲချင်သော ပမာဏကို Amount တွင်ထည့်သွင်း၍ NEXT ကိုနှိပ်ပါ", image: "" },
        { no: 6, title: "Check that the information is correct and press CONFIRM.", titleMm: "အချက်အလက်များမှန်မှန်စစ်ဆေးပီးနောက် CONFIRM ကိုနှိပ်ပါ", image: "" },
        { no: 7, title: "Your MytelPay account top-up was successful.", titleMm: "သင်၏ MytelPay Account သိုငွေဖြည့်သွင်းမှုအောင်မြင်ပါသည်", image: "" },
      ]
    },
    {
      title: "Transfer From AYA",
      titleMm: "AYA ဘဏ်မှ ငွေလွှဲမည်",
      subtitle: "Step-by-step instructions for Deposit",
      subtitleMm: "ငွေဖြည့်သွင်းရန် အဆင့်ဆင့် လုပ်ဆောင်ချက်များ",
      image: "https://s3.mytel.com.mm/mytelpay-website/7a36be90-a92e-4c79-abd9-2f98c3c441d2-AYA.png",
      steps: [
        { no: 1, title: "Log in to the AYA app and tap Bill payment", titleMm: "AYA အက်ပ်သို့ အကောင့်ဝင်ပြီး ဘေလ်ပေးချေမှုကို နှိပ်ပါ။", image: "" },
        { no: 2, title: "Type 'MytelPay' in the search bar.", titleMm: "search bar မှာMytelPay လို ရိုက် လိုက် ပါ", image: "" },
        { no: 3, title: "Choose MytelPay (Mytel Wallet).", titleMm: "MytelPay (Mytel Wallet )ကိုရွေးချယ်ပါ", image: "" },
        { no: 4, title: "Please Enter phone number .If agent ,need to enter code", titleMm: "ဖုန်းနံပါတ် ထည့်သွင်းပေးပါ။ အေးဂျင့်ဖြစ်ပါက ကုဒ်နံပါတ်ကိုပါ မှန်ကန်စွာ ထည့်သွင်းရန် လိုအပ်ပါသည်။", image: "" },
        { no: 5, title: "After confirming your information, please press the 'Confirm Payment' button", titleMm: "အချက်အလက်ကို အတည်ပြုပြီးသည်နှင့် 'Confirm Payment' ကို နှိပ်ပါ။", image: "" },
        { no: 6, title: "please enter pin number.", titleMm: "ကျေးဇူးပြု၍ ပင်နံပါတ်ထည့်ပါ။", image: "" },
        { no: 7, title: "The deposit to your Mytel Pay (Mytel Wallet) was successful.", titleMm: "သင်၏ Mytel Pay သို့ ငွေသွင်းမှု အောင်မြင်ပါသည်။", image: "" },
      ]
    }
  ],
  BillPayment: [
    {
      title: "Electricity",
      titleMm: "လျှပ်စစ်မီတာခများ",
      subtitle: "How to pay electricity bills",
      subtitleMm: "လျှပ်စစ်မီတာခပေးချေနည်း",
      image: "https://s3.mytel.com.mm/mytelpay-website/a0f1df19-ff69-4559-ab6b-df431615fb72-KBZ.png",
      steps: [
        { no: 1, title: "Open MytelPay App", titleMm: "MytelPay App ကိုဖွင့်ပါ", image: "" },
        { no: 2, title: "Select Bill Payment", titleMm: "Bill Payment ကိုရွေးချယ်ပါ", image: "" },
        { no: 3, title: "Choose Electricity provider", titleMm: "လျှပ်စစ်မီတာခဝန်ဆောင်မှုကိုရွေးချယ်ပါ", image: "" },
        { no: 4, title: "Enter your customer ID", titleMm: "သင်၏ ဖောက်သည်အမှတ်ကိုထည့်ပါ", image: "" },
        { no: 5, title: "Confirm and pay", titleMm: "အတည်ပြုပြီး ငွေပေးချေပါ", image: "" },
      ]
    },
    {
      title: "FTTH",
      titleMm: "FTTH",
      subtitle: "How to pay FTTH internet bills",
      subtitleMm: "FTTH အင်တာနက်ဘေလ်ပေးချေနည်း",
      image: "https://s3.mytel.com.mm/mytelpay-website/2e0f1956-76b4-4637-9727-b6a476e8ae79-CB.webp",
      steps: [
        { no: 1, title: "Open MytelPay App", titleMm: "MytelPay App ကိုဖွင့်ပါ", image: "" },
        { no: 2, title: "Select Bill Payment", titleMm: "Bill Payment ကိုရွေးချယ်ပါ", image: "" },
        { no: 3, title: "Choose FTTH provider", titleMm: "FTTH ဝန်ဆောင်မှုကိုရွေးချယ်ပါ", image: "" },
        { no: 4, title: "Enter your account number", titleMm: "သင်၏ အကောင့်နံပါတ်ကိုထည့်ပါ", image: "" },
        { no: 5, title: "Confirm and pay", titleMm: "အတည်ပြုပြီး ငွေပေးချေပါ", image: "" },
      ]
    },
    {
      title: "Skynet",
      titleMm: "Skynet",
      subtitle: "How to pay Skynet bills",
      subtitleMm: "Skynet ဘေလ်ပေးချေနည်း",
      image: "https://s3.mytel.com.mm/mytelpay-website/7a36be90-a92e-4c79-abd9-2f98c3c441d2-AYA.png",
      steps: [
        { no: 1, title: "Open MytelPay App", titleMm: "MytelPay App ကိုဖွင့်ပါ", image: "" },
        { no: 2, title: "Select Bill Payment", titleMm: "Bill Payment ကိုရွေးချယ်ပါ", image: "" },
        { no: 3, title: "Choose Skynet", titleMm: "Skynet ကိုရွေးချယ်ပါ", image: "" },
        { no: 4, title: "Enter your subscriber ID", titleMm: "သင်၏ စာရင်းသွင်းသူအမှတ်ကိုထည့်ပါ", image: "" },
        { no: 5, title: "Confirm and pay", titleMm: "အတည်ပြုပြီး ငွေပေးချေပါ", image: "" },
      ]
    },
    {
      title: "TV360",
      titleMm: "TV360",
      subtitle: "How to pay TV360 bills",
      subtitleMm: "TV360 ဘေလ်ပေးချေနည်း",
      image: "https://s3.mytel.com.mm/mytelpay-website/a0f1df19-ff69-4559-ab6b-df431615fb72-KBZ.png",
      steps: [
        { no: 1, title: "Open MytelPay App", titleMm: "MytelPay App ကိုဖွင့်ပါ", image: "" },
        { no: 2, title: "Select Bill Payment", titleMm: "Bill Payment ကိုရွေးချယ်ပါ", image: "" },
        { no: 3, title: "Choose TV360", titleMm: "TV360 ကိုရွေးချယ်ပါ", image: "" },
        { no: 4, title: "Enter your customer ID", titleMm: "သင်၏ ဖောက်သည်အမှတ်ကိုထည့်ပါ", image: "" },
        { no: 5, title: "Confirm and pay", titleMm: "အတည်ပြုပြီး ငွေပေးချေပါ", image: "" },
      ]
    }
  ],
  Instruction: [
    {
      title: "Account Registration",
      titleMm: "အကောင့်ဖွင့်သွင်းခြင်း",
      subtitle: "Step-by-step instructions for registration",
      subtitleMm: "မှတ်ပုံတင်ရန် အဆင့်ဆင့် လုပ်ဆောင်ချက်များ",
      image: "https://s3.mytel.com.mm/mytelpay-website/a0f1df19-ff69-4559-ab6b-df431615fb72-KBZ.png",
      steps: [
        { no: 1, title: "Download MytelPay App from Google Play Store or App Store", titleMm: "Google Play Store သို့မဟုတ် App Store မှ MytelPay အက်ပ်ကို ဒေါင်းလုဒ်လုပ်ပါ", image: "" },
        { no: 2, title: "Open the app and tap 'Register'", titleMm: "အက်ပ်ကိုဖွင့်ပြီး 'Register' ကိုနှိပ်ပါ", image: "" },
        { no: 3, title: "Enter your mobile number and verify with OTP", titleMm: "သင့်ဖုန်းနံပါတ်ထည့်ကာ OTP ဖြင့်အတည်ပြုပါ", image: "" },
        { no: 4, title: "Fill in your personal information", titleMm: "သင့်ကိုယ်ရေးအချက်အလက်များဖြည့်ပါ", image: "" },
        { no: 5, title: "Create a PIN and complete registration", titleMm: "PIN ဖန်တီးပြီး မှတ်ပုံတင်ခြင်းပြီးဆုံးပါစေ", image: "" },
      ]
    }
  ],
  TransferMoney: [
    {
      title: "Transfer Money via MytelPay",
      titleMm: "MytelPay မှတစ်ဆင့် ငွေလွှဲခြင်း",
      subtitle: "Step-by-step guide for sending money",
      subtitleMm: "ငွေပေးပို့ရန် အဆင့်ဆင့်လမ်းညွှန်",
      image: "",
      steps: [
        { no: 1, title: "Login to the MytelPay App", titleMm: "MytelPay App သို့ဝင်ပါ။", image: "" },
        { no: 2, title: "Enter 'Transfer money' feature", titleMm: "'ငွေလွှဲခြင်း' လုပ်ဆောင်ချက်ကို နှိပ်ပါ", image: "" },
        { no: 3, title: "Choose wallet-to-wallet or wallet-to-non-wallet", titleMm: "Wallet-to-Wallet သို့မဟုတ် Wallet-to-Non-Wallet ရွေးပါ", image: "" },
        { no: 4, title: "Fill in receiver details and amount", titleMm: "လက်ခံမည့်သူအချက်အလက်နှင့် ပမာဏဖြည့်ပါ", image: "" },
        { no: 5, title: "Confirm with PIN and OTP", titleMm: "PIN နှင့် OTP ဖြင့်အတည်ပြုပါ", image: "" },
      ]
    }
  ],
};

export const mockAppData = {
  appCode: 'MYTELPAY',
  tagline: 'Your Digital Wallet',
  name: 'MytelPay',
  nameMm: 'မိုင်တယ်ပေး',
  description: 'Get the app and enjoy convenient mobile payments, money transfers, bill payments, and more. MytelPay is your trusted digital wallet for everyday transactions.',
  descriptionMm: 'အက်ပ်ကို ရယူပြီး အဆင်ပြေစွာ မိုဘိုင်းငွေပေးချေမှု၊ ငွေလွှဲပြောင်းမှု၊ ဘေလ်ပေးချေမှုနှင့် အခြားအရာများကို အသုံးပြုနိုင်ပါသည်။',
  iconUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&h=200&fit=crop',
  downloadChannels: [
    {
      storeType: 'Android',
      storeUrl: 'https://play.google.com/store/apps/details?id=com.mytel.mytelpay',
    },
    {
      storeType: 'Apple',
      storeUrl: 'https://apps.apple.com/mm/app/mytelpay/id1500136844',
    },
    {
      storeType: 'Huawei',
      storeUrl: 'https://appgallery.huawei.com/app/C103481503',
    },
    {
      storeType: 'APK',
      storeUrl: 'https://onelink.to/mytelpayeuv2',
    },
  ],
  features: [
    {
      name: 'Secure Transactions',
      nameMm: 'လုံခြုံသော ငွေပေးချေမှု',
      description: 'Bank-level security with encryption to protect all your transactions and personal information.',
      descriptionMm: 'သင့်ငွေပေးချေမှုနှင့် ကိုယ်ပိုင်အချက်အလက်များကို ကာကွယ်ရန် ဘဏ်အဆင့် လုံခြုံရေးနှင့် စာဝှက်ထားသည်။',
    },
    {
      name: 'Instant Transfers',
      nameMm: 'ချက်ချင်း လွှဲပြောင်းမှု',
      description: 'Send and receive money instantly to any MytelPay user across Myanmar.',
      descriptionMm: 'မြန်မာနိုင်ငံတစ်ဝှမ်း MytelPay အသုံးပြုသူမည်သူ့ကိုမဆို ချက်ချင်း ငွေပို့နိုင်သည်။',
    },
    {
      name: 'Easy Bill Payment',
      nameMm: 'လွယ်ကူသော ဘေလ်ပေးချေမှု',
      description: 'Pay all your utility bills, mobile top-ups, and more with just a few taps.',
      descriptionMm: 'သင့်ဘေလ်များ၊ မိုဘိုင်းဖုန်းဖြည့်မှုနှင့် အခြားအရာများကို တို့ထိမှုအနည်းငယ်ဖြင့် ပေးချေနိုင်သည်။',
    },
    {
      name: 'Cashback Rewards',
      nameMm: 'ငွေပြန်အမ်းဆု',
      description: 'Earn cashback and rewards on every transaction you make with partner merchants.',
      descriptionMm: 'မိတ်ဖက်ကုန်သည်များနှင့် ငွေပေးချေတိုင်း ငွေပြန်အမ်းနှင့် ဆုလာဘ်များ ရယူနိုင်သည်။',
    },
    {
      name: 'QR Payment',
      nameMm: 'QR ငွေပေးချေမှု',
      description: 'Scan and pay at thousands of merchants with secure QR code technology.',
      descriptionMm: 'လုံခြုံသော QR ကုဒ်နည်းပညာဖြင့် ကုန်သည်ထောင်ပေါင်းများစွာတွင် စကင်န်ဖတ်၍ ပေးချေနိုင်သည်။',
    },
    {
      name: '24/7 Support',
      nameMm: '24/7 ပံ့ပိုးမှု',
      description: 'Get help anytime with our round-the-clock customer support service.',
      descriptionMm: 'ကျွန်ုပ်တို့၏ 24 နာရီ ဖောက်သည်ပံ့ပိုးမှုဝန်ဆောင်မှုဖြင့် အချိန်မရွေး အကူအညီရယူနိုင်သည်။',
    },
  ],
  status: true,
  createdAt: '2024-01-01 10:00:00',
  lastUpdatedAt: '2024-01-01 10:00:00',
};