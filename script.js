
/* ==========================================
   DAD.EXE — MAIN JAVASCRIPT
   ========================================== */


/* ==========================================
   1. SCREEN MANAGEMENT
   ========================================== */

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==========================================
   2. BOOT SEQUENCE
   ========================================== */

const initialiseBtn = document.getElementById("initialise-btn");

const bootStatus = document.getElementById("boot-status");
const bootPercent = document.getElementById("boot-percent");
const bootBar = document.getElementById("boot-bar");

const bootMessages = [
    "Checking dad credentials...",
    "Loading dad privileges...",
    "Verifying birthday status...",
    "Disabling negative answers...",
    "System ready."
];

initialiseBtn.addEventListener("click", () => {

    initialiseBtn.disabled = true;

    let progress = 0;

    const interval = setInterval(() => {

        progress += 5;

        bootBar.style.width = progress + "%";
        bootPercent.textContent = progress + "%";

        const messageIndex = Math.min(
            Math.floor(progress / 25),
            bootMessages.length - 1
        );

        bootStatus.textContent = bootMessages[messageIndex];

        if (progress >= 100) {

            clearInterval(interval);

            setTimeout(() => {
                showScreen("dashboard-screen");
                initialiseBtn.disabled = false;
            }, 400);

        }

    }, 90);

});


/* ==========================================
   3. DASHBOARD MODULES
   ========================================== */

const moduleContent = {

    profile: {
        title: "USER PROFILE",
        text: `
            <p>USER: FATHER</p>
            <p>CLASSIFICATION: LEGENDARY</p>
            <p>ACCOUNT STATUS: EXCELLENT</p>
            <p>ADMINISTRATOR PRIVILEGES: PERMANENT</p>
            <br>
            <p>System note: This account cannot be deleted.</p>
        `
    },

    food: {
        title: "FOOD.exe",
        text: `
            <p>ACCESS GRANTED.</p>
            <br>
            <p>Unlimited sweets have been added to the
            theoretical household inventory.</p>
            <br>
            <p>Actual stock levels may vary.</p>
        `
    },

    history: {
        title: "HISTORY.log",
        text: `
            <p>Historical database successfully loaded.</p>
            <br>
            <p>You already know the history.</p>
            <p>This module exists so the website can
            look academically credible.</p>
        `
    },

    cinema: {
        title: "CINEMA.dll",
        text: `
            <p>Movie archive loaded.</p>
            <br>
            <p>Critical analysis detected.</p>
            <p>Runtime: potentially several hours.</p>
        `
    },

    trekking: {
        title: "TREKKING.exe",
        text: `
            <p>STATUS: NOT YET EXECUTED.</p>
            <br>
            <p>Reminder scheduled for: SOMEDAY™.</p>
            <br>
            <p>This is your sign, Father.</p>
        `
    }

};


/* ==========================================
   4. MODAL SYSTEM
   ========================================== */

const modalOverlay = document.getElementById("modal-overlay");

const modalTitle = document.getElementById("modal-title");
const modalLabel = document.getElementById("modal-label");
const modalContent = document.getElementById("modal-content");

const modalClose = document.getElementById("modal-close");
const modalAcknowledge = document.getElementById("modal-acknowledge");

let modalCallback = null;
let previousFocus = null;

function openModal(title, content, label = "SYSTEM MESSAGE", callback = null) {

    previousFocus = document.activeElement;

    modalTitle.textContent = title;
    modalLabel.textContent = label;

    if (typeof content === "string") {
        modalContent.innerHTML = content;
    } else {
        modalContent.replaceChildren(content);
    }

    modalCallback = callback;

    modalOverlay.classList.remove("hidden");

    modalAcknowledge.focus();
}

function closeModal() {

    if (modalOverlay.classList.contains("hidden")) {
        return;
    }

    modalOverlay.classList.add("hidden");

    const callback = modalCallback;

    modalCallback = null;

    if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus();
    }

    if (callback) {
        callback();
    }

}

modalClose.addEventListener("click", closeModal);
modalAcknowledge.addEventListener("click", closeModal);


/* ==========================================
   5. MODULE CLICK HANDLERS
   ========================================== */

document.querySelectorAll(".module-card").forEach(card => {

    card.addEventListener("click", () => {

        const moduleName = card.dataset.module;

        if (moduleName === "memory") {
            openGallery();
            return;
        }

        const data = moduleContent[moduleName];

        if (data) {
            openModal(data.title, data.text, "APPLICATION MODULE");
        }

    });

});


/* ==========================================
   6. MEMORY GALLERY
   ========================================== */

function openGallery() {

    const gallery = document.createElement("div");
    gallery.className = "modal-gallery";

    const photos = [
        {
            src: "assets/dad-1.jpg",
            caption: "Dad's archive"
        },
        {
            src: "assets/dad-2.jpg",
            caption: "Another memory"
        },
        {
            src: "assets/family-1.jpg",
            caption: "Family collection"
        },
        {
            src: "assets/family-2.jpg",
            caption: "Stored memory"
        }
    ];

    photos.forEach(photo => {

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = photo.caption;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            figure.remove();
        });

        const caption = document.createElement("figcaption");
        caption.textContent = photo.caption;

        figure.append(image, caption);
        gallery.appendChild(figure);

    });

    openModal(
        "MEMORY_STORAGE",
        gallery,
        "PERSONAL FAMILY ARCHIVE"
    );

    setTimeout(() => {

        if (gallery.children.length === 0) {
            modalContent.textContent =
                "No photographs found. Add your pictures to the assets folder to populate this archive.";
        }

    }, 300);

}


/* ==========================================
   7. QUIZ CONFIGURATION
   ========================================== */

/*
   Behaviour types:

   correct    = immediately accepted
   dodge      = moves away from pointer
   transform  = changes its text
   shrink     = gradually becomes smaller
   popup      = displays a modal
   warning    = displays feedback
   */

const questions = [

    {
        category: "ANNUAL PERFORMANCE REVIEW",
        question: "Did you improve this year?",
        hint: "Self-assessment. Be honest.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "dodge",
                feedback: "That option has been flagged for review."
            },
            {
                text: "STILL TRYING",
                type: "transform",
                replacement: "YES",
                feedback: "Keep going. The system believes in you."
            }
        ]
    },

    {
        category: "FUTURE PREDICTION MODULE",
        question: "Will I achieve my goals next year?",
        hint: "The system is choosing optimism.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "dodge",
                feedback: "Negative predictions are not supported."
            },
            {
                text: "MAYBE",
                type: "shrink",
                feedback: "Uncertainty detected. Optimism patch required."
            }
        ]
    },

    {
        category: "PARENTAL PERFORMANCE AUDIT",
        question: "Are you doing a good job as a dad?",
        hint: "This question has only one acceptable outcome. Obviously.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "transform",
                replacement: "YES",
                feedback: "System correction applied."
            },
            {
                text: "I'M NOT SURE",
                type: "popup",
                popup: "REALLY? CHECK AGAIN."
            }
        ]
    },

    {
        category: "PENDING ADVENTURE TRACKER",
        question: "Should you finally go trekking?",
        hint: "The trekking module has been waiting patiently.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "transform",
                replacement: "SOMEDAY",
                feedback: "Adventure postponed. Not cancelled."
            },
            {
                text: "SOMEDAY",
                type: "warning",
                feedback: "THIS IS NOT A BOOKING CONFIRMATION.",
                accepted: true
            }
        ]
    },

    {
        category: "IMPORTANT FOOD SCIENCE",
        question: "Is butterscotch superior?",
        hint: "A highly scientific and completely unbiased question.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "warning",
                feedback: "Incorrect. Reconsider your life choices."
            },
            {
                text: "CHOCOLATE",
                type: "warning",
                feedback: "A controversial opinion has been logged.<br>Imaginary points deducted."
            }
        ]
    },

    {
        category: "OBSERVATION SYSTEM TEST",
        question: "Do you notice everything?",
        hint: "Careful. This question may be testing you.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "dodge",
                feedback: "Observation privileges revoked."
            },
            {
                text: "WHAT?",
                type: "popup",
                popup: "WE KNOW YOU NOTICED THAT."
            }
        ]
    },

    {
        category: "RESOURCE ALLOCATION",
        question: "Should Dad get unlimited sweets?",
        hint: "Budget department has been deliberately excluded.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "transform",
                replacement: "YES",
                feedback: "RESOURCE LIMITS REMOVED."
            }
        ]
    },

    {
        category: "ADMINISTRATOR AUTHORITY CHECK",
        question: "Is Dad always right?",
        hint: "Please answer without consulting the family constitution.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "popup",
                popup: "403: PERMISSION DENIED.<br><br>The administrator has revoked this answer."
            }
        ]
    },

    {
        category: "RISK ASSESSMENT / FAMILY EDITION",
        question: "Will you support my questionable experiments?",
        hint: "Terms and conditions may apply. Details withheld.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "NO",
                type: "dodge",
                feedback: "That answer is currently unavailable."
            },
            {
                text: "DEPENDS",
                type: "popup",
                popup: "FAIR. TERMS AND CONDITIONS APPLY.",
                accepted: true
            }
        ]
    },

    {
        category: "WELLBEING CHECK",
        question: "Do you deserve a break?",
        hint: "The system recommends saying yes.",

        answers: [
            {
                text: "YES",
                type: "correct",
                feedback: "BREAK AUTHORISED. NO FURTHER APPROVAL REQUIRED."
            },
            {
                text: "NO",
                type: "transform",
                replacement: "YES",
                feedback: "BREAK AUTHORISED. NO FURTHER APPROVAL REQUIRED."
            }
        ]
    },

    {
        category: "FINAL WELLBEING DIRECTIVE",
        question: "Should Dad be happier?",
        hint: "This is a mandatory happiness update.",

        answers: [
            {
                text: "YES",
                type: "correct"
            },
            {
                text: "YES, EVEN WITH A HEADACHE",
                type: "correct",
                feedback: "VALID. HAPPINESS UPDATE APPROVED."
            },
            {
                text: "NO",
                type: "transform",
                replacement: "YES"
            },
            {
                text: "MAYBE",
                type: "dodge",
                feedback: "INDECISION DETECTED. PLEASE TRY AGAIN."
            }
        ]
    }

];


/* ==========================================
   8. QUIZ STATE
   ========================================== */

const quizState = {

    currentQuestion: 0,

    totalQuestions: questions.length,

    attempts: 0,

    completed: false,

    locked: false

};

const questionTitle = document.getElementById("question-title");
const questionHint = document.getElementById("question-hint");

const questionCategory = document.getElementById("quiz-category");
const questionCounter = document.getElementById("question-counter");

const questionLabel = document.getElementById("question-label");

const answerContainer = document.getElementById("answer-container");

const quizFeedback = document.getElementById("quiz-feedback");
const quizProgressBar = document.getElementById("quiz-progress-bar");


/* ==========================================
   9. START QUIZ
   ========================================== */

document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);

document.getElementById("dashboard-back").addEventListener("click", () => {
    showScreen("dashboard-screen");
});

function startQuiz() {

    quizState.currentQuestion = 0;
    quizState.attempts = 0;
    quizState.completed = false;
    quizState.locked = false;

    showScreen("quiz-screen");

    renderQuestion();

}


/* ==========================================
   10. QUESTION RENDERING
   ========================================== */

function renderQuestion() {

    const question = questions[quizState.currentQuestion];

    if (!question) return;

    quizState.locked = false;

    quizState.attempts = 0;

    questionCategory.textContent = question.category;

    questionCounter.textContent =
        String(quizState.currentQuestion + 1).padStart(2, "0")
        + " / "
        + String(quizState.totalQuestions).padStart(2, "0");

    questionLabel.textContent =
        "QUESTION " +
        String(quizState.currentQuestion + 1).padStart(2, "0");

    questionTitle.textContent = question.question;

    questionHint.textContent = question.hint;

    quizProgressBar.style.width =
        (quizState.currentQuestion / quizState.totalQuestions * 100) + "%";

    quizFeedback.textContent = "AWAITING INPUT...";

    answerContainer.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent = answer.text;

        button.dataset.index = index;

        if (answer.type === "correct") {
            button.classList.add("accepted");
        }

        attachAnswerBehaviour(button, answer);

        answerContainer.appendChild(button);

    });

}


/* ==========================================
   11. ANSWER BEHAVIOURS
   ========================================== */

function attachAnswerBehaviour(button, answer) {

    let dodgeCount = 0;
    let shrinkCount = 0;

    const maximumDodges = 5;

    function dodge() {

        if (quizState.locked) return;

        if (dodgeCount >= maximumDodges) {

            quizFeedback.textContent =
                "The system is reconsidering its security settings.";

            return;
        }

        dodgeCount++;

        quizFeedback.textContent =
            answer.feedback || "Access denied.";

        const container = answerContainer;

        const maxX = Math.max(
            0,
            container.clientWidth - button.offsetWidth
        );

        const maxY = Math.max(
            0,
            container.clientHeight - button.offsetHeight
        );

        // Keep the button inside the answer area.
        const x = Math.random() * Math.min(maxX, 90);
        const y = Math.random() * Math.min(maxY, 35);

        button.style.transform =
            `translate(${x}px, ${y}px)`;

    }


    function shrink() {

        if (quizState.locked) return;

        shrinkCount++;

        const scale = Math.max(
            0.55,
            1 - shrinkCount * 0.13
        );

        button.style.transform = `scale(${scale})`;

        quizFeedback.textContent = answer.feedback;

    }


    button.addEventListener("pointerenter", event => {

        if (event.pointerType === "touch") return;

        if (answer.type === "dodge") {
            dodge();
        }

        if (answer.type === "shrink") {
            shrink();
        }

    });


    button.addEventListener("click", event => {

        event.preventDefault();

        if (quizState.locked) return;

        switch (answer.type) {

            case "correct":
                acceptAnswer(answer);
                break;


            case "dodge":

                // A tap on a touch device gets a dodge.
                if (event.pointerType === "touch") {
                    dodge();
                } else {
                    dodge();
                }

                break;


            case "shrink":
                shrink();
                break;


            case "transform":

                button.textContent = answer.replacement;

                button.dataset.transformed = "true";

                button.classList.add("accepted");

                quizFeedback.textContent = answer.feedback || "System correction applied.";

                // The transformed button becomes the accepted answer.
                button.onclick = null;

                button.replaceWith(
                    makeTransformedButton(answer.replacement, answer.feedback)
                );

                break;


            case "popup":

                openModal(
                    "SYSTEM MESSAGE",
                    answer.popup,
                    "INPUT VALIDATION",
                    () => {

                        if (answer.accepted) {
                            acceptAnswer(answer);
                        }

                    }
                );

                break;


            case "warning":

                quizFeedback.innerHTML = answer.feedback;

                if (answer.accepted) {
                    acceptAnswer(answer);
                }

                break;

        }

    });

}


/* ==========================================
   12. TRANSFORMED ANSWER BUTTON
   ========================================== */

function makeTransformedButton(text, feedback) {

    const button = document.createElement("button");

    button.className = "answer-btn accepted";

    button.textContent = text;

    button.addEventListener("click", () => {

        if (quizState.locked) return;

        acceptAnswer({
            text: text,
            feedback: feedback
        });

    });

    return button;

}


/* ==========================================
   13. ACCEPT ANSWER
   ========================================== */

function acceptAnswer(answer) {

    if (quizState.locked) return;

    quizState.locked = true;

    quizState.attempts++;

    const buttons = answerContainer.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    quizFeedback.innerHTML =
        answer.feedback || "INPUT ACCEPTED. PROCEEDING...";

    const currentQuestion = quizState.currentQuestion;

    setTimeout(() => {

        quizState.currentQuestion++;

        // After question 5.
        if (currentQuestion === 4) {
            startLoadingInterruption();
            return;
        }

        // After question 10.
        if (currentQuestion === 9) {
            showAdminInterruption();
            return;
        }

        // After question 11.
        if (currentQuestion === 10) {
            showFinalAuthorisation();
            return;
        }

        renderQuestion();

    }, 850);

}


/* ==========================================
   14. LOADING INTERRUPTION
   ========================================== */

function startLoadingInterruption() {

    showScreen("loading-screen");

    const loadingBar = document.getElementById("loading-bar");

    const loadingPercent = document.getElementById("loading-percent");

    const loadingError = document.getElementById("loading-error");

    const continueButton = document.getElementById("continue-loading");

    loadingBar.style.width = "0%";

    loadingPercent.textContent = "0%";

    loadingError.classList.add("hidden");

    continueButton.classList.add("hidden");

    let progress = 0;

    const interval = setInterval(() => {

        progress += 3;

        if (progress >= 99) {
            progress = 99;
        }

        loadingBar.style.width = progress + "%";

        loadingPercent.textContent = progress + "%";

        if (progress === 99) {

            clearInterval(interval);

            setTimeout(() => {

                loadingError.classList.remove("hidden");

                continueButton.classList.remove("hidden");

            }, 1400);

        }

    }, 55);


    continueButton.onclick = () => {

        showScreen("quiz-screen");

        renderQuestion();

    };

}


/* ==========================================
   15. ADMIN PRIVILEGES INTERRUPTION
   ========================================== */

function showAdminInterruption() {

    showScreen("admin-screen");

}

document.getElementById("admin-continue").addEventListener("click", () => {

    showFinalAuthorisation();

});


/* ==========================================
   16. FINAL AUTHORISATION
   ========================================== */

function showFinalAuthorisation() :
   
   quizState.locked = false;

    showScreen("final-auth-screen");

    const yesButton = document.getElementById("final-yes");

    const noButton = document.getElementById("final-no");

    const feedback = document.getElementById("final-feedback");

    let attempts = 0;

    yesButton.onclick = () => {

        if (quizState.locked) return;

        quizState.locked = true;

        yesButton.disabled = true;
        noButton.disabled = true;

        feedback.textContent = "FINAL AUTHORISATION ACCEPTED.";

        setTimeout(() => {
            showFinalReport();
        }, 700);

    };


    noButton.onclick = () => {

        attempts++;

        const container = document.getElementById("final-answer-container");

        const maxX = Math.max(
            0,
            container.clientWidth - noButton.offsetWidth
        );

        const x = Math.random() * Math.min(maxX, 100);

        noButton.style.transform = `translateX(${x}px)`;

        feedback.textContent =
            attempts >= 3
                ? "ACCESS DENIED. BIRTHDAY PRIVILEGES CANNOT BE REVOKED."
                : "403 FORBIDDEN. YOU ARE NOT ALLOWED TO REJECT YOUR BIRTHDAY.";

    };

}


/* ==========================================
   17. FINAL REPORT
   ========================================== */

function showFinalReport() {

    showScreen("final-screen");

    quizState.completed = true;

    quizProgressBar.style.width = "100%";

    const scoreNumber = document.getElementById("score-number");

    let score = 0;

    const interval = setInterval(() => {

        score += 2500;

        if (score >= 100000) {

            score = 100000;

            clearInterval(interval);

        }

        scoreNumber.textContent = score.toLocaleString("en-IN");

    }, 35);

}


/* ==========================================
   18. BIRTHDAY LETTER
   ========================================== */

document.getElementById("open-letter-btn").addEventListener("click", () => {

    showScreen("letter-screen");

});


/* ==========================================
   19. KEYBOARD MODAL SUPPORT
   ========================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape" &&
        !modalOverlay.classList.contains("hidden")) {

        closeModal();

    }

});


/* ==========================================
   20. INITIALISATION
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    showScreen("boot-screen");

    console.log(
        "%c DAD.EXE SYSTEM ONLINE ",
        "background:#10294F;color:#8CE7ED;padding:10px;font-weight:bold;"
    );

    console.log(
        "Developer note: Please do not let Father inspect the source code."
    );

});
