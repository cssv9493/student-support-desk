document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Handle Support Ticket Form Submission
    const ticketForm = document.getElementById('ticket-form');

    if (ticketForm) {
        ticketForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the page from reloading automatically

            // Gather values directly from the input fields
            const ticketData = {
                username: document.getElementById('username').value.trim(),
                email: document.getElementById('email').value.trim(),
                category: document.getElementById('category').value,
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };

            // Process saving through our storage engine
            const saved = TicketStorage.saveTicket(ticketData);

            if (saved) {
                alert(`Purple Hearts! 💜 Your ticket (${saved.id}) has been submitted successfully.`);
                ticketForm.reset(); // Clear form fields
                
                // Redirect user automatically to their list of tickets
                window.location.href = 'tickets.html';
            }
        });
    }
});