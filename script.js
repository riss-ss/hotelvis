// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle icon between bars and times (close)
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking on a nav link (for mobile)
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Navbar Scroll Effect (Change style on scroll)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.height = '70px';
        } else {
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            header.style.height = '80px';
        }

        // Active Link Highlighting based on scroll position
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Search / Booking Form Validation
    const bookingForm = document.getElementById('booking-form');
    
    // Set minimum date to today for check-in and check-out
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('check-in').setAttribute('min', today);
    document.getElementById('check-out').setAttribute('min', today);

    // Ensure Check-out is after Check-in
    document.getElementById('check-in').addEventListener('change', function() {
        document.getElementById('check-out').setAttribute('min', this.value);
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const location = document.getElementById('location').value;
        const checkIn = document.getElementById('check-in').value;
        const checkOut = document.getElementById('check-out').value;
        const guests = document.getElementById('guests').options[document.getElementById('guests').selectedIndex].text;

        // Basic validation
        if(new Date(checkIn) >= new Date(checkOut)) {
            alert('Error: Check-out date must be after the check-in date.');
            return;
        }

        // Simulating search process
        const submitBtn = bookingForm.querySelector('.search-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert(`Search completed!\n\nLocation: ${location}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\n\nWe found 15 available rooms matching your criteria.`);
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    // 4. Book Now Buttons interaction
    const bookButtons = document.querySelectorAll('.book-btn');
    
    bookButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const roomName = this.getAttribute('data-room');
            
            // Visual feedback
            const originalText = this.innerText;
            this.innerText = 'Processing...';
            
            setTimeout(() => {
                const confirmBooking = confirm(`Would you like to proceed with booking the ${roomName}?\n\nClick OK to continue to payment.`);
                
                if(confirmBooking) {
                    alert('Redirecting to secure payment portal...');
                }
                
                this.innerText = originalText;
            }, 800);
        });
    });
});
