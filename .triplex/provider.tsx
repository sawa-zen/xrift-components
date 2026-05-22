import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

/** uikit が必要とする localClippingEnabled を有効化 */
function EnableLocalClipping() {
  const gl = useThree((state) => state.gl)
  useEffect(() => {
    gl.localClippingEnabled = true
  }, [gl])
  return null
}

export function CanvasProvider({
  children,
}: {
  children?: React.ReactNode
}) {
  return (
    <>
      <EnableLocalClipping />
      <OrbitControls />
      <ambientLight intensity={1} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      {children}
    </>
  )
}
