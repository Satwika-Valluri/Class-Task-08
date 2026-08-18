# Class Task 8 - Age Calculator Form

## 📋 Project Description
A comprehensive age verification form demonstrating **HTML form handling, CSS styling, and JavaScript date calculation** with **Internal, Inline & External** code implementation. This form verifies user age by calculating from Date of Birth and ensures users are 18 years or older.

## 🎯 Key Features
- **Date of Birth Input**: Users enter their Date of Birth (not direct age)
- **Automatic Age Calculation**: System calculates exact age in years, months, and days
- **Real-time Age Display**: Shows calculated age as user selects date
- **Age Restriction**: Only allows users 18 years or older
- **Form Validation**: Real-time validation for all fields
- **Email Validation**: Ensures valid email format
- **Name Validation**: Validates name format and length
- **Phone Support**: Optional phone number field with validation
- **Terms & Conditions**: Requires user agreement
- **Responsive Design**: Works on all devices
- **Detailed Results**: Shows full age breakdown when verified

## 📁 File Structure
```
Class-Task-8-AgeCalculator/
├── index.html       (HTML with inline CSS & inline JavaScript)
├── style.css        (External CSS styling)
├── script.js        (External JavaScript age calculation logic)
└── README.md        (This file)
```

## 🎨 Technical Implementation

### HTML (index.html)
- Semantic form elements
- Date input field (HTML5 `<input type="date">`)
- Real-time age display section
- Inline CSS for quick styling
- Inline JavaScript for real-time validation
- External script link

### Form Fields
1. **Full Name**
   - Text input with validation
   - Minimum 2 characters, maximum 50 characters
   - Only letters, spaces, hyphens, and apostrophes allowed

2. **Date of Birth (Date Input)**
   - HTML5 date picker
   - Real-time age calculation
   - Shows exact age breakdown
   - Validates date is not in future
   - Checks person is at least 1 year old
   - Maximum age validation (150 years)

3. **Email Address**
   - Email input with validation
   - Real-time email format checking

4. **Phone Number (Optional)**
   - Tel input with optional validation
   - At least 10 digits when provided

5. **Terms & Conditions**
   - Checkbox confirmation
   - Required to proceed

### CSS (style.css)
- Modern gradient backgrounds
- Date picker styling
- Real-time age display animation
- Form focus states
- Success/Error/Warning result cards
- Responsive grid layout
- Mobile-first design

### JavaScript (script.js)
Core Functions:
- **calculateAge()**: Calculates years, months, days from DoB
  - Returns exact age breakdown
  - Calculates total days lived
  
- **validateDateOfBirth()**: Validates date and checks constraints
  - Ensures date is valid
  - Prevents future dates
  - Validates age range (0-150)
  - Minimum 1 year old check

- **validateName()**: Validates name format
- **validateEmail()**: Validates email format
- **validatePhone()**: Validates phone (optional)
- **validateTerms()**: Checks terms acceptance
- **handleFormSubmit()**: Main form submission handler
- **showSuccessResult()**: Displays success message with age details
- **resetForm()**: Clears form and resets validation

### Inline JavaScript (in index.html)
- Real-time age calculation as user selects date
- Live age display with visual feedback
- Real-time field validation
- Warning for users under 18
- Success message for users 18+
- Keyboard support

## 📊 Validation Flow
```
User Selects Date of Birth
    ↓
Real-time Age Calculation (Inline JS)
    ↓
Age Display Update
    ↓
Form Submit
    ↓
Comprehensive Validation (External JS)
    ↓
Age Check (Must be ≥ 18)
    ↓
Success or Error Display
```

## 🔄 Age Calculation Example
- **Date of Birth**: January 15, 2005
- **Today**: August 18, 2026
- **Calculated Age**: 21 years, 7 months, 4 days
- **Total Days Lived**: 7,900 days

## ✅ Form Rules
| Field | Requirement | Validation |
|-------|-------------|-----------|
| Name | 2-50 characters | Letters, spaces, hyphens, apostrophes |
| DoB | Past date, 1-150 years old | No future dates, 18+ check |
| Email | Valid format | user@domain.com |
| Phone | 10+ digits (optional) | Numbers, +, -, (), spaces |
| Terms | Must accept | Checkbox required |

## ⚠️ Error Messages
| Error | Message |
|-------|---------|
| No Date | "Date of Birth is required" |
| Future Date | "Date of Birth cannot be in the future" |
| Invalid Date | "Please enter a valid date" |
| Too Young | "Age cannot be more than 150 years" |
| Under 18 | "You must be 18 years or older to proceed" |
| Invalid Email | "Please enter a valid email address" |
| Invalid Name | "Name can only contain letters, spaces, hyphens, and apostrophes" |

## 🚀 How to Use
1. Open `index.html` in a web browser
2. Fill in all form fields:
   - Enter your full name
   - Select your date of birth (watch age auto-calculate)
   - Enter your email address
   - Enter phone (optional)
3. Check the "I confirm..." checkbox
4. Click "Verify & Submit"
5. See detailed verification result or error messages

## ⌨️ Keyboard Support
- **Tab**: Navigate between fields
- **Enter**: Submit form
- **Shift+Tab**: Navigate backwards
- **Date Picker**: Use arrow keys to navigate dates

## 🎯 Why Date of Birth Over Direct Age?
- **More Accurate**: Captures exact birth date
- **Tamper-Proof**: Can't just type "18"
- **Compliance**: Better for legal/regulatory requirements
- **Verification**: Can recalculate age on server
- **Historical Record**: Maintains birth date for future calculations

## 💡 Key Differences from Task 7
| Feature | Task 7 | Task 8 |
|---------|--------|--------|
| Age Input | Direct (18) | Date Picker |
| Calculation | User inputs age | System calculates |
| Accuracy | User-dependent | Precise age breakdown |
| Validation | Basic age check | Date validation + age calc |
| Display | Simple age value | Years, months, days, total days |
| Tamper Risk | Higher | Lower |

## 🔒 Security Notes
- This is client-side validation for UX purposes
- Server-side validation is required for production
- DoB should be verified against government-issued ID in production
- HTTPS should be used for sensitive data

## 👤 Author
- **Name**: Satwika-Valluri
- **Email**: meharsatwika985@gmail.com
- **Course**: Class Task 8

## 📝 License
Free to use for educational purposes.

---
**Created**: 2026-08-18 | **Version**: 1.0.0 | **Task**: Class Task 8 - Age Calculator Form with DoB
