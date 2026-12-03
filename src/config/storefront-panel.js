import { markRaw } from 'vue'
import { IconApps, IconFileImage, IconImage } from '@arco-design/web-vue/es/icon'
import teaRoom from '../assets/storefront/tea-room.webp'
import ceramicsStudio from '../assets/storefront/ceramics-studio.webp'
import speckledMug from '../assets/storefront/speckled-mug.webp'
import sageTeacup from '../assets/storefront/sage-teacup.webp'
import breakfastPlate from '../assets/storefront/breakfast-plate.webp'
import oliveBowl from '../assets/storefront/olive-bowl.webp'
import { DEFAULT_PRODUCT_GRID_DISPLAY, StorefrontCategory } from '../widget/product-grid/config.js'
import { CarouselLayout } from '../widget/image-carousel/config.js'
import { StoreIntroLayout } from '../widget/store-intro/config.js'

/** 店铺组件注册与示例内容，演示页沿用这里的顺序和图片。商品价格单位为元。 */
export const STOREFRONT_PANEL = {
  id: '3',
  label: '店铺组件',
  children: [
    {
      id: '3-1',
      label: '轮播图',
      icon: markRaw(IconImage),
      name: 'image-carousel',
      useComponentName: 'image-carousel-setting',
      // 同一页面最多可添加三个轮播图组件。
      maxCount: 3,
      componentConfig: {
        layout: CarouselLayout.OVERLAY,
        slides: [
          { id: 1, image: teaRoom, title: '一壶一盏', description: '手作茶器与日常器物' },
          { id: 2, image: ceramicsStudio, title: '器物的来处', description: '从一团泥到手中的器物' }
        ]
      }
    },
    {
      id: '3-2',
      label: '商品精选',
      icon: markRaw(IconApps),
      name: 'product-grid',
      useComponentName: 'product-grid-setting',
      componentConfig: {
        title: '商品精选',
        display: DEFAULT_PRODUCT_GRID_DISPLAY,
        products: [
          { id: 1, name: '麦白斑釉马克杯', category: StorefrontCategory.TEA, image: speckledMug, price: 68 },
          { id: 2, name: '松青茶杯与杯托', category: StorefrontCategory.TEA, image: sageTeacup, price: 86 },
          { id: 3, name: '米白早餐盘', category: StorefrontCategory.TABLE, image: breakfastPlate, price: 79 },
          { id: 4, name: '岩绿手作深碗', category: StorefrontCategory.TABLE, image: oliveBowl, price: 92 }
        ]
      }
    },
    {
      id: '3-3',
      label: '图文介绍',
      icon: markRaw(IconFileImage),
      name: 'store-intro',
      useComponentName: 'store-intro-setting',
      componentConfig: {
        layout: StoreIntroLayout.STACKED,
        title: '关于山隐器物',
        image: ceramicsStudio,
        description: '从喝茶的杯盏到盛饭的碗盘，我们做每天都想拿起来用的手作陶瓷。'
      }
    }
  ]
}
