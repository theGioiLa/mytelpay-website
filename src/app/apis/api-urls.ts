const BASE_V1 = 'https://apis-uat.mytelpay.com.mm:8000/homepage/api/v1';
const BASE_V2 = 'https://apis-uat.mytelpay.com.mm:8000/homepage/api/v2';

export const API_URLS = {
  NEWS: `${BASE_V1}/news?hot=0&type=News`,
  HOT_NEWS: `${BASE_V1}/news?hot=1&type=News`,
  PROMOTIONS: `${BASE_V1}/promotions?type=Promotions&hot=0&page=0&size=10`,
  HOT_PROMOTIONS: `${BASE_V1}/hot-promotions?type=Promotions&hot=1`,
  PROMOTION_DETAIL: `${BASE_V1}/promotions-detail`,
  SERVICES: `${BASE_V2}/services`,
  DIGITAL_APPLICATIONS: `${BASE_V2}/digital-application/get-active`,
  DIGITAL_APPLICATION_DETAIL: `${BASE_V2}/digital-application`,
};
