# 🍋 Little Lemon Restaurant - Complete Capstone Project

A modern, fully-functional restaurant website built with React, featuring **advanced table booking functionality** with state management, API integration, form validation, and comprehensive testing.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)
![React Router](https://img.shields.io/badge/React_Router-Latest-red)
![Tests](https://img.shields.io/badge/Tests-12_Passing-green)

## 🎉 Project Complete!

**All 11 Meta Front-End Developer Capstone Exercises Completed:**
- ✅ 5 Foundation Exercises (HTML, CSS, Components)
- ✅ 6 Advanced Exercises (State Management, API, Testing)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Advanced Booking System](#advanced-booking-system)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Exercises Completed](#exercises-completed)

---

## 🌟 Overview

Little Lemon is a family-owned Mediterranean restaurant website that provides customers with a complete dining experience:

### Customer Features
- 📅 **Reserve Tables Online** - Full booking system with real-time availability
- 🍽️ **Browse Weekly Specials** - Featured dishes with pricing
- ⭐ **Read Reviews** - Customer testimonials and ratings
- 📖 **Learn Our Story** - Restaurant history and background
- 🧭 **Easy Navigation** - Seamless single-page application

### Technical Features
- 🎯 **State Management** - useReducer for complex booking logic
- 🔌 **API Integration** - Dynamic time slots and form submission
- ✅ **Form Validation** - HTML5 + React validation
- 🧪 **Unit Testing** - 12 comprehensive tests
- ♿ **Accessibility** - ARIA labels and semantic HTML
- 📱 **Responsive Design** - Mobile, tablet, and desktop optimized
- 🎨 **Modern UI/UX** - Smooth animations and professional design

---

## ✨ Features

### 🎨 Design & UX
- **Modern Mediterranean Theme** - Professional color palette (#495e57, #f4ce14)
- **Fully Responsive** - Optimized for all device sizes
- **Smooth Animations** - Hover effects, transitions, and micro-interactions
- **Accessibility First** - Semantic HTML, ARIA labels, keyboard navigation
- **SEO Optimized** - Meta tags and Open Graph protocol

### 🧩 Core Components
- **Hero Section** - Call-to-action with restaurant introduction
- **Weekly Specials** - Showcase of featured dishes
- **Customer Testimonials** - Star ratings and reviews
- **About Section** - Restaurant backstory
- **Booking System** - Full reservation functionality
- **Confirmation Page** - Success message with next steps
- **Responsive Navigation** - Sticky navbar
- **Comprehensive Footer** - Links, contact, social media

---

## 🎯 Advanced Booking System

### Features
- ✅ **Dynamic Time Slots** - Available times update based on selected date
- ✅ **Real-time Validation** - Instant feedback on form validity
- ✅ **State Management** - useReducer for complex booking logic
- ✅ **API Integration** - Fetches availability and submits reservations
- ✅ **Success Confirmation** - Dedicated confirmation page
- ✅ **Accessibility** - Full keyboard navigation and screen reader support

### How It Works

1. **Select Date**
   - User picks a date (today or future)
   - System dispatches UPDATE_TIMES action
   - API fetches available times for that date
   - Time dropdown updates dynamically

2. **Fill Form**
   - Choose from available times
   - Enter number of guests (1-10)
   - Select occasion (Birthday, Anniversary, etc.)
   - Real-time validation feedback

3. **Submit Reservation**
   - Form validates all fields
   - Submit button enabled only when valid
   - Data sent to API
   - Navigate to confirmation page

4. **Confirmation**
   - Success animation
   - Confirmation message
   - Options to return home or book again

### Technical Implementation

```javascript
// State Management with useReducer
const [availableTimes, dispatch] = useReducer(
  updateTimes,
  [],
  initializeTimes
);

// API Integration
const fetchAPI = (date) => {
  // Returns array of available times
};

const submitAPI = (formData) => {
  // Submits booking, returns success boolean
};

// Form Validation
const isFormValid = date && time && guests >= 1 && guests <= 10 && occasion;
```

---

## 🔧 Tech Stack

### Core
- **React 19.2.0** - UI library with hooks
- **React Router DOM** - Client-side routing
- **Vite 7.2.4** - Build tool and dev server

### Styling
- **CSS3** - Grid, Flexbox, custom properties
- **Google Fonts** - Markazi Text, Karla

### Testing
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing
- **jsdom** - DOM simulation

### State Management
- **useReducer** - Complex state logic
- **useState** - Local component state
- **Props** - State sharing between components

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd meta-final-project

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:5173
```

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests in watch mode
npm test -- --run # Run tests once
npm run lint     # Run ESLint
```

---

## 🧪 Testing

### Test Suite
- **12 Total Tests** - All passing ✅
- **6 BookingForm Tests** - Component rendering and behavior
- **6 Main Component Tests** - State management functions

### Running Tests

```bash
# Run all tests
npm test

# Run tests once (CI mode)
npm test -- --run

# Run specific test file
npm test BookingForm.test.jsx
```

### Test Coverage

#### BookingForm Component
- ✅ Renders all form labels
- ✅ Displays available times
- ✅ Disables submit when invalid

#### Main Component Functions
- ✅ initializeTimes returns valid data
- ✅ updateTimes handles date changes
- ✅ Reducer handles unknown actions
- ✅ Time format validation

---

## 📁 Project Structure

```
meta-final-project/
├── public/
│   ├── Logo.svg
│   └── (images)
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Nav.jsx
│   │   ├── Main.jsx              # State management & routing
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Specials.jsx
│   │   ├── CustomersSay.jsx
│   │   ├── Chicago.jsx
│   │   ├── BookingForm.jsx       # Controlled form component
│   │   ├── BookingForm.test.jsx  # Form tests
│   │   └── Main.test.jsx         # State tests
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── BookingPage.jsx       # Uses BookingForm
│   │   └── ConfirmedBooking.jsx  # Success page
│   ├── App.jsx
│   ├── index.css                 # Complete design system
│   ├── main.jsx
│   └── setupTests.js             # Test configuration
├── index.html                    # With API script
├── vitest.config.js              # Test configuration
├── package.json
├── IMPLEMENTATION_SUMMARY.md     # Foundation features
├── ADVANCED_FEATURES.md          # Booking system details
├── CSS_REFERENCE.md              # Style guide
├── COMPONENT_GUIDE.md            # Component docs
├── EXERCISE_CHECKLIST.md         # All exercises
└── README.md                     # This file
```

---

## 📚 Documentation

Comprehensive documentation available:

1. **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)**
   - Foundation exercises (HTML, CSS, Components)
   - Design system overview
   - Component hierarchy

2. **[ADVANCED_FEATURES.md](./ADVANCED_FEATURES.md)**
   - Booking system implementation
   - State management details
   - API integration guide
   - Testing documentation

3. **[CSS_REFERENCE.md](./CSS_REFERENCE.md)**
   - All CSS classes
   - Custom properties
   - Usage examples

4. **[COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md)**
   - Component usage
   - Props documentation
   - Best practices

5. **[EXERCISE_CHECKLIST.md](./EXERCISE_CHECKLIST.md)**
   - All 11 exercises tracked
   - Completion status
   - Requirements checklist

---

## ✅ Exercises Completed

### Foundation Exercises (1-5) ✅

1. ✅ **Setting up the HTML document**
   - Semantic HTML structure
   - React component hierarchy
   - Logo and navigation

2. ✅ **Adding meta tags and setting up OGP**
   - SEO meta tags
   - Open Graph protocol
   - Social media optimization

3. ✅ **Setting up the CSS layout**
   - CSS Grid implementation
   - Responsive design
   - Design system with CSS variables

4. ✅ **Styling elements**
   - Typography with Google Fonts
   - Color scheme and theming
   - Hover effects and animations

5. ✅ **Setting up the app components**
   - Component-based architecture
   - React Router navigation
   - Homepage and booking page

### Advanced Exercises (6-11) ✅

6. ✅ **Defining the Bookings page**
   - BookingForm component
   - Controlled inputs
   - Form state management

7. ✅ **Adding table booking state**
   - Lifted state to Main
   - useReducer implementation
   - initializeTimes and updateTimes

8. ✅ **Connecting to the API**
   - API script integration
   - fetchAPI for available times
   - Dynamic time updates

9. ✅ **Submitting the booking**
   - submitAPI integration
   - ConfirmedBooking page
   - Navigation on success

10. ✅ **Adding unit tests**
    - Vitest configuration
    - Component tests
    - Function tests

11. ✅ **Adding form validation**
    - HTML5 validation
    - React validation
    - Disabled button states

---

## 🎨 Design System

### Color Palette
```css
--primary-green: #495e57      /* Backgrounds, headers */
--primary-yellow: #f4ce14     /* CTAs, highlights */
--secondary-peach: #ee9972    /* Accents, pricing */
--light-gray: #edefee         /* Backgrounds, cards */
--dark-gray: #333333          /* Text */
```

### Typography
- **Headings:** Markazi Text (serif)
- **Body:** Karla (sans-serif)

### Spacing Scale
- xs: 0.5rem | sm: 1rem | md: 1.5rem
- lg: 2rem | xl: 3rem | xxl: 4rem

---

## 🎯 Key Achievements

### React Mastery
- ✅ Controlled components
- ✅ useReducer for complex state
- ✅ Lifting state up
- ✅ Props drilling
- ✅ Event handling
- ✅ Form validation
- ✅ React Router navigation

### Testing Excellence
- ✅ 12 comprehensive tests
- ✅ Component testing
- ✅ Function testing
- ✅ Test-driven development

### Professional Development
- ✅ API integration
- ✅ State management patterns
- ✅ Accessibility compliance
- ✅ Responsive design
- ✅ Code organization
- ✅ Documentation

---

## 🔮 Future Enhancements

- [ ] Backend integration with real database
- [ ] User authentication system
- [ ] Email confirmation for bookings
- [ ] Admin dashboard for managing reservations
- [ ] Online ordering functionality
- [ ] Payment integration
- [ ] Customer review system
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Analytics integration

---

## 📊 Project Stats

- **Total Files:** 25+
- **Lines of Code:** 2000+
- **Components:** 11
- **Pages:** 3
- **Tests:** 12 (all passing)
- **Test Coverage:** Core functionality
- **Exercises Completed:** 11/11 (100%)

---

## 📄 License

This project is part of the Meta Front-End Developer Professional Certificate program.

---

## 👏 Acknowledgments

- **Meta** - Front-End Developer Professional Certificate
- **Coursera** - Learning platform
- **Google Fonts** - Typography (Markazi Text, Karla)
- **React Team** - Excellent framework
- **Vite Team** - Lightning-fast build tool
- **Testing Library** - Intuitive testing utilities

---

## 🎓 Skills Demonstrated

### React & JavaScript
- Component composition
- Hooks (useState, useReducer, useNavigate)
- Event handling
- Form management
- State management
- Props and prop drilling

### Testing
- Unit testing
- Component testing
- Test configuration
- Test-driven development

### Web Development
- Semantic HTML5
- CSS Grid & Flexbox
- Responsive design
- Accessibility (WCAG)
- SEO optimization
- API integration

### Professional Skills
- Documentation
- Code organization
- Best practices
- Version control ready
- Production-ready code

---

**Built with ❤️ for Little Lemon Restaurant**

**Status:** ✅ Production Ready | 🎉 All Exercises Complete

For questions or support, please open an issue in the repository.

---

### Quick Links

- 📖 [Full Documentation](./ADVANCED_FEATURES.md)
- 🎨 [CSS Reference](./CSS_REFERENCE.md)
- 🧩 [Component Guide](./COMPONENT_GUIDE.md)
- ✅ [Exercise Checklist](./EXERCISE_CHECKLIST.md)
