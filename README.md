# Little Lemon Restaurant - Table Booking System

A modern, responsive React web application for booking tables at the Little Lemon Mediterranean restaurant. Built with React, featuring form validation, accessibility compliance, and a professional UI/UX design.

##  Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Form Validation**: Real-time validation for all input fields
- **Error Handling**: Clear, user-friendly error messages for validation failures
- **Accessibility**: Full WCAG 2.1 compliance with proper ARIA attributes
- **Professional UI**: Modern design using CSS Modules for styling
- **Booking Confirmation**: Confirmation page showing all reservation details
- **Unit Tests**: Comprehensive test suite with React Testing Library

##  Booking Form Fields

### Required Fields (*)
- **First Name** - Guest's first name
- **Last Name** - Guest's last name
- **Email** - Valid email address for confirmation
- **Phone** - 10-digit phone number
- **Date** - Reservation date (must be future date)
- **Time** - Reservation time in 24-hour format
- **Number of Guests** - Select 1-10 guests

### Optional Fields
- **Occasion** - Special occasion (Birthday, Anniversary, Business Meeting, Casual Dinner)
- **Special Requests** - Dietary restrictions or special preferences

##  Form Validation Rules

| Field | Rule |
|-------|------|
| First Name | Required, non-empty |
| Last Name | Required, non-empty |
| Email | Required, valid email format |
| Phone | Required, minimum 10 digits |
| Date | Required, must be future date |
| Time | Required, valid time format |
| Guests | Required, 1-10 guests |
| Occasion | Optional |
| Special Requests | Optional |

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/little-lemon-booking.git
cd little-lemon-booking
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

##  Running Tests

Execute the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

Generate coverage report:

```bash
npm test -- --coverage
```

## Project Structure
little-lemon-booking/
├── public/
│ └── index.html
├── src/
│ ├── components/
│ │ ├── Header.js
│ │ ├── Header.module.css
│ │ ├── BookingForm.js
│ │ ├── BookingForm.module.css
│ │ ├── BookingForm.test.js
│ │ ├── BookingConfirmation.js
│ │ └── BookingConfirmation.module.css
│ ├── App.js
│ ├── App.css
│ └── index.js
├── package.json
├── README.md
└── .gitignore

##  Design Features

- **Color Scheme**: Professional green palette (#495E57)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins for visual balance
- **Feedback**: Visual feedback on form interactions
- **Animation**: Smooth transitions and animations for user engagement

##  Accessibility Features

- Proper semantic HTML structure
- ARIA labels and descriptions for form fields
- Error announcements with aria-describedby
- Keyboard navigation support
- Color contrast compliant with WCAG 2.1 AA standards
- Responsive design for various screen sizes

## User Flow

1. User navigates to the booking page
2. User fills in the reservation details
3. Form validates input in real-time
4. User submits the form
5. Confirmation page displays reservation summary
6. User can make another reservation or navigate back

##  Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

##  Component Architecture

### App Component
- Main component managing state
- Handles form submission and confirmation display
- Routes between booking form and confirmation

### Header Component
- Navigation bar with branding
- Links to different sections (Home, About, Menu, Booking)
- Responsive navigation

### BookingForm Component
- Form with all input fields
- Real-time validation
- Error state management
- Accessibility features

### BookingConfirmation Component
- Displays booking details
- Formatted date and time display
- Option to make another reservation

##  Technologies Used

- **React** - UI library
- **CSS Modules** - Component-scoped styling
- **Jest** - Testing framework
- **React Testing Library** - Component testing utilities

## Testing

The project includes comprehensive unit tests covering:
- Form rendering
- Field validation
- Error handling
- Form submission
- Accessibility attributes
- Error clearing on input change

All tests use React Testing Library best practices and focus on user interactions rather than implementation details.

##  License

This project is created as a capstone project for Meta Front-End Developer Professional Certificate.

## Author

Created by: Tanisha Majumder

## Contributing

This is a capstone project. Feel free to fork and modify for your own learning purposes.

##  Support

For issues or questions, please refer to the course materials or create an issue in the repository.

---

**Version**: 1.0.0  
**Last Updated**: 2024