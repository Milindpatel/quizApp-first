const test = require('node:test');
const assert = require('node:assert/strict');
const topics = require('../questions');
const { shuffle, newQuiz, answer, isFinished, hasPassed } = require('../quiz-logic');

test('every question has four options and a valid answer', () => {
  for (const [key, topic] of Object.entries(topics)) {
    assert.ok(topic.questions.length >= 10, `${key} has enough questions`);
    for (const q of topic.questions) {
      assert.equal(q.options.length, 4, q.question);
      assert.ok(q.answer >= 1 && q.answer <= 4, q.question);
      assert.ok(q.options.every((o) => o.length > 0), q.question);
    }
  }
});

test('shuffle keeps every item and does not change the input', () => {
  const items = [1, 2, 3, 4, 5];
  const out = shuffle(items);
  assert.deepEqual([...out].sort(), items);
  assert.deepEqual(items, [1, 2, 3, 4, 5]);
});

test('shuffle can leave the last item in place (the old version never could)', () => {
  // With random() always 0.99 the last item swaps with itself.
  assert.equal(shuffle([1, 2, 3], () => 0.99).at(-1), 3);
});

test('a quiz has 10 distinct questions from the topic', () => {
  const quiz = newQuiz(topics.css);
  assert.equal(quiz.questions.length, 10);
  assert.equal(new Set(quiz.questions).size, 10);
});

test('scores answers and passes at 8 out of 10', () => {
  const quiz = newQuiz(topics.js);
  quiz.questions.forEach((q, i) => answer(quiz, i < 2 ? (q.answer % 4) + 1 : q.answer));
  assert.ok(isFinished(quiz));
  assert.equal(quiz.score, 8);
  assert.ok(hasPassed(quiz));

  const fail = newQuiz(topics.js);
  fail.questions.forEach((q, i) => answer(fail, i < 3 ? (q.answer % 4) + 1 : String(q.answer)));
  assert.equal(fail.score, 7);
  assert.ok(!hasPassed(fail));
});

test('the function-capabilities answer is "Accept parameters and Return a value"', () => {
  const q = topics.js.questions.find((x) => x.question.includes('capabilities of functions'));
  assert.equal(q.options[q.answer - 1], 'Accept parameters and Return a value');
});
