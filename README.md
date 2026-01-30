# Intelligent Registration System

A modern, responsive registration form with intelligent validation and comprehensive automation testing using Playwright.

## Features

### 🎯 Core Functionality
- **Responsive Web Form**: Modern, mobile-friendly design with gradient backgrounds and smooth animations
- **Smart Validation**: Real-time client-side validation with inline error messages
- **Password Strength Meter**: Visual indicator showing Weak/Medium/Strong password strength
- **Dynamic Location Dropdowns**: Country → State → City cascading dropdowns
- **Disposable Email Protection**: Blocks common disposable email domains
- **Form State Management**: Submit button automatically enables/disables based on form validity

### 🎨 User Experience
- **Visual Feedback**: Fields highlight in green (valid) or red (invalid) in real-time
- **Success/Error Messages**: Clear, animated messages for user feedback
- **Smooth Animations**: Fade-in effects, transitions, and micro-interactions
- **Mobile Responsive**: Optimized for all screen sizes
- **Accessibility**: Semantic HTML5 structure with proper labels

### 🤖 Automation Testing
- **Playwright Framework**: Cross-browser automation testing
- **Multiple Test Scenarios**: Negative, Positive, and Logic Validation flows
- **Screenshot Capture**: Automatic screenshots for error and success states
- **Responsive Testing**: Mobile viewport testing included
- **Edge Case Coverage**: Comprehensive validation of all form features

## Project Structure

```
intelligent-registration-system/
├── index.html              # Main registration form
├── styles.css              # Modern CSS styling
├── script.js               # Form validation logic
├── package.json            # Node.js dependencies
├── playwright.config.js    # Playwright configuration
├── README.md               # This file
└── tests/
    └── registration.spec.js # Comprehensive automation tests
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd intelligent-registration-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install:playwright
   ```

## Running the Application

### Manual Testing
1. **Start the development server**
   ```bash
   npm run serve
   ```

2. **Open your browser**
   Navigate to `http://localhost:3000`

### Automated Testing

1. **Run all tests (headless)**
   ```bash
   npm test
   ```

2. **Run tests with browser UI (recommended for debugging)**
   ```bash
   npm run test:headed
   ```

3. **Run tests in debug mode**
   ```bash
   npm run test:debug
   ```

4. **Run tests with Playwright UI**
   ```bash
   npm run test:ui
   ```

## Test Scenarios

### 📋 Automation Flow A - Negative Scenario
- **Purpose**: Test form validation with missing required fields
- **Steps**:
  1. Launch web page and capture URL/Title
  2. Fill form with incomplete data (missing Last Name)
  3. Submit form
  4. Validate error messages and field highlighting
  5. Capture screenshot: `error-state.png`

### ✅ Automation Flow B - Positive Scenario
- **Purpose**: Test successful form submission
- **Steps**:
  1. Fill form with all valid data
  2. Verify password strength indicator
  3. Submit form
  4. Validate success message and form reset
  5. Capture screenshot: `success-state.png`

### 🔧 Automation Flow C - Form Logic Validation
- **Purpose**: Test dynamic form behavior and complex validations
- **Steps**:
  1. Test Country → State → City dropdown cascading
  2. Test password strength validation
  3. Test password mismatch validation
  4. Test submit button state management
  5. Test disposable email blocking
  6. Test phone number validation

### 📱 Additional Tests
- **Edge Cases**: Multiple gender selection, form reset functionality
- **Responsive Design**: Mobile viewport testing
- **Cross-browser**: Chrome, Firefox, Safari compatibility

## Form Validation Rules

### Required Fields
- First Name (letters only, min 2 characters)
- Last Name (letters only, min 2 characters)
- Email (valid format, no disposable domains)
- Phone Number (min 10 digits, valid format)
- Gender (at least one option selected)
- Terms & Conditions (must be checked)

### Optional Fields
- Age (1-120)
- Address (free text)
- Country/State/City (cascading dropdowns)
- Password (with strength validation)

### Validation Features
- **Real-time Validation**: Fields validate on input and blur
- **Visual Indicators**: Green for valid, red for invalid
- **Inline Error Messages**: Specific error text for each field
- **Submit Button State**: Automatically disabled/enabled based on form validity
- **Password Strength**: Visual meter with Weak/Medium/Strong indicators
- **Email Domain Filtering**: Blocks common disposable email services

## Technology Stack

### Frontend
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with animations
- **Vanilla JavaScript**: No framework dependencies
- **Responsive Design**: Mobile-first approach

### Testing
- **Playwright**: Cross-browser automation
- **Node.js**: Test runner and dependencies
- **Screenshots**: Visual documentation of test results

## Screenshots Generated

The automation tests generate the following screenshots:
- `error-state.png` - Form with validation errors
- `success-state.png` - Successful form submission
- `mobile-success.png` - Mobile responsive view

## Browser Support

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari/WebKit
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT License - feel free to use this project for learning and development.

## Troubleshooting

### Common Issues

1. **Playwright Installation Issues**
   ```bash
   npm run install:playwright
   ```

2. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   ```

3. **Tests Failing on Headless Mode**
   ```bash
   npm run test:headed
   ```

4. **Form Not Validating**
   - Check browser console for JavaScript errors
   - Ensure all files are in the same directory
   - Verify script.js is loaded in index.html

### Debug Tips

- Use `npm run test:debug` for step-by-step test execution
- Use `npm run test:ui` for interactive test management
- Check the Playwright HTML report for detailed test results
- Screenshots are saved in the project root directory

---

**Created by**: Frugal Testing Software Engineer  
**Version**: 1.0.0  
**Last Updated**: 2025
