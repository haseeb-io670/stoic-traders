import React, { useState, useEffect } from 'react';

const ContactForms = () => {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch contacts from API
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/contacts');
      const data = await response.json();
      if (Array.isArray(data)) {
        // Transform API data to match frontend format
        const transformedContacts = data.map(contact => ({
          id: contact._id,
          name: contact.name,
          email: contact.email,
          subject: contact.subject,
          message: contact.message,
          date: contact.createdAt,
          status: contact.status === 'new' ? 'unread' : contact.status,
          phone: contact.phone || ''
        }));
        setContacts(transformedContacts);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const markAsRead = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/api/contacts/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'read' })
      });
      
      if (response.ok) {
        setContacts(prev => prev.map(contact => 
          contact.id === id ? { ...contact, status: 'read' } : contact
        ));
      }
    } catch (error) {
      console.error('Error updating contact status:', error);
    }
  };

  const markAsUnread = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/api/contacts/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'new' })
      });
      
      if (response.ok) {
        setContacts(prev => prev.map(contact => 
          contact.id === id ? { ...contact, status: 'unread' } : contact
        ));
      }
    } catch (error) {
      console.error('Error updating contact status:', error);
    }
  };

  const deleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact form?')) {
      try {
        const response = await fetch(`http://localhost:3001/api/contacts/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          setContacts(prev => prev.filter(contact => contact.id !== id));
          setSelectedContact(null);
        }
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesFilter = filter === 'all' || contact.status === filter;
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const unreadCount = contacts.filter(c => c.status === 'unread').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-display font-light text-primary">Contact Forms</h2>
          <p className="text-primary/60 font-light">
            {unreadCount} unread message{unreadCount !== 1 ? 's' : ''} • {contacts.length} total
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2">
          {[
            { id: 'all', name: 'All Messages', count: contacts.length },
            { id: 'unread', name: 'Unread', count: unreadCount },
            { id: 'read', name: 'Read', count: contacts.length - unreadCount }
          ].map(filterOption => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-4 py-2 font-light transition-colors duration-300 ${
                filter === filterOption.id
                  ? 'bg-primary text-secondary'
                  : 'bg-secondary text-primary border border-primary/20 hover:bg-primary hover:text-secondary'
              }`}
            >
              {filterOption.name} ({filterOption.count})
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-primary/20 bg-secondary text-primary placeholder-primary/50 focus:outline-none focus:border-primary font-light"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact List */}
        <div className="lg:col-span-1 space-y-2">
          {filteredContacts.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-primary/60 font-light">No contact forms found.</p>
            </div>
          ) : (
            filteredContacts.map(contact => (
              <div
                key={contact.id}
                onClick={() => {
                  setSelectedContact(contact);
                  if (contact.status === 'unread') {
                    markAsRead(contact.id);
                  }
                }}
                className={`p-4 border cursor-pointer transition-all duration-300 ${
                  selectedContact?.id === contact.id
                    ? 'border-primary bg-primary/5'
                    : 'border-primary/10 hover:border-primary/30'
                } ${contact.status === 'unread' ? 'bg-blue-50/50' : 'bg-secondary'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-light text-primary">{contact.name}</h3>
                  {contact.status === 'unread' && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-primary/60 text-sm font-light mb-1">{contact.email}</p>
                <p className="text-primary font-light text-sm mb-2">{contact.subject}</p>
                <p className="text-primary/50 text-xs font-light">
                  {formatDate(contact.date)}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-2">
          {selectedContact ? (
            <div className="border border-primary/10 bg-secondary">
              {/* Header */}
              <div className="p-6 border-b border-primary/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-display font-light text-primary mb-1">
                      {selectedContact.name}
                    </h3>
                    <p className="text-primary/60 font-light">{selectedContact.email}</p>
                    {selectedContact.phone && (
                      <p className="text-primary/60 font-light">{selectedContact.phone}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => selectedContact.status === 'read' 
                        ? markAsUnread(selectedContact.id) 
                        : markAsRead(selectedContact.id)
                      }
                      className="px-3 py-1 text-sm border border-primary/20 text-primary hover:bg-primary hover:text-secondary transition-colors duration-300 font-light"
                    >
                      Mark as {selectedContact.status === 'read' ? 'Unread' : 'Read'}
                    </button>
                    <button
                      onClick={() => deleteContact(selectedContact.id)}
                      className="px-3 py-1 text-sm border border-red-300 text-red-600 hover:bg-red-50 transition-colors duration-300 font-light"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-light text-primary">{selectedContact.subject}</h4>
                  <span className="text-primary/50 text-sm font-light">
                    {formatDate(selectedContact.date)}
                  </span>
                </div>
              </div>

              {/* Message */}
              <div className="p-6">
                <h5 className="text-sm font-light text-primary/70 mb-3">Message:</h5>
                <div className="bg-primary/5 p-4 border-l-4 border-primary/20">
                  <p className="text-primary font-light leading-relaxed whitespace-pre-wrap">
                    {selectedContact.message}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 border-t border-primary/10">
                <div className="flex gap-4">
                  <button className="bg-primary text-secondary px-6 py-2 font-light hover:bg-primary/90 transition-colors duration-300">
                    Reply via Email
                  </button>
                  <button className="border border-primary/20 text-primary px-6 py-2 font-light hover:bg-primary hover:text-secondary transition-colors duration-300">
                    Add Note
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-primary/10 bg-secondary p-12 text-center">
              <div className="text-primary/30 mb-4">
                <svg className="h-16 w-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-light text-primary mb-2">Select a Contact</h3>
              <p className="text-primary/60 font-light">Choose a contact form from the list to view details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactForms;