import { Container, Text } from '@react-three/uikit'
import type { Video180ControlPanelProps } from './types'

export type { Video180ControlPanelProps } from './types'

const truncateUrl = (url: string, max = 40) =>
  url.length > max ? `${url.slice(0, max)}...` : url

/**
 * Video180Player 用の uikit ベース操作パネル。
 * 再生 / 音量 / URL 編集を 3D 空間上のボタンとして提供する。
 *
 * 状態は持たず、外部から渡された props とコールバックで動く。
 * Xrift ワールドで使う場合は `useTextInputContext` などと組み合わせる。
 */
export const Video180ControlPanel = ({
  playing,
  volume,
  url,
  onTogglePlay,
  onVolumeUp,
  onVolumeDown,
  onUrlEdit,
  title = 'VR180 Player',
  sizeX = 1.6,
}: Video180ControlPanelProps) => {
  return (
    <Container
      sizeX={sizeX}
      pixelSize={0.005}
      flexDirection="column"
      gap={12}
      padding={20}
      backgroundColor={0x000000}
      opacity={0.7}
      borderRadius={12}
      alignItems="stretch"
    >
      <Container alignItems="center" justifyContent="center" paddingBottom={4}>
        <Text fontSize={16} color={0xffffff} fontWeight="bold">
          {title}
        </Text>
      </Container>
      <Container flexDirection="row" gap={8} alignItems="center">
        {onUrlEdit ? (
          <Button label="URL" onClick={onUrlEdit} />
        ) : (
          <Container
            backgroundColor={0x222222}
            borderRadius={8}
            paddingY={10}
            paddingX={16}
            alignItems="center"
            justifyContent="center"
          >
            <Text fontSize={18} color={0x666666}>URL</Text>
          </Container>
        )}
        <Container flexGrow={1} overflow="hidden">
          <Text fontSize={10} color={url ? 0x888888 : 0x555555}>
            {url ? truncateUrl(url) : 'URLを入力してください'}
          </Text>
        </Container>
      </Container>
      <Container flexDirection="row" gap={8} alignItems="center">
        <Button label={playing ? 'Pause' : 'Play'} flexGrow={1} onClick={onTogglePlay} />
        <Button label="-" onClick={onVolumeDown} />
        <Container alignItems="center" justifyContent="center" width={70}>
          <Text fontSize={14} color={0xaaaaaa}>
            {`Vol ${Math.round(volume * 100)}%`}
          </Text>
        </Container>
        <Button label="+" onClick={onVolumeUp} />
      </Container>
    </Container>
  )
}

interface ButtonProps {
  label: string
  onClick: () => void
  flexGrow?: number
}

const Button = ({ label, onClick, flexGrow }: ButtonProps) => {
  return (
    <Container
      onClick={onClick}
      cursor="pointer"
      backgroundColor={0x333333}
      hover={{ backgroundColor: 0x555555 }}
      borderRadius={8}
      paddingY={10}
      paddingX={16}
      alignItems="center"
      justifyContent="center"
      flexGrow={flexGrow}
    >
      <Text fontSize={18} color={0xffffff}>
        {label}
      </Text>
    </Container>
  )
}
