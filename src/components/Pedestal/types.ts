export interface PedestalProps {
  position?: [number, number, number]
  /** 上面の半径 */
  topRadius?: number
  /** 底面の半径 */
  bottomRadius?: number
  /** 高さ */
  height?: number
  /** 多角形分割数（4 で八角形ベースの石風） */
  segments?: number
}
