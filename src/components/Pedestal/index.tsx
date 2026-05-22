import { useEffect, useRef, useState } from 'react'
import { RigidBody } from '@react-three/rapier'
import { DoubleSide, type CylinderGeometry, type ShaderMaterial } from 'three'
import { simplexNoise3D } from '../../shaders/simplexNoise3D'
import type { PedestalProps } from './types'

export type { PedestalProps } from './types'

const DEFAULT_TOP_RADIUS = 2.0
const DEFAULT_BOTTOM_RADIUS = 2.2
const DEFAULT_HEIGHT = 0.15
const DEFAULT_SEGMENTS = 4

const vertexShader = /* glsl */ `
varying vec3 vPosition;
varying vec3 vNormal;

void main() {
  vPosition = position;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = /* glsl */ `
${simplexNoise3D}

varying vec3 vPosition;
varying vec3 vNormal;

void main() {
  float n1 = snoise(vPosition * 1.5) * 0.04;
  float n2 = snoise(vPosition * 4.0) * 0.02;
  float noise = n1 + n2;

  vec3 baseColor = vec3(0.2, 0.2, 0.2);
  vec3 stoneColor = baseColor + vec3(noise);

  float light = dot(vNormal, vec3(0.0, 1.0, 0.0)) * 0.3 + 0.7;

  gl_FragColor = vec4(stoneColor * light, 1.0);
}
`

const createUniforms = () => ({})

/**
 * Xrift ワールドの「設置物」によく合う、八角形ベースの石風台座。
 *
 * - `@react-three/rapier` の `RigidBody`（trimesh コライダー）を内包しており、
 *   プレイヤーが上に乗れる
 * - シェーダで simplex ノイズによる石肌を表現
 *
 * 上面の高さは `height` プロパティとほぼ等しい（ベースを 0.01 だけ浮かせている）。
 * 上に何かを置きたい場合は `position + [0, height + 0.01, 0]` あたりに配置する。
 */
export const Pedestal = ({
  position,
  topRadius = DEFAULT_TOP_RADIUS,
  bottomRadius = DEFAULT_BOTTOM_RADIUS,
  height = DEFAULT_HEIGHT,
  segments = DEFAULT_SEGMENTS,
}: PedestalProps) => {
  const [uniforms] = useState(createUniforms)
  const materialRef = useRef<ShaderMaterial>(null)
  const geometryRef = useRef<CylinderGeometry>(null)

  useEffect(() => {
    const material = materialRef.current
    const geometry = geometryRef.current
    return () => {
      material?.dispose()
      geometry?.dispose()
    }
  }, [])

  return (
    <RigidBody type="fixed" colliders="trimesh" position={position}>
      <mesh
        position={[0, height / 2 + 0.01, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          ref={geometryRef}
          args={[topRadius, bottomRadius, height, segments]}
        />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          side={DoubleSide}
        />
      </mesh>
    </RigidBody>
  )
}
