import json
import os
from datetime import datetime

# File name for storing student data
DATA_FILE = "students.json"

# ==================== FILE OPERATIONS ====================

def load_students():
    """
    Load student data from JSON file.
    Returns a list of students, or empty list if file doesn't exist.
    """
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, 'r') as file:
                students = json.load(file)
                return students
        except json.JSONDecodeError:
            print("Error: Data file is corrupted. Starting with empty records.")
            return []
    return []


def save_students(students):
    """
    Save student data to JSON file.
    This ensures data persists even after the program closes.
    """
    try:
        with open(DATA_FILE, 'w') as file:
            json.dump(students, file, indent=4)
        return True
    except IOError:
        print("Error: Could not save data to file.")
        return False


# ==================== CRUD OPERATIONS ====================

def add_student(students):
    """
    Add a new student to the system.
    Takes input from user and validates it.
    """
    print("\n" + "="*50)
    print("ADD NEW STUDENT")
    print("="*50)
    
    try:
        # Get Student ID
        student_id = input("Enter Student ID: ").strip()
        if not student_id:
            print("Error: Student ID cannot be empty!")
            return
        
        # Check if ID already exists
        for student in students:
            if student['id'] == student_id:
                print(f"Error: Student ID '{student_id}' already exists!")
                return
        
        # Get Name
        name = input("Enter Student Name: ").strip()
        if not name:
            print("Error: Student name cannot be empty!")
            return
        
        # Get Age
        try:
            age = int(input("Enter Student Age: "))
            if age < 5 or age > 100:
                print("Error: Age must be between 5 and 100!")
                return
        except ValueError:
            print("Error: Age must be a valid number!")
            return
        
        # Get Course
        course = input("Enter Course Name: ").strip()
        if not course:
            print("Error: Course cannot be empty!")
            return
        
        # Create new student dictionary
        new_student = {
            'id': student_id,
            'name': name,
            'age': age,
            'course': course,
            'date_added': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        
        # Add to list and save
        students.append(new_student)
        if save_students(students):
            print(f"\n✓ Student '{name}' added successfully!")
        
    except Exception as e:
        print(f"Error: {e}")


def view_all_students(students):
    """
    Display all student records in a formatted table.
    """
    print("\n" + "="*80)
    print("ALL STUDENT RECORDS")
    print("="*80)
    
    if not students:
        print("No student records found!")
        return
    
    # Print header
    print(f"{'ID':<10} {'Name':<20} {'Age':<8} {'Course':<25}")
    print("-"*80)
    
    # Print each student
    for student in students:
        print(f"{student['id']:<10} {student['name']:<20} {student['age']:<8} {student['course']:<25}")
    
    print("-"*80)
    print(f"Total Students: {len(students)}")
    print("="*80)


def search_student(students):
    """
    Search for a student by ID and display their details.
    """
    print("\n" + "="*50)
    print("SEARCH STUDENT")
    print("="*50)
    
    student_id = input("Enter Student ID to search: ").strip()
    
    for student in students:
        if student['id'] == student_id:
            print("\n" + "-"*50)
            print("STUDENT DETAILS")
            print("-"*50)
            print(f"ID:         {student['id']}")
            print(f"Name:       {student['name']}")
            print(f"Age:        {student['age']}")
            print(f"Course:     {student['course']}")
            print(f"Date Added: {student['date_added']}")
            print("-"*50)
            return student
    
    print("Error: Student not found!")
    return None


def update_student(students):
    """
    Update existing student information.
    Allows user to modify name, age, and course.
    """
    print("\n" + "="*50)
    print("UPDATE STUDENT")
    print("="*50)
    
    student = search_student(students)
    
    if student is None:
        return
    
    try:
        print("\nWhat would you like to update?")
        print("1. Name")
        print("2. Age")
        print("3. Course")
        print("4. Cancel")
        
        choice = input("Enter your choice (1-4): ").strip()
        
        if choice == '1':
            new_name = input("Enter new name: ").strip()
            if new_name:
                student['name'] = new_name
                print("✓ Name updated successfully!")
            else:
                print("Error: Name cannot be empty!")
                return
        
        elif choice == '2':
            try:
                new_age = int(input("Enter new age: "))
                if new_age < 5 or new_age > 100:
                    print("Error: Age must be between 5 and 100!")
                    return
                student['age'] = new_age
                print("✓ Age updated successfully!")
            except ValueError:
                print("Error: Age must be a valid number!")
                return
        
        elif choice == '3':
            new_course = input("Enter new course: ").strip()
            if new_course:
                student['course'] = new_course
                print("✓ Course updated successfully!")
            else:
                print("Error: Course cannot be empty!")
                return
        
        elif choice == '4':
            print("Update cancelled.")
            return
        
        else:
            print("Error: Invalid choice!")
            return
        
        # Save updated data
        if save_students(students):
            print("✓ Changes saved to file!")
    
    except Exception as e:
        print(f"Error: {e}")


def delete_student(students):
    """
    Delete a student record from the system.
    Asks for confirmation before deleting.
    """
    print("\n" + "="*50)
    print("DELETE STUDENT")
    print("="*50)
    
    student = search_student(students)
    
    if student is None:
        return
    
    # Confirmation
    confirm = input(f"\nAre you sure you want to delete '{student['name']}'? (yes/no): ").strip().lower()
    
    if confirm == 'yes':
        students.remove(student)
        if save_students(students):
            print(f"✓ Student '{student['name']}' deleted successfully!")
    else:
        print("Deletion cancelled.")


# ==================== MENU SYSTEM ====================

def display_menu():
    """
    Display the main menu options.
    """
    print("\n" + "="*50)
    print("STUDENT MANAGEMENT SYSTEM")
    print("="*50)
    print("1. Add New Student")
    print("2. View All Students")
    print("3. Search Student")
    print("4. Update Student")
    print("5. Delete Student")
    print("6. Exit")
    print("="*50)


def main():
    """
    Main function that runs the student management system.
    Displays menu and handles user input until they choose to exit.
    """
    print("\n" + "="*50)
    print("Welcome to Student Management System!")
    print("="*50)
    
    # Load existing student data
    students = load_students()
    if students:
        print(f"Loaded {len(students)} student record(s) from file.")
    
    # Main loop - runs until user chooses to exit
    while True:
        display_menu()
        
        try:
            choice = input("Enter your choice (1-6): ").strip()
            
            if choice == '1':
                add_student(students)
            
            elif choice == '2':
                view_all_students(students)
            
            elif choice == '3':
                search_student(students)
            
            elif choice == '4':
                update_student(students)
            
            elif choice == '5':
                delete_student(students)
            
            elif choice == '6':
                print("\n" + "="*50)
                print("Thank you for using Student Management System!")
                print("Goodbye!")
                print("="*50 + "\n")
                break
            
            else:
                print("Error: Invalid choice! Please enter a number between 1 and 6.")
        
        except KeyboardInterrupt:
            print("\n\nProgram interrupted by user. Exiting...")
            break
        except Exception as e:
            print(f"Error: {e}")


# ==================== PROGRAM ENTRY POINT ====================

if __name__ == "__main__":
    main()
