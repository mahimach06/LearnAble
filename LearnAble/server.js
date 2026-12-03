// ==========================================
// LEARNABLE - BACKEND SERVER
// SOEN 287 Course Project
// ==========================================


// IMPORT NODE.JS MODULES

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");


// SERVER CONFIGURATION

const PORT = 3000;

const PUBLIC_DIR = path.join(__dirname, "public");

const DATA_DIR = path.join(__dirname, "data");

const USERS_FILE = path.join(DATA_DIR, "users.json");


// ==========================================
// INITIALIZE DATA STORAGE
// ==========================================

// Creates the data folder if it does not exist.
if (!fs.existsSync(DATA_DIR)) {

  fs.mkdirSync(DATA_DIR, { recursive: true });

}

// Creates the JSON file if it does not exist.
if (!fs.existsSync(USERS_FILE)) {

  fs.writeFileSync(USERS_FILE, "[]");

}


// ==========================================
// READ AND SAVE USERS
// ==========================================

// Reads registered users from the JSON file.
function readUsers() {

  const data = fs.readFileSync(USERS_FILE, "utf8");

  return JSON.parse(data);

}

// Saves updated user information.
function saveUsers(users) {

  fs.writeFileSync(
    USERS_FILE,
    JSON.stringify(users, null, 2)
  );

}


// ==========================================
// SEND JSON RESPONSES
// ==========================================

function sendJSON(res, statusCode, data) {

  res.writeHead(statusCode, {

    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"

  });

  res.end(JSON.stringify(data));

}


// ==========================================
// READ REQUEST BODY
// ==========================================

function readBody(req) {

  return new Promise((resolve, reject) => {

    let body = "";
    let tooLarge = false;

    req.setEncoding("utf8");

    req.on("data", chunk => {

      if (tooLarge) {

        return;

      }

      body += chunk;

      // Prevents excessively large requests.
      if (Buffer.byteLength(body, "utf8") > 10000) {

        tooLarge = true;

        body = "";

        const error = new Error("Request is too large.");

        error.statusCode = 413;

        reject(error);

      }

    });

    req.on("end", () => {

      if (tooLarge) {

        return;

      }

      try {

        resolve(JSON.parse(body || "{}"));

      } catch (error) {

        const invalidJSON = new Error("Invalid JSON data.");

        invalidJSON.statusCode = 400;

        reject(invalidJSON);

      }

    });

    req.on("error", reject);

  });

}


// ==========================================
// PASSWORD SECURITY
// ==========================================

// Hashes passwords using a random salt.
function hashPassword(password) {

  const salt = crypto.randomBytes(16).toString("hex");

  const hash = crypto.scryptSync(
    password,
    salt,
    64
  ).toString("hex");

  return salt + ":" + hash;

}


// Verifies a password without storing it as plain text.
function verifyPassword(password, storedPassword) {

  if (typeof storedPassword !== "string") {

    return false;

  }

  const [salt, storedHash] = storedPassword.split(":");

  if (!salt || !storedHash) {

    return false;

  }

  const hash = crypto.scryptSync(password, salt, 64);

  const storedBuffer = Buffer.from(storedHash, "hex");

  if (hash.length !== storedBuffer.length) {

    return false;

  }

  return crypto.timingSafeEqual(hash, storedBuffer);

}


// ==========================================
// SESSION MANAGEMENT
// ==========================================

// Stores session tokens and their associated user IDs.
const sessions = new Map();


// Retrieves the session token from the browser cookie.
function getSessionToken(req) {

  const cookies = req.headers.cookie || "";

  const match = cookies.match(
    /(?:^|;\s*)session=([a-f0-9]{64})(?:;|$)/
  );

  return match ? match[1] : null;

}


// Identifies the currently authenticated user.
function getCurrentUser(req) {

  const token = getSessionToken(req);

  if (!token || !sessions.has(token)) {

    return null;

  }

  const userId = sessions.get(token);

  const users = readUsers();

  return users.find(user => user.id === userId) || null;

}


// ==========================================
// STUDY GOAL VALIDATION
// ==========================================

const validTopics = [

  "Addition",
  "Subtraction",
  "Multiplication",
  "Division",
  "Fractions",
  "Order of Operations",
  "Algebra",
  "Percentages",
  "Quadratic Equations",
  "Systems of Equations"

];

const validStatuses = [

  "Not Started",
  "In Progress",
  "Completed"

];


// Validates study goal information on the backend.
function validateGoal(body) {

  if (!body || typeof body !== "object") {

    return false;

  }

  if (typeof body.title !== "string") {

    return false;

  }

  const title = body.title.trim();

  if (title.length === 0 || title.length > 100) {

    return false;

  }

  if (!validTopics.includes(body.topic)) {

    return false;

  }

  if (!validStatuses.includes(body.status)) {

    return false;

  }

  return true;

}


// ==========================================
// CREATE HTTP SERVER
// ==========================================

const server = http.createServer(async (req, res) => {

  try {

    const requestURL = new URL(
      req.url,
      "http://localhost"
    );

    const pathname = requestURL.pathname;


    // ======================================
    // REGISTER A NEW USER
    // POST /api/register
    // ======================================

    if (
      pathname === "/api/register" &&
      req.method === "POST"
    ) {

      const body = await readBody(req);

      if (
        !body ||
        typeof body.name !== "string" ||
        typeof body.email !== "string" ||
        typeof body.password !== "string"
      ) {

        return sendJSON(res, 400, {

          error: "Please complete all required fields."

        });

      }

      const name = body.name.trim();

      const email = body.email.trim().toLowerCase();

      const password = body.password;


      // Server-side name validation.
      if (name.length === 0 || name.length > 100) {

        return sendJSON(res, 400, {

          error: "Please enter a valid name."

        });

      }


      // Server-side email validation.
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !emailPattern.test(email) ||
        email.length > 254
      ) {

        return sendJSON(res, 400, {

          error: "Please enter a valid email address."

        });

      }


      // Server-side password validation.
      if (password.length < 8 || password.length > 128) {

        return sendJSON(res, 400, {

          error: "Password must contain between 8 and 128 characters."

        });

      }

      const users = readUsers();


      // Prevents duplicate accounts.
      const existingUser = users.find(
        user => user.email === email
      );

      if (existingUser) {

        return sendJSON(res, 409, {

          error: "An account with this email already exists."

        });

      }


      // Creates a new user with personal data.
      const newUser = {

        id: crypto.randomUUID(),

        name: name,

        email: email,

        password: hashPassword(password),

        progress: 0,

        completedLessons: [],

        goals: []

      };


      // Saves the new account.
      users.push(newUser);

      saveUsers(users);

      return sendJSON(res, 201, {

        message: "Account created successfully! You can now log in."

      });

    }


    // ======================================
    // LOGIN
    // POST /api/login
    // ======================================

    if (
      pathname === "/api/login" &&
      req.method === "POST"
    ) {

      const body = await readBody(req);

      if (
        !body ||
        typeof body.email !== "string" ||
        typeof body.password !== "string"
      ) {

        return sendJSON(res, 400, {

          error: "Please enter your email and password."

        });

      }

      const email = body.email.trim().toLowerCase();

      const password = body.password;

      if (password.length > 128) {

        return sendJSON(res, 401, {

          error: "Incorrect email or password."

        });

      }

      const users = readUsers();

      const user = users.find(
        item => item.email === email
      );


      // Verifies the user's credentials.
      if (
        !user ||
        !verifyPassword(
          password,
          user.password || user.passwordHash
        )
      ) {

        return sendJSON(res, 401, {

          error: "Incorrect email or password."

        });

      }


      // Removes the previous session if one exists.
      const previousToken = getSessionToken(req);

      if (previousToken) {

        sessions.delete(previousToken);

      }


      // Creates a secure random session token.
      const token = crypto.randomBytes(32).toString("hex");

      sessions.set(token, user.id);


      // HttpOnly prevents JavaScript from accessing the cookie.
      res.setHeader(
        "Set-Cookie",
        "session=" + token +
        "; HttpOnly; SameSite=Lax; Path=/"
      );

      return sendJSON(res, 200, {

        message: "Login successful.",

        name: user.name

      });

    }


    // ======================================
    // GET CURRENT USER
    // GET /api/me
    // ======================================

    if (
      pathname === "/api/me" &&
      req.method === "GET"
    ) {

      const user = getCurrentUser(req);


      // Prevents unauthorized access.
      if (!user) {

        return sendJSON(res, 401, {

          error: "You must log in first."

        });

      }


      // Returns only the necessary user information.
      // Password hashes are never returned.
      return sendJSON(res, 200, {

        name: user.name,

        progress: user.progress || 0,

        completedLessons: user.completedLessons || []

      });

    }


    // ======================================
    // STUDY GOALS - CRUD FUNCTIONALITY
    // ======================================

    if (
      pathname === "/api/goals" ||
      pathname.startsWith("/api/goals/")
    ) {

      // All CRUD operations require authentication.
      const currentUser = getCurrentUser(req);

      if (!currentUser) {

        return sendJSON(res, 401, {

          error: "You must log in first."

        });

      }


      // Retrieves the goal ID from the URL.
      const goalId = pathname.split("/")[3];

      let body = null;


      // Validates information for create and update.
      if (
        req.method === "POST" ||
        req.method === "PUT"
      ) {

        body = await readBody(req);

        if (!validateGoal(body)) {

          return sendJSON(res, 400, {

            error: "Please enter valid study goal information."

          });

        }

      }


      // Reads the most recent user information.
      const users = readUsers();

      const user = users.find(
        item => item.id === currentUser.id
      );

      if (!user) {

        return sendJSON(res, 401, {

          error: "User not found."

        });

      }


      // Supports accounts created before CRUD was added.
      if (!Array.isArray(user.goals)) {

        user.goals = [];

      }


      // ====================================
      // READ: RETRIEVE STUDY GOALS
      // GET /api/goals
      // ====================================

      if (
        req.method === "GET" &&
        pathname === "/api/goals"
      ) {

        return sendJSON(res, 200, {

          goals: user.goals

        });

      }


      // ====================================
      // CREATE: ADD A STUDY GOAL
      // POST /api/goals
      // ====================================

      if (
        req.method === "POST" &&
        pathname === "/api/goals"
      ) {

        const newGoal = {

          id: crypto.randomUUID(),

          title: body.title.trim(),

          topic: body.topic,

          status: body.status,

          createdAt: new Date().toISOString()

        };


        // Adds the goal to the current user's account.
        user.goals.push(newGoal);

        saveUsers(users);

        return sendJSON(res, 201, {

          message: "Study goal created successfully.",

          goal: newGoal

        });

      }


      // ====================================
      // UPDATE: EDIT A STUDY GOAL
      // PUT /api/goals/:id
      // ====================================

      if (
        req.method === "PUT" &&
        goalId &&
        pathname === "/api/goals/" + goalId
      ) {

        // Searches only within the current user's goals.
        const goal = user.goals.find(
          item => item.id === goalId
        );

        if (!goal) {

          return sendJSON(res, 404, {

            error: "Study goal not found."

          });

        }


        // Updates the existing goal.
        goal.title = body.title.trim();

        goal.topic = body.topic;

        goal.status = body.status;

        goal.updatedAt = new Date().toISOString();

        saveUsers(users);

        return sendJSON(res, 200, {

          message: "Study goal updated successfully.",

          goal: goal

        });

      }


      // ====================================
      // DELETE: REMOVE A STUDY GOAL
      // DELETE /api/goals/:id
      // ====================================

      if (
        req.method === "DELETE" &&
        goalId &&
        pathname === "/api/goals/" + goalId
      ) {

        const index = user.goals.findIndex(
          item => item.id === goalId
        );

        if (index === -1) {

          return sendJSON(res, 404, {

            error: "Study goal not found."

          });

        }


        // Removes the selected goal from the array.
        user.goals.splice(index, 1);

        saveUsers(users);

        return sendJSON(res, 200, {

          message: "Study goal deleted successfully."

        });

      }


      // Rejects unsupported CRUD requests.
      return sendJSON(res, 405, {

        error: "Method not allowed."

      });

    }


    // ======================================
    // SAVE LESSON PROGRESS
    // POST /api/progress
    // ======================================

    if (
      pathname === "/api/progress" &&
      req.method === "POST"
    ) {

      const currentUser = getCurrentUser(req);

      if (!currentUser) {

        return sendJSON(res, 401, {

          error: "You must log in first."

        });

      }

      const body = await readBody(req);

      const lesson = body && body.lesson;


      // Validates the lesson number.
      // LearnAble contains 10 math lessons.
      if (
        !Number.isInteger(lesson) ||
        lesson < 1 ||
        lesson > 10
      ) {

        return sendJSON(res, 400, {

          error: "Invalid lesson number."

        });

      }

      const users = readUsers();

      const user = users.find(
        item => item.id === currentUser.id
      );

      if (!user) {

        return sendJSON(res, 401, {

          error: "User not found."

        });

      }

      if (!Array.isArray(user.completedLessons)) {

        user.completedLessons = [];

      }


      // Prevents the same lesson from being counted twice.
      if (!user.completedLessons.includes(lesson)) {

        user.completedLessons.push(lesson);

      }


      // Calculates the total completed lessons.
      user.progress = user.completedLessons.length;

      saveUsers(users);

      return sendJSON(res, 200, {

        message: "Progress saved successfully.",

        progress: user.progress,

        completedLessons: user.completedLessons

      });

    }


    // ======================================
    // LOGOUT
    // POST /api/logout
    // ======================================

    if (
      pathname === "/api/logout" &&
      req.method === "POST"
    ) {

      const token = getSessionToken(req);


      // Removes the session from the server.
      if (token) {

        sessions.delete(token);

      }


      // Removes the browser's session cookie.
      res.setHeader(
        "Set-Cookie",
        "session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
      );

      return sendJSON(res, 200, {

        message: "Logged out successfully."

      });

    }


    // ======================================
    // HANDLE UNKNOWN API ROUTES
    // ======================================

    if (pathname.startsWith("/api/")) {

      return sendJSON(res, 404, {

        error: "API route not found."

      });

    }


    // ======================================
    // SERVE STATIC FRONTEND FILES
    // ======================================

    if (req.method === "GET") {

      let requestedFile;

      try {

        requestedFile = decodeURIComponent(pathname);

      } catch (error) {

        return sendJSON(res, 400, {

          error: "Invalid file path."

        });

      }


      // Opens index.html when visiting the homepage.
      if (requestedFile === "/") {

        requestedFile = "/index.html";

      }

      const filePath = path.resolve(
        PUBLIC_DIR,
        "." + requestedFile
      );


      // Prevents access to files outside the public folder.
      if (!filePath.startsWith(PUBLIC_DIR + path.sep)) {

        return sendJSON(res, 403, {

          error: "Access denied."

        });

      }


      // Defines content types for frontend files.
      const contentTypes = {

        ".html": "text/html; charset=utf-8",

        ".css": "text/css; charset=utf-8",

        ".js": "application/javascript; charset=utf-8",

        ".json": "application/json; charset=utf-8",

        ".png": "image/png",

        ".jpg": "image/jpeg",

        ".jpeg": "image/jpeg",

        ".svg": "image/svg+xml",

        ".ico": "image/x-icon"

      };

      const extension = path.extname(filePath);

      const contentType =
        contentTypes[extension] ||
        "application/octet-stream";


      // Reads the requested frontend file.
      fs.readFile(filePath, (error, content) => {

        if (error) {

          if (
            error.code === "ENOENT" ||
            error.code === "EISDIR"
          ) {

            return sendJSON(res, 404, {

              error: "File not found."

            });

          }

          return sendJSON(res, 500, {

            error: "Unable to load the requested file."

          });

        }

        res.writeHead(200, {

          "Content-Type": contentType,

          "X-Content-Type-Options": "nosniff"

        });

        res.end(content);

      });

      return;

    }


    // Rejects unsupported HTTP methods.
    return sendJSON(res, 405, {

      error: "Method not allowed."

    });


  } catch (error) {

    // Handles unexpected server errors.
    console.error("Server error:", error.message);

    if (!res.headersSent) {

      return sendJSON(
        res,
        error.statusCode || 500,
        {

          error: error.statusCode
            ? error.message
            : "An internal server error occurred."

        }
      );

    }

    res.end();

  }

});


// ==========================================
// START THE SERVER
// ==========================================

server.listen(PORT, () => {

  console.log("====================================");

  console.log("LearnAble server is running!");

  console.log("http://localhost:" + PORT);

  console.log("====================================");

});