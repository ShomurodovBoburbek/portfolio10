// Dynamic Age Calculation
function calculateAge() {
    const birthDate = new Date('2012-05-17');
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // Decrease age if the birth date hasn't occurred yet this year
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    const ageElement = document.getElementById('age');
    if (ageElement) {
        ageElement.textContent = age;
    }
}

// Set Current Year in Footer
function setCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Animate Progress Bars on Scroll
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-progress');
                entry.target.style.width = `${targetWidth}%`;
            } else {
                // Reset to 0 when out of view for repeatable effect when scrolling up and down
                entry.target.style.width = '0%';
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    calculateAge();
    setCurrentYear();
    animateProgressBars();
});
