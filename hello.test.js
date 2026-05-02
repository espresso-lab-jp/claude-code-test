const { test } = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("./hello");

test("引数なしのとき 'Hello Claude Code' を返す", () => {
  assert.equal(greet([]), "Hello Claude Code");
});

test("引数が1つのとき名前を含む挨拶を返す", () => {
  assert.equal(greet(["Alice"]), "Hello, Alice!");
});

test("引数が複数のときカンマ区切りで返す", () => {
  assert.equal(greet(["Alice", "Bob"]), "Hello, Alice, Bob!");
});
