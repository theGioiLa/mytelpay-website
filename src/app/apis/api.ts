import { mockNews, mockPromotions, mockServices } from '../data/mockData';
import { API_URLS, NEWS_BASE } from './api-urls';

const cache = new Map<string, { data: unknown; expiry: number }>();
const CACHE_TTL = 5 * 60 * 1000;

async function cachedFetch<T>(key: string, fetcher: () => Promise<T>, ttl: number = CACHE_TTL): Promise<T> {
  const cached = cache.get(key);
  if (cached && Date.now() < cached.expiry) return cached.data as T;
  const data = await fetcher();
  cache.set(key, { data: data as unknown, expiry: Date.now() + ttl });
  return data;
}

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

async function fetchList<T>(url: string): Promise<T[]> {
  const data = await apiRequest<{ success: boolean; result: T[] | { content: T[] } }>(url);
  if (data?.success) {
    if (Array.isArray(data.result)) return data.result;
    if (data.result && typeof data.result === 'object' && 'content' in data.result && Array.isArray(data.result.content)) {
      return data.result.content as T[];
    }
  }
  return [];
}

export async function fetchNews(): Promise<NewsItem[]> {
  return cachedFetch('news', async () => {
    const [hot, regular] = await Promise.all([
      fetchList<NewsItem>(API_URLS.HOT_NEWS),
      fetchList<NewsItem>(API_URLS.NEWS),
    ]);
    const merged = mergeUnique(hot, regular);
    if (merged.length > 0) return merged;
    const hotMock = mockNews.filter(n => n.hot);
    const regularMock = mockNews.filter(n => !n.hot);
    return mergeUnique(hotMock, regularMock);
  });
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
  return cachedFetch('promotions', async () => {
    const [hot, regular] = await Promise.all([
      fetchList<PromotionItem>(API_URLS.HOT_PROMOTIONS),
      fetchList<PromotionItem>(API_URLS.PROMOTIONS),
    ]);
    const merged = mergeUnique(hot, regular);
    if (merged.length > 0) return merged;
    const hotMock = mockPromotions.filter(p => p.hot);
    const regularMock = mockPromotions.filter(p => !p.hot);
    return mergeUnique(hotMock, regularMock);
  });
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
  return cachedFetch('services', async () => {
    const data = await apiRequest<ServicesResponse>(API_URLS.SERVICES);
    if (data?.success && Array.isArray(data.result)) {
      return data.result;
    }
    return mockServices;
  });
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
  return cachedFetch('digitalApps', async () => {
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
  }, 10 * 60 * 1000);
}

interface GuidelineStep {
  id: string;
  no: number;
  title: string;
  titleMm: string;
  stepKey: string;
  imageUrl: string;
}

interface GuidelineItem {
  id: string;
  title: string;
  titleMm: string;
  subtitle: string;
  subtitleMm: string;
  deepLink: string;
  status: boolean;
  guidelineType: string;
  image: string;
  steps: GuidelineStep[];
  createdAt: string;
  updatedAt: string;
}

interface GuidelineResponse {
  success: boolean;
  result: GuidelineItem[];
  code: string;
  message: string;
}

export async function fetchGuidelines(type: string): Promise<GuidelineItem[]> {
  const data = await apiRequest<GuidelineResponse>(`${API_URLS.GUIDELINE}?guidelineType=${type}`);
  if (data?.success && Array.isArray(data.result) && data.result.length > 0) {
    return data.result;
  }
  return [];
}

export async function fetchInstruction(): Promise<GuidelineItem[]> {
  const data = await apiRequest<GuidelineResponse>(API_URLS.INSTRUCTION);
  if (data?.success && Array.isArray(data.result) && data.result.length > 0) {
    return data.result;
  }
  return [];
}

export type { NewsItem, PromotionItem, ServiceItem, DigitalAppItem, DownloadChannel, AppFeature, GuidelineItem, GuidelineStep };
