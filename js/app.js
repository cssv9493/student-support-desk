document.addEventListener('DOMContentLoaded', () => {
    // Mobile Nav Toggle Logic
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Submit Action Hook
    const ticketForm = document.getElementById('ticket-form');
    if (ticketForm) {
        ticketForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const ticketData = {
                username: document.getElementById('username').value.trim(),
                email: document.getElementById('email').value.trim(),
                category: document.getElementById('category').value,
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };
            const saved = TicketStorage.saveTicket(ticketData);
            if (saved) {
                alert(`Success! Your academic support request (${saved.id}) has been submitted successfully.`);
                ticketForm.reset();
                window.location.href = 'tickets.html';
            }
        });
    }

    // Dynamic List Dashboard Population
    const wrapper = document.getElementById('tickets-wrapper');
    if (wrapper) {
        const loadAndDisplayTickets = (filterStatus = 'all') => {
            const list = TicketStorage.getAllTickets();
            wrapper.innerHTML = '';
            const filtered = filterStatus === 'all' ? list : list.filter(t => t.status === filterStatus);

            if (filtered.length === 0) {
                wrapper.innerHTML = `
                    <div class="empty-state">
                        <i class="fa-solid fa-folder-open" style="font-size:3rem; color:#94A3B8; margin-bottom:1rem;"></i>
                        <h3>No Records Listed</h3>
                        <p>There are no tracking requests matching this status view parameter.</p>
                        <a href="create-ticket.html" class="btn btn-primary" style="margin-top: 1rem;">Submit a Request</a>
                    </div>`;
                return;
            }

            filtered.forEach(ticket => {
                const card = document.createElement('div');
                card.className = 'ticket-card';
                card.innerHTML = `
                    <div class="ticket-info">
                        <h3>${ticket.subject}</h3>
                        <div class="ticket-meta">
                            <span><i class="fa-solid fa-hashtag"></i> ${ticket.id}</span>
                            <span><i class="fa-solid fa-layer-group"></i> ${ticket.category}</span>
                            <span><i class="fa-solid fa-calendar"></i> ${ticket.createdAt}</span>
                            <span><i class="fa-solid fa-user"></i> ${ticket.username}</span>
                        </div>
                        <p class="ticket-message">${ticket.message}</p>
                    </div>
                    <div>
                        <span class="status-badge ${ticket.status.toLowerCase().replace(' ', '-')}">${ticket.status === 'In Progress' ? 'Under Review' : ticket.status}</span>
                    </div>`;
                wrapper.appendChild(card);
            });
        };

        loadAndDisplayTickets();

        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                loadAndDisplayTickets(e.target.getAttribute('data-filter'));
            });
        });
    }

    // Calculate and Inject Analytics Dashboard Metrics Counters
    const totalEl = document.getElementById('metric-total');
    const openEl = document.getElementById('metric-open');
    const progressEl = document.getElementById('metric-progress');
    const resolvedEl = document.getElementById('metric-resolved');

    if (totalEl && openEl && progressEl && resolvedEl) {
        const allTickets = TicketStorage.getAllTickets();

        totalEl.textContent = allTickets.length;
        openEl.textContent = allTickets.filter(t => t.status === 'Open').length;
        progressEl.textContent = allTickets.filter(t => t.status === 'In Progress').length;
        resolvedEl.textContent = allTickets.filter(t => t.status === 'Resolved').length;
    }
});