import config from '../../config';

const API_BASE = config.baseUrl;
const V1 = `${API_BASE}/api/v1`;
const V2 = `${API_BASE}/api/v2`;

export const NEWS_BASE = `${V1}/news`;

export const API_URLS = {
  NEWS: `${V1}/news?hot=0&type=News`,
  HOT_NEWS: `${V1}/news?hot=1&type=News`,
  PROMOTIONS: `${V1}/promotions?type=Promotions&hot=0&page=0&size=10`,
  HOT_PROMOTIONS: `${V1}/hot-promotions?type=Promotions&hot=1`,
  PROMOTION_DETAIL: `${V1}/promotions-detail`,
  SERVICES: `${V2}/services`,
  DIGITAL_APPLICATIONS: `${V2}/digital-application/get-active`,
  DIGITAL_APPLICATION_DETAIL: `${V2}/digital-application`,
  GUIDELINE: `${V1}/usageGuidelineByTypes`,
  INSTRUCTION: `${V1}/Instruction`,
  CAREERS: `${V2}/careers`,
  CAREER_DETAIL: `${V2}/career`,
  SECTORS: `${V2}/sectors`,
};
