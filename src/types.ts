export interface NewsItem {
  id: string;
  name: string;
  type: string;
  hot: boolean;
  thumbnail: string;
  objectName: string;
  title: string;
  titleMm: string;
  shortDescription: string;
  shortDescriptionMm: string;
  content: string | null;
  contentMm: string | null;
  userId: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PromotionItem {
  id: string;
  name: string;
  type: string;
  title: string;
  titleMm: string;
  thumbnail: string;
  objectName: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  hot: boolean;
  shortDescription: string | null;
  shortDescriptionMm: string | null;
  content: string | null;
  contentMm: string | null;
}

export interface NewsResponse {
  success: boolean;
  result: NewsItem[];
  code: string;
  message: string;
}

export interface PromotionsResponse {
  success: boolean;
  result: PromotionItem[];
  code: string;
  message: string;
}

export interface ServiceItem {
  servicesId: string;
  serviceCode: string;
  name: string;
  description: string;
  iconUrl: string;
  isActive: boolean;
  targetLink: string | null;
  routePath: string;
  createdAt: string;
  lastUpdatedAt: string;
}

export interface ServicesResponse {
  success: boolean;
  result: ServiceItem[];
  code: string;
  message: string;
}

export interface DownloadChannel {
  storeId: string;
  name: string;
  nameMm: string;
  description: string;
  descriptionMm: string;
  downloadUrl: string;
  downloadApkFile: string | null;
  iconUrl: string;
  createdAt: string | null;
  lastUpdatedAt: string;
}

export interface AppFeature {
  featureId: string;
  featureName: string;
  featureNameMm: string;
  featureDescription: string;
  featureDescriptionMm: string;
  featureImage: string;
  desc: number;
}

export interface DigitalAppItem {
  appId: string;
  appCode: string;
  appLogo: string;
  appName: string;
  shortTagline: string;
  routePath: string;
  appNameSection: string;
  appNameSectionMm: string;
  appDescription: string;
  appDescriptionMm: string;
  backgroundImage: string;
  qrCodeImage: string;
  stores: DownloadChannel[];
  featureTitle: string;
  featureTitleMm: string;
  featureDescription: string;
  featureDescriptionMm: string;
  features: AppFeature[];
  status: boolean;
  createdAt: string;
  lastUpdatedAt: string;
}

export interface GuidelineStep {
  id: string;
  no: number;
  title: string;
  titleMm: string;
  stepKey: string;
  imageUrl: string;
}

export interface GuidelineItem {
  id: string;
  title: string;
  titleMm: string;
  subtitle: string;
  subtitleMm: string;
  content: string;
  contentMm: string;
  deepLink: string;
  status: boolean;
  guidelineType: string;
  imageUrl: string;
  steps: GuidelineStep[];
  createdAt: string;
  updatedAt: string;
}

export interface GuidelineResponse {
  success: boolean;
  result: GuidelineItem[];
  code: string;
  message: string;
}

