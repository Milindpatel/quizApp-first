# Quiz Application

A multiple-choice quiz on **JavaScript** or **CSS** in plain HTML, CSS and JavaScript (no libraries, no build step). Each attempt picks 10 random questions from a bank of 20 per topic; 8 correct answers pass.

Open `index.html` in a browser to play, or publish the folder with GitHub Pages.

## Code

| File | What it does |
| --- | --- |
| `questions.js` | The question banks (`answer` is the 1-based correct option) |
| `quiz-logic.js` | Shuffling, scoring and pass/fail, with no DOM code |
| `app.js` | The three screens: pick a quiz, answer questions, see the result |
| `test/` | Unit tests (`npm test`, Node 20+) |

To add a question, append `{ question, options: [4 strings], answer: 1-4 }` to a topic in `questions.js`. The tests check every question is well-formed.

CI runs the tests on every push.
