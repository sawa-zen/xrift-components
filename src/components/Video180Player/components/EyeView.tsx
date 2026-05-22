import { useEffect, useMemo, useRef } from 'react'
import { BackSide, Color, EqualStencilFunc, Mesh, Texture } from 'three'

interface Props {
  texture: Texture
  eye: 'left' | 'right'
  radius: number
  segments: number
  placeholderColor: string
}

/**
 * SBS（Side-by-Side）ステレオ動画のうち、片目分を半球内側に投影する。
 * Three.js の layers を使って VR 時に左右の目へ振り分け、
 * 非VR時は左目映像が見える。
 */
export const EyeView = ({ texture, eye, radius, segments, placeholderColor }: Props) => {
  const eyeIndex = eye === 'left' ? 0 : 1
  const meshRef = useRef<Mesh>(null)

  const placeholderColorVec = useMemo(() => {
    const color = new Color(placeholderColor)
    return [color.r, color.g, color.b]
  }, [placeholderColor])

  useEffect(() => {
    if (!meshRef.current) return
    if (eye === 'left') {
      meshRef.current.layers.enable(0)
      meshRef.current.layers.enable(1)
    } else {
      meshRef.current.layers.set(2)
    }
  }, [eye])

  return (
    <mesh rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]} ref={meshRef} renderOrder={-1}>
      <sphereGeometry args={[radius, segments, segments, 0, Math.PI]} />
      <shaderMaterial
        uniforms={{
          map: { value: texture },
          eyeIndex: { value: eyeIndex },
          placeholderColor: { value: placeholderColorVec },
        }}
        side={BackSide}
        depthTest={false}
        depthWrite={false}
        stencilWrite={true}
        stencilRef={1}
        stencilFunc={EqualStencilFunc}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform sampler2D map;
          uniform int eyeIndex;
          uniform vec3 placeholderColor;
          varying vec2 vUv;
          void main() {
            vec2 uv = vUv;
            if (eyeIndex == 0) {
              uv.x = uv.x * 0.5;
            } else {
              uv.x = uv.x * 0.5 + 0.5;
            }
            vec4 texColor = texture2D(map, uv);
            float luminance = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
            if (luminance < 0.01) {
              gl_FragColor = vec4(placeholderColor, 1.0);
              return;
            }
            gl_FragColor = texColor;
          }
        `}
      />
    </mesh>
  )
}
