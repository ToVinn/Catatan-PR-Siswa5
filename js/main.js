// Data pengguna (bisa diubah di sini)
const defaultUsers = [
    { 
        email: 'admingey@gmail.com', 
        password: 'Admin123', 
        name: 'Administrator',
        role: 'Admin'
    },
    { 
        email: 'YangBuat@gmail.com', 
        password: 'Capee123', 
        name: 'RORR',
        role: 'Pembuat'
    }
];

// Check if user is logged in
let isLoggedIn = false;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Load homeworks from localStorage if available
    const savedHomeworks = localStorage.getItem('homeworks');
    if (savedHomeworks) {
        homeworks = JSON.parse(savedHomeworks);
    }
    
    // Check if user is logged in
    const savedLoginStatus = localStorage.getItem('isLoggedIn');
    if (savedLoginStatus === 'true') {
        isLoggedIn = true;
    }
    
    // Display homeworks
    displayHomeworks();
    
    // Set up event listeners
    const filterForm = document.getElementById('filter-form');
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            filterHomeworks();
        });
    }
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            login();
        });
    }
});

// Display homeworks on public page
function displayHomeworks() {
    const prList = document.getElementById('pr-list');
    if (!prList) return;
    
    prList.innerHTML = '';
    
    // Filter visible homeworks
    const visibleHomeworks = homeworks.filter(hw => hw.is_visible);
    
    visibleHomeworks.forEach(homework => {
        const prCard = document.createElement('div');
        prCard.className = 'col-md-6 col-lg-4 mb-4';
        
        const statusClass = homework.status === 'selesai' ? 'status-selesai' : 'status-belum';
        const statusText = homework.status === 'selesai' ? 'Selesai' : 'Belum';
        
        // Format deadline
        const deadline = new Date(homework.deadline);
        const formattedDeadline = deadline.toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
        
        prCard.innerHTML = `
            <div class="card h-100">
                <div class="card-header">
                    ${homework.subject}
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${homework.title}</h5>
                    <p class="card-text flex-grow-1">${homework.description}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="status-badge ${statusClass}">${statusText}</span>
                        <small class="text-muted"><i class="bi bi-calendar-event"></i> ${formattedDeadline}</small>
                    </div>
                </div>
            </div>
        `;
        
        prList.appendChild(prCard);
    });
}

// Filter homeworks
function filterHomeworks() {
    const subject = document.getElementById('subject').value;
    const sort = document.getElementById('sort').value;
    
    let filteredHomeworks = [...homeworks];
    
    // Filter by subject
    if (subject) {
        filteredHomeworks = filteredHomeworks.filter(hw => hw.subject === subject);
    }
    
    // Filter by visibility
    filteredHomeworks = filteredHomeworks.filter(hw => hw.is_visible);
    
    // Sort by deadline
    filteredHomeworks.sort((a, b) => {
        const dateA = new Date(a.deadline);
        const dateB = new Date(b.deadline);
        
        if (sort === 'deadline_asc') {
            return dateA - dateB;
        } else {
            return dateB - dateA;
        }
    });
    
    // Display filtered homeworks
    const prList = document.getElementById('pr-list');
    prList.innerHTML = '';
    
    filteredHomeworks.forEach(homework => {
        const prCard = document.createElement('div');
        prCard.className = 'col-md-6 col-lg-4 mb-4';
        
        const statusClass = homework.status === 'selesai' ? 'status-selesai' : 'status-belum';
        const statusText = homework.status === 'selesai' ? 'Selesai' : 'Belum';
        
        // Format deadline
        const deadline = new Date(homework.deadline);
        const formattedDeadline = deadline.toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
        
        prCard.innerHTML = `
            <div class="card h-100">
                <div class="card-header">
                    ${homework.subject}
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${homework.title}</h5>
                    <p class="card-text flex-grow-1">${homework.description}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="status-badge ${statusClass}">${statusText}</span>
                        <small class="text-muted"><i class="bi bi-calendar-event"></i> ${formattedDeadline}</small>
                    </div>
                </div>
            </div>
        `;
        
        prList.appendChild(prCard);
    });
}

// Login function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginError = document.getElementById('login-error');
    
    // Load users from localStorage or use default
    const users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
    
    // Cari pengguna yang cocok
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        console.log('Login successful for:', user.name);
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'admin/dashboard.html';
    } else {
        console.log('Login failed');
        // Tampilkan pesan error
        loginError.classList.remove('d-none');
    }
}