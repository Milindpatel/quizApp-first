/* Quiz rules with no DOM code, so they can be unit tested. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QuizLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const QUESTIONS_PER_QUIZ = 10;
  const PASS_MARK = 8;

  /** Unbiased Fisher-Yates shuffle (returns a new array). */
  function shuffle(items, random = Math.random) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function newQuiz(topic, random = Math.random) {
    return {
      questions: shuffle(topic.questions, random).slice(0, QUESTIONS_PER_QUIZ),
      current: 0,
      score: 0,
    };
  }

  /** Records an answer (1-4) for the current question. Returns true when it was right. */
  function answer(quiz, choice) {
    const correct = quiz.questions[quiz.current].answer === Number(choice);
    if (correct) quiz.score += 1;
    quiz.current += 1;
    return correct;
  }

  const isFinished = (quiz) => quiz.current >= quiz.questions.length;
  const hasPassed = (quiz) => quiz.score >= PASS_MARK;

  return { shuffle, newQuiz, answer, isFinished, hasPassed, QUESTIONS_PER_QUIZ, PASS_MARK };
});
