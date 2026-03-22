document.addEventListener('DOMContentLoaded', () => {

    // --- Sidebar Navigation ---
    const navLinks = document.querySelectorAll('.admin-nav-link');
    const contentAreas = document.querySelectorAll('.admin-content-area');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(ln => ln.classList.remove('active'));
            link.classList.add('active');
            const targetId = link.getAttribute('data-target');
            contentAreas.forEach(area => area.classList.remove('active'));
            const targetArea = document.getElementById(targetId);
            if (targetArea) {
                targetArea.classList.add('active');
            }
        });
    });

    // --- Helper: open/close modal ---
    function openModal(modal) {
        modal.style.display = 'flex';
        // Re-render feather icons for any new icons inside modals
        if (typeof feather !== 'undefined') feather.replace();
    }
    function closeModal(modal) {
        modal.style.display = 'none';
    }

    // Close modal when clicking overlay background
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });

    // --- Add Course Modal (existing) ---
    const addCourseModal = document.getElementById('addCourseModal');
    const openAddCourseModalBtn = document.getElementById('openAddCourseModal');
    const closeAddCourseModalBtn = document.getElementById('closeAddCourseModal');
    const addCourseForm = document.getElementById('addCourseForm');

    if (openAddCourseModalBtn) {
        openAddCourseModalBtn.addEventListener('click', () => openModal(addCourseModal));
    }
    if (closeAddCourseModalBtn) {
        closeAddCourseModalBtn.addEventListener('click', () => closeModal(addCourseModal));
    }
    if (addCourseForm) {
        addCourseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = addCourseForm.querySelectorAll('input, select, textarea');
            const code = inputs[0]?.value?.toUpperCase() || 'NEW01';
            const title = inputs[1]?.value || 'New Course';
            const dept = inputs[2]?.value || 'Computer Engineering';
            const instructor = inputs[3]?.value || 'instructor@dbatu.ac.in';

            // 1. Sync globally to catalogCourses for students to see
            try {
                let saved = localStorage.getItem("catalogCourses");
                let cList = [];
                if (saved) {
                    cList = JSON.parse(saved);
                } else {
                    // Provide a minimal fallback if none exists yet, usually courses.js initializes this
                    cList = [];
                }
                
                // Construct standard course object
                const gradientOptions = [
                    "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
                    "linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)",
                    "linear-gradient(135deg, #10b981 0%, #047857 100%)",
                    "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)"
                ];
                const newCourse = {
                    id: code,
                    title: title,
                    shortTitle: code,
                    department: dept,
                    semester: "Sem 1",
                    faculty: instructor,
                    weeks: 14,
                    students: 0,
                    gradient: gradientOptions[Math.floor(Math.random() * gradientOptions.length)],
                    badgeStyle: "background-color: var(--accent-color); color: var(--primary-color);",
                    searchKey: title.toLowerCase() + ' ' + code.toLowerCase()
                };
                
                // Only add if not duplicate code
                if (!cList.find(c => c.id === code)) {
                    cList.unshift(newCourse);
                    localStorage.setItem("catalogCourses", JSON.stringify(cList));
                }
            } catch (err) {
                console.error('Error syncing course to global catalog', err);
            }

            // 2. Add row visually to local admin table
            const courseTableBody = document.querySelector('#admin-courses .admin-table tbody');
            if (courseTableBody) {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td style="font-weight: 600; color: var(--primary-color);">${code}</td>
                    <td>${title}</td>
                    <td>${dept}</td>
                    <td>${instructor}</td>
                    <td style="font-family: monospace; font-size: 1.1rem; color: #475569;">0</td>
                    <td><span class="admin-status-badge status-active">Public</span></td>
                    <td>
                        <button class="action-btn edit"><i data-feather="edit-2" style="width: 16px;"></i></button>
                        <button class="action-btn delete"><i data-feather="trash-2" style="width: 16px;"></i></button>
                    </td>
                `;
                courseTableBody.appendChild(tr);
                if (typeof feather !== 'undefined') feather.replace();
            }

            alert('Course has been successfully registered and published globally.');
            closeModal(addCourseModal);
            addCourseForm.reset();
        });
    }

    // --- Register User Modal ---
    const registerUserModal = document.getElementById('registerUserModal');
    const openRegisterUserBtn = document.getElementById('openRegisterUserModal');
    const closeRegisterUserBtn = document.getElementById('closeRegisterUserModal');
    const registerUserForm = document.getElementById('registerUserForm');

    if (openRegisterUserBtn) {
        openRegisterUserBtn.addEventListener('click', () => openModal(registerUserModal));
    }
    if (closeRegisterUserBtn) {
        closeRegisterUserBtn.addEventListener('click', () => closeModal(registerUserModal));
    }
    if (registerUserForm) {
        registerUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regUserName').value;
            const email = document.getElementById('regUserEmail').value;
            const role = document.getElementById('regUserRole').value;
            const dept = document.getElementById('regUserDept').value;

            // Add row to user table
            const userTableBody = document.querySelector('#admin-users .admin-table tbody');
            if (userTableBody) {
                const tr = document.createElement('tr');
                const roleColor = role === 'Student' ? '#475569' : 'var(--primary-color)';
                tr.innerHTML = `
                    <td style="font-weight: 500; color: var(--primary-color);">${name}</td>
                    <td>${email}</td>
                    <td style="font-weight: 600; color: ${roleColor};">${role}</td>
                    <td>${dept}</td>
                    <td><span class="admin-status-badge status-active">Active</span></td>
                    <td>
                        <button class="action-btn edit"><i data-feather="edit-2" style="width: 16px;"></i></button>
                        <button class="action-btn delete"><i data-feather="trash-2" style="width: 16px;"></i></button>
                    </td>
                `;
                userTableBody.appendChild(tr);
                if (typeof feather !== 'undefined') feather.replace();
            }

            alert('User has been successfully registered.');
            closeModal(registerUserModal);
            registerUserForm.reset();
        });
    }

    // --- Edit User Modal ---
    const editUserModal = document.getElementById('editUserModal');
    const closeEditUserBtn = document.getElementById('closeEditUserModal');
    const editUserForm = document.getElementById('editUserForm');
    let currentEditUserRow = null;

    if (closeEditUserBtn) {
        closeEditUserBtn.addEventListener('click', () => closeModal(editUserModal));
    }

    function openEditUserModal(row) {
        currentEditUserRow = row;
        const cells = row.querySelectorAll('td');
        document.getElementById('editUserName').value = cells[0].textContent.trim();
        document.getElementById('editUserEmail').value = cells[1].textContent.trim();
        document.getElementById('editUserRole').value = cells[2].textContent.trim();
        document.getElementById('editUserDept').value = cells[3].textContent.trim();
        const statusText = cells[4].querySelector('.admin-status-badge')?.textContent.trim() || 'Active';
        document.getElementById('editUserStatus').value = statusText;
        openModal(editUserModal);
    }

    if (editUserForm) {
        editUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!currentEditUserRow) return;
            const cells = currentEditUserRow.querySelectorAll('td');
            const name = document.getElementById('editUserName').value;
            const email = document.getElementById('editUserEmail').value;
            const role = document.getElementById('editUserRole').value;
            const dept = document.getElementById('editUserDept').value;
            const status = document.getElementById('editUserStatus').value;

            cells[0].textContent = name;
            cells[0].style.fontWeight = '500';
            cells[0].style.color = 'var(--primary-color)';
            cells[1].textContent = email;
            cells[2].textContent = role;
            cells[2].style.fontWeight = '600';
            cells[2].style.color = role === 'Student' ? '#475569' : 'var(--primary-color)';
            cells[3].textContent = dept;
            const badge = cells[4].querySelector('.admin-status-badge');
            if (badge) {
                badge.textContent = status;
                badge.className = 'admin-status-badge ' + (status === 'Active' ? 'status-active' : 'status-inactive');
            }

            alert('User details updated successfully.');
            closeModal(editUserModal);
            currentEditUserRow = null;
        });
    }

    // --- Edit Course Modal ---
    const editCourseModal = document.getElementById('editCourseModal');
    const closeEditCourseBtn = document.getElementById('closeEditCourseModal');
    const editCourseForm = document.getElementById('editCourseForm');
    let currentEditCourseRow = null;

    if (closeEditCourseBtn) {
        closeEditCourseBtn.addEventListener('click', () => closeModal(editCourseModal));
    }

    function openEditCourseModal(row) {
        currentEditCourseRow = row;
        const cells = row.querySelectorAll('td');
        document.getElementById('editCourseCode').value = cells[0].textContent.trim();
        document.getElementById('editCourseTitle').value = cells[1].textContent.trim();
        // Map short dept name to full select option
        const deptText = cells[2].textContent.trim();
        const deptSelect = document.getElementById('editCourseDept');
        for (let opt of deptSelect.options) {
            if (opt.text.includes(deptText.split(' ')[0])) {
                deptSelect.value = opt.value;
                break;
            }
        }
        document.getElementById('editCourseInstructor').value = '';
        openModal(editCourseModal);
    }

    if (editCourseForm) {
        editCourseForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!currentEditCourseRow) return;
            const cells = currentEditCourseRow.querySelectorAll('td');
            cells[0].textContent = document.getElementById('editCourseCode').value.toUpperCase();
            cells[1].textContent = document.getElementById('editCourseTitle').value;
            // Extract short name from the select
            const fullDept = document.getElementById('editCourseDept').value;
            const deptShort = fullDept.replace(/\s*\(.*\)/, '').replace('Division', '').trim() + '.';
            // Keep existing short format if it matches
            cells[2].textContent = fullDept.includes('Computer') ? 'Computer Eng.' :
                                   fullDept.includes('Mechanical') ? 'Mechanical Eng.' :
                                   fullDept.includes('Civil') ? 'Civil Eng.' : 'Applied Math.';

            alert('Course details updated successfully.');
            closeModal(editCourseModal);
            currentEditCourseRow = null;
        });
    }

    // --- Delete Confirmation Modal ---
    const deleteConfirmModal = document.getElementById('deleteConfirmModal');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    const deleteConfirmText = document.getElementById('deleteConfirmText');
    let pendingDeleteRow = null;
    let pendingDeleteType = '';

    if (cancelDeleteBtn) {
        cancelDeleteBtn.addEventListener('click', () => {
            closeModal(deleteConfirmModal);
            pendingDeleteRow = null;
        });
    }

    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', () => {
            if (pendingDeleteRow) {
                pendingDeleteRow.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                pendingDeleteRow.style.opacity = '0';
                pendingDeleteRow.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    pendingDeleteRow.remove();
                    pendingDeleteRow = null;
                }, 300);
            }
            closeModal(deleteConfirmModal);
        });
    }

    function openDeleteConfirm(row, type) {
        pendingDeleteRow = row;
        pendingDeleteType = type;
        const name = row.querySelector('td')?.textContent.trim() || 'this item';
        if (deleteConfirmText) {
            deleteConfirmText.textContent = `Are you sure you want to delete "${name}"? This action cannot be undone.`;
        }
        openModal(deleteConfirmModal);
    }

    // --- Event Delegation for Edit/Delete buttons in User table ---
    const userTableBody = document.querySelector('#admin-users .admin-table tbody');
    if (userTableBody) {
        userTableBody.addEventListener('click', (e) => {
            const editBtn = e.target.closest('.action-btn.edit');
            const deleteBtn = e.target.closest('.action-btn.delete');
            if (editBtn) {
                const row = editBtn.closest('tr');
                if (row) openEditUserModal(row);
            } else if (deleteBtn) {
                const row = deleteBtn.closest('tr');
                if (row) openDeleteConfirm(row, 'user');
            }
        });
    }

    // --- Event Delegation for Edit/Delete buttons in Course table ---
    const courseTableBody = document.querySelector('#admin-courses .admin-table tbody');
    if (courseTableBody) {
        courseTableBody.addEventListener('click', (e) => {
            const editBtn = e.target.closest('.action-btn.edit');
            const deleteBtn = e.target.closest('.action-btn.delete');
            if (editBtn) {
                const row = editBtn.closest('tr');
                if (row) openEditCourseModal(row);
            } else if (deleteBtn) {
                const row = deleteBtn.closest('tr');
                if (row) openDeleteConfirm(row, 'course');
            }
        });
    }

    // --- User Search ---
    const userSearchInput = document.querySelector('#admin-users .reply-input');
    if (userSearchInput && userTableBody) {
        userSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const rows = userTableBody.querySelectorAll('tr');
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }

});
