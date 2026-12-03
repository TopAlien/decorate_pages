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
      }
    ]
  },
  STOREFRONT_PANEL
]
