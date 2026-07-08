// Storage Engine Module
const TicketStorage = {
    // Key used to reference data in local storage
    STORAGE_KEY: 'bts_helpdesk_tickets',

    // Fetch all existing tickets from local storage
    getAllTickets: function() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Save a new ticket into our data array
    saveTicket: function(ticketData) {
        const tickets = this.getAllTickets();
        
        // Construct a clean, structured ticket object
        const newTicket = {
            id: 'TK-' + Date.now().toString().slice(-6), // Generates a unique short ID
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