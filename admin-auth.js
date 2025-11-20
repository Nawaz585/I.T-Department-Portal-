// Admin Authentication Helper
function checkAdminAuth() {
  const loggedIn = sessionStorage.getItem('adminLoggedIn');
  const loginTime = sessionStorage.getItem('adminLoginTime');
  
  // Check if logged in and session is less than 24 hours
  if (loggedIn === 'true' && loginTime) {
    const timeDiff = Date.now() - parseInt(loginTime);
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    
    if (hoursDiff < 24) {
      return true;
    } else {
      // Session expired
      sessionStorage.removeItem('adminLoggedIn');
      sessionStorage.removeItem('adminLoginTime');
    }
  }
  
  return false;
}

function logoutAdmin() {
  sessionStorage.removeItem('adminLoggedIn');
  sessionStorage.removeItem('adminLoginTime');
  window.location.href = 'admin-login.html';
}

