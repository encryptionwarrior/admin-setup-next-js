import { blogs } from "@/features/blogs/blogs";

export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
export const baseUrlApi = `${process.env.NEXT_PUBLIC_BASE_URL}`;
export const baseUrlApi2 = `${process.env.NEXT_PUBLIC_BASE_URL1}/api/v1`;
export const baseUrlMedia = process.env.NEXT_PUBLIC_BASE_URL;

export const mediaUrl = (url: string, path: string = 'users') => {
  return `${baseUrlMedia}uploads/${path}/${url}`;
};

export const endpoints = {
  auth: {
    login: '/users/login',
    forgot: 'auth/forgot-password',
    reset: 'auth/reset-password',
    refresh: 'auth/refresh-token',
    check: '/admin/auth/check-auth',
    profileDetails: 'auth/profile-details',
  },
  bookings: {
    all: '/booking/all',
    create: '/v1/admin/book',
    save: '/v1/admin/book',
    get: '/v1/admin/book',
    update: '/v1/admin/book',
    delete: '/v1/admin/book',
    status: '/v1/admin/book/status-change',
    details: '/booking/:id',
    serviceTimeline: '/service-timeline/get/:id',
  },
  user: {
    users: {
      all: 'v1/admin/user/getall',
      get: 'v1/admin/user',
      update: 'v1/admin/profile-update',
      save: '/v1/admin/user/save/admin',
      status: 'v1/admin/user/status-change',
      delete: '/v1/admin/user/delete/admin',
      changePassword: 'v1/admin/profile-change-password',
    },
    fontend: {
      all: 'v1/admin/user/getall',
      get: 'v1/admin/user',
      save: '/v1/admin/user/save/frontend',
      update: '/v1/admin/user/update/frontend',
      status: '/v1/admin/user/status-change/frontend',
      delete: '/v1/admin/user/delete/frontend',
    },
  },
  role: {
    all: '/v1/admin/role/getall',
    get: '/v1/admin/role/get',
    save: '/v1/admin/role/save',
    update: '/v1/admin/role/update',
    status: '/v1/admin/role/status-change',
    delete: '/v1/admin/role/delete',
  },
  cms: {
    all: '/v1/admin/cms/getall',
    get: '/v1/admin/cms',
    update: '/v1/admin/cms',
    status: '/v1/admin/cms/status-change',
    contactUs: {
      get: 'v1/admin/contact-us',
      update: 'v1/admin/contact-us',
    },
    privacyPolicy: {
      get: 'v1/admin/privacy-policy',
      update: 'v1/admin/privacy-policy',
    },
    termsConditions: {
      get: 'v1/admin/terms-conditions',
      update: 'v1/admin/terms-conditions',
    },
  },
  faq: {
    faq: {
      all: '/v1/admin/faq/getall',
      create: '/v1/admin/faq',
      save: '/v1/admin/faq/save',
      get: '/v1/admin/faq',
      update: '/v1/admin/faq',
      delete: '/v1/admin/faq',
      status: '/v1/admin/faq/status-change',
    },
    category: {
      all: '/v1/admin/faq/getall-category',
      create: '/v1/admin/faq/save-category',
      save: '/v1/admin/faq/save',
      get: '/v1/admin/faq/category',
      update: '/v1/admin/faq/category',
      delete: '/v1/admin/faq/category',
      status: '/v1/admin/faq/category/status-change',
    },
  },
  books: {
    all: '/api/v1/public/books',
    create: '/v1/admin/book',
    save: '/v1/admin/book',
    get: '/v1/admin/book',
    update: '/v1/admin/book',
    delete: '/v1/admin/book',
    status: '/v1/admin/book/status-change',
  },
  category: {
    all: '/v1/admin/category/getall',
    save: '/v1/admin/category/save',
    create: 'v1/admin/category',
    get: 'v1/admin/category',
    update: 'v1/admin/category',
    status: 'v1/admin/category/status-change',
    delete: 'v1/admin/category',
  },
  access: {
    getall: '/v1/admin/access/getall',
  },
  service: {
    getall: 'v1/admin/service/getall',
    statusChange: 'v1/admin/service/status-change',
    get: 'v1/admin/service',
  },

  offer: {
    getall: 'v1/admin/special-offer/getall',
    statusChange: 'v1/admin/special-offer/status-change',
    get: 'v1/admin/special-offer',
    create: 'v1/admin/special-offer',
    update: 'v1/admin/special-offer',
  },
  review: {
    getall: 'v1/admin/rating-review/getall',
    statusChange: 'v1/admin/rating-review/status-change',
  },
};
