// ─── Input Restrictions (real-time) ──────────────────────────

document.addEventListener('DOMContentLoaded', function () {

    // First & Last Name: letters, spaces, hyphens, apostrophes only
    ['firstName', 'lastName'].forEach(function (id) {
        const input = document.getElementById(id);

        input.addEventListener('keypress', function (e) {
            if (!/[a-zA-Z\s\-']/.test(e.key)) e.preventDefault();
        });

        input.addEventListener('input', function () {
            this.value = this.value.replace(/[^a-zA-Z\s\-']/g, '');
        });
    });

    // Age: numbers only, max 3 digits
    const ageInput = document.getElementById('age');
    ageInput.addEventListener('keypress', function (e) {
        if (!/[0-9]/.test(e.key)) e.preventDefault();
    });
    ageInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 3);
    });

    // Phone: numbers, spaces, +, -, () only
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('keypress', function (e) {
        if (!/[0-9\s\+\-\(\)]/.test(e.key)) e.preventDefault();
    });
    phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9\s\+\-\(\)]/g, '');
    });

    // Auto-calculate age from date of birth
    const dobInput = document.getElementById('dateOfBirth');
    dobInput.addEventListener('change', function () {
        const dob = new Date(this.value);
        if (!isNaN(dob)) {
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
            if (age >= 1 && age <= 120) {
                document.getElementById('age').value = age;
            }
        }
    });

});


// ─── Loading Screen ───────────────────────────────────────────
window.addEventListener('load', function () {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingText   = document.querySelector('.loading-text');
    const container     = document.querySelector('.container');

    // 1. Fade out the loading text after 1.5s
    setTimeout(function () {
        loadingText.classList.add('fade-out');

        // 2. Slide up the loading screen
        setTimeout(function () {
            loadingScreen.classList.add('slide-up');

            // 3. Fade in the form
            setTimeout(function () {
                container.classList.add('fade-in');
            }, 200);

            // 4. Remove loading screen from the DOM entirely
            setTimeout(function () {
                loadingScreen.remove();
            }, 700);

        }, 500);

    }, 1500);
});


// ─── Validation Helpers ───────────────────────────────────────

function showError(inputId, errorId) {
    document.getElementById(inputId).classList.add('invalid');
    document.getElementById(errorId).classList.add('visible');
}

function clearError(inputId, errorId) {
    document.getElementById(inputId).classList.remove('invalid');
    document.getElementById(errorId).classList.remove('visible');
}

// Clear errors on input
['firstName', 'lastName', 'age', 'email', 'phone', 'address', 'dateOfBirth'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', function () {
        this.classList.remove('invalid');
        const err = document.getElementById(id + 'Error') || document.getElementById('dobError');
        if (err) err.classList.remove('visible');
    });
});


// ─── Registration Form ────────────────────────────────────────
document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;

    const firstName = document.getElementById('firstName').value.trim();
    const lastName  = document.getElementById('lastName').value.trim();
    const dob       = document.getElementById('dateOfBirth').value;
    const age       = parseInt(document.getElementById('age').value);
    const email     = document.getElementById('email').value.trim();
    const phone     = document.getElementById('phone').value.trim();
    const address   = document.getElementById('address').value.trim();
    const gender    = document.querySelector('input[name="gender"]:checked');
    const terms     = document.getElementById('termsAgree').checked;

    // First Name
    if (!firstName || /[^a-zA-Z\s\-']/.test(firstName)) {
        showError('firstName', 'firstNameError'); valid = false;
    } else { clearError('firstName', 'firstNameError'); }

    // Last Name
    if (!lastName || /[^a-zA-Z\s\-']/.test(lastName)) {
        showError('lastName', 'lastNameError'); valid = false;
    } else { clearError('lastName', 'lastNameError'); }

    // Date of Birth
    if (!dob) {
        document.getElementById('dateOfBirth').classList.add('invalid');
        document.getElementById('dobError').classList.add('visible');
        valid = false;
    } else {
        document.getElementById('dateOfBirth').classList.remove('invalid');
        document.getElementById('dobError').classList.remove('visible');
    }

    // Age
    if (!age || age < 1 || age > 120) {
        showError('age', 'ageError'); valid = false;
    } else { clearError('age', 'ageError'); }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showError('email', 'emailError'); valid = false;
    } else { clearError('email', 'emailError'); }

    // Phone
    if (!phone || phone.replace(/[\s\+\-\(\)]/g, '').length < 7) {
        showError('phone', 'phoneError'); valid = false;
    } else { clearError('phone', 'phoneError'); }

    // Address
    if (!address) {
        showError('address', 'addressError'); valid = false;
    } else { clearError('address', 'addressError'); }

    // Gender
    if (!gender) {
        document.getElementById('genderError').classList.add('visible');
        valid = false;
    } else {
        document.getElementById('genderError').classList.remove('visible');
    }

    // Terms
    if (!terms) {
        document.getElementById('termsError').classList.add('visible');
        valid = false;
    } else {
        document.getElementById('termsError').classList.remove('visible');
    }

    if (!valid) return;

    const formData = {
        firstName:    firstName,
        lastName:     lastName,
        dateOfBirth:  dob,
        age:          age,
        email:        email,
        phone:        phone,
        address:      address,
        gender:       gender.value,
        termsAgreed:  terms,
        offersAgreed: document.getElementById('offersAgree').checked,
    };

    console.log('=== REGISTRATION DATA ===');
    console.table(formData);
    console.log('=========================');

    alert('Registration submitted successfully!\n\nCheck the console for details.');

    this.reset();
});
