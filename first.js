 // Step Navigation Tracking
function updateProgressBar(currentStep) {
    const progressBar = document.getElementById('progressBar');
    if (currentStep === 1) progressBar.style.width = '33.33%';
    if (currentStep === 2) progressBar.style.width = '66.66%';
    if (currentStep === 3) progressBar.style.width = '100%';
}

function nextStep(current, next) {
    if (validateStep(current)) {
        // Personalize the final screen if moving past step 1
        if (current === 1) {
            const name = document.getElementById('fullName').value.split(' ')[0];
            document.getElementById('welcomeHeading').innerText = `Welcome, ${name}!`;
        }

        document.getElementById(`step${current}`).classList.remove('step-active');
        document.getElementById(`step${next}`).classList.add('step-active');
        updateProgressBar(next);
    }
}

function prevStep(current, prev) {
    document.getElementById(`step${current}`).classList.remove('step-active');
    document.getElementById(`step${prev}`).classList.add('step-active');
    updateProgressBar(prev);
}

// Validation Logic (Ensures flow is error-free)
function validateStep(step) {
    let isValid = true;

    if (step === 1) {
        const nameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Name Validation
        if (nameInput.value.trim() === "") {
            nameInput.closest('.input-group').classList.add('invalid');
            isValid = false;
        } else {
            nameInput.closest('.input-group').classList.remove('invalid');
        }

        // Email Validation
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.input-group').classList.add('invalid');
            isValid = false;
        } else {
            emailInput.closest('.input-group').classList.remove('invalid');
        }
    }

    if (step === 2) {
        const passwordInput = document.getElementById('password');
        
        // Password Length Validation
        if (passwordInput.value.length < 8) {
            passwordInput.closest('.input-group').classList.add('invalid');
            isValid = false;
        } else {
            passwordInput.closest('.input-group').classList.remove('invalid');
        }
    }

    return isValid;
}

// Form Submit Handling
document.getElementById('signupForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Signup flow completed successfully! Form data is secured.');
});