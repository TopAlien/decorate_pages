import { markRaw } from 'vue'
import { IconCalendar, IconClockCircle, IconFile, IconGift, IconHeart, IconHistory, IconMinus } from '@arco-design/web-vue/es/icon'
import shopSearchIcon from '../assets/panel/shop_search.png'
import shopIcon from '../assets/panel/goods.png'
import { STOREFRONT_PANEL } from './storefront-panel.js'

export const panel = [
  {
    id: '1',
    label: '基础组件',
    children: [
      {
        id: '1-1',
        label: '商品搜索',
        icon: shopSearchIcon,
        name: 'shop-search',
        componentConfig: {},
        useComponentName: 'shop-search-setting',
        maxCount: 0
      },
      {
        id: '1-2',
        label: '商品搜索',
        icon: shopSearchIcon,
        name: 'shop-search',
        componentConfig: {},
        useComponentName: 'shop-search-setting',
        maxCount: 20
      },
      {
        id: '1-3',
        label: '分割线',
        icon: markRaw(IconMinus),
        name: 'section-divider',
        useComponentName: 'section-divider-setting',
        componentConfig: { label: '', color: '#c8cec3', thickness: 1, spacing: 12 }
      },
      {
        id: '1-4',
        label: '文件资源',
        icon: markRaw(IconFile),
        name: 'file-attachments',
        useComponentName: 'file-attachments-setting',
        componentConfig: {
          title: '文件资源',
          files: [
            { id: 1, source: 'sample:tea-cup' },
            { id: 2, source: 'sample:store-chime' },
            { id: 3, source: 'sample:store-cover' },
            { id: 4, source: 'sample:store-notice' },
            { id: 5, source: 'sample:product-catalog' },
            { id: 6, source: 'sample:store-profile' },
            { id: 7, source: 'sample:store-guide' }
          ]
        }
      }
    ]
  },
  {
    id: '2',
    label: '业务组件',
    children: [
      {
        id: '2-1',
        label: '商品',
        icon: shopIcon,
        name: 'shop',
        componentConfig: {},
        useComponentName: '',
        maxCount: 1
      },
      {
        id: '2-2',
        label: '优惠券',
        icon: markRaw(IconGift),
        name: 'shop-coupon',
        useComponentName: 'shop-coupon-setting',
        componentConfig: { title: '新客专享券', offer: '¥20', terms: '单笔满 99 元可用', code: 'WELCOME20' }
      },
      {
        id: '2-3',
        label: '签到日历',
        icon: markRaw(IconCalendar),
        name: 'check-in-calendar',
        useComponentName: 'check-in-calendar-setting',
        componentConfig: { title: '签到日历', description: '今天也来店里打个卡。' },
        // 每页保留一个签到入口，避免同一页面出现多份签到记录。
        maxCount: 1
      }
    ]
  },
  STOREFRONT_PANEL,
  {
    id: '4',
    label: '品牌与服务',
    children: [
      {
        id: '4-1',
        label: '品牌故事时间轴',
        icon: markRaw(IconHistory),
        name: 'brand-timeline',
        useComponentName: 'brand-timeline-setting',
        componentConfig: {
          title: '我们的故事',
          milestones: [
            { id: 1, period: '2021 年', title: '第一批手作器物', description: '在小小的工作室里，烧成第一批日用陶器。' },
            { id: 2, period: '2023 年', title: '打开工作室的门', description: '开始周末开放，让更多人走近制陶。' }
          ]
        }
      },
      {
        id: '4-2',
        label: '服务承诺',
        icon: markRaw(IconHeart),
        name: 'service-promises',
        useComponentName: 'service-promises-setting',
        componentConfig: {
          title: '服务承诺',
          promises: [
            { id: 1, title: '防护包装', description: '易碎器物独立包裹发出' },
            { id: 2, title: '售后支持', description: '订单问题可联系店铺客服' }
          ]
        }
      },
      {
        id: '4-3',
        label: '营业时间',
        icon: markRaw(IconClockCircle),
        name: 'opening-hours',
        useComponentName: 'opening-hours-setting',
        componentConfig: {
          title: '营业时间',
          weekdayHours: '10:00–18:00',
          weekendHours: '11:00–19:00',
          note: '节假日营业时间以店铺公告为准。'
        }
      }
    ]
  }
]
