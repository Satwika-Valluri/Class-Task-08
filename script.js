/*
   External JavaScript - Class Task 8 Age Calculator Form
   Date of Birth validation and Age Calculation Logic
*/

/**
 * Calculates age from date of birth
 * Returns years, months, and days
 * @param {string} dobString - Date of Birth as string (YYYY-MM-DD)
 * @returns {object} - { years, months, days, ageInDays }
 */
function calculateAge(dobString) {
    const dob = new Date(dobString);
    const today = new Date();

    // Calculate years
    let years = today.getFullYear() - dob.getFullYear();

    // Calculate months
    let months = today.getMonth() - dob.getMonth();
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate days
    let days = today.getDate() - dob.getDate();
    if (days < 0) {
        months--;
        if (months < 0) {
            years--;
            months += 12;
        }
        // Get days in previous month
        const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += previousMonth.getDate();
    }

    // Calculate total days
    const ageInMs = today - dob;
    const ageInDays = Math.floor(ageInMs / (1000 * 60 * 60 * 24));

    return {
        years: years,
        months: months,
        days: days,
        ageInDays: ageInDays
    };
}

/**
 * Validates date of birth
 * @param {string} dobString - Date of Birth as string (YYYY-MM-DD)
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateDateOfBirth(dobString) {
    if (!dobString) {
        return { isValid: false, error: 'Date of Birth is required' };
    }

    const dob = new Date(dobString);
    const today = new Date();

    // Check if date is valid
    if (isNaN(dob.getTime())) {
        return { isValid: false, error: 'Please enter a valid date' };
    }

    // Check if date is in the future
    if (dob > today) {
        return { isValid: false, error: 'Date of Birth cannot be in the future' };
    }

    // Check if person is at least 1 year old
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    if (dob > oneYearAgo) {
        return { isValid: false, error: 'Please enter a valid date of birth' };
    }

    // Check if age is reasonable (not more than 150 years old)
    const ageData = calculateAge(dobString);
    if (ageData.years > 150) {
        return { isValid: false, error: 'Age cannot be more than 150 years' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates a name field
 * @param {string} name - The name to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateName(name) {
    name = name.trim();

    if (name.length === 0) {
        return { isValid: false, error: 'Name is required' };
    }

    if (name.length < 2) {
        return { isValid: false, error: 'Name must be at least 2 characters long' };
    }

    if (name.length > 50) {
        return { isValid: false, error: 'Name must not exceed 50 characters' };
    }

    if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        return { isValid: false, error: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates email address
 * @param {string} email - The email to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateEmail(email) {
    email = email.trim();

    if (email.length === 0) {
        return { isValid: false, error: 'Email is required' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates phone number (optional field)
 * @param {string} phone - The phone number to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validatePhone(phone) {
    // Phone is optional
    if (phone.length === 0) {
        return { isValid: true, error: '' };
    }

    phone = phone.trim();

    if (phone.length < 10) {
        return { isValid: false, error: 'Phone number should have at least 10 digits' };
    }

    if (!/^[\d+\-\s()]+$/.test(phone)) {
        return { isValid: false, error: 'Phone number contains invalid characters' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates terms and conditions checkbox
 * @param {boolean} termsAccepted - Whether terms are accepted
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateTerms(termsAccepted) {
    if (!termsAccepted) {
        return { isValid: false, error: 'You must agree to the terms to proceed' };
    }

    return { isValid: true, error: '' };
}

/**
 * Handles form submission
 * @param {event} event - The form submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value;
    const dob = document.getElementById('dob').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const termsAccepted = document.getElementById('terms').checked;

    // Validate all fields
    const nameValidation = validateName(fullName);
    const dobValidation = validateDateOfBirth(dob);
    const emailValidation = validateEmail(email);
    const phoneValidation = validatePhone(phone);
    const termsValidation = validateTerms(termsAccepted);

    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('dobError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('termsError').textContent = '';

    // Display errors if any
    if (!nameValidation.isValid) {
        document.getElementById('nameError').textContent = nameValidation.error;
    }

    if (!dobValidation.isValid) {
        document.getElementById('dobError').textContent = dobValidation.error;
        document.getElementById('dobError').style.color = '#e74c3c';
    }

    if (!emailValidation.isValid) {
        document.getElementById('emailError').textContent = emailValidation.error;
    }

    if (!phoneValidation.isValid) {
        document.getElementById('phoneError').textContent = phoneValidation.error;
    }

    if (!termsValidation.isValid) {
        document.getElementById('termsError').textContent = termsValidation.error;
    }

    // If any validation failed, stop
    if (!nameValidation.isValid || !dobValidation.isValid || !emailValidation.isValid || 
        !phoneValidation.isValid || !termsValidation.isValid) {
        console.log('Form validation failed');
        return false;
    }

    // Calculate age
    const ageData = calculateAge(dob);

    // Check if user is 18 or older
    if (ageData.years < 18) {
        showResultCard(
            'Age Restriction Applied',
            `Sorry ${fullName}, you are ${ageData.years} years old. You must be 18 or older to access this service.`,
            'error'
        );
        console.log('Access denied: User is under 18');
        return false;
    }

    // Form is valid and user is 18+
    showSuccessResult(fullName, ageData, email, phone);
    console.log('Form submitted successfully', { 
        name: fullName, 
        dob: dob,
        age: ageData, 
        email: email 
    });

    return false;
}

/**
 * Shows the success result card
 * @param {string} name - User's name
 * @param {object} ageData - Age calculation result
 * @param {string} email - User's email
 * @param {string} phone - User's phone (optional)
 */
function showSuccessResult(name, ageData, email, phone) {
    const dateOfBirth = document.getElementById('dob').value;
    const formattedDate = new Date(dateOfBirth).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    let resultCard = `
        <div class="result-card success">
            <h2>✓ Verification Successful</h2>
            <p><strong>Welcome, ${name}!</strong></p>
            
            <div class="age-details">
                <p><strong>Date of Birth:</strong> ${formattedDate}</p>
                <p><strong>Current Age:</strong> ${ageData.years} years, ${ageData.months} months, ${ageData.days} days</p>
                <p><strong>Total Age in Days:</strong> ${ageData.ageInDays} days</p>
            </div>

            <div class="age-details">
                <p><strong>Email:</strong> ${email}</p>
                ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
            </div>

            <p style="margin-top: 15px; font-size: 13px; opacity: 0.8;">
                You have successfully passed the age verification and can now access restricted content.
            </p>
        </div>
    `;

    const resultCardDiv = document.getElementById('resultCard');
    const form = document.getElementById('ageForm');
    const resultSection = document.getElementById('resultSection');

    // Hide form and show results
    form.style.display = 'none';
    resultSection.style.display = 'block';

    // Set content
    resultCardDiv.innerHTML = resultCard;
    resultCardDiv.className = 'result-card success';

    // Scroll to result
    resultCardDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Displays the result card
 * @param {string} title - Card title
 * @param {string} content - Card content
 * @param {string} type - Card type: 'success', 'error', 'warning'
 */
function showResultCard(title, content, type) {
    const form = document.getElementById('ageForm');
    const resultSection = document.getElementById('resultSection');
    const resultCardDiv = document.getElementById('resultCard');

    // Hide form and show results
    form.style.display = 'none';
    resultSection.style.display = 'block';

    // Clear previous classes and add new one
    resultCardDiv.className = `result-card ${type}`;

    // Set content
    resultCardDiv.innerHTML = `<h2>${title}</h2><p>${content}</p>`;

    // Scroll to result
    resultCardDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Resets the form and shows input form again
 */
function resetForm() {
    document.getElementById('ageForm').reset();
    document.getElementById('ageForm').style.display = 'block';
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('ageDisplay').classList.remove('show');
    document.getElementById('fullName').focus();

    // Clear all errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('dobError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('termsError').textContent = '';
    document.getElementById('dobInfo').textContent = '';

    console.log('Form reset');
}

// Console logging
console.log('Age Calculator Form Script Loaded');
console.log('Available functions: calculateAge, validateDateOfBirth, validateName, validateEmail, validatePhone, validateTerms');
