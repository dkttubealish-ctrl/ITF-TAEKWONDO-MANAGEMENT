
/*
==================================================
 ITF TAEKWONDO MANAGEMENT SYSTEM
 Main JavaScript Entry Point
==================================================
*/

// Import application stylesheet
import './style.css';

// Application configuration
const APP_CONFIG = {
    name: 'ITF Taekwondo Management System',
    version: '1.0.0',
    organization: 'ITF Taekwondo',
    defaultPage: 'dashboard'
};

// Application state
const appState = {
    currentPage: APP_CONFIG.defaultPage,
    user: null,
    isAuthenticated: false
};

// Application root element
const app = document.querySelector('#app');

// Check application root
if (!app) {
    throw new Error('Application root element #app was not found.');
}

// Navigation menu
const navigationItems = [
    {
        name: 'Dashboard',
        icon: '▦',
        page: 'dashboard'
    },
    {
        name: 'Students',
        icon: '♟',
        page: 'students'
    },
    {
        name: 'Instructors',
        icon: '♜',
        page: 'instructors'
    },
    {
        name: 'Attendance',
        icon: '✓',
        page: 'attendance'
    },
    {
        name: 'Payments',
        icon: '＄',
        page: 'payments'
    },
    {
        name: 'Belt Grading',
        icon: '🥋',
        page: 'grading'
    },
    {
        name: 'Training',
        icon: '◷',
        page: 'training'
    },
    {
        name: 'Reports',
        icon: '▤',
        page: 'reports'
    },
    {
        name: 'Settings',
        icon: '⚙',
        page: 'settings'
    }
];

// Render application layout
function renderApp() {

    app.innerHTML = `
        <div class="app-layout">

            <!-- Sidebar -->
            <aside class="sidebar" id="sidebar">

                <div class="brand">
                    <div class="brand-logo">ITF</div>

                    <div class="brand-info">
                        <h2>ITF TAEKWONDO</h2>
                        <span>Management System</span>
                    </div>
                </div>

                <nav class="sidebar-navigation">

                    <p class="navigation-label">
                        MAIN MENU
                    </p>

                    ${navigationItems.map(item => `
                        <button
                            class="nav-item ${
                                appState.currentPage === item.page
                                    ? 'active'
                                    : ''
                            }"
                            data-page="${item.page}"
                        >
                            <span class="nav-icon">${item.icon}</span>
                            <span>${item.name}</span>
                        </button>
                    `).join('')}

                </nav>

                <div class="sidebar-footer">
                    <div class="user-avatar">A</div>

                    <div class="user-details">
                        <strong>Administrator</strong>
                        <span>System Manager</span>
                    </div>
                </div>

            </aside>

            <!-- Main Content -->
            <main class="main-content">

                <header class="topbar">

                    <div class="topbar-left">

                        <button
                            class="menu-toggle"
                            id="menu-toggle"
                            aria-label="Toggle navigation"
                        >
                            ☰
                        </button>

                        <div>
                            <h1 id="page-title">
                                Dashboard
                            </h1>

                            <p class="breadcrumb">
                                ITF / Management
                            </p>
                        </div>

                    </div>

                    <div class="topbar-right">

                        <span class="system-status">
                            System Preview
                        </span>

                        <button
                            class="notification-button"
                            aria-label="Notifications"
                        >
                            ♧
                        </button>

                    </div>

                </header>

                <section
                    class="page-container"
                    id="page-container"
                >

                    ${renderPage(appState.currentPage)}

                </section>

                <footer class="app-footer">
                    © ${new Date().getFullYear()}
                    ITF Taekwondo Management System.
                    All rights reserved.
                </footer>

            </main>

        </div>
    `;

    attachEventListeners();
}

// Render page content
function renderPage(page) {

    switch (page) {

        case 'dashboard':
            return renderDashboard();

        case 'students':
            return renderPlaceholder('Student Management');

        case 'instructors':
            return renderPlaceholder('Instructor Management');

        case 'attendance':
            return renderPlaceholder('Attendance Management');

        case 'payments':
            return renderPlaceholder('Payment Management');

        case 'grading':
            return renderPlaceholder('Belt Grading Management');

        case 'training':
            return renderPlaceholder('Training Management');

        case 'reports':
            return renderPlaceholder('Reports');

        case 'settings':
            return renderPlaceholder('System Settings');

        default:
            return renderPlaceholder('Page Not Found');
    }
}

// Dashboard
function renderDashboard() {

    const statistics = [
        {
            title: 'Total Students',
            value: '0',
            icon: '♟',
            description: 'Registered students'
        },
        {
            title: 'Instructors',
            value: '0',
            icon: '♜',
            description: 'Active instructors'
        },
        {
            title: 'Attendance',
            value: '0%',
            icon: '✓',
            description: 'Today attendance'
        },
        {
            title: 'Total Payments',
            value: 'ETB 0',
            icon: '＄',
            description: 'Recorded payments'
        }
    ];

    return `
        <div class="welcome-section">

            <div>
                <h2>Welcome to ITF Taekwondo</h2>

                <p>
                    Manage your academy, students,
                    instructors and training activities.
                </p>
            </div>

            <div class="welcome-badge">
                🥋 ITF
            </div>

        </div>

        <div class="statistics-grid">

            ${statistics.map(stat => `
                <article class="stat-card">

                    <div class="stat-header">
                        <span>${stat.title}</span>
                        <span class="stat-icon">${stat.icon}</span>
                    </div>

                    <h3>${stat.value}</h3>

                    <p>${stat.description}</p>

                </article>
            `).join('')}

        </div>

        <div class="dashboard-grid">

            <section class="dashboard-card">

                <div class="section-heading">
                    <h3>Recent Activities</h3>
                </div>

                <div class="empty-state">
                    <div class="empty-icon">◷</div>

                    <h4>No activities yet</h4>

                    <p>
                        Application activities will appear here.
                    </p>
                </div>

            </section>

            <section class="dashboard-card">

                <div class="section-heading">
                    <h3>Quick Actions</h3>
                </div>

                <div class="quick-actions">

                    <button data-page="students">
                        + Register Student
                    </button>

                    <button data-page="attendance">
                        ✓ Record Attendance
                    </button>

                    <button data-page="payments">
                        ＄ Record Payment
                    </button>

                    <button data-page="grading">
                        🥋 Manage Belt Grading
                    </button>

                </div>

            </section>

        </div>
    `;
}

// Temporary page content
function renderPlaceholder(title) {

    return `
        <div class="dashboard-card placeholder-page">

            <div class="empty-state">

                <div class="empty-icon">🥋</div>

                <h2>${title}</h2>

                <p>
                    This module will be implemented
                    in the next development phases.
                </p>

            </div>

        </div>
    `;
}

// Attach interface events
function attachEventListeners() {

    // Sidebar navigation and quick actions
    document.querySelectorAll('[data-page]').forEach(button => {

        button.addEventListener('click', () => {

            const page = button.dataset.page;

            navigateTo(page);

        });

    });

    // Mobile sidebar
    const menuToggle = document.querySelector('#menu-toggle');

    menuToggle?.addEventListener('click', () => {

        document.querySelector('#sidebar')
            ?.classList.toggle('sidebar-open');

    });

}

// Navigation function
function navigateTo(page) {

    appState.currentPage = page;

    renderApp();

}

// Initialize application
function initializeApp() {

    console.log('Application initialized.');

    console.log('Application:', APP_CONFIG.name);

    console.log('Version:', APP_CONFIG.version);

    renderApp();

}

// Start application
initializeApp();
