import { useEffect, useRef } from 'react'
import {
  AlwaysStencilFunc,
  BackSide,
  FrontSide,
  Mesh,
  ReplaceStencilOp,
} from 'three'

interface Props {
  radius: number
  segments: number
  /** 内側に映像を見せるかどうか。false の場合は内側を塗りつぶす */
  showPortal?: boolean
  /** ポータルの外側（背面カバー）の色 */
  backColor?: string
  /** showPortal=false 時の内側塗りつぶし色 */
  closedColor?: string
}

/**
 * ステンシルバッファに書き込むポータルマスク。
 * この半球の形状が「窓」となり、窓越しにのみ巨大な映像球が見える。
 * 外側は背面カバーとして描画される。
 */
export const PortalMask = ({
  radius,
  segments,
  showPortal = true,
  backColor = '#bb99cc',
  closedColor = '#1a1a1a',
}: Props) => {
  const leftRef = useRef<Mesh>(null)
  const rightRef = useRef<Mesh>(null)

  useEffect(() => {
    if (leftRef.current) {
      leftRef.current.layers.enable(0)
      leftRef.current.layers.enable(1)
    }
    if (rightRef.current) {
      rightRef.current.layers.set(2)
    }
  }, [])

  return (
    <>
      {showPortal ? (
        <>
          <mesh rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]} ref={leftRef} renderOrder={-2}>
            <sphereGeometry args={[radius, segments, segments, 0, Math.PI]} />
            <meshBasicMaterial
              side={BackSide}
              colorWrite={false}
              depthWrite={true}
              stencilWrite={true}
              stencilRef={1}
              stencilFunc={AlwaysStencilFunc}
              stencilZPass={ReplaceStencilOp}
            />
          </mesh>
          <mesh rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]} ref={rightRef} renderOrder={-2}>
            <sphereGeometry args={[radius, segments, segments, 0, Math.PI]} />
            <meshBasicMaterial
              side={BackSide}
              colorWrite={false}
              depthWrite={true}
              stencilWrite={true}
              stencilRef={1}
              stencilFunc={AlwaysStencilFunc}
              stencilZPass={ReplaceStencilOp}
            />
          </mesh>
        </>
      ) : (
        <mesh rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]}>
          <sphereGeometry args={[radius, segments, segments, 0, Math.PI]} />
          <meshStandardMaterial side={BackSide} color={closedColor} />
        </mesh>
      )}
      {/* 背面カバー（外側から見た面 + ステンシルを 0 にリセット） */}
      <mesh rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]} renderOrder={-1.5}>
        <sphereGeometry args={[radius * 1.002, segments, segments, 0, Math.PI]} />
        <meshStandardMaterial
          side={FrontSide}
          color={backColor}
          stencilWrite={true}
          stencilRef={0}
          stencilFunc={AlwaysStencilFunc}
          stencilZPass={ReplaceStencilOp}
        />
      </mesh>
    </>
  )
}
