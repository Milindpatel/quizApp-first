/* Quiz questions. "answer" is the 1-based index into "options". */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QUIZ_TOPICS = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    "js": {
      "name": "JavaScript",
      "questions": [
        {
          "question": "Why do JavaScript and Java have similar names?",
          "options": [
            "JavaScript is a stripped-down version of Java",
            "JavaScript's syntax is loosely based on Java's",
            "They both originated on the island of Java",
            "None of the above"
          ],
          "answer": 2
        },
        {
          "question": "When a user views a page containing a JavaScript program, which machine actually executes the script?",
          "options": [
            "The User's machine running a Web browser",
            "The Web server",
            "A central machine deep within Netscape's corporate offices",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "______ JavaScript is also called client-side JavaScript.",
          "options": [
            "Microsoft",
            "Navigator",
            "LiveWire",
            "Native"
          ],
          "answer": 2
        },
        {
          "question": "__________ JavaScript is also called server-side JavaScript.",
          "options": [
            "Microsoft",
            "Navigator",
            "LiveWire",
            "Native"
          ],
          "answer": 3
        },
        {
          "question": "What are variables used for in JavaScript Programs?",
          "options": [
            "Storing numbers, dates, or other values",
            "Varying randomly",
            "Causing high-school algebra flashbacks",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "_____ JavaScript statements embedded in an HTML page can respond to user events such as mouse-clicks, form input, and page navigation.",
          "options": [
            "Client-side",
            "Server-side",
            "Local",
            "Native"
          ],
          "answer": 1
        },
        {
          "question": "Which of the following can't be done with client-side JavaScript?",
          "options": [
            "Validating a form",
            "Sending a form's contents by email",
            "Storing the form's contents to a database file on the server",
            "None of the above"
          ],
          "answer": 3
        },
        {
          "question": "Which of the following are capabilities of functions in JavaScript?",
          "options": [
            "Return a value",
            "Accept parameters and Return a value",
            "Accept parameters",
            "None of the above"
          ],
          "answer": 2
        },
        {
          "question": "Which of the following is not a valid JavaScript variable name?",
          "options": [
            "2names",
            "_first_and_last_names",
            "FirstAndLast",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "______ tag is an extension to HTML that can enclose any number of JavaScript statements.",
          "options": [
            "<SCRIPT>",
            "<BODY>",
            "<HEAD>",
            "<TITLE>"
          ],
          "answer": 1
        },
        {
          "question": "How does JavaScript store dates in a date object?",
          "options": [
            "The number of milliseconds since January 1st, 1970",
            "The number of days since January 1st, 1900",
            "The number of seconds since Netscape's public stock offering.",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "Which of the following attribute can hold the JavaScript version?",
          "options": [
            "LANGUAGE",
            "SCRIPT",
            "VERSION",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "What is the correct JavaScript syntax to write 'Hello World'?",
          "options": [
            "System.out.println('Hello World')",
            "println ('Hello World')",
            "document.write('Hello World')",
            "response.write('Hello World')"
          ],
          "answer": 3
        },
        {
          "question": "Choose the client-side JavaScript object:",
          "options": [
            "Database",
            "Cursor",
            "Client",
            "FileUpLoad"
          ],
          "answer": 4
        },
        {
          "question": "Inside which HTML element do we put the JavaScript?",
          "options": [
            "<js>",
            "<scripting>",
            "<script>",
            "<javascript>"
          ],
          "answer": 3
        },
        {
          "question": "Which types of image maps can be used with JavaScript?",
          "options": [
            "Server-side image maps",
            "Client-side image maps",
            "Server-side image maps and Client-side image maps",
            "None of the above"
          ],
          "answer": 2
        },
        {
          "question": "Which of the following navigator object properties is the same in both Netscape and IE?",
          "options": [
            "navigator.appCodeName",
            "navigator.appName",
            "navigator.appVersion",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "What does the <noscript> tag do?",
          "options": [
            "Enclose text to be displayed by non-JavaScript browsers.",
            "Prevents scripts on the page from executing.",
            "Describes certain low-budget movies.",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "JavaScript entities start with _______ and end with _________.",
          "options": [
            "Semicolon, colon",
            "Semicolon, Ampersand",
            "Ampersand, colon",
            "Ampersand, semicolon"
          ],
          "answer": 4
        },
        {
          "question": "Which of the following best describes JavaScript?",
          "options": [
            "a low-level programming language.",
            "a scripting language precompiled in the browser.",
            "a compiled scripting language.",
            "an object-oriented scripting language."
          ],
          "answer": 4
        }
      ]
    },
    "css": {
      "name": "CSS",
      "questions": [
        {
          "question": "What does CSS stand for?",
          "options": [
            "Creative Style Sheets",
            "Colorful Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets"
          ],
          "answer": 3
        },
        {
          "question": "What is the correct HTML for referring to an external style sheet.",
          "options": [
            "<stylesheet>mystyle.css</stylesheet />",
            "<style src=\"mystyle.css\" />",
            "<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">",
            "None of the above"
          ],
          "answer": 3
        },
        {
          "question": "Where in an HTML document is the correct place to refer to an external style sheet?",
          "options": [
            "At the end of the document",
            "In the head section",
            "At the top of the document",
            "In the body section"
          ],
          "answer": 2
        },
        {
          "question": "When a visitor clicks the submit button on a form, the ______ of each form element.",
          "options": [
            "label",
            "name",
            "value",
            "name-value pair"
          ],
          "answer": 4
        },
        {
          "question": "Which HTML tag is used to define an internal style sheet?",
          "options": [
            "<style>",
            "<css>",
            "<script>",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "Which HTML attribute is used to define inline styles?",
          "options": [
            "font",
            "class",
            "styles",
            "style"
          ],
          "answer": 4
        },
        {
          "question": "Which is the correct CSS syntax?",
          "options": [
            "body {color: black}",
            "{body;color:black}",
            "{body:color=black(body}",
            "body:color=black"
          ],
          "answer": 1
        },
        {
          "question": "How do you insert a comment in a CSS file?",
          "options": [
            "// this is a comment //",
            "/* this is a comment */",
            "' this is a comment",
            "// this is a comment"
          ],
          "answer": 2
        },
        {
          "question": "How do you add a background color for all <h1> elements?",
          "options": [
            "all.h1 {background-color:#FFFFFF}",
            "h1.all {background-color:#FFFFFF}",
            "h1 {background-color:#FFFFFF}",
            "None of the above"
          ],
          "answer": 3
        },
        {
          "question": "Which property is used to change the background color?",
          "options": [
            "bgcolor:",
            "background-color:",
            "color:",
            "None of the above"
          ],
          "answer": 2
        },
        {
          "question": "How do you change the text color of an element?",
          "options": [
            "text-color=",
            "fgcolor:",
            "color:",
            "text-color:"
          ],
          "answer": 3
        },
        {
          "question": "Which CSS property controls the text size?",
          "options": [
            "font-size",
            "font-style",
            "text-style",
            "text-size"
          ],
          "answer": 1
        },
        {
          "question": "What is the correct CSS syntax for making all the <p> elements bold?",
          "options": [
            "<p style=\"text-size:bold\">",
            "p {font-weight:bold}",
            "p {text-size:bold}",
            "<p style=\"font-size:bold\">"
          ],
          "answer": 2
        },
        {
          "question": "How do you display hyperlinks without an underline?",
          "options": [
            "a {text-decoration:no underline}",
            "a {decoration:no underline}",
            "a {text-decoration:none}",
            "a {underline:none}"
          ],
          "answer": 3
        },
        {
          "question": "How do you make each word in a text start with a capital letter?",
          "options": [
            "text-transform:capitalize",
            "You can't do that with CSS",
            "text-transform:uppercase",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "How do you change the font of an element?",
          "options": [
            "font-family:",
            "font=",
            "f:",
            "None of the above"
          ],
          "answer": 1
        },
        {
          "question": "How do you make the text bold?",
          "options": [
            "font:b",
            "font-weight:bold",
            "style:bold",
            "None of the above"
          ],
          "answer": 2
        },
        {
          "question": "How do you change the left margin of an element?",
          "options": [
            "margin:",
            "indent:",
            "margin-left:",
            "text-indent:"
          ],
          "answer": 3
        },
        {
          "question": "How do you make a list that lists its items with squares?",
          "options": [
            "list-type: square",
            "type: square",
            "type: 2",
            "list-style-type: square"
          ],
          "answer": 4
        },
        {
          "question": "In a table, the CSS __________ property can be used to specify the amount of space between the borders of each cell.",
          "options": [
            "border-padding",
            "padding",
            "spacing",
            "border-spacing"
          ],
          "answer": 4
        }
      ]
    }
  };
});
