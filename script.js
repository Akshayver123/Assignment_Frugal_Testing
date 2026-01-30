// Location data for country/state/city dropdowns
const locationData = {
    us: {
        name: "United States",
        states: {
            ca: {
                name: "California",
                cities: ["Los Angeles", "San Francisco", "San Diego", "Sacramento", "San Jose"]
            },
            ny: {
                name: "New York",
                cities: ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse"]
            },
            tx: {
                name: "Texas",
                cities: ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth"]
            },
            fl: {
                name: "Florida",
                cities: ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale"]
            }
        }
    },
    ca: {
        name: "Canada",
        states: {
            on: {
                name: "Ontario",
                cities: ["Toronto", "Ottawa", "Hamilton", "London", "Windsor"]
            },
            qc: {
                name: "Quebec",
                cities: ["Montreal", "Quebec City", "Laval", "Gatineau", "Longueuil"]
            },
            bc: {
                name: "British Columbia",
                cities: ["Vancouver", "Victoria", "Surrey", "Burnaby", "Richmond"]
            }
        }
    },
    uk: {
        name: "United Kingdom",
        states: {
            eng: {
                name: "England",
                cities: ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"]
            },
            sco: {
                name: "Scotland",
                cities: ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness"]
            },
            wal: {
                name: "Wales",
                cities: ["Cardiff", "Swansea", "Newport", "Wrexham", "Bangor"]
            }
        }
    },
    au: {
        name: "Australia",
        states: {
            nsw: {
                name: "New South Wales",
                cities: ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Maitland"]
            },
            vic: {
                name: "Victoria",
                cities: ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton"]
            },
            qld: {
                name: "Queensland",
                cities: ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns"]
            }
        }
    },
    in: {
        name: "India",
        states: {
            mh: {
                name: "Maharashtra",
                cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"]
            },
            dl: {
                name: "Delhi",
                cities: ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"]
            },
            ka: {
                name: "Karnataka",
                cities: ["Bangalore", "Mysore", "Hubli", "Mangalore", "Belgaum"]
            }
        }
    }
};

// Disposable email domains to block
const disposableEmailDomains = [
    'tempmail.com', '10minutemail.com', 'guerrillamail.com', 'mailinator.com',
    'yopmail.com', 'throwaway.email', 'temp-mail.org', 'fakeemail.com',
    'tempmail.org', '10minutemail.org', 'maildrop.cc', 'ephemail.net'
];

// Form validation class
class FormValidator {
    constructor() {
        this.form = document.getElementById('registrationForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.formMessage = document.getElementById('form-message');
        
        this.initializeEventListeners();
        this.initializeLocationDropdowns();
    }

    initializeEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Reset button
        this.resetBtn.addEventListener('click', () => this.resetForm());
        
        // Real-time validation
        const requiredFields = this.form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => {
                this.validateField(field);
                this.checkFormValidity();
            });
        });

        // Password strength meter
        const password = document.getElementById('password');
        password.addEventListener('input', () => this.updatePasswordStrength());

        // Confirm password validation
        const confirmPassword = document.getElementById('confirmPassword');
        confirmPassword.addEventListener('input', () => this.validatePasswordMatch());

        // Gender checkbox validation
        const genderCheckboxes = document.querySelectorAll('input[name="gender"]');
        genderCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.validateGender();
                this.checkFormValidity();
            });
        });
    }

    initializeLocationDropdowns() {
        const countrySelect = document.getElementById('country');
        const stateSelect = document.getElementById('state');
        const citySelect = document.getElementById('city');

        countrySelect.addEventListener('change', () => this.updateStates());
        stateSelect.addEventListener('change', () => this.updateCities());
    }

    updateStates() {
        const countrySelect = document.getElementById('country');
        const stateSelect = document.getElementById('state');
        const citySelect = document.getElementById('city');
        
        const selectedCountry = countrySelect.value;
        
        // Clear state and city dropdowns
        stateSelect.innerHTML = '<option value="">Select State</option>';
        citySelect.innerHTML = '<option value="">Select City</option>';
        citySelect.disabled = true;
        
        if (selectedCountry && locationData[selectedCountry]) {
            stateSelect.disabled = false;
            const states = locationData[selectedCountry].states;
            
            Object.keys(states).forEach(stateCode => {
                const option = document.createElement('option');
                option.value = stateCode;
                option.textContent = states[stateCode].name;
                stateSelect.appendChild(option);
            });
        } else {
            stateSelect.disabled = true;
        }
    }

    updateCities() {
        const countrySelect = document.getElementById('country');
        const stateSelect = document.getElementById('state');
        const citySelect = document.getElementById('city');
        
        const selectedCountry = countrySelect.value;
        const selectedState = stateSelect.value;
        
        // Clear city dropdown
        citySelect.innerHTML = '<option value="">Select City</option>';
        
        if (selectedCountry && selectedState && locationData[selectedCountry]) {
            citySelect.disabled = false;
            const cities = locationData[selectedCountry].states[selectedState].cities;
            
            cities.forEach(city => {
                const option = document.createElement('option');
                option.value = city.toLowerCase().replace(/\s+/g, '-');
                option.textContent = city;
                citySelect.appendChild(option);
            });
        } else {
            citySelect.disabled = true;
        }
    }

    validateField(field) {
        const fieldName = field.name;
        const value = field.value.trim();
        const errorElement = field.parentElement.querySelector('.error-message');
        
        let isValid = true;
        let errorMessage = '';

        // Remove previous validation classes
        field.classList.remove('error', 'valid');

        switch (fieldName) {
            case 'firstName':
            case 'lastName':
                if (!value) {
                    isValid = false;
                    errorMessage = `${fieldName === 'firstName' ? 'First' : 'Last'} name is required`;
                } else if (value.length < 2) {
                    isValid = false;
                    errorMessage = `${fieldName === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters`;
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    isValid = false;
                    errorMessage = `${fieldName === 'firstName' ? 'First' : 'Last'} name should only contain letters`;
                }
                break;

            case 'email':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Email is required';
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address';
                } else if (this.isDisposableEmail(value)) {
                    isValid = false;
                    errorMessage = 'Disposable email addresses are not allowed';
                }
                break;

            case 'phone':
                if (!value) {
                    isValid = false;
                    errorMessage = 'Phone number is required';
                } else if (!/^\+?[\d\s\-\(\)]+$/.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid phone number';
                } else if (value.replace(/\D/g, '').length < 10) {
                    isValid = false;
                    errorMessage = 'Phone number must be at least 10 digits';
                }
                break;

            case 'age':
                if (value && (value < 1 || value > 120)) {
                    isValid = false;
                    errorMessage = 'Age must be between 1 and 120';
                }
                break;

            case 'password':
                if (value) {
                    const strength = this.calculatePasswordStrength(value);
                    if (strength.score < 2) {
                        isValid = false;
                        errorMessage = 'Password is too weak';
                    }
                }
                break;

            case 'confirmPassword':
                const password = document.getElementById('password').value;
                if (value && value !== password) {
                    isValid = false;
                    errorMessage = 'Passwords do not match';
                }
                break;

            case 'terms':
                if (!field.checked) {
                    isValid = false;
                    errorMessage = 'You must agree to the Terms & Conditions';
                }
                break;
        }

        // Update field styling and error message
        if (!isValid) {
            field.classList.add('error');
            errorElement.textContent = errorMessage;
        } else if (value) {
            field.classList.add('valid');
            errorElement.textContent = '';
        } else {
            errorElement.textContent = '';
        }

        return isValid;
    }

    validateGender() {
        const genderCheckboxes = document.querySelectorAll('input[name="gender"]:checked');
        const errorElement = document.querySelector('input[name="gender"]').closest('.form-group').querySelector('.error-message');
        
        if (genderCheckboxes.length === 0) {
            errorElement.textContent = 'Please select a gender';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }

    isDisposableEmail(email) {
        const domain = email.split('@')[1].toLowerCase();
        return disposableEmailDomains.some(disposable => domain.includes(disposable));
    }

    calculatePasswordStrength(password) {
        let score = 0;
        const feedback = [];

        // Length check
        if (password.length >= 8) score++;
        else feedback.push('At least 8 characters');

        // Complexity checks
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;

        return { score, feedback };
    }

    updatePasswordStrength() {
        const password = document.getElementById('password');
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (!password.value) {
            strengthBar.className = 'strength-bar';
            strengthText.textContent = '';
            strengthText.className = 'strength-text';
            return;
        }

        const strength = this.calculatePasswordStrength(password.value);
        
        strengthBar.className = 'strength-bar';
        strengthText.className = 'strength-text';

        if (strength.score <= 2) {
            strengthBar.classList.add('weak');
            strengthText.classList.add('weak');
            strengthText.textContent = 'Weak';
        } else if (strength.score <= 3) {
            strengthBar.classList.add('medium');
            strengthText.classList.add('medium');
            strengthText.textContent = 'Medium';
        } else {
            strengthBar.classList.add('strong');
            strengthText.classList.add('strong');
            strengthText.textContent = 'Strong';
        }
    }

    validatePasswordMatch() {
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const errorElement = confirmPassword.parentElement.querySelector('.error-message');
        
        if (confirmPassword.value && confirmPassword.value !== password.value) {
            confirmPassword.classList.add('error');
            confirmPassword.classList.remove('valid');
            errorElement.textContent = 'Passwords do not match';
            return false;
        } else if (confirmPassword.value && confirmPassword.value === password.value) {
            confirmPassword.classList.add('valid');
            confirmPassword.classList.remove('error');
            errorElement.textContent = '';
            return true;
        } else {
            confirmPassword.classList.remove('error', 'valid');
            errorElement.textContent = '';
            return false;
        }
    }

    checkFormValidity() {
        const requiredFields = this.form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (field.type === 'checkbox') {
                if (field.name === 'gender') {
                    if (!this.validateGender()) isValid = false;
                } else if (!field.checked) {
                    isValid = false;
                }
            } else if (!field.value.trim() || field.classList.contains('error')) {
                isValid = false;
            }
        });

        // Additional checks
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        if (password.value && !confirmPassword.value) {
            isValid = false;
        }

        this.submitBtn.disabled = !isValid;
        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        const requiredFields = this.form.querySelectorAll('[required]');
        let isFormValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        if (!this.validateGender()) {
            isFormValid = false;
        }

        if (!isFormValid) {
            this.showMessage('Please correct the errors in the form', 'error');
            return;
        }

        // Form is valid, show success message
        this.showMessage('Registration Successful! Your profile has been submitted successfully.', 'success');
        
        // Reset form after delay
        setTimeout(() => {
            this.resetForm();
        }, 3000);
    }

    showMessage(message, type) {
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
        
        // Scroll to top to show message
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Auto-hide success messages
        if (type === 'success') {
            setTimeout(() => {
                this.formMessage.textContent = '';
                this.formMessage.className = 'form-message';
            }, 5000);
        }
    }

    resetForm() {
        this.form.reset();
        
        // Clear all validation states
        const fields = this.form.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            field.classList.remove('error', 'valid');
        });

        // Clear error messages
        const errorMessages = this.form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.textContent = '';
        });

        // Reset password strength meter
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        strengthBar.className = 'strength-bar';
        strengthText.textContent = '';
        strengthText.className = 'strength-text';

        // Reset location dropdowns
        const stateSelect = document.getElementById('state');
        const citySelect = document.getElementById('city');
        stateSelect.disabled = true;
        citySelect.disabled = true;
        stateSelect.innerHTML = '<option value="">Select State</option>';
        citySelect.innerHTML = '<option value="">Select City</option>';

        // Disable submit button
        this.submitBtn.disabled = true;

        // Clear form message
        this.formMessage.textContent = '';
        this.formMessage.className = 'form-message';
    }
}

// Initialize form validator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FormValidator();
});
