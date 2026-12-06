// Gallery photos grouped by event, newest event first.
// Titles, dates and captions are bilingual: { en, zh } — Gallery.jsx picks the active language.

import pickleball1 from '../images/gallery/pickleball-2026-1.webp';
import pickleball2 from '../images/gallery/pickleball-2026-2.webp';
import pickleball3 from '../images/gallery/pickleball-2026-3.webp';
import pickleball4 from '../images/gallery/pickleball-2026-4.webp';
import pickleball5 from '../images/gallery/pickleball-2026-5.webp';
import pickleball6 from '../images/gallery/pickleball-2026-6.webp';
import pickleball7 from '../images/gallery/pickleball-2026-7.webp';
import pickleball8 from '../images/gallery/pickleball-2026-8.webp';
import pickleball9 from '../images/gallery/pickleball-2026-9.webp';
import carnival1 from '../images/gallery/spring-carnival-2026-1.webp';
import carnival2 from '../images/gallery/spring-carnival-2026-2.webp';
import carnival3 from '../images/gallery/spring-carnival-2026-3.webp';
import carnival4 from '../images/gallery/spring-carnival-2026-4.webp';
import carnival5 from '../images/gallery/spring-carnival-2026-5.webp';
import carnival6 from '../images/gallery/spring-carnival-2026-6.webp';
import carnival7 from '../images/gallery/spring-carnival-2026-7.webp';
import carnival8 from '../images/gallery/spring-carnival-2026-8.webp';
import carnival9 from '../images/gallery/spring-carnival-2026-9.webp';

export const galleryEvents = [
  {
    id: 'pickleball-2026',
    title: {
      en: '2026 NC Chinese Pickleball Friendship Tournament',
      zh: '2026北卡华人匹克球友谊赛'
    },
    date: {
      en: 'November 14–15, 2026',
      zh: '2026年11月14日–15日'
    },
    images: [
      {
        id: 1,
        src: pickleball1,
        caption: {
          en: 'All players group photo',
          zh: '全体球员合影'
        }
      },
      {
        id: 2,
        src: pickleball2,
        caption: {
          en: 'Doubles teamwork at the net',
          zh: '双打默契配合'
        }
      },
      {
        id: 3,
        src: pickleball3,
        caption: {
          en: 'Overhead smash',
          zh: '高压扣杀'
        }
      },
      {
        id: 4,
        src: pickleball4,
        caption: {
          en: 'Full stretch for the ball',
          zh: '奋力救球'
        }
      },
      {
        id: 5,
        src: pickleball5,
        caption: {
          en: 'Match play at Sanderford Road Park',
          zh: 'Sanderford Road Park 赛场激战'
        }
      },
      {
        id: 6,
        src: pickleball6,
        caption: {
          en: 'Team spirit on the court',
          zh: '团队风采'
        }
      },
      {
        id: 7,
        src: pickleball7,
        caption: {
          en: 'Celebrating a winning point',
          zh: '得分庆祝'
        }
      },
      {
        id: 8,
        src: pickleball8,
        caption: {
          en: 'Award recipients',
          zh: '获奖球员'
        }
      },
      {
        id: 9,
        src: pickleball9,
        caption: {
          en: 'Medal winners',
          zh: '奖牌得主合影'
        }
      }
    ]
  },
  {
    id: 'spring-carnival-2026',
    title: {
      en: '2026 Spring Carnival',
      zh: '2026春季嘉年华'
    },
    date: {
      en: 'May 30, 2026',
      zh: '2026年5月30日'
    },
    images: [
      {
        id: 1,
        src: carnival1,
        caption: {
          en: 'Colorful costumes on parade',
          zh: '彩衣飞舞'
        }
      },
      {
        id: 2,
        src: carnival2,
        caption: {
          en: "Hunan association's \"Xiangxi Door-Blocking Wine\"",
          zh: '湖南同乡会《湘西拦门酒》'
        }
      },
      {
        id: 3,
        src: carnival3,
        caption: {
          en: '"The Lonely Shepherd" dance party',
          zh: '《孤独的牧羊人》载歌载舞'
        }
      },
      {
        id: 4,
        src: carnival4,
        caption: {
          en: 'Dancers in flowing red skirts',
          zh: '红裙飞扬'
        }
      },
      {
        id: 5,
        src: carnival5,
        caption: {
          en: 'Everyone joins the Guozhuang circle dance',
          zh: '大家一起跳《锅庄》'
        }
      },
      {
        id: 6,
        src: carnival6,
        caption: {
          en: "Hubei association's whole roast lamb",
          zh: '湖北同乡会烤全羊'
        }
      },
      {
        id: 7,
        src: carnival7,
        caption: {
          en: 'Southwest association food booth',
          zh: '西南同乡会美食摊位'
        }
      },
      {
        id: 8,
        src: carnival8,
        caption: {
          en: 'Dry-land dragon boat race',
          zh: '旱地龙舟'
        }
      },
      {
        id: 9,
        src: carnival9,
        caption: {
          en: 'Tug-of-war',
          zh: '拔河比赛'
        }
      }
    ]
  }
];

export const getGalleryEvent = (id) => galleryEvents.find((event) => event.id === id);
