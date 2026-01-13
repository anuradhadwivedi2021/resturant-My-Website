// Menu data with images
const menuData = [
    { 
        name: 'Bruschetta', 
        category: 'appetizers', 
        price: '$8.99', 
        description: 'Toasted bread topped with tomatoes, garlic, and basil',
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=300&h=200&fit=crop'
    },
    { 
        name: 'Caprese Salad', 
        category: 'appetizers', 
        price: '$10.99', 
        description: 'Fresh mozzarella, tomatoes, and basil with balsamic glaze',
        image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=300&h=200&fit=crop'
    },
    { 
        name: 'Arancini', 
        category: 'appetizers', 
        price: '$9.99', 
        description: 'Crispy risotto balls filled with cheese and peas',
        image: 'https://images.unsplash.com/photo-1633964913295-ceb43826ae37?w=300&h=200&fit=crop'
    },
    { 
        name: 'Spaghetti Carbonara', 
        category: 'pasta', 
        price: '$16.99', 
        description: 'Classic Roman pasta with eggs, cheese, and pancetta',
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&h=200&fit=crop'
    },
    { 
        name: 'Fettuccine Alfredo', 
        category: 'pasta', 
        price: '$15.99', 
        description: 'Creamy parmesan sauce with fresh fettuccine',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=300&h=200&fit=crop'
    },
    { 
        name: 'Penne Arrabbiata', 
        category: 'pasta', 
        price: '$14.99', 
        description: 'Spicy tomato sauce with garlic and red chili',
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop'
    },
    { 
        name: 'Osso Buco', 
        category: 'mains', 
        price: '$28.99', 
        description: 'Braised veal shanks in white wine and vegetables',
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&h=200&fit=crop'
    },
    { 
        name: 'Chicken Parmigiana', 
        category: 'mains', 
        price: '$19.99', 
        description: 'Breaded chicken breast with marinara and mozzarella',
        image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=300&h=200&fit=crop'
    },
    { 
        name: 'Grilled Sea Bass', 
        category: 'mains', 
        price: '$26.99', 
        description: 'Mediterranean sea bass with lemon and herbs',
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=200&fit=crop'
    },
    { 
        name: 'Tiramisu', 
        category: 'desserts', 
        price: '$7.99', 
        description: 'Classic Italian dessert with espresso and mascarpone',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop'
    },
    { 
        name: 'Panna Cotta', 
        category: 'desserts', 
        price: '$6.99', 
        description: 'Silky vanilla cream with berry compote',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop'
    },
    { 
        name: 'Cannoli', 
        category: 'desserts', 
        price: '$6.99', 
        description: 'Crispy shells filled with sweet ricotta cream',
        image: 'https://images.unsplash.com/photo-1602351447937-745cb720612f?w=300&h=200&fit=crop'
    }
];

// Initialize menu on page load
function displayMenu(items) {
    const menuContainer = document.getElementById('menuItems');
    menuContainer.innerHTML = items.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="menu-item-header">
                <h3>${item.name}</h3>
                <span class="menu-item-price">${item.price}</span>
            </div>
            <p>${item.description}</p>
        </div>
    `).join('');
}

// Filter menu by category
function filterMenu(category) {
    const categories = document.querySelectorAll('.menu-category');
    categories.forEach(cat => cat.classList.remove('active'));
    event.target.classList.add('active');

    const filtered = category === 'all' ? menuData : menuData.filter(item => item.category === category);
    displayMenu(filtered);
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Handle booking form submission
function handleBooking(e) {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(error => error.textContent = '');
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    
    let isValid = true;
    
    // Validate name
    if (name.length < 2) {
        document.getElementById('nameError').textContent = 'Please enter a valid name';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    // Validate phone
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.length < 10) {
        document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
        isValid = false;
    }
    
    // Validate date (must be today or future)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        document.getElementById('dateError').textContent = 'Please select a future date';
        isValid = false;
    }
    
    // Validate time
    if (!time) {
        document.getElementById('timeError').textContent = 'Please select a time';
        isValid = false;
    }
    
    // Validate guests
    if (!guests) {
        document.getElementById('guestsError').textContent = 'Please select number of guests';
        isValid = false;
    }
    
    if (isValid) {
        // Show success message
        document.getElementById('successMessage').style.display = 'block';
        document.getElementById('bookingForm').reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'none';
        }, 5000);
        
        // Scroll to success message
        document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Handle contact form submission
function handleContact(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    document.getElementById('contactForm').reset();
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                document.getElementById('navLinks').classList.remove('active');
            }
        });
    });
}

// Active nav link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// Set minimum date to today for booking form
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize menu
    displayMenu(menuData);
    
    // Set minimum date
    setMinDate();
    
    // Smooth scrolling
    initSmoothScrolling();
    
    // Mobile menu toggle
    document.getElementById('menuToggle').addEventListener('click', toggleMenu);
    
    // Menu category filters
    document.querySelectorAll('.menu-category').forEach(btn => {
        btn.addEventListener('click', function() {
            filterMenu(this.dataset.category);
        });
    });
    
    // Form submissions
    document.getElementById('bookingForm').addEventListener('submit', handleBooking);
    document.getElementById('contactForm').addEventListener('submit', handleContact);
    
    // Scroll event for active nav
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const nav = document.querySelector('.nav-container');
        const navLinks = document.getElementById('navLinks');
        if (!nav.contains(e.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.menu-item, .gallery-item, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});