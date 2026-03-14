const books = [
    {
        title: "Ilm us Sarf (Awwalin)",
        author: "Mushtaq Ahmad Charthawli",
        category: "Sarf",
        fileSize: "4.2 MB",
        pages: 120,
        id: 1
    },
    {
        title: "Ilm un Nahw",
        author: "Mushtaq Ahmad Charthawli",
        category: "Nahw",
        fileSize: "3.8 MB",
        pages: 145,
        id: 2
    },
    {
        title: "Kanz ud Daqaiq",
        author: "Imam Nasafi",
        category: "Fiqh",
        fileSize: "12.5 MB",
        pages: 450,
        id: 3
    },
    {
        title: "Mishkat al-Masabih",
        author: "Al-Tabrizi",
        category: "Hadith",
        fileSize: "45.0 MB",
        pages: 1200,
        id: 4
    },
    {
        title: "Jalalayn (Sharh)",
        author: "Al-Mahalli & Al-Suyuti",
        category: "Tafsir",
        fileSize: "28.4 MB",
        pages: 800,
        id: 5
    },
    {
        title: "Qudoori",
        author: "Imam Qudoori",
        category: "Fiqh",
        fileSize: "8.2 MB",
        pages: 320,
        id: 6
    },
    {
        title: "Hidayat un Nahw",
        author: "Siraj ud Din",
        category: "Nahw",
        fileSize: "5.1 MB",
        pages: 180,
        id: 7
    },
    {
        title: "Isa Ghoji",
        author: "Al-Abhari",
        category: "Mantiq",
        fileSize: "2.5 MB",
        pages: 80,
        id: 8
    },
    {
        title: "Nafhat ul Arab",
        author: "Maulana Izaz Ali",
        category: "Adab",
        fileSize: "15.2 MB",
        pages: 400,
        id: 9
    },
    {
        title: "Nur al-Idah",
        author: "Hasan Shurunbulali",
        category: "Fiqh",
        fileSize: "6.7 MB",
        pages: 250,
        id: 10
    }
];

const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('searchInput');
const categoryPills = document.querySelectorAll('.category-pill');

let currentFilter = 'all';
let searchQuery = '';

function renderBooks() {
    bookGrid.innerHTML = '';
    
    const filteredBooks = books.filter(book => {
        const matchesCategory = currentFilter === 'all' || book.category === currentFilter;
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              book.author.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredBooks.length === 0) {
        bookGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i data-lucide="search-x" style="width: 48px; height: 48px; margin-bottom: 1rem;"></i>
                <p>No books found matching your criteria.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <span class="book-tag">${book.category}</span>
            <div class="book-title">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-meta">
                <div style="color: var(--text-muted); font-size: 0.8rem;">
                    <i data-lucide="file-text" style="width: 12px; height: 12px; vertical-align: middle;"></i> 
                    ${book.fileSize} • ${book.pages} Pages
                </div>
                <a href="#" class="download-btn">
                    <i data-lucide="download" style="width: 14px; height: 14px; vertical-align: middle;"></i>
                    PDF
                </a>
            </div>
        `;
        bookGrid.appendChild(card);
    });

    lucide.createIcons();
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderBooks();
});

// Category filtering
categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentFilter = pill.getAttribute('data-category');
        renderBooks();
    });
});

// Initial render
renderBooks();

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 5%';
        nav.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
        nav.style.padding = '1.5rem 5%';
        nav.style.background = 'rgba(15, 23, 42, 0.8)';
    }
});
