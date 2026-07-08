const TicketStorage = {
    STORAGE_KEY: 'bts_helpdesk_tickets',

    getAllTickets: function() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    saveTicket: function(ticketData) {
        const tickets = this.getAllTickets();
        const newTicket = {
            id: 'TK-' + Date.now().toString().slice(-6),
            username: ticketData.username,
            email: ticketData.email,
            category: ticketData.category,
            subject: ticketData.subject,
            message: ticketData.message,
            status: 'Open',
            createdAt: new Date().toLocaleDateString()
        };
        tickets.push(newTicket);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tickets));
        return newTicket;
    }
};