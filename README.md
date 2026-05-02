# claude-code-test

Claude Code の動作検証用サンドボックスプロジェクトです。

## 構成

- `hello.js` — `"Hello Claude Code"` を標準出力するサンプルスクリプト
- `hello.test.js` — `hello.js` のテスト（Node.js 組み込みの `node:test` を使用）
- `package.json` — Node.js プロジェクト設定

## 実行方法

```bash
# 引数なし
node hello.js

# 引数あり（名前を渡すと挨拶する）
node hello.js Alice
node hello.js Alice Bob
```

## テスト

```bash
npm test
```
