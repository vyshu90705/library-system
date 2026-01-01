// --- Global Mock Data ---
// --- Global Mock Data ---
const books = [
  {
    title: "Engineering Physics",
    author: "Raghavan & Jayakumar",
    category: "Engineering",
    status: "Available",
    img:"book1.jpeg"
  },
  {
    title: "Communicative English",
    author: "Orient BlackSwan",
    category: "Humanities",
    status: "Available",
    img: "book2.jpeg"
  },
  {
    title: "Data Structures",
    author: "Reema Thareja",
    category: "Computer Science",
    status: "Available",
    img: "book3.jpeg"
  },
  {
    title: "Operating Systems",
    author: "Silberschatz",
    category: "Computer Science",
    status: "Available",
    img: "book4.jpeg"
  },
  {
    title: "Database Management Systems",
    author: "Korth",
    category: "Computer Science",
    status: "Available",
    img: "book5.jpeg"
  },
  {
    title: "Artificial Intelligence",
    author: "Stuart Russell",
    category: "AI",
    status: "Available",
    img: "book6.jpeg"
  },
  {
    title: "Cloud Computing",
    author: "Rajkumar Buyya",
    category: "Advanced",
    status: "Available",
    img: "book7.jpeg"
  }
];

 

// --- Navigation Guards & Common Logic ---
const path = window.location.pathname;
const isAuthPage = path.endsWith('index.html') || path.endsWith('/');
const protectedPages = ['dashboard.html', 'books.html', 'request.html', 'contact.html', 'profile.html'];

const currentUser = localStorage.getItem('currentUser');
const user = currentUser ? JSON.parse(currentUser) : null;

// Auth Redirect
if (!currentUser && protectedPages.some(page => path.includes(page))) {
    window.location.href = 'index.html';
} else if (currentUser && isAuthPage) {
    window.location.href = 'dashboard.html';
}

// Common: Set User Name in Navbar if element exists
document.addEventListener('DOMContentLoaded', () => {
    // Auth
    initAuth();

    // Page specifics
    if (path.includes('dashboard.html')) initHome();
    if (path.includes('books.html')) initBooks();
    if (path.includes('request.html')) initRequest();
    if (path.includes('contact.html')) initContact();
    if (path.includes('profile.html')) initProfile();

    // Logout Helper
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout();
        });
    }

    // Display Name in Navbar
    const navUserDisplay = document.getElementById('userNameDisplay');
    if (navUserDisplay && user) {
        navUserDisplay.textContent = user.name.split(' ')[0]; // First name
    }
});

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// ------------------- Authentication Logic (index.html) -------------------
function initAuth() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    const signupForm = document.getElementById('signupForm');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');

    // Toggle Forms
    showSignup.addEventListener('click', (e) => { e.preventDefault(); loginForm.classList.add('hidden'); signupForm.classList.remove('hidden'); document.getElementById('formTitle').innerText = 'Create Account'; });
    showLogin.addEventListener('click', (e) => { e.preventDefault(); signupForm.classList.add('hidden'); loginForm.classList.remove('hidden'); document.getElementById('formTitle').innerText = 'Student Login'; });

    // Signup
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;

        if (localStorage.getItem('user_' + email)) { alert('User already exists!'); return; }

        const timestamp = new Date().toLocaleDateString();
        const newUser = { name, email, password, joined: timestamp };
        localStorage.setItem('user_' + email, JSON.stringify(newUser));

        alert('Account created! Sign In.');
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    });

    // Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const storedUser = localStorage.getItem('user_' + email);

        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            if (parsedUser.password === password) {
                localStorage.setItem('currentUser', storedUser);
                window.location.href = 'dashboard.html';
            } else { alert('Invalid password!'); }
        } else { alert('User not found.'); }
    });
}

// ------------------- Home / Dashboard Logic (dashboard.html) -------------------
function initHome() {
    const welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg && user) welcomeMsg.textContent = `Welcome back, ${user.name}!`;

    // Stats
    const total = books.length;
    const available = books.filter(b => b.status === 'Available').length;
    // Mock requests count (random for demo)
    const requests = Math.floor(Math.random() * 5);

    if (document.getElementById('totalBooksCount')) document.getElementById('totalBooksCount').textContent = total;
    if (document.getElementById('availableBooksCount')) document.getElementById('availableBooksCount').textContent = available;
    if (document.getElementById('myRequestsCount')) document.getElementById('myRequestsCount').textContent = requests;
}

// ------------------- Books Logic (books.html) -------------------
function initBooks() {
    const container = document.getElementById('booksContainer');
    const searchInput = document.getElementById('boookSearchInput');

    if (!container) return;

    // Reset container style for semester sections
    container.style.display = 'block';

    function renderBooks(filterText = '') {
        container.innerHTML = '';
        const filtered = books.filter(book => {
            const text = filterText.toLowerCase();
            return book.title.toLowerCase().includes(text) ||
                book.author.toLowerCase().includes(text) ||
                book.category.toLowerCase().includes(text);
        });

        if (filtered.length === 0) {
            container.innerHTML = '<p style="text-align:center; width:100%; color:#888;">No books found.</p>';
            return;
        }

        // Group by Semester
        const grouped = filtered.reduce((acc, book) => {
            acc[book.semester] = acc[book.semester] || [];
            acc[book.semester].push(book);
            return acc;
        }, {});

        // Render groups
        for (const [semester, semesterBooks] of Object.entries(grouped)) {
            // Semester Section
            const section = document.createElement('div');
            section.className = 'semester-section';

            const header = document.createElement('h2');
            header.className = 'semester-header';
            header.textContent = semester;
            section.appendChild(header);

            const grid = document.createElement('div');
            grid.className = 'books-grid';

            semesterBooks.forEach(book => {
                const card = document.createElement('div');
                card.className = 'book-card';
                card.innerHTML = `
                    <div class="book-image" style="background-image: url('${book.img}')"></div>
                    <div class="book-info">
                        <h3>${book.title}</h3>
                        <p><strong>Author:</strong> ${book.author}</p>
                        <p><strong>Category:</strong> ${book.category}</p>
                        <span class="status-badge ${book.status === 'Available' ? 'available' : 'unavailable'}">
                            ${book.status}
                        </span>
                    </div>
                `;
                grid.appendChild(card);
            });

            section.appendChild(grid);
            container.appendChild(section);
        }
    }

    renderBooks(); // Initial render

    searchInput.addEventListener('input', (e) => {
        renderBooks(e.target.value);
    });
}

// ------------------- Request Logic (request.html) -------------------
function initRequest() {
    const form = document.getElementById('bookRequestForm');
    const modal = document.getElementById('confirmationModal');
    if (!form) return;

    form.addEventListener('submit', (e) => { e.preventDefault(); modal.style.display = 'flex'; });

    document.getElementById('cancelBtn').addEventListener('click', () => { modal.style.display = 'none'; });
    document.getElementById('acceptBtn').addEventListener('click', () => {
        modal.style.display = 'none';
        alert('Book Requested Successfully!');
        form.reset();
    });
}

// ------------------- Contact Logic (contact.html) -------------------
function initContact() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message Sent! We will get back to you shortly.');
            form.reset();
        });
    }
}

// ------------------- Profile Logic (profile.html) -------------------
function initProfile() {
    if (!user) return;

    document.getElementById('profileInitials').textContent = user.name.charAt(0).toUpperCase();
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profileJoined').textContent = user.joined || 'N/A';

    document.getElementById('editProfileBtn').addEventListener('click', () => {
        const newName = prompt("Enter new name:", user.name);
        if (newName && newName.trim() !== "") {
            user.name = newName;
            localStorage.setItem('currentUser', JSON.stringify(user));
            // Also need to update the main storage key if we want it to persist across logins, 
            // but for simple demo modifying session is okay. 
            // Better: update the user_email key too.
            localStorage.setItem('user_' + user.email, JSON.stringify(user));

            // Reload to reflect
            location.reload();
        }
    });
}
