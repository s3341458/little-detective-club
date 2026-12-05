export const clues = [
  {
    id: 'drip',
    title: '空展台',
    place: '展厅',
    visual: 'drip',
    text: '玻璃罩上有几滴水珠，里面的圆垫空空的。你抬头一看，天花板还在往下滴水。'
  },
  {
    id: 'tracks',
    title: '走廊的脚印',
    place: '走廊',
    visual: 'tracks',
    text: '你蹲下来，看见一串湿脚印。每个脚印的鞋底都有一颗星星。这串脚印从空展台旁边出发，一直走进储物间。'
  },
  {
    id: 'register',
    title: '雨靴登记表',
    place: '服务台',
    visual: 'register',
    text: '三位小志愿者一进门就领了雨靴。管理员阿岚把每个人的鞋底图案画在了登记表上。'
  }
];

export const witnesses = [
  {
    id: 'milo',
    title: '阿乐',
    job: '管放映机',
    portrait: 'a-le.webp',
    text: '「我在放映室试影片，听见外面滴答滴答的。出来的时候，我的波浪雨靴已经沾上水了，不过我没去展台。」'
  },
  {
    id: 'rain',
    title: '小雨',
    job: '擦展柜',
    portrait: 'xiao-yu.webp',
    text: '「我最后一次擦展柜时，有水滴到了我的胳膊上。开馆的铃一响，我就去门口帮忙发节目单了。」'
  },
  {
    id: 'lin',
    title: '小林',
    job: '发星星贴纸',
    portrait: 'xiao-lin.webp',
    text: '「我在服务台帮阿岚发贴纸。她说地上有点滑，让我们一直穿着自己的雨靴。大家都没换过。」'
  }
];

export const bootPatterns = [
  { person: 'milo', icon: '≋', name: '波浪' },
  { person: 'rain', icon: '★', name: '星星' },
  { person: 'lin', icon: '☾', name: '月牙' }
];

export const places = [
  { id: 'theater', title: '放映室' },
  { id: 'storage', title: '储物间' },
  { id: 'desk', title: '服务台' }
];

export const hints = [
  '先看看走廊。湿脚印从哪里出发，最后停在哪儿？',
  '仔细看鞋底的图案。服务台上有一样东西，能告诉你那是谁的雨靴。'
];

export function checkReport({ person, place, evidence }) {
  if (!person || !place || evidence.length !== 2) return 'incomplete';
  if (person !== 'rain' || place !== 'storage') return 'recheck';
  if (!evidence.includes('tracks') || !evidence.includes('register')) return 'evidence';
  return 'solved';
}
