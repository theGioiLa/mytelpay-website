import { mockNews, mockPromotions, mockServices } from '../data/mockData';
import { API_URLS } from './api-urls';

const NEWS_BASE = 'https://apis-uat.mytelpay.com.mm:8000/homepage/api/v1/news';

interface NewsItem {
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

interface PromotionItem {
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

interface NewsResponse {
  success: boolean;
  result: NewsItem[];
  code: string;
  message: string;
}

interface PromotionsResponse {
  success: boolean;
  result: PromotionItem[];
  code: string;
  message: string;
}

function mergeUnique<T extends { id: string }>(hot: T[], regular: T[]): T[] {
  const seen = new Set(hot.map(h => h.id));
  return [...hot, ...regular.filter(r => !seen.has(r.id))];
}

async function apiRequest<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

async function fetchNewsList(url: string): Promise<NewsItem[]> {
  const data = await apiRequest<NewsResponse>(url);
  if (data?.success && Array.isArray(data.result)) {
    return data.result;
  }
  return [];
}

async function fetchPromotionsList(url: string): Promise<PromotionItem[]> {
  const data = await apiRequest<PromotionsResponse>(url);
  if (data?.success) {
    if (Array.isArray(data.result)) {
      return data.result;
    }
    if (data.result && typeof data.result === 'object' && Array.isArray((data.result as Record<string, unknown>).content)) {
      return (data.result as Record<string, unknown>).content as PromotionItem[];
    }
  }
  return [];
}

export async function fetchNews(): Promise<NewsItem[]> {
  const [hot, regular] = await Promise.all([
    fetchNewsList(API_URLS.HOT_NEWS),
    fetchNewsList(API_URLS.NEWS),
  ]);
  const merged = mergeUnique(hot, regular);
  if (merged.length > 0) return merged;
  const hotMock = mockNews.filter(n => n.hot);
  const regularMock = mockNews.filter(n => !n.hot);
  return mergeUnique(hotMock, regularMock);
}

export async function fetchNewsDetail(id: string): Promise<NewsItem | null> {
  const data = await apiRequest<NewsResponse>(`${API_URLS.PROMOTION_DETAIL}?id=${id}`);
  if (data?.success && data.result) {
    return Array.isArray(data.result) ? data.result[0] : data.result;
  }
  return mockNews.find(item => item.id === id) || null;
}

export async function fetchNewsByIds(ids: string[]): Promise<NewsItem[]> {
  const data = await apiRequest<NewsResponse>(`${NEWS_BASE}?ids=${ids.join(',')}`);
  if (data?.success && Array.isArray(data.result)) {
    return data.result;
  }
  return mockNews.filter(item => ids.includes(item.id));
}

export async function fetchLatestNews(count: number = 4): Promise<NewsItem[]> {
  const all = await fetchNews();
  return all.slice(0, count);
}

export async function fetchPromotions(): Promise<PromotionItem[]> {
  const [hot, regular] = await Promise.all([
    fetchPromotionsList(API_URLS.HOT_PROMOTIONS),
    fetchPromotionsList(API_URLS.PROMOTIONS),
  ]);
  const merged = mergeUnique(hot, regular);
  if (merged.length > 0) return merged;
  const hotMock = mockPromotions.filter(p => p.hot);
  const regularMock = mockPromotions.filter(p => !p.hot);
  return mergeUnique(hotMock, regularMock);
}

export async function fetchPromotionDetail(id: string): Promise<PromotionItem | null> {
  const data = await apiRequest<PromotionsResponse>(`${API_URLS.PROMOTION_DETAIL}?id=${id}`);
  if (data?.success && data.result) {
    return Array.isArray(data.result) ? data.result[0] : data.result;
  }
  return mockPromotions.find(item => item.id === id) || null;
}

export async function fetchHotPromotions(): Promise<PromotionItem[]> {
  const data = await apiRequest<PromotionsResponse>(API_URLS.HOT_PROMOTIONS);
  if (data?.success && Array.isArray(data.result)) {
    return data.result;
  }
  return mockPromotions.filter(p => p.hot);
}

interface ServiceItem {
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

interface ServicesResponse {
  success: boolean;
  result: ServiceItem[];
  code: string;
  message: string;
}

export async function fetchServices(): Promise<ServiceItem[]> {
  const data = await apiRequest<ServicesResponse>(API_URLS.SERVICES);
  if (data?.success && Array.isArray(data.result)) {
    return data.result;
  }
  return mockServices;
}

interface DownloadChannel {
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

interface AppFeature {
  featureId: string;
  featureName: string;
  featureNameMm: string;
  featureDescription: string;
  featureDescriptionMm: string;
  featureImage: string;
  desc: number;
}

interface DigitalAppItem {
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

export async function fetchDigitalApplicationDetail(id: string): Promise<DigitalAppItem | null> {
  const data = await apiRequest<unknown>(`${API_URLS.DIGITAL_APPLICATION_DETAIL}/${id}`);
  if (data) {
    const obj = data as Record<string, unknown>;
    if (obj.success && obj.result && typeof obj.result === 'object') {
      return obj.result as DigitalAppItem;
    }
    if (obj.appId) {
      return obj as unknown as DigitalAppItem;
    }
  }
  return null;
}

export async function fetchDigitalApplications(): Promise<DigitalAppItem[]> {
  const data = await apiRequest<unknown>(API_URLS.DIGITAL_APPLICATIONS);
  if (data) {
    const obj = data as Record<string, unknown>;
    if (obj.success && Array.isArray(obj.result)) {
      return obj.result as DigitalAppItem[];
    }
    if (Array.isArray(obj)) {
      return obj as DigitalAppItem[];
    }
    if (obj.data && Array.isArray(obj.data)) {
      return obj.data as DigitalAppItem[];
    }
  }
  return [{ appId: '', appCode: '', appLogo: '', appName: 'MytelPay', shortTagline: '', routePath: '', appNameSection: '', appNameSectionMm: '', appDescription: '', appDescriptionMm: '', backgroundImage: '', qrCodeImage: '', stores: [], featureTitle: '', featureTitleMm: '', featureDescription: '', featureDescriptionMm: '', features: [], status: true, createdAt: '', lastUpdatedAt: '' }];
}

export type { NewsItem, PromotionItem, ServiceItem, DigitalAppItem, DownloadChannel, AppFeature };
