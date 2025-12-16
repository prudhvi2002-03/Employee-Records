# Employee Records Management System

A simple web-based application to manage employee records with CRUD operations and filtering capabilities.

## Features

- **Add/Edit Employees**: Create and update employee information
- **Delete Employees**: Remove employee records
- **Filter Employees**: 
  - Filter by employment status (Active/Inactive)
  - Filter by designation
  - Search by keywords
- **Local Storage**: All employee data is stored in the browser's local storage
- **Employee Status**: Automatically determines if an employee is active based on exit date

## Fields

Each employee record contains:
- Employee ID (auto-generated)
- Name
- Designation
- Salary
- Date of Joining
- Date of Exit (optional)
- Status (Active/Inactive - calculated)

## How to Use

1. Open `index.html` in your web browser
2. Fill in the employee details in the form
3. Click "Save" to add or update an employee
4. Use the filters to view specific employees
5. Click "Edit" to modify an employee record
6. Click "Delete" to remove an employee record

## Technology Stack

- **HTML5**: Markup structure
- **CSS3**: Styling and layout
- **JavaScript (ES6)**: Dynamic functionality and local storage management

## Local Storage

Employee records are automatically saved to the browser's local storage, so data persists even after closing the browser.

## Browser Compatibility

Works on all modern browsers that support:
- HTML5
- CSS3
- JavaScript ES6
- Local Storage API

## Installation

No installation required. Simply download the files and open `index.html` in your web browser.

## License

Open source - feel free to use and modify for your needs.
