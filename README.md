# @sawa-zen/xrift-components

sawa-zen のオリジナル Xrift コンポーネントを集約するリポジトリです。React Three Fiber ベースで、Xrift ワールド開発に利用できるコンポーネントとユーティリティを提供します。

## インストール

```bash
npm install @sawa-zen/xrift-components
```

### 必要な依存関係

以下のパッケージが peerDependencies として必要です：

```json
{
  "react": "^18.0.0 || ^19.0.0",
  "@react-three/fiber": "^9.0.0",
  "@react-three/drei": "^10.0.0",
  "three": ">=0.176.0"
}
```

## 開発

```bash
# 開発モード（Vite + dev/ をエントリ）
npm run dev

# 型ビルド
npm run build

# テスト
npm test
```

## 関連リンク

- [Xrift 公式サイト](https://xrift.net/)
- [@xrift/world-components](https://github.com/WebXR-JP/xrift-world-components) - 公式コンポーネント集

## ライセンス

MIT
