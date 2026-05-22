import { memo, useCallback, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Vector3 } from 'three'
import { EyeView } from './components/EyeView'
import { PortalMask } from './components/PortalMask'
import { AuroraShell } from './components/AuroraShell'
import { useHlsVideo } from './hooks/useHlsVideo'
import type { Video180PlayerProps } from './types'
import {
  DEFAULT_AUTO_PAUSE_DISTANCE,
  DEFAULT_AUTO_RESUME_DISTANCE,
  DEFAULT_BACK_COLOR,
  DEFAULT_PLACEHOLDER_COLOR,
  DEFAULT_PORTAL_RADIUS,
  DEFAULT_PORTAL_SEGMENTS,
  DEFAULT_RADIUS,
  DEFAULT_SEGMENTS,
} from './constants'

export type { Video180PlayerProps } from './types'

const _worldPos = new Vector3()

/**
 * 180° ステレオスコピック動画（SBS）を「窓越し」に見せるプレイヤー。
 *
 * - HLS（.m3u8）と通常動画（.mp4 等）に両対応
 * - ポータルマスクで巨大な映像球を窓のサイズに切り抜く
 * - 距離が離れるとオーロラ背景にフェードし、自動的に再生を抑止
 *
 * 状態管理は外部から受け取る設計。Xrift ワールドで使う場合は
 * `useInstanceState` などと組み合わせて利用する。
 *
 * @example
 * ```tsx
 * const [playing, setPlaying] = useState(false)
 * <Video180Player url="/sample.m3u8" playing={playing} volume={0.8} />
 * ```
 */
export const Video180Player = memo(
  ({
    url,
    playing,
    volume = 0.5,
    position,
    rotation,
    scale,
    radius = DEFAULT_RADIUS,
    segments = DEFAULT_SEGMENTS,
    portalRadius = DEFAULT_PORTAL_RADIUS,
    portalSegments = DEFAULT_PORTAL_SEGMENTS,
    backColor = DEFAULT_BACK_COLOR,
    showAurora = true,
    placeholderColor = DEFAULT_PLACEHOLDER_COLOR,
    autoPauseDistance = DEFAULT_AUTO_PAUSE_DISTANCE,
    autoResumeDistance = DEFAULT_AUTO_RESUME_DISTANCE,
    onError,
    onBufferingChange,
    onFarAwayChange,
  }: Video180PlayerProps) => {
    const groupRef = useRef<Group>(null)
    const farAwayRef = useRef(false)
    const [farAway, setFarAway] = useState(false)
    const [internalError, setInternalError] = useState(false)

    const autoPauseEnabled = autoPauseDistance > 0
    const effectivePlaying = playing && !farAway && !internalError

    const handleError = useCallback(
      (error: Error) => {
        setInternalError(true)
        onError?.(error)
      },
      [onError]
    )

    useFrame(({ camera }) => {
      if (!autoPauseEnabled) return
      if (!groupRef.current) return
      groupRef.current.getWorldPosition(_worldPos)
      const distance = camera.position.distanceTo(_worldPos)

      let isFar = farAwayRef.current
      if (!isFar && distance > autoPauseDistance) isFar = true
      if (isFar && distance < autoResumeDistance) isFar = false

      if (isFar !== farAwayRef.current) {
        farAwayRef.current = isFar
        setFarAway(isFar)
        onFarAwayChange?.(isFar)
      }
    })

    const { texture } = useHlsVideo({
      url,
      playing: effectivePlaying,
      volume,
      onError: handleError,
      onBufferingChange,
    })

    return (
      <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
        <PortalMask
          radius={portalRadius}
          segments={portalSegments}
          backColor={backColor}
        />
        <EyeView
          texture={texture}
          eye="left"
          radius={radius}
          segments={segments}
          placeholderColor={placeholderColor}
        />
        <EyeView
          texture={texture}
          eye="right"
          radius={radius}
          segments={segments}
          placeholderColor={placeholderColor}
        />
        {showAurora && (
          <AuroraShell
            radius={radius}
            segments={segments}
            forceShow={!effectivePlaying}
          />
        )}
      </group>
    )
  }
)

Video180Player.displayName = 'Video180Player'
