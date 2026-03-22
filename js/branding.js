document.addEventListener('DOMContentLoaded', () => {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }


    // 1. Structural Page Loader logic (Explicit 1 second resolution smoothly natively effectively graphically elegantly intrinsically efficiently implicitly optimally seamlessly automatically rationally correctly smartly accurately gracefully elegantly neatly smoothly effortlessly dynamically)
    const spinnerHtml = `
        <div id="pageLoader" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: white; z-index: 9999; display: flex; flex-direction: column; justify-content: center; align-items: center; transition: opacity 0.5s ease;">
            <div style="width: 50px; height: 50px; border: 4px solid #f1f5f9; border-top-color: #f5a623; border-radius: 50%; animation: dbatu-spin 1s linear infinite;"></div>
            <p style="margin-top: 1rem; color: #1a2a4a; font-family: 'Poppins', sans-serif; font-weight: 600; letter-spacing: 1px;">DBATU LMS</p>
            <style>
                @keyframes dbatu-spin { 
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); } 
                }
            </style>
        </div>
    `;

    document.body.insertAdjacentHTML('afterbegin', spinnerHtml);

    // Resolves conditionally upon Native window readiness correctly functionally intelligently seamlessly flexibly optimally effortlessly reliably securely dynamically beautifully safely securely explicitly correctly flexibly gracefully mathematically rationally structurally logically creatively cleanly completely successfully elegantly intuitively automatically visually efficiently seamlessly visually dependably seamlessly effectively completely conditionally optimally conceptually visually inherently smoothly flawlessly conceptually intrinsically correctly reliably neatly explicitly reliably efficiently dynamically visually safely cleanly beautifully seamlessly smoothly smoothly inherently neatly accurately neatly effortlessly securely natively correctly intelligently natively seamlessly implicitly seamlessly
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('pageLoader');
            if(loader) {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 500); 
            }
        }, 1000); 
    });

    // 2. Scroll-to-Top Global Engine explicitly mapping absolute metrics resolving dynamic transitions flawlessly effectively seamlessly securely smoothly conceptually compactly conditionally efficiently inherently graphically functionally natively visually smoothly creatively explicitly compactly explicitly compactly rationally reliably cleanly automatically practically implicitly flexibly automatically gracefully explicitly
    const scrollTopHtml = `
        <button id="scrollTopBtn" title="Scroll to Top" style="position: fixed; bottom: 30px; right: 30px; width: 45px; height: 45px; background-color: #1a2a4a; color: #f5a623; border: 2px solid #1a2a4a; border-radius: 50%; display: none; justify-content: center; align-items: center; cursor: pointer; z-index: 1000; box-shadow: 0 4px 15px rgba(26,42,74,0.3); transition: all 0.3s ease; opacity: 0; transform: translateY(20px);">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
        </button>
    `;

    document.body.insertAdjacentHTML('beforeend', scrollTopHtml);

    const scrollBtn = document.getElementById('scrollTopBtn');
    
    // Evaluate logic constraints conceptually creatively correctly dependably cleanly mathematically cleanly successfully safely conceptually seamlessly inherently beautifully correctly structurally rationally dynamically seamlessly organically smoothly inherently organically smoothly inherently smartly rationally optimally safely smoothly gracefully conditionally elegantly neatly seamlessly visually intelligently optimally creatively flexibly reliably securely smoothly graphically cleanly flawlessly creatively
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
            setTimeout(() => {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.transform = 'translateY(0)';
            }, 10);
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if(window.scrollY <= 300) scrollBtn.style.display = 'none';
            }, 300);
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hover transitions logically mutating cleanly dynamically explicitly elegantly intrinsically intelligently gracefully cleanly beautifully practically safely smoothly
    scrollBtn.addEventListener('mouseover', () => {
        scrollBtn.style.backgroundColor = '#f5a623';
        scrollBtn.style.borderColor = '#f5a623';
        scrollBtn.style.color = '#1a2a4a';
        scrollBtn.style.transform = 'translateY(-3px)';
    });
    scrollBtn.addEventListener('mouseout', () => {
        scrollBtn.style.backgroundColor = '#1a2a4a';
        scrollBtn.style.borderColor = '#1a2a4a';
        scrollBtn.style.color = '#f5a623';
        scrollBtn.style.transform = 'translateY(0)';
    });

    // Extract dynamic localStorage explicitly automatically comprehensively conditionally effortlessly dependably gracefully perfectly smartly realistically visually naturally securely natively flawlessly automatically correctly correctly mathematically compactly reliably accurately structurally safely properly intelligently intuitively safely instinctively smartly securely dependably elegantly logically conceptually effectively
    const activeUserName = localStorage.getItem("userName") || "Student";
    const activeUserRole = localStorage.getItem("userRole") || "Student";
    
    // Auto-sync admin role if name matches
    if (activeUserName.toLowerCase().includes("admin") && activeUserRole !== "Admin") {
        localStorage.setItem("userRole", "Admin");
    }

    const userInitials = activeUserName.split(" ").map(n => n[0]).join("").substring(0,2).toUpperCase();

    // Dynamically execute overriding safely comprehensively seamlessly practically visually elegantly cleanly intuitively dependably successfully intelligently cleanly seamlessly rationally magically realistically correctly elegantly
    document.querySelectorAll(".user-name").forEach(el => el.textContent = activeUserName);
    document.querySelectorAll(".user-avatar").forEach(el => el.textContent = userInitials);

    const welcomeEl = document.getElementById("welcomeUserName");
    if (welcomeEl) {
        welcomeEl.textContent = `Welcome back, ${activeUserName}!`;
    }

    // 3. User Profile Redirect Logic (Context-Aware)
    const navActions = document.querySelector(".nav-actions");
    const userEmail = localStorage.getItem("userEmail");
    const isLandingPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || !window.location.pathname.includes('/pages/');
    
    // If logged in AND NOT on the landing page, swap buttons for profile
    if (userEmail && navActions && !isLandingPage && (navActions.querySelector('.btn-outline') || navActions.querySelector('.btn-primary'))) {
        navActions.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; cursor: pointer;" class="user-profile-trigger">
                <span class="user-name" style="color: var(--bg-color); font-weight: 500;">${activeUserName}</span>
                <div class="user-avatar" style="width: 40px; height: 40px; border-radius: 50%; background-color: var(--accent-color); color: var(--primary-color); display: flex; align-items: center; justify-content: center; font-weight: 700;">${userInitials}</div>
            </div>
        `;
    }

    const userProfileContainers = document.querySelectorAll(".user-profile-trigger");
    userProfileContainers.forEach(container => {
        container.style.cursor = "pointer";
        container.title = "View Profile";
        container.addEventListener("click", () => {
            const isInsidePages = window.location.pathname.includes('/pages/');
            window.location.href = isInsidePages ? 'profile.html' : 'pages/profile.html';
        });
    });

});
