import goodHarvestLogo from '../images/sponsors/good-harvest.webp';
import ncaaaLogo from '../images/sponsors/ncaaa.webp';
import tasteOfAsiaLogo from '../images/sponsors/taste-of-asia.webp';
import yanZhangLogo from '../images/sponsors/yan-zhang-cpa.webp';

// Sponsors by level, highest first. Levels with no sponsors are hidden on the site.
// Level labels live in i18n under sponsors.levels[id].
// To add a sponsor: { name: { en, zh }, url (optional), logo (optional, imported WebP) }
export const sponsorLevels = [
  { id: 'diamond', icon: '💎', sponsors: [] },
  { id: 'platinum', icon: '🏆', sponsors: [] },
  { id: 'gold', icon: '🥇', sponsors: [] },
  {
    id: 'silver',
    icon: '🥈',
    sponsors: [
      { name: { en: 'Yan Zhang CPA', zh: '张岩会计事务所' }, logo: yanZhangLogo },
      { name: { en: 'NCAAA', zh: '北卡亚裔联合会（NCAAA）' }, logo: ncaaaLogo },
    ],
  },
  {
    id: 'bronze',
    icon: '🥉',
    sponsors: [
      { name: { en: 'YCL CPA', zh: 'YCL 会计事务所' } },
      { name: { en: 'K&S Restaurant Supply', zh: '北卡合力商业建筑公司' } },
      { name: { en: 'Good Harvest', zh: '大丰收' }, logo: goodHarvestLogo },
      { name: { en: 'Taste of Asia', zh: 'Taste of Asia' }, logo: tasteOfAsiaLogo },
    ],
  },
];
