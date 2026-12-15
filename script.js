
// STUDENT DATA
let points = 0;
let completed = 0;
let challenges = 0;

let completedLessons = [];
let challengeDone = false;
let practiceDone = false;

let student = {
    name: "Student Name",
    email: "student@email.com"
};

// LOGIN FUNCTION
function login() {

    let name = document.getElementById("studentName").value.trim();
    let email = document.getElementById("studentEmail").value.trim();

    if (name === "" || email === "") {
        document.getElementById("loginMessage").innerText =
            "Please enter your name and email.";
        return;
    }

    student.name = name;
    student.email = email;

    document.getElementById("loginMessage").innerText =
        "Welcome, " + name + "! Login successful.";

    updateDashboard();
}

// COMPLETE LESSON
function completeLesson(id) {

    if (student.name === "Student Name") {
        alert("Please login first!");
        return;
    }

    if (completedLessons.includes(id)) {
        alert("You already completed this lesson!");
        return;
    }

    completedLessons.push(id);
    completed++;
    points += 50;

    updateDashboard();

    alert("Congratulations! You earned 50 points.");
}

// DAILY CHALLENGE
function dailyChallenge() {

    if (student.name === "Student Name") {
        alert("Please login first!");
        return;
    }

    if (challengeDone) {
        alert("You already completed this challenge!");
        return;
    }

    challengeDone = true;
    challenges++;
    points += 20;

    document.getElementById("challengeMessage").innerText =
        "Great job! You earned 20 points!";

    updateDashboard();
}

// RUN HTML CODE
function runCode() {

    let code = document.getElementById("codeEditor").value;

    document.getElementById("preview").srcdoc = code;

    document.getElementById("codeMessage").innerText =
        "Code executed successfully!";
}

// CHECK HTML CODE
function checkCode() {

    let code = document.getElementById("codeEditor").value;

    if (code.toLowerCase().includes("hello world")) {

        if (student.name === "Student Name") {
            document.getElementById("codeMessage").innerText =
                "Correct! Please login to earn points.";
            return;
        }

        if (!practiceDone) {
            points += 30;
            practiceDone = true;
            updateDashboard();

            document.getElementById("codeMessage").innerText =
                "Correct! You earned 30 points!";
        } else {
            document.getElementById("codeMessage").innerText =
                "Correct! You already earned points for this exercise.";
        }

    } else {

        document.getElementById("codeMessage").innerText =
            "Try again! Add Hello World! to your HTML code.";
    }
}

// RESET CODE
 r
   R
     resetCODE() {

    document.getElementById("codeEditor").value =
        '<h1>Hello World!</h1>\n' +
        '<p>Welcome to CodeStart.</p>\n' +
        '<button>Click Me</button>';

    document.getElementById("preview").srcdoc = "";

    document.getElementById("codeMessage").innerText = "";
}

// UPDATE DASHBOARD AND PROFILE
function updateDashboard() {

    let progress = (completed / 4) * 100;

    // Dashboard
    document.getElementById("points").innerText = points;
    document.getElementById("completed").innerText = completed;
    document.getElementById("challenges").innerText = challenges;

    document.getElementById("progressText").innerText =
        progress + "% Completed";

    document.getElementById("progressBar").style.width =
        progress + "%";

    // Profile
    document.getElementById("profileName").innerText =
        student.name;

    document.getElementById("profileEmail").innerText =
        student.email;

    document.getElementById("profilePoints").innerText =
        "Total Points: " + points;

    document.getElementById("profileLessons").innerText =
        "Completed Lessons: " + completed;

    // Leaderboard
    document.getElementById("leaderName").innerText =
        student.name;

    document.getElementById("leaderPoints").innerText =
        points;
}

// INITIALIZE PREVIEW
runCode();
