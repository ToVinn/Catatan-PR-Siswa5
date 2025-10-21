// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Load homeworks from localStorage if available
    const savedHomeworks = localStorage.getItem('homeworks');
    if (savedHomeworks) {
        homeworks = JSON.parse(savedHomeworks);
    }
    
    // Check if user is logged in
    const savedLoginStatus = localStorage.getItem('isLoggedIn');
    if (savedLoginStatus !== 'true') {
        window.location.href = '../login.html';
        return;
    }
    
    // Display user name
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const userNameElements = document.querySelectorAll('#user-name');
        userNameElements.forEach(element => {
            element.textContent = currentUser.name;
        });
    }
    
    // Display homeworks
    displayAdminHomeworks();
    
    // Display users if on user management page
    if (window.location.pathname.includes('user-management.html')) {
        displayUsers();
    }
    
    // Set up event listeners
    const logoutForm = document.getElementById('logout-form');
    if (logoutForm) {
        logoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    const addPrForm = document.getElementById('add-pr-form');
    if (addPrForm) {
        addPrForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addHomework();
        });
    }
    
    const editPrForm = document.getElementById('edit-pr-form');
    if (editPrForm) {
        editPrForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateHomework();
        });
    }
    
    // Check if we're on edit page and have an ID in URL
    if (window.location.pathname.includes('edit-pr.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');
        if (id) {
            loadHomeworkForEdit(id);
        }
    }
});

// Display homeworks on admin dashboard
function displayAdminHomeworks() {
    const adminPrList = document.getElementById('admin-pr-list');
    if (!adminPrList) return;
    
    adminPrList.innerHTML = '';
    
    homeworks.forEach(homework => {
        const prRow = document.createElement('tr');
        
        const statusClass = homework.status === 'selesai' ? 'status-selesai' : 'status-belum';
        const statusText = homework.status === 'selesai' ? 'Selesai' : 'Belum';
        
        const visibilityClass = homework.is_visible ? 'visibility-visible' : 'visibility-hidden';
        const visibilityText = homework.is_visible ? 'Terlihat' : 'Tersembunyi';
        
        // Format deadline
        const deadline = new Date(homework.deadline);
        const formattedDeadline = deadline.toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
        
        prRow.innerHTML = `
            <td>${homework.subject}</td>
            <td>${homework.title}</td>
            <td>${formattedDeadline}</td>
            <td>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </td>
            <td>
                <span class="visibility-badge ${visibilityClass}">${visibilityText}</span>
            </td>
            <td>
                <div class="btn-group btn-group-sm">
                    <a href="edit-pr.html?id=${homework.id}" class="btn btn-outline-primary">
                        <i class="bi bi-pencil"></i>
                    </a>
                    <button onclick="deleteHomework(${homework.id})" class="btn btn-outline-danger">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        adminPrList.appendChild(prRow);
    });
}

// Add homework function
function addHomework() {
    const form = document.getElementById('add-pr-form');
    const formData = new FormData(form);
    
    const newHomework = {
        id: homeworks.length > 0 ? Math.max(...homeworks.map(hw => hw.id)) + 1 : 1,
        subject: formData.get('subject'),
        title: formData.get('title'),
        description: formData.get('description'),
        deadline: formData.get('deadline'),
        status: formData.get('status'),
        is_visible: formData.get('is_visible') === 'on'
    };
    
    homeworks.push(newHomework);
    localStorage.setItem('homeworks', JSON.stringify(homeworks));
    
    // Go to dashboard
    window.location.href = 'dashboard.html';
}

// Load homework for editing
function loadHomeworkForEdit(id) {
    const homework = homeworks.find(hw => hw.id == id);
    
    if (homework) {
        // Fill form with homework data
        document.getElementById('id').value = homework.id;
        document.getElementById('subject').value = homework.subject;
        document.getElementById('title').value = homework.title;
        document.getElementById('description').value = homework.description;
        document.getElementById('deadline').value = homework.deadline;
        
        // Set status radio
        if (homework.status === 'selesai') {
            document.getElementById('status-selesai').checked = true;
        } else {
            document.getElementById('status-belum').checked = true;
        }
        
        // Set visibility checkbox
        document.getElementById('is-visible').checked = homework.is_visible;
    }
}

// Update homework function
function updateHomework() {
    const form = document.getElementById('edit-pr-form');
    const formData = new FormData(form);
    
    const id = parseInt(formData.get('id'));
    const homeworkIndex = homeworks.findIndex(hw => hw.id === id);
    
    if (homeworkIndex !== -1) {
        homeworks[homeworkIndex] = {
            id: id,
            subject: formData.get('subject'),
            title: formData.get('title'),
            description: formData.get('description'),
            deadline: formData.get('deadline'),
            status: formData.get('status'),
            is_visible: formData.get('is_visible') === 'on'
        };
        
        localStorage.setItem('homeworks', JSON.stringify(homeworks));
        
        // Go to dashboard
        window.location.href = 'dashboard.html';
    }
}

// Delete homework function
function deleteHomework(id) {
    if (confirm('Apakah Anda yakin ingin menghapus PR ini?')) {
        homeworks = homeworks.filter(hw => hw.id !== id);
        localStorage.setItem('homeworks', JSON.stringify(homeworks));
        
        // Update display
        displayAdminHomeworks();
    }
}

// Display users function
function displayUsers() {
    const usersList = document.getElementById('users-list');
    if (!usersList) return;
    
    // Load users from localStorage or use default
    const users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
    
    usersList.innerHTML = '';
    
    users.forEach(user => {
        const userRow = document.createElement('tr');
        
        userRow.innerHTML = `
            <td>${user.email}</td>
            <td>${user.name}</td>
            <td>${user.role}</td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button onclick="editUser('${user.email}')" class="btn btn-outline-primary">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button onclick="deleteUser('${user.email}')" class="btn btn-outline-danger">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        usersList.appendChild(userRow);
    });
}

// Show add user modal
function showAddUserModal() {
    document.getElementById('userModalTitle').textContent = 'Tambah Pengguna';
    document.getElementById('user-form').reset();
    document.getElementById('user-id').value = '';
    
    const modal = new bootstrap.Modal(document.getElementById('userModal'));
    modal.show();
}

// Edit user function
function editUser(email) {
    const users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
    const user = users.find(u => u.email === email);
    
    if (user) {
        document.getElementById('userModalTitle').textContent = 'Edit Pengguna';
        document.getElementById('user-id').value = user.email;
        document.getElementById('user-email').value = user.email;
        document.getElementById('user-name').value = user.name;
        document.getElementById('user-password').value = '';
        document.getElementById('user-role').value = user.role;
        
        const modal = new bootstrap.Modal(document.getElementById('userModal'));
        modal.show();
    }
}

// Save user function
function saveUser() {
    const userId = document.getElementById('user-id').value;
    const email = document.getElementById('user-email').value;
    const name = document.getElementById('user-name').value;
    const password = document.getElementById('user-password').value;
    const role = document.getElementById('user-role').value;
    
    // Load users from localStorage or use default
    let users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
    
    if (userId) {
        // Edit existing user
        const userIndex = users.findIndex(u => u.email === userId);
        if (userIndex !== -1) {
            users[userIndex].name = name;
            users[userIndex].role = role;
            
            // Update password if provided
            if (password) {
                users[userIndex].password = password;
            }
            
            // Update email if changed
            if (email !== userId) {
                users[userIndex].email = email;
            }
        }
    } else {
        // Add new user
        users.push({
            email: email,
            password: password,
            name: name,
            role: role
        });
    }
    
    // Save to localStorage
    localStorage.setItem('users', JSON.stringify(users));
    
    // Refresh display
    displayUsers();
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('userModal'));
    modal.hide();
    
    // Show success message
    alert('Pengguna berhasil disimpan!');
}

// Delete user function
function deleteUser(email) {
    if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
        let users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
        users = users.filter(u => u.email !== email);
        
        localStorage.setItem('users', JSON.stringify(users));
        displayUsers();
        
        alert('Pengguna berhasil dihapus!');
    }
}

// Logout function
function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('currentUser');
    window.location.href = '../login.html';
}