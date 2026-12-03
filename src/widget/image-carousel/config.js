import { Enum } from 'enum-plus'

/** 轮播图片和文案的排列方式。 */
export const CarouselLayout = Enum({
  OVERLAY: { value: 'overlay', label: '叠字大图' },
  STACKED: { value: 'stacked', label: '图文分区' }
})
