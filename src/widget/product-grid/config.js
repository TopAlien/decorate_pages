import { Enum } from 'enum-plus'

/** 商品精选的分类筛选项，全部用于查看整组商品。 */
export const StorefrontCategory = Enum({
  ALL: { value: 'all', label: '全部' },
  TEA: { value: 'tea', label: '茶具' },
  TABLE: { value: 'table', label: '餐具' }
})

/** 每行展示的商品数量。 */
export const ProductGridColumns = Enum({
  ONE: { value: 1, label: '单列' },
  TWO: { value: 2, label: '双列' },
  THREE: { value: 3, label: '三列' }
})

/** 商品卡片在手机画布中使用的排列方式。 */
export const ProductGridLayout = Enum({
  GRID: { value: 'grid', label: '卡片网格' },
  LIST: { value: 'list', label: '横排清单' }
})

/** 新组件和旧草稿共用的默认展示方式，兼容旧草稿中缺失的展示字段。 */
export const DEFAULT_PRODUCT_GRID_DISPLAY = {
  layout: ProductGridLayout.GRID,
  columns: ProductGridColumns.TWO,
  showPrice: true,
  showCategoryFilters: true
}
