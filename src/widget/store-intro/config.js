import { Enum } from 'enum-plus'

/** 店铺介绍的图片和文字排版。 */
export const StoreIntroLayout = Enum({
  STACKED: { value: 'stacked', label: '上图下文' },
  SIDE: { value: 'side', label: '左图右文' }
})
