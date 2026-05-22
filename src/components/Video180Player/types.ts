export interface Video180PlayerProps {
  /** 動画 URL。.m3u8 は HLS として、それ以外は HTMLVideoElement で再生 */
  url: string
  /** 再生中かどうか */
  playing: boolean
  /** 0.0 - 1.0 の音量 */
  volume?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: [number, number, number] | number
  /** SBS 動画を投影する半球の半径。十分大きく取ること */
  radius?: number
  /** 半球の分割数 */
  segments?: number
  /** ポータルマスクの半径（窓のサイズ） */
  portalRadius?: number
  /** ポータルマスクの分割数 */
  portalSegments?: number
  /** ポータル外側（背面カバー）の色 */
  backColor?: string
  /** オーロラ背景を表示するか */
  showAurora?: boolean
  /** 動画ロード前に表示するプレースホルダー色 */
  placeholderColor?: string
  /**
   * カメラがこの距離より遠ざかると自動的に再生を抑止する。
   * 0 以下を指定すると自動 pause を無効化。
   */
  autoPauseDistance?: number
  /** 自動 pause から復帰する距離（ヒステリシス用） */
  autoResumeDistance?: number
  onError?: (error: Error) => void
  onBufferingChange?: (buffering: boolean) => void
  /** 距離による自動 pause 状態が変化したときに呼ばれる */
  onFarAwayChange?: (farAway: boolean) => void
}
