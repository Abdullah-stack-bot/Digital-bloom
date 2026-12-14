
// DAILY HABIT TRACKER

const checkboxes = document.querySelectorAll(".habit-check");

const progressNumber = document.getElementById("progress-number");
const progressFill = document.getElementById("progress-fill");
const trackerMessage = document.getElementById("tracker-message");
const resetButton = document.getElementById("reset-button");


function updateProgress() {

    const total = checkboxes.length;

    const completed = document.querySelectorAll(
        ".habit-check:checked"
    ).length;

    const percentage = Math.round((completed / total) * 100);

    progressNumber.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";


    if (percentage === 0) {
        trackerMessage.textContent =
            "Your journey begins with one small step. 🌱";
    }

    else if (percentage < 50) {
        trackerMessage.textContent =
            "Beautiful start! Keep nurturing your habits. 🌷";
    }

    else if (percentage < 100) {
        trackerMessage.textContent =
            "You're growing into a healthier routine! 🍃";
    }

    else {
        trackerMessage.textContent =
            "You've completed every habit! Keep blooming. 🌸";
    }
}


// Listen for checkbox changes

checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", updateProgress);
});


// RESET BUTTON

resetButton.addEventListener("click", () => {

    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    updateProgress();

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {
    observer.observe(element);
});


// INITIALISE

updateProgress();

// STUDENT MOBILITY SURVEY

const mobilityForm = document.getElementById("mobility-form");

if (mobilityForm) {

    mobilityForm.addEventListener("submit", function(event) {

        if (!mobilityForm.checkValidity()) {
            event.preventDefault();
            mobilityForm.reportValidity();
        }

    });

}

const mobilityForm = document.getElementById("mobility-form");

if (mobilityForm) {

    mobilityForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!mobilityForm.checkValidity()) {
            mobilityForm.reportValidity();
            return;
        }

        mobilityForm.innerHTML = `
            <div class="success-message">
                <span>🌿</span>
                <h3>Thank you for participating!</h3>
                <p>Your journey matters. Together, we can cultivate
                a more connected and sustainable community.</p>
                <button onclick="location.reload()">
                    Back to Digital Bloom ↗
                </button>
            </div>
        `;

    });

}

