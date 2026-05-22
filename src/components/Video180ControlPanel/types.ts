export interface Video180ControlPanelProps {
  /** 現在の再生状態 */
  playing: boolean
  /** 0.0 - 1.0 の音量 */
  volume: number
  /** 表示中の URL */
  url: string
  /** 再生/停止トグル */
  onTogglePlay: () => void
  /** 音量を一段上げる */
  onVolumeUp: () => void
  /** 音量を一段下げる */
  onVolumeDown: () => void
  /**
   * URL 編集ボタンが押されたときに呼ばれる。
   * Xrift ワールドでは `useTextInputContext` 経由でテキスト入力を起動するなど、
   * 利用側で実装する。指定がない場合は URL 行が読み取り専用になる。
   */
  onUrlEdit?: () => void
  /** タイトル表示。未指定で "VR180 Player" */
  title?: string
  /** パネルの横幅（uikit の sizeX 単位） */
  sizeX?: number
}
