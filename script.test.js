const test = require('node:test');
const assert = require('node:assert');
const { isValidTask, getFilteredTasks } = require('./script.js');

// 1. Основной тест
test('isValidTask должен пропускать корректную задачу', () => {
  const goodTask = { text: 'Купить хлеб', done: false };
  assert.strictEqual(isValidTask(goodTask), true);
});

// 2. Граничный тест
test('isValidTask должен отбрасывать задачу из одних пробелов', () => {
  const spaceTask = { text: '   ', done: false };
  assert.strictEqual(isValidTask(spaceTask), false);
});

// 3. Ошибочный тест
test('isValidTask должен отбрасывать задачу с неверным типом done', () => {
  const badTask = { text: 'Позвонить маме', done: 'yes' };
  assert.strictEqual(isValidTask(badTask), false);
});