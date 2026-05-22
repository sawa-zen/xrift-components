# xrift-components

sawa-zen のオリジナル Xrift コンポーネントを集約するリポジトリです。React Three Fiber ベースで、できるだけ primitive でシンプルなコンポーネントを提供し、ユーザーが柔軟に拡張・カスタマイズできる設計を目指します。

## 開発ガイドライン

### コンポーネント設計の原則

1. **Primitive でシンプルに保つ**
   - パラメータの意味を明確にし、公開すべきか・固定値にすべきかを意識する
   - 技術的な詳細は固定値にし、利用者が気にする部分だけを公開する
   - 複数のパラメータを組み合わせて、より直感的な単一パラメータにできないか検討する

2. **依存関係を最小限にする**
   - 物理エンジンなど重い依存はオプションにし、利用者が必要に応じて追加する
   - README やコンポーネント単位の説明で「含まれていないもの」を明示する

## 開発ルール

### テスト
- **utils.ts で切り出した純粋関数には必ずテストを作成する**
- テストファイルは同階層の `__tests__` ディレクトリに `[filename].test.ts` として配置
- 浮動小数点計算を含む場合は `toBeCloseTo()` を使用して精度問題を回避

### コーディング規約

#### 早期 return（Early Return）の活用
- if 文のネストは積極的に早期 return で浅くする
- **早期 return の場合はブロック `{}` を省略して 1 行で書く**: `if (!data) return`

```typescript
// ❌ 悪い例
const processData = (data) => {
  if (data) {
    if (data.isValid) {
      // メイン処理
    }
  }
}

// ✅ 良い例
const processData = (data) => {
  if (!data) return
  if (!data.isValid) return
  // メイン処理
}
```

#### useState のデフォルト値における参照同一性
- 配列・オブジェクトリテラルを直接 useState に渡さない

```typescript
// ❌
const [items, setItems] = useState<string[]>([])

// ✅ 定数として切り出す
const DEFAULT_ITEMS: string[] = []
const [items, setItems] = useState(DEFAULT_ITEMS)

// ✅ または初期化関数を使用
const [items, setItems] = useState(() => [])
```

#### export default の禁止
- 基本的に `export default` を使わず、名前付きエクスポートに統一する

```typescript
// ❌
export default function MyComponent() {}

// ✅
export function MyComponent() {}
```

#### 純粋関数優先の原則
- ロジックは可能な限り純粋関数として切り出し、hooks 化しすぎない
- hooks は「React の状態管理やライフサイクルが必要な場合」のみ使用

**判断基準**:
- 引数から結果を計算するだけ → 純粋関数（utils.ts）
- React の状態（useState）を管理 → hooks
- ライフサイクル（useEffect）が必要 → hooks

#### Props 型の命名規則
- コンポーネントの Props 型名は **`Props`** で統一する（コンポーネント名を接頭辞に付けない）

```typescript
// ❌
interface MyComponentProps {}

// ✅
interface Props {}
```

### ファイル構成ルール
- **index.tsx**: メインのコンポーネントファイル（必須）
- **types.ts**: そのコンポーネントで使用する型定義
- **hooks.ts**: hooks が肥大化した場合に同階層へ切り出し
- **utils.ts**: React に依存しない純粋関数を切り出し（テストしやすくするため）
- **constants.ts**: そのコンポーネント固有の定数
- **classes/**: クラスベース実装（Strategy パターンなど）
- **__tests__/**: そのコンポーネントに関するテストファイル

### Colocation（関連ファイルの近接配置）
- コンポーネント、スタイル、hooks、テスト、型定義など、関連するすべてのファイルを可能な限り同じディレクトリに配置する

## 参考

- [@xrift/world-components](https://github.com/WebXR-JP/xrift-world-components) — 公式の Xrift 共有コンポーネント。設計や運用ルールはここを参考にしている
