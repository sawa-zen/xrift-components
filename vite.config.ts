import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: 'dev',
  resolve: {
    // dev/ 配下と node_modules で React / Three が二重に解決されるのを防ぐ。
    // @react-three/uikit が別インスタンスの React を掴むとフックエラーになるため。
    dedupe: [
      'react',
      'react-dom',
      'react/jsx-runtime',
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      '@react-three/uikit',
      '@react-three/rapier',
    ],
  },
  test: {
    root: '.',
  },
})
