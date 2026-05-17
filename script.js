/* ============================================
   STUDENT MANAGEMENT SYSTEM - JAVASCRIPT
   ============================================ */

// LocalStorage Key
const STORAGE_KEY = 'students_data';

// ==================== DATA MANAGEMENT ====================

// Initialize sample data if not exists
function initializeSampleData() {
    const existingData = localStorage.getItem(STORAGE_KEY);
    if (!existingData) {
        const sampleData = [
            { id: 'STU001', name: 'Alice Johnson', age: 20, course: 'Computer Science', dateAdded: new Date().toISOString() },
            { id: 'STU002', name: 'Bob Smith', age: 21, course: 'Information Technology', dateAdded: new Date().toISOString() },
            { id: 'STU003', name: 'Carol Davis', age: 19, course: 'Data Science', dateAdded: new Date().toISOString() },
            { id: 'STU004', name: 'David Wilson', age: 22, course: 'Web Development', dateAdded: new Date().toISOString() },
            { id: 'STU005', name: 'Emma Brown', age: 20, course: 'Business Administration', dateAdded: new Date().toISOString() }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    }
}

// Load all students
function getStudents() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Save all students
function saveStudents(students) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Add new student
function addStudent(student) {
    const students = getStudents();
    const exists = students.some(s => s.id === student.id);
    
    if (exists) {
        return { success: false, message: `Student ID '${student.id}' already exists!` };
    }
    
    student.dateAdded = new Date().toISOString();
    students.push(student);
    saveStudents(students);
    return { success: true, message: 'Student added successfully!' };
}

// Get student by ID
function getStudentById(id) {
    const students = getStudents();
    return students.find(s => s.id === id);
}

// Update student
function updateStudent(id, updatedData) {
    const students = getStudents();
    const index = students.findIndex(s => s.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Student not found!' };
    }
    
    students[index] = { ...students[index], ...updatedData };
    saveStudents(students);
    return { success: true, message: 'Student updated successfully!' };
}

// Delete student
function deleteStudent(id) {
    const students = getStudents();
    const index = students.findIndex(s => s.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Student not found!' };
    }
    
    students.splice(index, 1);
    saveStudents(students);
    return { success: true, message: 'Student deleted successfully!' };
}

// ==================== UI UPDATES ====================

// Update total students count
function updateStudentCount() {
    const students = getStudents();
    document.getElementById('totalCount').textContent = students.length;
}

// Show specific view
function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show selected view
    document.getElementById(viewName).classList.add('active');
    
    // Update menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-view="${viewName}"]`).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Refresh data if needed
    if (viewName === 'dashboard') {
        updateDashboard();
    } else if (viewName === 'view') {
        displayAllStudents();
    }
}

// ==================== DASHBOARD ====================

function updateDashboard() {
    const students = getStudents();
    
    // Total students
    document.getElementById('dashTotalStudents').textContent = students.length;
    
    // Total courses
    const courses = new Set(students.map(s => s.course));
    document.getElementById('dashTotalCourses').textContent = courses.size;
    
    // Average age
    if (students.length > 0) {
        const avgAge = Math.round(students.reduce((sum, s) => sum + s.age, 0) / students.length);
        document.getElementById('dashAvgAge').textContent = avgAge;
    } else {
        document.getElementById('dashAvgAge').textContent = 0;
    }
    
    // Recently added (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentCount = students.filter(s => new Date(s.dateAdded) > sevenDaysAgo).length;
    document.getElementById('dashRecentCount').textContent = recentCount;
    
    // Age stats
    if (students.length > 0) {
        const ages = students.map(s => s.age);
        const oldest = Math.max(...ages);
        const youngest = Math.min(...ages);
        document.getElementById('oldestAge').textContent = `${oldest} years`;
        document.getElementById('youngestAge').textContent = `${youngest} years`;
    }
    
    // Recent students
    displayRecentStudents();
}

function displayRecentStudents() {
    const students = getStudents();
    const sorted = students.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    const recent = sorted.slice(0, 5);
    
    const container = document.getElementById('recentStudentsContainer');
    
    if (recent.length === 0) {
        container.innerHTML = '<p class="no-data">No students added yet</p>';
        return;
    }
    
    container.innerHTML = recent.map(student => `
        <div class="recent-student-item">
            <div class="student-info">
                <div class="student-name">${student.name}</div>
                <div class="student-meta">${student.id} • ${student.course} • Age: ${student.age}</div>
            </div>
            <span class="student-badge">Added</span>
        </div>
    `).join('');
}

// ==================== ADD STUDENT ====================

document.getElementById('addStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const id = document.getElementById('studentId').value.trim();
    const name = document.getElementById('studentName').value.trim();
    const age = parseInt(document.getElementById('studentAge').value);
    const course = document.getElementById('studentCourse').value.trim();
    
    // Clear previous errors
    clearErrors(['idError', 'nameError', 'ageError', 'courseError']);
    
    // Validate
    let hasError = false;
    
    if (!id) {
        showError('idError', 'Student ID cannot be empty');
        hasError = true;
    }
    
    if (!name) {
        showError('nameError', 'Student name cannot be empty');
        hasError = true;
    }
    
    if (isNaN(age) || age < 5 || age > 100) {
        showError('ageError', 'Age must be between 5 and 100');
        hasError = true;
    }
    
    if (!course) {
        showError('courseError', 'Course cannot be empty');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Add student
    const result = addStudent({ id, name, age, course });
    
    if (result.success) {
        // Reset form
        this.reset();
        
        // Show success message
        const successDiv = document.getElementById('addSuccessMessage');
        successDiv.style.display = 'block';
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
        
        // Update count
        updateStudentCount();
    } else {
        showError('idError', result.message);
    }
});

// ==================== VIEW ALL STUDENTS ====================

function displayAllStudents(students = null) {
    const data = students || getStudents();
    const tbody = document.getElementById('studentsTableBody');
    
    if (data.length === 0) {
        tbody.innerHTML = '<tr class="no-data-row"><td colspan="5">No students found</td></tr>';
        return;
    }
    
    tbody.innerHTML = data.map(student => `
        <tr>
            <td>${escapeHtml(student.id)}</td>
            <td>${escapeHtml(student.name)}</td>
            <td>${student.age}</td>
            <td>${escapeHtml(student.course)}</td>
            <td>${formatDate(student.dateAdded)}</td>
        </tr>
    `).join('');
}

// Filter and sort functionality
document.getElementById('filterInput').addEventListener('input', function() {
    const filterText = this.value.toLowerCase();
    const students = getStudents();
    
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(filterText) || 
        s.course.toLowerCase().includes(filterText) ||
        s.id.toLowerCase().includes(filterText)
    );
    
    displayAllStudents(filtered);
});

document.getElementById('sortSelect').addEventListener('change', function() {
    const sortBy = this.value;
    const students = getStudents();
    
    let sorted = [...students];
    
    switch(sortBy) {
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'id':
            sorted.sort((a, b) => a.id.localeCompare(b.id));
            break;
        case 'age':
            sorted.sort((a, b) => a.age - b.age);
            break;
        case 'course':
            sorted.sort((a, b) => a.course.localeCompare(b.course));
            break;
    }
    
    displayAllStudents(sorted);
});

// ==================== SEARCH STUDENT ====================

document.getElementById('searchBtn').addEventListener('click', function() {
    const searchId = document.getElementById('searchId').value.trim();
    const errorDiv = document.getElementById('searchError');
    const resultDiv = document.getElementById('searchResult');
    
    errorDiv.textContent = '';
    resultDiv.style.display = 'none';
    
    if (!searchId) {
        errorDiv.textContent = 'Please enter a Student ID';
        return;
    }
    
    const student = getStudentById(searchId);
    
    if (!student) {
        errorDiv.textContent = 'Student not found!';
        return;
    }
    
    // Display result
    document.getElementById('resultId').textContent = student.id;
    document.getElementById('resultName').textContent = student.name;
    document.getElementById('resultAge').textContent = student.age;
    document.getElementById('resultCourse').textContent = student.course;
    document.getElementById('resultDate').textContent = formatDate(student.dateAdded);
    
    resultDiv.classList.add('show');
    resultDiv.style.display = 'block';
});

document.getElementById('searchId').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});

// ==================== UPDATE STUDENT ====================

document.getElementById('updateSearchBtn').addEventListener('click', function() {
    const searchId = document.getElementById('updateSearchId').value.trim();
    const errorDiv = document.getElementById('updateSearchError');
    const form = document.getElementById('updateStudentForm');
    
    errorDiv.textContent = '';
    form.style.display = 'none';
    
    if (!searchId) {
        errorDiv.textContent = 'Please enter a Student ID';
        return;
    }
    
    const student = getStudentById(searchId);
    
    if (!student) {
        errorDiv.textContent = 'Student not found!';
        return;
    }
    
    // Populate form
    document.getElementById('updateStudentId').value = student.id;
    document.getElementById('updateStudentName').value = student.name;
    document.getElementById('updateStudentAge').value = student.age;
    document.getElementById('updateStudentCourse').value = student.course;
    
    form.style.display = 'block';
});

document.getElementById('updateSearchId').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('updateSearchBtn').click();
    }
});

document.getElementById('updateStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('updateStudentId').value;
    const name = document.getElementById('updateStudentName').value.trim();
    const age = parseInt(document.getElementById('updateStudentAge').value);
    const course = document.getElementById('updateStudentCourse').value.trim();
    
    // Clear previous errors
    clearErrors(['updateNameError', 'updateAgeError', 'updateCourseError']);
    
    // Validate
    let hasError = false;
    
    if (!name) {
        showError('updateNameError', 'Student name cannot be empty');
        hasError = true;
    }
    
    if (isNaN(age) || age < 5 || age > 100) {
        showError('updateAgeError', 'Age must be between 5 and 100');
        hasError = true;
    }
    
    if (!course) {
        showError('updateCourseError', 'Course cannot be empty');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Update student
    const result = updateStudent(id, { name, age, course });
    
    if (result.success) {
        // Show success message
        const successDiv = document.getElementById('updateSuccessMessage');
        successDiv.style.display = 'block';
        
        // Reset form
        this.reset();
        this.style.display = 'none';
        
        // Clear search
        document.getElementById('updateSearchId').value = '';
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
        
        // Update count
        updateStudentCount();
    }
});

document.getElementById('cancelUpdateBtn').addEventListener('click', function() {
    document.getElementById('updateStudentForm').style.display = 'none';
    document.getElementById('updateSearchId').value = '';
    document.getElementById('updateSearchError').textContent = '';
});

// ==================== DELETE STUDENT ====================

document.getElementById('deleteSearchBtn').addEventListener('click', function() {
    const searchId = document.getElementById('deleteSearchId').value.trim();
    const errorDiv = document.getElementById('deleteSearchError');
    const resultDiv = document.getElementById('deleteResult');
    
    errorDiv.textContent = '';
    resultDiv.style.display = 'none';
    
    if (!searchId) {
        errorDiv.textContent = 'Please enter a Student ID';
        return;
    }
    
    const student = getStudentById(searchId);
    
    if (!student) {
        errorDiv.textContent = 'Student not found!';
        return;
    }
    
    // Display delete confirmation
    document.getElementById('deleteResultId').textContent = student.id;
    document.getElementById('deleteResultName').textContent = student.name;
    document.getElementById('deleteResultAge').textContent = student.age;
    document.getElementById('deleteResultCourse').textContent = student.course;
    
    // Store ID for deletion
    document.getElementById('confirmDeleteBtn').dataset.studentId = student.id;
    
    resultDiv.classList.add('show');
    resultDiv.style.display = 'block';
});

document.getElementById('deleteSearchId').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('deleteSearchBtn').click();
    }
});

document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
    const studentId = this.dataset.studentId;
    
    const result = deleteStudent(studentId);
    
    if (result.success) {
        // Hide confirmation
        document.getElementById('deleteResult').style.display = 'none';
        
        // Show success message
        const successDiv = document.getElementById('deleteSuccessMessage');
        successDiv.style.display = 'block';
        
        // Clear search
        document.getElementById('deleteSearchId').value = '';
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
        
        // Update count
        updateStudentCount();
    }
});

document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
    document.getElementById('deleteResult').style.display = 'none';
    document.getElementById('deleteSearchId').value = '';
    document.getElementById('deleteSearchError').textContent = '';
});

// ==================== UTILITY FUNCTIONS ====================

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
    }
}

function clearErrors(elementIds) {
    elementIds.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
        }
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ==================== MENU NAVIGATION ====================

document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', function() {
        const viewName = this.dataset.view;
        showView(viewName);
    });
});

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize sample data
    initializeSampleData();
    
    // Update student count
    updateStudentCount();
    
    // Show dashboard
    showView('dashboard');
    
    // Set up keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + 1-6 for menu navigation
        if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '6') {
            e.preventDefault();
            const views = ['dashboard', 'add', 'view', 'search', 'update', 'delete'];
            const index = parseInt(e.key) - 1;
            if (index < views.length) {
                showView(views[index]);
            }
        }
    });
});

// Auto-update count when page becomes visible
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        updateStudentCount();
    }
});
