/* Wires the quiz to the page. */
(function () {
  'use strict';

  const topics = window.QUIZ_TOPICS;
  const { newQuiz, answer, isFinished, hasPassed, PASS_MARK } = window.QuizLogic;
  const $ = (id) => document.getElementById(id);

  const screens = { start: $('start'), quiz: $('quiz'), result: $('result') };
  let topicKey = null;
  let quiz = null;
  let playerName = '';

  function show(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== name;
    });
  }

  function renderQuestion() {
    const q = quiz.questions[quiz.current];
    $('progress').textContent = `${topics[topicKey].name} · Question ${quiz.current + 1} of ${quiz.questions.length}`;
    $('question').textContent = q.question;
    const list = $('options');
    list.replaceChildren(
      ...q.options.map((text, i) => {
        const label = document.createElement('label');
        label.className = 'option';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'option';
        input.value = String(i + 1);
        input.required = true;
        label.append(input, ' ', text); // text nodes, so "<script>" in a question shows as text
        return label;
      }),
    );
    $('next').textContent = quiz.current === quiz.questions.length - 1 ? 'Finish' : 'Next';
  }

  function start(key) {
    topicKey = key;
    quiz = newQuiz(topics[key]);
    show('quiz');
    renderQuestion();
  }

  function finish() {
    const who = playerName ? `${playerName}, you` : 'You';
    $('result-text').textContent = hasPassed(quiz)
      ? `${who} passed the ${topics[topicKey].name} quiz with ${quiz.score} out of ${quiz.questions.length}. Well done!`
      : `${who} scored ${quiz.score} out of ${quiz.questions.length}. You need ${PASS_MARK} to pass. Try again!`;
    $('result').className = hasPassed(quiz) ? 'card passed' : 'card failed';
    show('result');
  }

  $('start-form').addEventListener('submit', (e) => {
    e.preventDefault();
    playerName = $('name').value.trim();
    start(e.submitter?.value || 'js');
  });

  $('quiz-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = e.target.elements.option.value;
    if (!chosen) return;
    answer(quiz, chosen);
    if (isFinished(quiz)) finish();
    else renderQuestion();
  });

  $('again').addEventListener('click', () => start(topicKey));
  $('home').addEventListener('click', () => show('start'));

  show('start');
})();
