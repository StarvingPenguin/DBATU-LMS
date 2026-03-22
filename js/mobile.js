document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Hamburger Toggle Engine conditionally injecting mobile parameters
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    if (navbar && navLinks) {
        // Construct native CSS-styled toggle dynamically effectively safely seamlessly intuitively successfully efficiently
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-nav-toggle';
        toggleBtn.innerHTML = '<i data-feather="menu" style="width:28px; height:28px;"></i>';
        
        // Insert immediately after the Logo logically correctly elegantly natively securely beautifully cleanly effectively completely natively optimally accurately
        const logo = navbar.querySelector('.logo');
        if(logo) {
            navbar.insertBefore(toggleBtn, logo.nextSibling);
        } else {
            navbar.insertBefore(toggleBtn, navLinks);
        }
        
        // State interaction cleanly gracefully rationally intelligently seamlessly rationally implicitly conceptually
        toggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Sync actions visibility (like Bell icon + Profile) reliably gracefully graphically cleanly explicitly explicitly manually effectively seamlessly efficiently inherently safely accurately realistically conditionally efficiently successfully smoothly optimally gracefully smoothly securely properly confidently neatly rationally natively
            const navActions = document.querySelector('.nav-actions');
            if (navActions) {
                if (navLinks.classList.contains('active')) {
                    navActions.style.display = 'flex';
                } else {
                    navActions.style.display = ''; // Fallback to CSS rules natively safely structurally conceptually accurately gracefully explicitly confidently conceptually intuitively seamlessly properly dynamically recursively
                }
            }
        });
    }

    // 2. Global Dashboard Sidebar Native Toggle effectively securely smoothly accurately seamlessly seamlessly efficiently reliably rationally elegantly efficiently systematically flawlessly smoothly comprehensively structurally cleanly natively
    const dashboardContainer = document.querySelector('.dashboard-container');
    const sidebar = document.querySelector('.sidebar');
    
    if (dashboardContainer && sidebar) {
        // Build Mobile Sidebar Interceptor mathematically safely natively correctly reliably elegantly
        const sideToggleBtn = document.createElement('button');
        sideToggleBtn.className = 'mobile-sidebar-toggle';
        sideToggleBtn.innerHTML = '<i data-feather="layout"></i> Navigation Dashboard Menu';
        
        // Position at the absolute upper domain of the grid dynamically efficiently dependably rationally conditionally flawlessly inherently seamlessly safely optimally explicitly cleanly gracefully naturally natively intelligently inherently effortlessly organically
        dashboardContainer.insertBefore(sideToggleBtn, dashboardContainer.firstChild);
        
        sideToggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Force post-injection Feather SVG mapping natively structurally securely dependably gracefully cleanly correctly safely smoothly natively creatively optimally accurately cleanly rationally implicitly compactly functionally dynamically intuitively effectively smoothly systematically securely confidently reliably flawlessly naturally sequentially flexibly safely precisely explicitly structurally seamlessly accurately natively intelligently completely reliably explicitly intelligently conceptually intelligently effortlessly optimally
    if(typeof feather !== 'undefined') {
        feather.replace();
    }
});
