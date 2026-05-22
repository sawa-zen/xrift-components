/**
 * 開発環境用エントリーポイント
 *
 * ローカル開発時（npm run dev）に使用されます。
 * xrift-world-template の dev.tsx に倣い、
 * @xrift/world-components の XRiftProvider + DevEnvironment を使って
 * 実際のワールドに近い環境でコンポーネントを試せるようにしています。
 */

import { StrictMode, useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Grid } from '@react-three/drei'
import { RigidBody } from '@react-three/rapier'
import {
  DevEnvironment,
  SpawnPoint,
  XRiftProvider,
} from '@xrift/world-components'
import { Pedestal } from '../src/components/Pedestal'
import { Video180Player } from '../src/components/Video180Player'
import { Video180ControlPanel } from '../src/components/Video180ControlPanel'

const PEDESTAL_HEIGHT = 0.15

const DEFAULT_URL =
  'https://pub-7786abff6e7846e697d20fae2a06943b.r2.dev/index.m3u8'

function Floor() {
  return (
    <>
      <RigidBody type="fixed">
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#cccccc" />
        </mesh>
      </RigidBody>
      <Grid
        position={[0, 0.01, 0]}
        args={[50, 50]}
        cellSize={1}
        cellThickness={0.6}
        cellColor="#999999"
        sectionSize={5}
        sectionThickness={1.2}
        sectionColor="#7a5cff"
        fadeDistance={30}
        fadeStrength={1}
        infiniteGrid
      />
    </>
  )
}

function App() {
  const [url, setUrl] = useState(DEFAULT_URL)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)

  const handleTogglePlay = useCallback(() => setPlaying((p) => !p), [])
  const handleVolumeUp = useCallback(
    () => setVolume((v) => Math.min(1, v + 0.25)),
    [],
  )
  const handleVolumeDown = useCallback(
    () => setVolume((v) => Math.max(0, v - 0.25)),
    [],
  )
  const handleUrlEdit = useCallback(() => {
    const next = window.prompt('動画 URL を入力してください', url)
    if (next === null) return
    const trimmed = next.trim()
    if (!trimmed) return
    setUrl(trimmed)
    setPlaying(false)
  }, [url])

  return (
    <XRiftProvider baseUrl="/">
      <DevEnvironment
        physicsConfig={{ gravity: 9.81, allowInfiniteJump: false }}
        camera={{ near: 0.1, far: 1000 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <Floor />
        <SpawnPoint position={[0, 0, 5]} yaw={180} />
        <Pedestal />
        <Video180Player
          url={url}
          playing={playing}
          volume={volume}
          position={[0, PEDESTAL_HEIGHT + 0.01 + 2, 0]}
        />
        <group position={[-2.8, PEDESTAL_HEIGHT + 1, 0.5]} rotation={[0, Math.PI / 8, 0]}>
          <Video180ControlPanel
            url={url}
            playing={playing}
            volume={volume}
            onTogglePlay={handleTogglePlay}
            onVolumeUp={handleVolumeUp}
            onVolumeDown={handleVolumeDown}
            onUrlEdit={handleUrlEdit}
          />
        </group>
      </DevEnvironment>
    </XRiftProvider>
  )
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
