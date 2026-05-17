# Student Management System

A simple, beginner-friendly Python application for managing student records. Store, update, and delete student information with persistent data storage using JSON files.

## Features

✓ **Add Student** - Register new students with ID, name, age, and course  
✓ **View All Students** - Display all student records in a formatted table  
✓ **Search Student** - Find and view details of a specific student  
✓ **Update Student** - Modify student information (name, age, or course)  
✓ **Delete Student** - Remove student records with confirmation  
✓ **Persistent Storage** - All data is saved to `students.json` file  
✓ **Error Handling** - Input validation and user-friendly error messages  
✓ **Menu-Driven Interface** - Simple and intuitive navigation  

## Requirements

- Python 3.6 or higher
- No external libraries needed (uses built-in `json`, `os`, and `datetime` modules)

## Installation

1. Save the `student_management.py` file to your computer
2. Open a terminal/command prompt in the same directory

## How to Run

### On Windows:
```bash
python student_management.py
```

### On macOS/Linux:
```bash
python3 student_management.py
```

## Usage

When you run the program, you'll see a menu with 6 options:

### 1. Add New Student
- Prompts you to enter:
  - **Student ID** (unique identifier)
  - **Name** (student's full name)
  - **Age** (between 5 and 100)
  - **Course** (course name or code)
- Validates all inputs before saving
- Records are saved to `students.json` immediately

### 2. View All Students
- Displays all student records in a clean table format
- Shows: ID, Name, Age, Course
- Displays total number of students

### 3. Search Student
- Enter a Student ID to find a specific student
- Shows complete details including:
  - Student ID
  - Name
  - Age
  - Course
  - Date Added

### 4. Update Student
- Search for a student by ID
- Choose what to update: Name, Age, or Course
- New values are validated before saving

### 5. Delete Student
- Search for a student by ID
- Ask for confirmation before deletion
- Permanently removes the record

### 6. Exit
- Closes the program safely
- All data is automatically saved to `students.json`

## Data Storage

All student data is automatically saved in a `students.json` file in the same directory as the program.

**File Format Example:**
```json
[
    {
        "id": "STU001",
        "name": "John Doe",
        "age": 20,
        "course": "Computer Science",
        "date_added": "2026-05-17 10:30:45"
    },
    {
        "id": "STU002",
        "name": "Jane Smith",
        "age": 21,
        "course": "Business",
        "date_added": "2026-05-17 11:00:00"
    }
]
```

## Input Validation

The program validates all user inputs:
- **Student ID**: Must be unique (no duplicates allowed)
- **Name**: Cannot be empty
- **Age**: Must be a number between 5 and 100
- **Course**: Cannot be empty

## Error Handling

The program handles various errors gracefully:
- Invalid menu choices
- Empty or invalid input values
- Duplicate student IDs
- File corruption
- File I/O errors

## Example Usage

```
Welcome to Student Management System!
Loaded 0 student record(s) from file.

==================================================
STUDENT MANAGEMENT SYSTEM
==================================================
1. Add New Student
2. View All Students
3. Search Student
4. Update Student
5. Delete Student
6. Exit
==================================================
Enter your choice (1-6): 1

==================================================
ADD NEW STUDENT
==================================================
Enter Student ID: STU001
Enter Student Name: John Doe
Enter Student Age: 20
Enter Course Name: Computer Science

✓ Student 'John Doe' added successfully!
```

## Code Structure

The program is organized into sections:

1. **File Operations** - `load_students()`, `save_students()`
2. **CRUD Operations** - Add, View, Search, Update, Delete functions
3. **Menu System** - `display_menu()` and `main()`
4. **Entry Point** - `if __name__ == "__main__"`

Each function has clear comments explaining what it does, making it perfect for learning Python.

## Tips for Beginners

- The code uses simple functions and familiar Python concepts
- Each function has a docstring explaining what it does
- Comments are added throughout to help you understand the logic
- Error messages guide you if something goes wrong
- Try adding, updating, and deleting records to see how it works

## Troubleshooting

**Q: I can't run the program**
- A: Make sure Python 3.6+ is installed and added to PATH
- Run `python --version` to check your Python version

**Q: Data disappears after closing the program**
- A: Check if `students.json` file was created in the same directory
- The program should automatically create this file

**Q: I get an "invalid choice" error**
- A: Make sure you enter a number between 1 and 6 from the menu

**Q: Can I edit the JSON file directly?**
- A: Yes, you can edit `students.json` with any text editor, but make sure to keep the JSON format valid

## Future Enhancements

Ideas to extend this program:
- Add more student details (email, phone number)
- Export data to CSV format
- Search by name or course (not just ID)
- Sort students by name or ID
- Add password protection
- Create a graphical user interface (GUI)

## License

This project is open source and free to use for educational purposes.

---

**Happy Learning!** 📚
