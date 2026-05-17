# Quick Start Guide - Student Management System

## Getting Started in 3 Steps

### Step 1: Open Terminal/Command Prompt
Navigate to the folder where `student_management.py` is located.

```bash
cd path/to/your/folder
```

### Step 2: Run the Program
```bash
python student_management.py
```

### Step 3: Start Using!
Follow the on-screen menu to manage students.

---

## Common Tasks

### ✏️ Add a New Student

1. Select **Option 1** from the menu
2. Enter Student ID (e.g., `STU001`)
3. Enter Student Name (e.g., `John Doe`)
4. Enter Age (e.g., `20`)
5. Enter Course (e.g., `Computer Science`)
6. The student is automatically saved!

**Sample Input:**
```
Enter Student ID: STU006
Enter Student Name: Frank Miller
Enter Student Age: 23
Enter Course Name: Artificial Intelligence
```

---

### 👁️ View All Students

1. Select **Option 2** from the menu
2. All students are displayed in a table format
3. You'll see the total count at the bottom

**What You'll See:**
```
ID         Name                 Age      Course
STU001     Alice Johnson        20       Computer Science
STU002     Bob Smith            21       Information Technology
```

---

### 🔍 Search for a Student

1. Select **Option 3** from the menu
2. Enter the Student ID to search
3. Student details are displayed

**Example:**
```
Enter Student ID to search: STU001
ID:         STU001
Name:       Alice Johnson
Age:        20
Course:     Computer Science
Date Added: 2026-05-17 09:00:00
```

---

### ✏️ Update a Student

1. Select **Option 4** from the menu
2. Enter the Student ID to search
3. Choose what to update:
   - Option 1: Name
   - Option 2: Age
   - Option 3: Course
   - Option 4: Cancel
4. Enter the new value
5. Changes are automatically saved!

**Example:**
```
Enter Student ID to search: STU001
What would you like to update?
1. Name
2. Age
3. Course
4. Cancel
Enter your choice (1-4): 2
Enter new age: 21
✓ Age updated successfully!
```

---

### 🗑️ Delete a Student

1. Select **Option 5** from the menu
2. Enter the Student ID to delete
3. Confirm deletion when asked
4. Record is removed permanently

**Example:**
```
Enter Student ID to search: STU001
Are you sure you want to delete 'Alice Johnson'? (yes/no): yes
✓ Student 'Alice Johnson' deleted successfully!
```

---

### 🚪 Exit the Program

1. Select **Option 6** from the menu
2. Program closes safely
3. All data is already saved

---

## Tips & Tricks

💡 **Tip 1: Unique Student IDs**
- Always use unique Student IDs (no duplicates allowed)
- Suggestion: Use format like STU001, STU002, etc.

💡 **Tip 2: Data Persistence**
- All changes are automatically saved to `students.json`
- Your data remains even after closing the program
- You can safely close and reopen anytime

💡 **Tip 3: Easy Navigation**
- If you make a mistake, you can update or delete the record
- Use search to find a student before updating/deleting

💡 **Tip 4: Error Messages**
- Read error messages carefully
- They tell you exactly what went wrong
- Example: "Error: Student ID 'STU001' already exists!"

💡 **Tip 5: View Data Directly**
- You can open `students.json` with any text editor
- The format is readable JSON (pretty-printed)
- Don't break the JSON format if editing manually

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+C` | Exit program (emergency stop) |
| `Enter` | Confirm input |

---

## Input Validation Rules

✅ **Student ID**
- Must be unique (cannot duplicate)
- Cannot be empty

✅ **Name**
- Cannot be empty
- Can contain spaces and special characters

✅ **Age**
- Must be a number
- Must be between 5 and 100

✅ **Course**
- Cannot be empty
- Can contain spaces

---

## Sample Student Data

The program comes with 5 sample students:

| ID | Name | Age | Course |
|---|---|---|---|
| STU001 | Alice Johnson | 20 | Computer Science |
| STU002 | Bob Smith | 21 | Information Technology |
| STU003 | Carol Davis | 19 | Data Science |
| STU004 | David Wilson | 22 | Web Development |
| STU005 | Emma Brown | 20 | Business Administration |

You can delete these and add your own, or keep them for reference!

---

## Troubleshooting

**Problem: "Python is not recognized"**
- Solution: Make sure Python is installed and added to PATH
- Test: Run `python --version` in terminal

**Problem: "No such file or directory"**
- Solution: Make sure you're in the correct folder
- Test: Run `dir` (Windows) or `ls` (Mac/Linux) to see files

**Problem: "Permission denied"**
- Solution: Make sure you have write permissions for the folder
- Or: Save to a different folder

**Problem: Data not saving**
- Solution: Check if `students.json` was created
- Check folder permissions

---

## Need Help?

1. Read the error message carefully
2. Check the README.md file for more details
3. Make sure all inputs are in the correct format
4. Try the sample data first to understand how it works

---

**You're all set! Happy studying! 📚**
