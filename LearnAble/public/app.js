// ==========================================
// LEARNABLE - FRONTEND JAVASCRIPT
// SOEN 287 Course Project
// ==========================================


// ==========================================
// MATH LESSONS AND STEP-BY-STEP EXPLANATIONS
// ==========================================

const lessons = {

  // LESSON 1: ADDITION

  1: {
    title: "Lesson 1: Multi-digit Addition",
    example: "487 + 268",

    steps: [
      {
        title: "Add the ones",
        equation: "7 + 8 = 15",
        explanation: "Start from the right. Write 5 in the ones place and carry 1 to the tens column."
      },
      {
        title: "Add the tens",
        equation: "8 + 6 + 1 = 15",
        explanation: "Add the tens digits and include the 1 we carried. Write 5 and carry another 1."
      },
      {
        title: "Add the hundreds",
        equation: "4 + 2 + 1 = 7",
        explanation: "Add the hundreds digits and the carried 1."
      },
      {
        title: "Combine the digits",
        equation: "487 + 268 = 755",
        explanation: "Put the hundreds, tens and ones together. Our final answer is 755."
      }
    ],

    question: "What is 368 + 257?",
    answers: [615, 625, 635],
    correct: 625,
    hint: "Start with the ones column. Remember to carry when the sum reaches 10."
  },


  // LESSON 2: SUBTRACTION

  2: {
    title: "Lesson 2: Subtraction with Borrowing",
    example: "702 − 458",

    steps: [
      {
        title: "Look at the ones column",
        equation: "2 − 8",
        explanation: "There are not enough ones to subtract 8. We need to borrow from another column."
      },
      {
        title: "Borrow from the hundreds",
        equation: "7 hundreds = 6 hundreds + 10 tens",
        explanation: "The tens column contains zero, so borrow one hundred and convert it into 10 tens."
      },
      {
        title: "Borrow from the tens",
        equation: "10 tens = 9 tens + 10 ones",
        explanation: "Move one ten into the ones column. We now have 6 hundreds, 9 tens and 12 ones."
      },
      {
        title: "Subtract the ones",
        equation: "12 − 8 = 4",
        explanation: "There are now enough ones to subtract 8."
      },
      {
        title: "Subtract the tens",
        equation: "9 − 5 = 4",
        explanation: "Subtract the tens digits."
      },
      {
        title: "Subtract the hundreds",
        equation: "6 − 4 = 2",
        explanation: "Subtract the remaining hundreds digits."
      },
      {
        title: "Combine and check",
        equation: "702 − 458 = 244",
        explanation: "Combine the digits. Check your answer by adding 244 + 458, which equals 702."
      }
    ],

    question: "What is 803 − 467?",
    answers: [336, 346, 436],
    correct: 336,
    hint: "Borrow from the hundreds because the tens column contains zero."
  },


  // LESSON 3: MULTIPLICATION

  3: {
    title: "Lesson 3: Multi-digit Multiplication",
    example: "24 × 16",

    steps: [
      {
        title: "Break down the multiplier",
        equation: "16 = 10 + 6",
        explanation: "Instead of multiplying by 16 all at once, separate it into two smaller numbers."
      },
      {
        title: "Multiply by six",
        equation: "24 × 6 = 144",
        explanation: "Multiply 24 by the ones part of 16."
      },
      {
        title: "Multiply by ten",
        equation: "24 × 10 = 240",
        explanation: "Multiply 24 by the tens part of 16."
      },
      {
        title: "Add the partial products",
        equation: "144 + 240 = 384",
        explanation: "Add both multiplication results together."
      },
      {
        title: "Final answer",
        equation: "24 × 16 = 384",
        explanation: "Breaking a larger multiplication into smaller calculations makes it easier to solve."
      }
    ],

    question: "What is 32 × 14?",
    answers: [428, 448, 468],
    correct: 448,
    hint: "Separate 14 into 10 and 4. Multiply 32 by each number, then add the results."
  },


  // LESSON 4: DIVISION

  4: {
    title: "Lesson 4: Long Division",
    example: "156 ÷ 12",

    steps: [
      {
        title: "Identify the numbers",
        equation: "156 ÷ 12",
        explanation: "156 is the dividend, which is the number being divided. 12 is the divisor."
      },
      {
        title: "Divide the first two digits",
        equation: "15 ÷ 12 = 1 remainder 3",
        explanation: "12 fits into 15 once. Write 1 as the first digit of the quotient."
      },
      {
        title: "Subtract",
        equation: "15 − 12 = 3",
        explanation: "Subtract the amount we have already divided."
      },
      {
        title: "Bring down the next digit",
        equation: "36",
        explanation: "Bring down the remaining digit 6 beside the remainder 3 to make 36."
      },
      {
        title: "Divide again",
        equation: "36 ÷ 12 = 3",
        explanation: "12 fits into 36 exactly three times. There is no remainder."
      },
      {
        title: "Combine the quotient digits",
        equation: "156 ÷ 12 = 13",
        explanation: "The quotient is 13. Check your answer by multiplying 13 × 12 = 156."
      }
    ],

    question: "What is 192 ÷ 12?",
    answers: [14, 16, 18],
    correct: 16,
    hint: "Start by dividing 19 by 12. Subtract, then bring down the final digit."
  },


  // LESSON 5: FRACTIONS

  5: {
    title: "Lesson 5: Adding Fractions",
    example: "2/3 + 3/4",

    steps: [
      {
        title: "Identify the denominators",
        equation: "3 and 4",
        explanation: "The denominators are different. Before adding fractions, we need equal-sized parts."
      },
      {
        title: "Find a common denominator",
        equation: "LCM(3, 4) = 12",
        explanation: "12 is the smallest positive number divisible by both 3 and 4."
      },
      {
        title: "Convert the first fraction",
        equation: "2/3 = (2 × 4)/(3 × 4) = 8/12",
        explanation: "Multiply both the numerator and denominator by 4."
      },
      {
        title: "Convert the second fraction",
        equation: "3/4 = (3 × 3)/(4 × 3) = 9/12",
        explanation: "Multiply both the numerator and denominator by 3."
      },
      {
        title: "Add the numerators",
        equation: "8/12 + 9/12 = 17/12",
        explanation: "Now that the denominators match, add the numerators and keep the denominator."
      },
      {
        title: "Convert to a mixed number",
        equation: "17/12 = 1 5/12",
        explanation: "12/12 makes one whole, leaving 5/12."
      }
    ],

    question: "What is 1/2 + 2/3?",
    answers: ["3/5", "7/6", "5/6"],
    correct: "7/6",
    hint: "Find a common denominator of 6 before adding the numerators."
  },


  // LESSON 6: ORDER OF OPERATIONS

  6: {
    title: "Lesson 6: Order of Operations",
    example: "8 + 3 × (12 − 7)",

    steps: [
      {
        title: "Understand the order",
        equation: "PEMDAS",
        explanation: "Solve parentheses first, then exponents, multiplication and division, followed by addition and subtraction. Operations with equal priority go from left to right."
      },
      {
        title: "Solve the parentheses",
        equation: "12 − 7 = 5",
        explanation: "Start with the calculation inside the parentheses."
      },
      {
        title: "Rewrite the expression",
        equation: "8 + 3 × 5",
        explanation: "Replace the parentheses with the result we calculated."
      },
      {
        title: "Perform multiplication",
        equation: "3 × 5 = 15",
        explanation: "Multiplication must be completed before addition."
      },
      {
        title: "Perform addition",
        equation: "8 + 15 = 23",
        explanation: "Finish by adding the remaining numbers."
      }
    ],

    question: "What is 6 + 4 × (9 − 5)?",
    answers: [22, 40, 28],
    correct: 22,
    hint: "Solve the parentheses first, then multiply, then add."
  },


  // LESSON 7: ALGEBRA

  7: {
    title: "Lesson 7: Linear Equations",
    example: "3x + 7 = 25",

    steps: [
      {
        title: "Identify the goal",
        equation: "3x + 7 = 25",
        explanation: "We want to find the unknown value x. To do this, we need to isolate x."
      },
      {
        title: "Subtract seven from both sides",
        equation: "3x + 7 − 7 = 25 − 7",
        explanation: "Subtraction is the opposite of addition. Apply the same operation to both sides to keep the equation balanced."
      },
      {
        title: "Simplify the equation",
        equation: "3x = 18",
        explanation: "The positive and negative 7 cancel, leaving 3x."
      },
      {
        title: "Divide both sides by three",
        equation: "3x/3 = 18/3",
        explanation: "Division is the opposite of multiplication. Divide both sides by the coefficient of x."
      },
      {
        title: "Find the solution",
        equation: "x = 6",
        explanation: "The variable is now isolated."
      },
      {
        title: "Verify the answer",
        equation: "3 × 6 + 7 = 25",
        explanation: "Replace x with 6 in the original equation. Both sides are equal, so the answer is correct."
      }
    ],

    question: "Solve for x: 4x + 5 = 33",
    answers: [6, 7, 8, 9],
    correct: 7,
    hint: "Subtract 5 from both sides, then divide both sides by 4."
  },


  // LESSON 8: PERCENTAGES

  8: {
    title: "Lesson 8: Percentages",
    example: "Find 15% of 240",

    steps: [
      {
        title: "Understand percentages",
        equation: "15% = 15/100",
        explanation: "A percentage represents a quantity out of 100."
      },
      {
        title: "Convert to a decimal",
        equation: "15 ÷ 100 = 0.15",
        explanation: "Divide the percentage by 100."
      },
      {
        title: "Multiply by the original amount",
        equation: "0.15 × 240",
        explanation: "The word 'of' in this percentage problem means multiplication."
      },
      {
        title: "Calculate the result",
        equation: "0.15 × 240 = 36",
        explanation: "Therefore, 15 percent of 240 is 36."
      }
    ],

    question: "What is 25% of 180?",
    answers: [40, 45, 50, 55],
    correct: 45,
    hint: "Convert 25% to 0.25, or divide 180 by 4."
  },


  // LESSON 9: QUADRATIC EQUATIONS

  9: {
    title: "Lesson 9: Quadratic Equations",
    example: "x² − 5x + 6 = 0",

    steps: [
      {
        title: "Identify the quadratic equation",
        equation: "x² − 5x + 6 = 0",
        explanation: "A quadratic equation contains a variable raised to the power of two."
      },
      {
        title: "Identify the coefficients",
        equation: "a = 1, b = −5, c = 6",
        explanation: "Compare the equation with the standard form ax² + bx + c = 0."
      },
      {
        title: "Find two numbers",
        equation: "−2 × −3 = 6",
        explanation: "Find two numbers whose product is 6 and whose sum is −5. These numbers are −2 and −3."
      },
      {
        title: "Factor the equation",
        equation: "(x − 2)(x − 3) = 0",
        explanation: "Rewrite the quadratic as two multiplied expressions."
      },
      {
        title: "Set each factor equal to zero",
        equation: "x − 2 = 0 or x − 3 = 0",
        explanation: "If two factors multiply to zero, at least one of them must equal zero."
      },
      {
        title: "Solve both equations",
        equation: "x = 2 or x = 3",
        explanation: "Add 2 or 3 to the corresponding equation to isolate x."
      },
      {
        title: "Verify the solutions",
        equation: "2² − 5(2) + 6 = 0; 3² − 5(3) + 6 = 0",
        explanation: "Both solutions satisfy the original equation."
      }
    ],

    question: "Solve: x² − 7x + 12 = 0",

    answers: [
      "x = 2 or 6",
      "x = 3 or 4",
      "x = −3 or −4",
      "x = 1 or 12"
    ],

    correct: "x = 3 or 4",
    hint: "Find two numbers whose product is 12 and whose sum is −7."
  },


  // LESSON 10: SYSTEMS OF EQUATIONS

  10: {
    title: "Lesson 10: Systems of Equations",
    example: "x + y = 10; 2x − y = 5",

    steps: [
      {
        title: "Identify the equations",
        equation: "x + y = 10; 2x − y = 5",
        explanation: "We have two equations and two unknown variables. We need values that satisfy both equations."
      },
      {
        title: "Use elimination",
        equation: "(x + y) + (2x − y) = 10 + 5",
        explanation: "Add the equations together. Positive y and negative y cancel each other."
      },
      {
        title: "Simplify",
        equation: "3x = 15",
        explanation: "Combine the remaining x terms and constants."
      },
      {
        title: "Solve for x",
        equation: "x = 15/3 = 5",
        explanation: "Divide both sides by 3."
      },
      {
        title: "Substitute x into the first equation",
        equation: "5 + y = 10",
        explanation: "Replace x with the value we just calculated."
      },
      {
        title: "Solve for y",
        equation: "y = 10 − 5 = 5",
        explanation: "Subtract 5 from both sides to isolate y."
      },
      {
        title: "Verify both equations",
        equation: "5 + 5 = 10; 2(5) − 5 = 5",
        explanation: "Both equations are satisfied. The solution is x = 5 and y = 5."
      }
    ],

    question: "Solve: x + y = 9; 2x − y = 3",

    answers: [
      "x = 3, y = 6",
      "x = 4, y = 5",
      "x = 5, y = 4",
      "x = 6, y = 3"
    ],

    correct: "x = 4, y = 5",
    hint: "Add both equations together to eliminate y, then solve for x."
  }

};


// ==========================================
// APPLICATION VARIABLES
// ==========================================

// Keeps track of the selected lesson.
let currentLesson = 1;

// Keeps track of the current explanation step.
let currentStep = 0;

// Keeps track of the user's authentication status.
let loggedIn = false;

// Stores the current user's study goals.
let studyGoals = [];

// Stores the ID of the goal being edited.
let editingGoalId = null;

// Prevents outdated responses from a previous session
// from updating the current user's dashboard.
let sessionVersion = 0;


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(page) {

  // Prevents dashboard access without logging in.
  if (page === "dashboard" && !loggedIn) {

    alert("Please log in first.");

    page = "login";

  }

  const pages = [
    "home",
    "register",
    "login",
    "dashboard"
  ];

  // Displays only the selected section.
  pages.forEach(id => {

    document.getElementById(id).hidden = id !== page;

  });

  // Retrieves saved progress and study goals.
  if (page === "dashboard") {

    loadProgress();

    loadGoals();

  }

}


// ==========================================
// GENERATE LESSON BUTTONS
// ==========================================

// Dynamically creates a button for each lesson.

Object.entries(lessons).forEach(([id, lesson]) => {

  const button = document.createElement("button");

  button.textContent = lesson.title;

  button.addEventListener("click", () => {

    startLesson(Number(id));

  });

  document.getElementById("lessonList")
    .appendChild(button);

});


// ==========================================
// START A LESSON
// ==========================================

function startLesson(number) {

  if (!loggedIn || !lessons[number]) {

    return;

  }

  currentLesson = number;

  // Every lesson starts at its first step.
  currentStep = 0;

  const lesson = lessons[number];

  document.getElementById("lesson").hidden = false;

  document.getElementById("lessonTitle").textContent =
    lesson.title;

  document.getElementById("example").textContent =
    lesson.example;

  // Clears previous feedback and hints.
  document.getElementById("feedback").textContent = "";

  document.getElementById("hint").hidden = true;

  document.getElementById("lessonQuestion").textContent =
    lesson.question;

  const answerButtons =
    document.getElementById("answerButtons");

  // Removes previous answer buttons.
  answerButtons.replaceChildren();

  // Creates answer buttons dynamically.
  lesson.answers.forEach(answer => {

    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {

      checkAnswer(answer);

    });

    answerButtons.appendChild(button);

  });

  // Displays the first explanation.
  renderStep();

  // Moves keyboard focus to the lesson title.
  document.getElementById("lessonTitle").focus();

}


// ==========================================
// DISPLAY THE CURRENT STEP
// ==========================================

function renderStep() {

  const lesson = lessons[currentLesson];

  const steps = lesson.steps;

  const step = steps[currentStep];

  // Displays the current step number.
  document.getElementById("stepCount").textContent =
    "Step " + (currentStep + 1) + " of " + steps.length;

  // Updates the progress bar.
  const progressBar =
    document.getElementById("stepProgress");

  progressBar.max = steps.length;

  progressBar.value = currentStep + 1;

  // Updates the HTML using DOM manipulation.
  document.getElementById("stepTitle").textContent =
    step.title;

  document.getElementById("equation").textContent =
    step.equation;

  document.getElementById("lessonExplanation").textContent =
    step.explanation;

  // Disables Previous on the first step.
  document.getElementById("previousStep").disabled =
    currentStep === 0;

  // Disables Next on the last step.
  document.getElementById("nextStep").disabled =
    currentStep === steps.length - 1;

  // Shows independent practice after the last step.
  document.getElementById("practice").hidden =
    currentStep !== steps.length - 1;

}


// ==========================================
// STEP NAVIGATION
// ==========================================

function moveStep(direction) {

  const totalSteps =
    lessons[currentLesson].steps.length;

  const newStep = currentStep + direction;

  // Prevents moving outside the steps array.
  if (newStep >= 0 && newStep < totalSteps) {

    currentStep = newStep;

    renderStep();

  }

}


// ==========================================
// DISPLAY A HINT
// ==========================================

function showHint() {

  const hint = document.getElementById("hint");

  hint.textContent = lessons[currentLesson].hint;

  // Toggles the visibility of the hint.
  hint.hidden = !hint.hidden;

}


// ==========================================
// CHECK PRACTICE ANSWERS
// ==========================================

async function checkAnswer(answer) {

  if (!loggedIn) {

    return;

  }

  const lessonNumber = currentLesson;

  const lesson = lessons[lessonNumber];

  const feedback = document.getElementById("feedback");

  const version = sessionVersion;

  // Checks whether the answer is correct.
  if (answer !== lesson.correct) {

    feedback.textContent =
      "Not quite! " + lesson.hint + " Try again.";

    feedback.style.color = "#a12626";

    return;

  }

  try {

    // Saves the completed lesson on the backend.
    const result = await sendRequest("/api/progress", {

      lesson: lessonNumber

    });

    // Ignores responses from an outdated session.
    if (version !== sessionVersion) {

      return;

    }

    if (currentLesson === lessonNumber) {

      feedback.textContent =
        "Correct! Great work. Your progress has been saved!";

      feedback.style.color = "#287a40";

    }

    // Updates the total number of completed lessons.
    document.getElementById("progress").textContent =
      "Lessons completed: " + result.progress +
      " / " + Object.keys(lessons).length;

  } catch (error) {

    if (
      version === sessionVersion &&
      currentLesson === lessonNumber
    ) {

      feedback.textContent = error.message;

      feedback.style.color = "#a12626";

    }

  }

}


// ==========================================
// FRONTEND AND BACKEND COMMUNICATION
// ==========================================

async function sendRequest(url, data) {

  const response = await fetch(url, {

    method: "POST",

    headers: {

      "Content-Type": "application/json"

    },

    body: JSON.stringify(data)

  });

  const result = await response.json();

  // Handles unsuccessful HTTP requests.
  if (!response.ok) {

    throw new Error(
      result.error || "Something went wrong."
    );

  }

  return result;

}


// ==========================================
// LOAD SAVED PROGRESS
// ==========================================

async function loadProgress() {

  const version = sessionVersion;

  try {

    // Retrieves the current user's information.
    const response = await fetch("/api/me");

    if (!response.ok) {

      throw new Error("Please log in.");

    }

    const user = await response.json();

    if (version !== sessionVersion) {

      return;

    }

    document.getElementById("progress").textContent =
      "Lessons completed: " + user.progress +
      " / " + Object.keys(lessons).length;

  } catch (error) {

    if (version === sessionVersion) {

      document.getElementById("progress").textContent =
        "Unable to load progress.";

    }

  }

}


// ==========================================
// REGISTER AN ACCOUNT
// ==========================================

document.getElementById("registerForm")

  .addEventListener("submit", async function(event) {

    // Prevents the page from reloading.
    event.preventDefault();

    try {

      const result = await sendRequest("/api/register", {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        password: document.getElementById("password").value

      });

      alert(result.message);

      document.getElementById("registerForm").reset();

      showPage("login");

    } catch (error) {

      alert(error.message);

    }

  });


// ==========================================
// LOGIN
// ==========================================

document.getElementById("loginForm")

  .addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

      const result = await sendRequest("/api/login", {

        email: document.getElementById("loginEmail").value,

        password:
          document.getElementById("loginPassword").value

      });

      // Starts a new frontend session.
      sessionVersion++;

      loggedIn = true;

      // Clears information from any previous account.
      clearDashboard();

      document.getElementById("logoutButton").hidden =
        false;

      document.getElementById("loginForm").reset();

      alert("Welcome, " + result.name + "!");

      showPage("dashboard");

    } catch (error) {

      alert(error.message);

    }

  });


// ==========================================
// LOGOUT
// ==========================================

async function logout() {

  try {

    // Ends the user's session on the backend.
    await sendRequest("/api/logout", {});

    sessionVersion++;

    loggedIn = false;

    // Clears the previous user's dashboard.
    clearDashboard();

    document.getElementById("logoutButton").hidden =
      true;

    showPage("home");

  } catch (error) {

    alert(error.message);

  }

}


// ==========================================
// CLEAR DASHBOARD
// ==========================================

function clearDashboard() {

  // Removes the previous user's study goals.
  studyGoals = [];

  resetGoalForm();

  document.getElementById("goalList")
    .replaceChildren();

  document.getElementById("goalFeedback")
    .textContent = "";

  document.getElementById("feedback")
    .textContent = "";

  document.getElementById("progress").textContent =
    "Lessons completed: 0 / " +
    Object.keys(lessons).length;

  document.getElementById("lesson").hidden = true;

  currentLesson = 1;

  currentStep = 0;

}


// ==========================================
// RESTORE SESSION AFTER REFRESHING
// ==========================================

async function restoreSession() {

  const version = sessionVersion;

  try {

    const response = await fetch("/api/me");

    if (version !== sessionVersion) {

      return;

    }

    if (response.ok) {

      loggedIn = true;

      document.getElementById("logoutButton").hidden =
        false;

    }

  } catch (error) {

    console.error("Session check failed:", error);

  }

}


// ==========================================
// STUDY GOALS - CRUD FUNCTIONALITY
// ==========================================


// COMMUNICATE WITH THE GOALS API

async function goalRequest(method, data = null, id = null) {

  let url = "/api/goals";

  // Adds the goal ID for update and delete requests.
  if (id !== null) {

    url += "/" + encodeURIComponent(id);

  }

  const options = {

    method: method,

    headers: {

      "Content-Type": "application/json"

    }

  };

  // Only adds a request body when data is provided.
  if (data !== null) {

    options.body = JSON.stringify(data);

  }

  const response = await fetch(url, options);

  const result = await response.json();

  // Handles errors returned by the backend.
  if (!response.ok) {

    throw new Error(
      result.error || "Unable to process your request."
    );

  }

  return result;

}


// ==========================================
// DISPLAY GOAL FEEDBACK
// ==========================================

function displayGoalFeedback(message, success) {

  const feedback =
    document.getElementById("goalFeedback");

  feedback.textContent = message;

  feedback.style.color =
    success ? "#287a40" : "#a12626";

}


// ==========================================
// READ: RETRIEVE SAVED STUDY GOALS
// ==========================================

async function loadGoals() {

  const version = sessionVersion;

  try {

    // GET request retrieves the user's goals.
    const result = await goalRequest("GET");

    if (version !== sessionVersion) {

      return;

    }

    studyGoals = result.goals;

    renderGoals();

  } catch (error) {

    if (version === sessionVersion) {

      displayGoalFeedback(error.message, false);

    }

  }

}


// ==========================================
// DISPLAY GOALS USING DOM MANIPULATION
// ==========================================

function renderGoals() {

  const goalList =
    document.getElementById("goalList");

  // Removes previously displayed goals.
  goalList.replaceChildren();

  // Displays a message when no goals exist.
  if (studyGoals.length === 0) {

    const message = document.createElement("p");

    message.textContent =
      "You have no study goals yet. Create your first goal!";

    goalList.appendChild(message);

    return;

  }

  // Creates an individual card for each goal.
  studyGoals.forEach(goal => {

    const card = document.createElement("div");

    card.className = "goal-card";

    // Displays the goal title.
    const title = document.createElement("h4");

    title.textContent = goal.title;

    // Displays the selected math topic.
    const topic = document.createElement("p");

    topic.textContent = "Topic: " + goal.topic;

    // Displays the goal status.
    const status = document.createElement("span");

    status.textContent = goal.status;

    status.className = "goal-status";

    // Applies different styles depending on status.
    if (goal.status === "Completed") {

      status.classList.add("status-completed");

    } else if (goal.status === "In Progress") {

      status.classList.add("status-in-progress");

    } else {

      status.classList.add("status-not-started");

    }

    // Creates a container for the action buttons.
    const actions = document.createElement("div");

    actions.className = "goal-actions";

    // EDIT BUTTON

    const editButton = document.createElement("button");

    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {

      editGoal(goal.id);

    });

    // DELETE BUTTON

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.className = "delete-goal";

    deleteButton.addEventListener("click", () => {

      deleteGoal(goal.id);

    });

    // Adds the buttons to their container.
    actions.appendChild(editButton);

    actions.appendChild(deleteButton);

    // Adds the goal information to the card.
    card.appendChild(title);

    card.appendChild(topic);

    card.appendChild(status);

    card.appendChild(actions);

    // Displays the completed card on the dashboard.
    goalList.appendChild(card);

  });

}


// ==========================================
// CREATE AND UPDATE: FORM SUBMISSION
// ==========================================

document.getElementById("goalForm")

  .addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!loggedIn) {

      displayGoalFeedback("Please log in first.", false);

      return;

    }

    const version = sessionVersion;

    const goalId = editingGoalId;

    const saveButton =
      document.getElementById("saveGoalButton");

    // Collects information entered by the user.
    const goalData = {

      title: document.getElementById("goalTitle")
        .value.trim(),

      topic: document.getElementById("goalTopic")
        .value,

      status: document.getElementById("goalStatus")
        .value

    };

    // Client-side input validation.
    if (
      goalData.title.length === 0 ||
      goalData.title.length > 100
    ) {

      displayGoalFeedback(
        "Please enter a study goal between 1 and 100 characters.",
        false
      );

      return;

    }

    // Prevents repeated form submissions.
    saveButton.disabled = true;

    try {

      if (goalId === null) {

        // CREATE: Sends a POST request.
        await goalRequest("POST", goalData);

        if (version !== sessionVersion) {

          return;

        }

        displayGoalFeedback(
          "Study goal created successfully!",
          true
        );

      } else {

        // UPDATE: Sends a PUT request.
        await goalRequest(
          "PUT",
          goalData,
          goalId
        );

        if (version !== sessionVersion) {

          return;

        }

        displayGoalFeedback(
          "Study goal updated successfully!",
          true
        );

      }

      // Resets the form after saving.
      resetGoalForm();

      // Retrieves the updated list from the backend.
      await loadGoals();

    } catch (error) {

      if (version === sessionVersion) {

        displayGoalFeedback(error.message, false);

      }

    } finally {

      if (version === sessionVersion) {

        saveButton.disabled = false;

      }

    }

  });


// ==========================================
// UPDATE: LOAD AN EXISTING GOAL
// ==========================================

function editGoal(id) {

  if (
    document.getElementById("saveGoalButton").disabled
  ) {

    return;

  }

  // Finds the selected goal using its unique ID.
  const goal = studyGoals.find(item => item.id === id);

  if (!goal) {

    return;

  }

  // Stores the ID of the goal being edited.
  editingGoalId = id;

  // Fills the form with the existing information.
  document.getElementById("goalTitle").value =
    goal.title;

  document.getElementById("goalTopic").value =
    goal.topic;

  document.getElementById("goalStatus").value =
    goal.status;

  // Changes the form into editing mode.
  document.getElementById("saveGoalButton")
    .textContent = "Save Changes";

  document.getElementById("cancelGoalButton")
    .hidden = false;

  document.getElementById("goalFeedback")
    .textContent = "";

  // Moves keyboard focus to the title field.
  document.getElementById("goalTitle").focus();

}


// ==========================================
// RESET THE GOAL FORM
// ==========================================

function resetGoalForm() {

  editingGoalId = null;

  document.getElementById("goalForm").reset();

  document.getElementById("saveGoalButton")
    .textContent = "Add Study Goal";

  document.getElementById("saveGoalButton")
    .disabled = false;

  document.getElementById("cancelGoalButton")
    .hidden = true;

}


// ==========================================
// DELETE: REMOVE A STUDY GOAL
// ==========================================

async function deleteGoal(id) {

  if (!loggedIn) {

    return;

  }

  // Prevents accidental deletion.
  const confirmed = confirm(
    "Are you sure you want to delete this study goal?"
  );

  if (!confirmed) {

    return;

  }

  const version = sessionVersion;

  try {

    // DELETE request removes the selected goal.
    await goalRequest("DELETE", null, id);

    if (version !== sessionVersion) {

      return;

    }

    // Resets the form if the deleted goal was being edited.
    if (editingGoalId === id) {

      resetGoalForm();

    }

    displayGoalFeedback(
      "Study goal deleted successfully.",
      true
    );

    // Retrieves the remaining goals.
    await loadGoals();

  } catch (error) {

    if (version === sessionVersion) {

      displayGoalFeedback(error.message, false);

    }

  }

}


// ==========================================
// INITIALIZE THE APPLICATION
// ==========================================

// Displays the homepage when the website opens.
showPage("home");

// Checks whether the user already has an active session.
restoreSession();