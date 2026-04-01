// ======= Mobile Navigation =======
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ======= Scroll Animation & Navbar shadow =======
const navbar = document.getElementById('navbar');
const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');

window.addEventListener('scroll', () => {
    // Navbar shadow on scroll
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        navbar.style.padding = '1rem 0';
    }

    // Scroll animations
    const triggerBottom = window.innerHeight * 0.85;
    elementsToAnimate.forEach(element => {
        if (element.getBoundingClientRect().top < triggerBottom) {
            element.classList.add('show');
        }
    });
});

// Initial check for animations on load
window.dispatchEvent(new Event('scroll'));

// ======= Date & Time Slot Logic =======
const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

dateInput.addEventListener('change', (e) => {
    const selectedDate = new Date(e.target.value);
    const dayOfWeek = selectedDate.getDay(); // 0 is Sunday
    
    // Clear current options
    timeSelect.innerHTML = '<option value="" disabled selected>Select timeslot</option>';

    if (dayOfWeek === 0) {
        // Sunday
        const sundayGroup = document.createElement('optgroup');
        sundayGroup.label = 'Sunday Morning';
        const slots = [
            { val: "10:00", text: "10:00 AM" },
            { val: "10:30", text: "10:30 AM" },
            { val: "11:00", text: "11:00 AM" },
            { val: "11:30", text: "11:30 AM" },
            { val: "12:00", text: "12:00 PM (Closing)" }
        ];
        slots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot.val;
            option.textContent = slot.text;
            sundayGroup.appendChild(option);
        });
        timeSelect.appendChild(sundayGroup);
        
        const infoOption = document.createElement('option');
        infoOption.disabled = true;
        infoOption.textContent = "Evening Closed on Sundays";
        timeSelect.appendChild(infoOption);

    } else {
        // Monday to Saturday
        const morningGroup = document.createElement('optgroup');
        morningGroup.label = 'Morning (9:30 AM - 1:00 PM)';
        const morningSlots = [
            { val: "09:30", text: "09:30 AM" },
            { val: "10:00", text: "10:00 AM" },
            { val: "11:00", text: "11:00 AM" },
            { val: "12:00", text: "12:00 PM" },
            { val: "13:00", text: "01:00 PM" }
        ];
        morningSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot.val;
            option.textContent = slot.text;
            morningGroup.appendChild(option);
        });
        timeSelect.appendChild(morningGroup);

        const eveningGroup = document.createElement('optgroup');
        eveningGroup.label = 'Evening (6:00 PM - 9:30 PM)';
        const eveningSlots = [
            { val: "18:00", text: "06:00 PM" },
            { val: "19:00", text: "07:00 PM" },
            { val: "20:00", text: "08:00 PM" },
            { val: "21:00", text: "09:00 PM" },
            { val: "21:30", text: "09:30 PM" }
        ];
        eveningSlots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot.val;
            option.textContent = slot.text;
            eveningGroup.appendChild(option);
        });
        timeSelect.appendChild(eveningGroup);
    }
});

// ======= Appointment Form Submission =======
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate form hiding and success message appearance
    bookingForm.style.opacity = '0';
    
    setTimeout(() => {
        bookingForm.classList.add('hidden');
        formMessage.classList.remove('hidden');
        
        // Reset the form in the background
        bookingForm.reset();
        
        // Optional: Reset date input to default timeslot options
        dateInput.dispatchEvent(new Event('change'));
        
        // Return form back after 5 seconds
        setTimeout(() => {
            formMessage.classList.add('hidden');
            bookingForm.classList.remove('hidden');
            
            // animate back
            requestAnimationFrame(() => {
                bookingForm.style.transition = 'opacity 0.5s ease';
                bookingForm.style.opacity = '1';
            });
        }, 5000);
    }, 400); // Wait for transition to finish
});
