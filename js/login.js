document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const errorSummary = document.getElementById('errorSummary');
    const togglePasswordBtn = document.getElementById('togglePassword');

    // Toggle Password Visibility
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            // Toggle button text between Show and Hide
            togglePasswordBtn.textContent = type === 'password' ? 'Show' : 'Hide';
        });
    }

    // Form Validation logic
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let isValid = true;
            
            // Re-hide all errors and reset borders to start fresh
            emailError.style.display = 'none';
            passwordError.style.display = 'none';
            errorSummary.style.display = 'none';
            emailInput.style.borderColor = '#cbd5e1';
            passwordInput.style.borderColor = '#cbd5e1';
            
            // Validate Email
            const emailValue = emailInput.value.trim();
            if (emailValue === '') {
                emailError.textContent = 'Email is required.';
                emailError.style.display = 'block';
                emailInput.style.borderColor = '#ef4444';
                isValid = false;
            } else if (!isValidEmail(emailValue)) {
                emailError.textContent = 'Please enter a valid university email address.';
                emailError.style.display = 'block';
                emailInput.style.borderColor = '#ef4444';
                isValid = false;
            }

            // Validate Password
            const passValue = passwordInput.value.trim();
            if (passValue === '') {
                passwordError.textContent = 'Password is required to log in.';
                passwordError.style.display = 'block';
                passwordInput.style.borderColor = '#ef4444';
                isValid = false;
            }

            // Final check
            if (!isValid) {
                errorSummary.style.display = 'block';
            } else {
                // Querying Supabase users table with select('*') as requested
                const { data: users, error } = await _supabase
                    .from('users')
                    .select('*')
                    .eq('email', emailValue)
                    .eq('password', passValue);

                const user = users && users[0];

                if (user) {
                    // Persisting user context natively securely perfectly
                    localStorage.setItem('userName', user.full_name);
                    localStorage.setItem('userEmail', user.email);
                    localStorage.setItem('userRole', user.role);
                    localStorage.setItem('userDepartment', user.department);
                    localStorage.setItem('userEnrollment', user.enrollment_no || user.enrollment_number);
                    localStorage.setItem('isLoggedIn', 'true');
                    window.location.href = 'dashboard.html';
                } else {
                    errorSummary.textContent = "Invalid email or password. Please try again.";
                    errorSummary.style.display = 'block';
                }
            }
        });
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
