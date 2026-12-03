import teaCup from '../assets/resource-library/openmoji/tea-cup.svg'
import hotDrink from '../assets/resource-library/openmoji/hot-drink.svg'
import gift from '../assets/resource-library/openmoji/gift.svg'
import packageIcon from '../assets/resource-library/openmoji/package.svg'
import pottedPlant from '../assets/resource-library/openmoji/potted-plant.svg'
import calendar from '../assets/resource-library/openmoji/calendar.svg'
import storeChime from '../assets/resource-library/samples/store-chime.wav?url'
import storeCover from '../assets/resource-library/samples/store-cover.webm?url'
import storeNotice from '../assets/resource-library/samples/store-notice.txt?url'
import productCatalog from '../assets/resource-library/samples/product-catalog.csv?url'
import storeProfile from '../assets/resource-library/samples/store-profile.json?url'
import storeGuide from '../assets/resource-library/samples/store-guide.pdf?url'

/** OpenMoji 16.0.0 的图片素材，采用 CC BY-SA 4.0。 */
const openMojiImages = [
  { key: 'tea-cup', name: '茶杯', src: teaCup, code: '1F375' },
  { key: 'hot-drink', name: '热咖啡', src: hotDrink, code: '2615' },
  { key: 'gift', name: '礼盒', src: gift, code: '1F381' },
  { key: 'package', name: '快递包裹', src: packageIcon, code: '1F4E6' },
  { key: 'potted-plant', name: '盆栽', src: pottedPlant, code: '1FAB4' },
  { key: 'calendar', name: '日历', src: calendar, code: '1F4C5' }
].map(({ key, name, src, code }) => ({
  value: `sample:${key}`,
  name,
  src,
  type: 'image/svg+xml',
  source: `https://github.com/hfg-gmuend/openmoji/blob/16.0.0/color/svg/${code}.svg`
}))

/** 装修配置保存稳定的 sample: 引用，构建后的文件 URL 变化时仍能解析到对应素材。 */
export const BUILT_IN_RESOURCES = [
  ...openMojiImages,
  { value: 'sample:store-chime', name: '门店提示音.wav', src: storeChime, type: 'audio/wav' },
  { value: 'sample:store-cover', name: '门店封面短片.webm', src: storeCover, type: 'video/webm' },
  { value: 'sample:store-notice', name: '门店公告.txt', src: storeNotice, type: 'text/plain' },
  { value: 'sample:product-catalog', name: '商品清单.csv', src: productCatalog, type: 'text/csv' },
  { value: 'sample:store-profile', name: '门店配置.json', src: storeProfile, type: 'application/json' },
  { value: 'sample:store-guide', name: '门店开放指南.pdf', src: storeGuide, type: 'application/pdf' }
]

export function findBuiltInResource(reference) {
  return BUILT_IN_RESOURCES.find(resource => resource.value === reference)
}
