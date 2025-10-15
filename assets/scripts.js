/* assets/scripts.js */
/* Shared data + helper functions for modular pages */

const Demo = (function(){
  // Shared dummy data (can be replaced by API calls)
  const salons = [
    { id:1, name:"Rita's Salon", owner:"Rita", email:"rita@mail.com", phone:"9876543210", address:"Sector 5, Jaipur", clients:45, status:"pending", services:["Haircut","Facial"] },
    { id:2, name:"Sharma Beauty", owner:"Amit Sharma", email:"amit@mail.com", phone:"9123456780", address:"C Scheme, Jaipur", clients:120, status:"approved", services:["Cut","Color"] },
    { id:3, name:"Twinkle Parlour", owner:"Twinkle", email:"twinkle@mail.com", phone:"9988776655", address:"Vaishali Nagar", clients:30, status:"blocked", services:["Threads","Spa"] },
    { id:4, name:"Royal Cuts", owner:"Vikram", email:"vikram@mail.com", phone:"9012345678", address:"Bapu Nagar", clients:10, status:"approved", services:["Kid Cut"] }
  ];

  const users = [
    { id:101, name:"Ramesh", email:"ramesh@mail.com", phone:"9000000001", bookings:5, status:"active", lastLogin: "2025-10-12" },
    { id:102, name:"Sita", email:"sita@mail.com", phone:"9000000002", bookings:2, status:"active", lastLogin: "2025-10-14" },
    { id:103, name:"Gopal", email:"gopal@mail.com", phone:"9000000003", bookings:0, status:"blocked", lastLogin: "2025-09-30" }
  ];

  const bookings = [
    { id:"BK-100", salonId:2, salon:"Sharma Beauty", userId:101, user:"Ramesh", date:"2025-10-12", status:"confirmed", price:350 },
    { id:"BK-101", salonId:1, salon:"Rita's Salon", userId:102, user:"Sita", date:"2025-10-14", status:"pending", price:250 },
    { id:"BK-102", salonId:4, salon:"Royal Cuts", userId:101, user:"Ramesh", date:"2025-10-15", status:"completed", price:200 }
  ];

  // Export to CSV helper
  function exportToCSV(filename, rows){
    if(!rows || !rows.length){ alert('No data to export'); return; }
    const keys = Object.keys(rows[0]);
    const csv = [keys.join(',')].concat(rows.map(r => keys.map(k => `"${String(r[k] ?? '').replace(/"/g,'""')}"`).join(','))).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename || 'export.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // Auth guard to be called at top of protected pages
  function requireAuth(){
    const token = sessionStorage.getItem('adminToken') || localStorage.getItem('adminToken');
    if(!token){
      window.location.href = 'index.html';
      return false;
    }
    return true;
  }

  // Logout
  function logout(){
    sessionStorage.removeItem('adminToken');
    localStorage.removeItem('adminToken');
    window.location.href = 'index.html';
  }

  // Simple confirmation wrapper
  function confirmAction(message){
    return confirm(message);
  }

  // Small utility: find salon by id
  function getSalonById(id){
    return salons.find(s => s.id === Number(id));
  }

  // Expose
  return {
    _data: { salons, users, bookings },
    exportToCSV, requireAuth, logout, confirmAction, getSalonById
  };
})();
