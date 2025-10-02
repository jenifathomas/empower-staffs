# Empower Staffs - Employee Management System

A React-based Employee Management System with role-based access control.

## Features

- Admin login with predefined credentials
- Admin can create employees with auto-generated passwords
- Separate login pages for Admin, Employee, Team Leader, and HR
- Role-based dashboards
- Modern and clean UI with validation and error display
- Data persistence using localStorage

## Tech Stack

- React (functional components with hooks)
- React Router for navigation
- Vite for build tool
- CSS for styling

## Installation

1. Clone the repository
2. Navigate to the project directory: `cd empower-staffs`
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`

## Usage

- Admin Login: Username: 123456, Password: thomas1848
- Admin can create new employees by selecting role and entering name
- Employees use their Employee ID as username and the auto-generated password
- Each role has a dedicated login page and dashboard

## Project Structure

- `src/components/` - React components organized by role
- `src/pages/` - Page components
- `src/utils/` - Utility functions for authentication and password generation
- `src/assets/styles/` - CSS files for styling

## Roles

- **Admin**: Can create employees and view all employee data
- **Employee**: Basic dashboard with personal info
- **Team Leader**: Dashboard for team management (basic implementation)
- **HR**: Dashboard for HR functions (basic implementation)
