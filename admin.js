document.addEventListener('DOMContentLoaded', () => {
    
    // Core Elements Tracking
    const inviteModal = document.getElementById('invite-modal');
    const inviteForm = document.getElementById('invite-form');
    const userMenuTrigger = document.getElementById('user-menu-trigger');
    const profileDropdown = document.getElementById('profile-dropdown');
    const btnCollapse = document.getElementById('btn-collapse');
    const sidebar = document.querySelector('.sidebar');
    
    const pageIconContainer = document.getElementById('page-icon');
    const dynamicTitle = document.getElementById('dynamic-title');
    const dynamicDesc = document.getElementById('dynamic-desc');

    const usersTableBody = document.getElementById('users-table-body');
    const userCountEl = document.getElementById('user-count');
    const btnRefresh = document.getElementById('btn-refresh');
    const queueStatus = document.getElementById('queue-status');

    // Toast Notification System
    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        toast.innerHTML = `<span>⚡</span> ${message}`;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // --- Dynamic Navigation Content Management ---
    const showPageContent = (pageID) => {
        document.querySelectorAll('.spa-page, #dynamic-placeholder-target').forEach(view => {
            view.style.display = 'none';
        });

        if (pageID === 'administration') {
            const adminPage = document.getElementById('page-administration');
            if (adminPage) adminPage.style.display = 'block';

            pageIconContainer.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
            dynamicTitle.innerText = "Identity & Access";
            dynamicDesc.innerText = "Manage system administrators, local users, and Role-Based Access Control";
        } else {
            let pageHTML = '';
            let iconHTML = '';
            let titleText = '';
            let descText = '';

            switch(pageID) {
                case 'dashboard':
                    titleText = "System Dashboard";
                    descText = "Real-time pipeline analytics, core engine workloads, and node telemetry stats.";
                    iconHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>`;
                    pageHTML = `<div class="placeholder-view"><h2>📊 Dashboard Node Active</h2><p>Telemetry sync matrix is processing live stream packets. No anomalies caught.</p></div>`;
                    break;
                case 'consumers':
                    titleText = "Consumer Identities";
                    descText = "View and manage system data gateway client profiles and authentication tags.";
                    iconHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`;
                    pageHTML = `<div class="placeholder-view"><h2>👥 Consumer Nodes</h2><p>Database reports 14 active API consumers connected over TLS.</p></div>`;
                    break;
                case 'history':
                    titleText = "Session History";
                    descText = "Audit logs tracking historical command sequence executions across security clusters.";
                    iconHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
                    pageHTML = `<div class="placeholder-view"><h2>⏳ Audit Trail Records</h2><p>Showing past 50 internal infrastructure mutation events.</p></div>`;
                    break;
                case 'trace-route':
                    titleText = "Trace Route Analyzer";
                    descText = "Perform deep diagnostic tracing configurations across global routing nodes.";
                    iconHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>`;
                    pageHTML = `<div class="placeholder-view"><h2>🛣️ Trace Engine Connected</h2><p>Awaiting payload assignment parameters to monitor active pings.</p></div>`;
                    break;
                case 'settings':
                    titleText = "Global System Settings";
                    descText = "Configure security policies, system flags, and notification rules.";
                    iconHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`;
                    pageHTML = `<div class="placeholder-view"><h2>⚙️ Security Preferences</h2><p>Configure granular backend parameters and access configurations here.</p></div>`;
                    break;
            }

            let placeholderContainer = document.getElementById('dynamic-placeholder-target');
            if (!placeholderContainer) {
                placeholderContainer = document.createElement('div');
                placeholderContainer.id = 'dynamic-placeholder-target';
                document.getElementById('spa-content-viewport').appendChild(placeholderContainer);
            }
            placeholderContainer.innerHTML = pageHTML;
            placeholderContainer.style.display = 'block';
            pageIconContainer.innerHTML = iconHTML;
            dynamicTitle.innerText = titleText;
            dynamicDesc.innerText = descText;
        }
    };

    // --- Sidebar Link Navigation Setup ---
    document.querySelectorAll('.nav-section a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-section li').forEach(li => li.classList.remove('active'));
            link.parentElement.classList.add('active');
            
            const pageID = link.getAttribute('data-page');
            showPageContent(pageID);
        });
    });

    // --- Sidebar Collapse Action ---
    btnCollapse.addEventListener('click', (e) => {
        e.preventDefault();
        sidebar.classList.toggle('collapsed');
        const isCollapsed = sidebar.classList.contains('collapsed');
        btnCollapse.querySelector('span:first-child').innerText = isCollapsed ? "➡️" : "⬅️";
    });

    // --- Profile Dropdown Toggle ---
    userMenuTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
        profileDropdown.classList.remove('open');
    });

    // --- Modal Management ---
    const openInviteModalBtn = document.getElementById('open-invite-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelModalBtn = document.getElementById('btn-cancel-modal');

    const toggleModal = (show) => {
        inviteModal.classList.toggle('active', show);
        if(!show) inviteForm.reset();
    };

    if(openInviteModalBtn) openInviteModalBtn.addEventListener('click', () => toggleModal(true));
    if(closeModalBtn) closeModalBtn.addEventListener('click', () => toggleModal(false));
    if(cancelModalBtn) cancelModalBtn.addEventListener('click', () => toggleModal(false));

    // --- Add New User Identity Form Handling ---
    const updateUserCount = () => {
        const count = usersTableBody.querySelectorAll('tr').length;
        if(userCountEl) userCountEl.innerText = count;
    };

    inviteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('new-username').value.trim();
        const role = document.getElementById('new-user-role').value;
        
        // Maps to align perfectly with HTML structure avatars & badges
        const roleClassMap = { 'Super Admin': 'super', 'Admin': 'admin', 'Viewer': 'viewer' };
        const svgColorMap = { 'Super Admin': 'clr-super', 'Admin': 'clr-admin', 'Viewer': 'clr-viewer' };
        const badgeLabelMap = { 'Super Admin': '👑 SUPER ADMIN', 'Admin': '⚡ ADMIN', 'Viewer': '👥 VIEWER' };

        // Duplicate check
        if(usersTableBody.querySelector(`tr[data-username="${username.toLowerCase()}"]`)) {
            showToast('Identity node handle already exists.', 'warning');
            return;
        }

        const newRow = document.createElement('tr');
        newRow.setAttribute('data-username', username.toLowerCase());
        
        // Exact matched layout block blueprint to render avatar inline properly
        newRow.innerHTML = `
            <td>
                <div class="user-cell">
                    <svg class="table-user-avatar ${svgColorMap[role]}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span class="user-name-text">${username}</span>
                </div>
            </td>
            <td><span class="badge badge-${roleClassMap[role]}">${badgeLabelMap[role]}</span></td>
            <td class="text-center actions-cell">
                <button class="action-btn edit-user-btn" title="Edit">✏️</button>
                <button class="action-btn delete delete-user-btn" title="Delete">🗑️</button>
            </td>
        `;

        usersTableBody.appendChild(newRow);
        updateUserCount();
        toggleModal(false);
        showToast(`Identity "${username}" assigned as ${role}.`);
    });

    // --- Dynamic Action Delegations (Delete & LIVE EDIT Fix) ---
    usersTableBody.addEventListener('click', (e) => {
        const targetRow = e.target.closest('tr');
        if(!targetRow) return;

        // DELETE HANDLE
        if (e.target.classList.contains('delete-user-btn') || e.target.innerText === '🗑️') {
            const currentUsername = targetRow.getAttribute('data-username');
            if (currentUsername === 'super admin' || currentUsername === 'admin') {
                showToast('Protected system roots cannot be removed.', 'warning');
                return;
            }
            targetRow.remove();
            updateUserCount();
            showToast(`Revoked access profile for [${currentUsername}].`, 'warning');
        }

        // EDIT HANDLE (FIXED & FULLY FUNCTIONAL)
        if (e.target.classList.contains('edit-user-btn') || e.target.innerText === '✏️') {
            const currentUsername = targetRow.getAttribute('data-username');
            const roleBadge = targetRow.querySelector('.badge');
            const avatarSvg = targetRow.querySelector('.table-user-avatar');

            const newRole = prompt(`Change role for "${currentUsername}"?\nType exactly: Super Admin, Admin, or Viewer`);
            
            if (newRole === null) return; // Cancelled

            const sanitizedRole = newRole.trim();
            if (['Super Admin', 'Admin', 'Viewer'].includes(sanitizedRole)) {
                const roleClassMap = { 'Super Admin': 'super', 'Admin': 'admin', 'Viewer': 'viewer' };
                const svgColorMap = { 'Super Admin': 'clr-super', 'Admin': 'clr-admin', 'Viewer': 'clr-viewer' };
                const badgeLabelMap = { 'Super Admin': '👑 SUPER ADMIN', 'Admin': '⚡ ADMIN', 'Viewer': '👥 VIEWER' };
                
                // Update interface properties to stay safe with styling systems
                roleBadge.className = `badge badge-${roleClassMap[sanitizedRole]}`;
                roleBadge.innerText = badgeLabelMap[sanitizedRole];
                
                if (avatarSvg) {
                    avatarSvg.className = `table-user-avatar ${svgColorMap[sanitizedRole]}`;
                }
                showToast(`Role updated successfully to ${sanitizedRole}!`);
            } else {
                showToast('Invalid role specified. No mutations applied.', 'warning');
            }
        }
    });

    // --- SIGN OUT / LOGOUT LOGIC ---
    const handleLogout = (e) => {
        e.preventDefault();
        if (confirm("Are you sure you want to sign out from Spy Ping Secure Engine?")) {
            showToast("Terminating engine session layers...", "warning");
            setTimeout(() => {
                alert("Session Destroyed. Redirecting to initialization state.");
                window.location.reload(); 
            }, 1000);
        }
    };

    const btnLogoutSidebar = document.getElementById('btn-logout');
    const btnLogoutDropdown = profileDropdown.querySelector('.danger');

    if (btnLogoutSidebar) btnLogoutSidebar.addEventListener('click', handleLogout);
    if (btnLogoutDropdown) btnLogoutDropdown.addEventListener('click', handleLogout);

    // --- Database Refresh Control Engine ---
    if(btnRefresh) {
        btnRefresh.addEventListener('click', () => {
            btnRefresh.classList.add('spinning');
            queueStatus.innerHTML = `<span class="loading-pulse">Synchronizing metadata layers...</span>`;
            
            setTimeout(() => {
                btnRefresh.classList.remove('spinning');
                queueStatus.innerText = "No pending privileged approvals found.";
                showToast('Database clusters synchronized over secured TLS pipeline.');
            }, 1200);
        });
    }
});