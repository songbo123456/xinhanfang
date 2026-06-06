import { Product, Category, Base, News } from '../types';

export const mockCategories: Category[] = [
  { id: '1', name: '根茎类', type: 'product', order: 1 },
  { id: '2', name: '花叶类', type: 'product', order: 2 },
  { id: '3', name: '果实类', type: 'product', order: 3 },
  { id: '4', name: '行业资讯', type: 'news', order: 1 },
  { id: '5', name: '企业新闻', type: 'news', order: 2 },
];

export const mockBases: Base[] = [
  {
    id: '1',
    name: '樟树市临江镇种植基地',
    location: '江西省樟树市临江镇',
    description: '位于樟树市临江镇，依托"中国药都"深厚的中医药文化底蕴，这里气候适宜、土壤肥沃，是道地药材的理想种植地。基地占地面积6000余亩，严格按照标准化种植管理。',
    images: [
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop',
    ],
    area: 6000,
    createdAt: new Date('2010-01-01'),
  },
  {
    id: '2',
    name: '樟树市刘公庙镇种植基地',
    location: '江西省樟树市刘公庙镇',
    description: '位于樟树市刘公庙镇，自然环境优越，主要种植枳壳、吴茱萸、车前子等江西道地药材。基地总面积3000余亩，采用绿色生态种植模式。',
    images: [
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&h=600&fit=crop',
    ],
    area: 3000,
    createdAt: new Date('2024-03-15'),
  },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: '江枳壳',
    description: '产自江西樟树的道地枳壳，具有理气宽中、行滞消胀的功效，樟树枳壳为江西道地药材。',
    categoryId: '1',
    baseId: '1',
    images: [
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&h=400&fit=crop',
    ],
    specifications: {
      '规格': '统货',
      '产地': '江西樟树',
      '含量': '柚皮苷≥4.0%',
    },
    testReportUrl: '#',
    priceHidden: false,
    price: 85,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '2',
    name: '吴茱萸',
    description: '江西樟树道地吴茱萸，散寒止痛，降逆止呕，助阳止泻。',
    categoryId: '1',
    baseId: '2',
    images: [
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&h=400&fit=crop',
    ],
    specifications: {
      '规格': '一级',
      '产地': '江西樟树',
    },
    priceHidden: true,
    createdAt: new Date('2024-02-15'),
  },
  {
    id: '3',
    name: '车前子',
    description: '江西道地药材，清热利尿通淋，渗湿止泻，明目，祛痰。',
    categoryId: '1',
    baseId: '2',
    images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop',
    ],
    specifications: {
      '规格': '统货',
      '产地': '江西樟树',
    },
    priceHidden: false,
    price: 65,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    name: '陈皮',
    description: '理气健脾，燥湿化痰，药食同源佳品。',
    categoryId: '2',
    baseId: '1',
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=400&fit=crop',
    ],
    specifications: {
      '规格': '三年陈',
      '产地': '江西樟树',
    },
    priceHidden: false,
    price: 168,
    createdAt: new Date('2024-03-01'),
  },
];

export const mockNews: News[] = [
  {
    id: '1',
    title: '公司荣获2024年度樟树市中药材种植示范企业称号',
    content: '在近日举行的樟树市中医药产业发展大会上，我公司凭借规范化种植、质量管理体系完善等优势，荣获"2024年度中药材种植示范企业"称号。这是对公司多年来坚持高品质种植的肯定...',
    categoryId: '5',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop',
    views: 1256,
    createdAt: new Date('2024-05-15'),
  },
  {
    id: '2',
    title: '2024年江西中药材市场趋势分析报告发布',
    content: '随着健康意识的提升和中医药产业的发展，2024年江西中药材市场呈现出稳步增长的态势。道地药材、无公害中药材受到市场青睐...',
    categoryId: '4',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    views: 892,
    createdAt: new Date('2024-05-10'),
  },
  {
    id: '3',
    title: '樟树市临江镇枳壳种植技术培训圆满结束',
    content: '为提升种植户技术水平，我公司于近期在临江镇基地举办了枳壳规范化种植技术培训班，来自周边地区的100余名种植户参加了培训...',
    categoryId: '5',
    coverImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=400&fit=crop',
    views: 654,
    createdAt: new Date('2024-04-28'),
  },
];
