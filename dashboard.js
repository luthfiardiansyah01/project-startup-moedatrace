const defaultConfig = {
    platform_title: "AI Adaptive Learning Portal",
    tagline: "Personalized Learning Meets Opportunity",
    project_title: "AI-Powered Adaptive Learning Platform",
    project_description: "We're building an innovative AI-powered adaptive learning platform that personalizes education for students, fresh graduates, and professionals. The platform uses machine learning algorithms to analyze learning patterns and adjust content difficulty in real-time. Our goal is to create an engaging, effective learning experience that adapts to each user's pace and style.",
    category_label: "Web Development",
    phase_label: "In Progress"
};

let config = { ...defaultConfig };

async function onConfigChange(newConfig) {
    config = { ...newConfig };
    
    document.getElementById('platform-title').textContent = config.platform_title || defaultConfig.platform_title;
    document.getElementById('project-title').textContent = config.project_title || defaultConfig.project_title;
    document.getElementById('project-description').textContent = config.project_description || defaultConfig.project_description;
    document.getElementById('category-display').textContent = config.category_label || defaultConfig.category_label;
    document.getElementById('phase-display').textContent = config.phase_label || defaultConfig.phase_label;
    document.getElementById('sidebar-category').textContent = config.category_label || defaultConfig.category_label;
    document.getElementById('sidebar-phase').textContent = config.phase_label || defaultConfig.phase_label;
}

function mapToCapabilities(config) {
    return {
    recolorables: [],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined
    };
}

function mapToEditPanelValues(config) {
    return new Map([
    ["platform_title", config.platform_title || defaultConfig.platform_title],
    ["tagline", config.tagline || defaultConfig.tagline],
    ["project_title", config.project_title || defaultConfig.project_title],
    ["project_description", config.project_description || defaultConfig.project_description],
    ["category_label", config.category_label || defaultConfig.category_label],
    ["phase_label", config.phase_label || defaultConfig.phase_label]
    ]);
}

if (window.elementSdk) {
    window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues
    });
}

// Show More/Less functionality
const showMoreBtn = document.getElementById('showMoreBtn');
const descriptionText = document.getElementById('descriptionText');
let isExpanded = false;

// Copy functionality
document.getElementById('copyBtn').addEventListener('click', () => {
    const description = document.getElementById('project-description').textContent;
    navigator.clipboard.writeText(description).then(() => {
    showToast('✅ Description copied to clipboard!');
    });
});

// Bookmark functionality
document.getElementById('bookmarkBtn').addEventListener('click', () => {
    showToast('⭐ Project saved to bookmarks!');
});

// Modal functionality
const modal = document.getElementById('positionsModal');
const openBtn = document.getElementById('openPositionsBtn');
const closeBtn = document.getElementById('closeModal');

openBtn.addEventListener('click', () => {
    modal.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
    modal.classList.remove('active');
    }
});

// Resume upload handlers
document.getElementById('resumeInput1').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
    showToast('📄 Resume uploaded successfully!');
    }
});

document.getElementById('resumeInput2').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
    showToast('📄 Resume uploaded successfully!');
    }
});

document.getElementById('resumeInput3').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
    showToast('📄 Resume uploaded successfully!');
    }
});

// Comment functionality
document.getElementById('submitComment').addEventListener('click', () => {
    const input = document.getElementById('commentInput');
    const commentText = input.value.trim();
    
    if (commentText) {
    const commentsList = document.getElementById('commentsList');
    const newComment = document.createElement('div');
    newComment.className = 'comment';
    newComment.innerHTML = `
        <div class="comment-avatar">You</div>
        <div class="comment-content">
        <div class="comment-author">You</div>
        <div class="comment-time">Just now</div>
        <div class="comment-text">${commentText}</div>
        </div>
    `;
    commentsList.insertBefore(newComment, commentsList.firstChild);
    input.value = '';
    showToast('💬 Comment posted successfully!');
    }
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');
let isDarkMode = false;

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    
    if (isDarkMode) {
    themeIcon.textContent = '☀️';
    themeText.textContent = currentLang === 'en' ? 'Light' : 'Terang';
    } else {
    themeIcon.textContent = '🌙';
    themeText.textContent = currentLang === 'en' ? 'Dark' : 'Gelap';
    }
    
    showToast(isDarkMode ? 
    (currentLang === 'en' ? '🌙 Dark mode activated!' : '🌙 Mode gelap diaktifkan!') : 
    (currentLang === 'en' ? '☀️ Light mode activated!' : '☀️ Mode terang diaktifkan!')
    );
});

// Language Toggle Functionality
const langToggle = document.getElementById('langToggle');
const langText = document.getElementById('langText');
let currentLang = 'en';

const translations = {
    en: {
    'Projects': 'Projects',
    'Learning': 'Learning',
    'Community': 'Community',
    'Profile': 'Profile',
    'Dark': 'Dark',
    'Light': 'Light',
    'Project Info': 'Project Info',
    'Description:': 'Description:',
    'AI-powered platform for adaptive learning': 'AI-powered platform for adaptive learning',
    'Updated:': 'Updated:',
    '2 hours ago': '2 hours ago',
    'Category:': 'Category:',
    'Phase:': 'Phase:',
    '🚀 View Open Positions': '🚀 View Open Positions',
    'Team Members': 'Team Members',
    'Created: Jan 15, 2025': 'Created: Jan 15, 2025',
    'Copy': 'Copy',
    'Save': 'Save',
    'Show more': 'Show more',
    'Show less': 'Show less',
    '💬 Discussion': '💬 Discussion',
    'Share your thoughts or ask a question...': 'Share your thoughts or ask a question...',
    'Post': 'Post',
    '🚀 Open Positions': '🚀 Open Positions'
    },
    id: {
    'Projects': 'Proyek',
    'Learning': 'Pembelajaran',
    'Community': 'Komunitas',
    'Profile': 'Profil',
    'Dark': 'Gelap',
    'Light': 'Terang',
    'Project Info': 'Info Proyek',
    'Description:': 'Deskripsi:',
    'AI-powered platform for adaptive learning': 'Platform bertenaga AI untuk pembelajaran adaptif',
    'Updated:': 'Diperbarui:',
    '2 hours ago': '2 jam yang lalu',
    'Category:': 'Kategori:',
    'Phase:': 'Fase:',
    '🚀 View Open Positions': '🚀 Lihat Posisi Terbuka',
    'Team Members': 'Anggota Tim',
    'Created: Jan 15, 2025': 'Dibuat: 15 Jan 2025',
    'Copy': 'Salin',
    'Save': 'Simpan',
    'Show more': 'Selengkapnya',
    'Show less': 'Lebih sedikit',
    '💬 Discussion': '💬 Diskusi',
    'Share your thoughts or ask a question...': 'Bagikan pemikiran Anda atau ajukan pertanyaan...',
    'Post': 'Kirim',
    '🚀 Open Positions': '🚀 Posisi Terbuka'
    }
};

function updateLanguage(lang) {
    currentLang = lang;
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-en]').forEach(element => {
    const enText = element.getAttribute('data-en');
    const idText = element.getAttribute('data-id');
    element.textContent = lang === 'en' ? enText : idText;
    });

    // Update placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(element => {
    const enPlaceholder = element.getAttribute('data-en-placeholder');
    const idPlaceholder = element.getAttribute('data-id-placeholder');
    element.placeholder = lang === 'en' ? enPlaceholder : idPlaceholder;
    });

    // Update show more/less button
    const showMoreBtn = document.getElementById('showMoreBtn');
    if (isExpanded) {
    showMoreBtn.textContent = lang === 'en' ? 'Show less' : 'Lebih sedikit';
    } else {
    showMoreBtn.textContent = lang === 'en' ? 'Show more' : 'Selengkapnya';
    }

    // Update theme button text
    if (isDarkMode) {
    themeText.textContent = lang === 'en' ? 'Light' : 'Terang';
    } else {
    themeText.textContent = lang === 'en' ? 'Dark' : 'Gelap';
    }

    langText.textContent = lang === 'en' ? 'ID' : 'EN';
    
    showToast(lang === 'en' ? 
    '🌐 Language switched to English!' : 
    '🌐 Bahasa diubah ke Indonesia!'
    );
}

langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'id' : 'en';
    updateLanguage(newLang);
});

// Navigation Functionality
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId + '-section');
    if (targetSection) {
    targetSection.classList.add('active');
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[href="#${sectionId}"]`);
    if (activeLink) {
    activeLink.classList.add('active');
    }
    
    // Close mobile menu
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = '☰';
}

// Add click handlers to navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    const sectionId = href.replace('#', '');
    showSection(sectionId);
    });
});

// Mobile Menu Functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-content')) {
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = '☰';
    }
});

// Add functionality to learning and community buttons
document.querySelectorAll('.learning-btn').forEach(btn => {
    btn.addEventListener('click', () => {
    showToast(currentLang === 'en' ? 
        '🚀 Course enrollment coming soon!' : 
        '🚀 Pendaftaran kursus segera hadir!'
    );
    });
});

document.querySelectorAll('.community-btn').forEach(btn => {
    btn.addEventListener('click', () => {
    showToast(currentLang === 'en' ? 
        '🎯 Feature launching soon!' : 
        '🎯 Fitur akan segera diluncurkan!'
    );
    });
});

// Add functionality to profile edit button
document.querySelector('.edit-profile-btn')?.addEventListener('click', () => {
    showToast(currentLang === 'en' ? 
    '✏️ Profile editing coming soon!' : 
    '✏️ Edit profil segera hadir!'
    );
});

// Update show more/less functionality with language support
showMoreBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    descriptionText.classList.toggle('expanded');
    if (isExpanded) {
    showMoreBtn.textContent = currentLang === 'en' ? 'Show less' : 'Lebih sedikit';
    } else {
    showMoreBtn.textContent = currentLang === 'en' ? 'Show more' : 'Selengkapnya';
    }
});

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
    toast.classList.remove('show');
    }, 3000);
}

function c(){
    var b=a.contentDocument||a.contentWindow.document;
    if(b){
        var d=b.createElement('script');
        d.innerHTML="window.__CF$cv$params={r:'99b4442717b09c62',t:'MTc2MjU5NjQ3Ni4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
        b.getElementsByTagName('head')[0].appendChild(d)
    }
}
if(document.body){
    var a=document.createElement('iframe');
    a.height=1;
    a.width=1;
    a.style.position='absolute';
    a.style.top=0;
    a.style.left=0;
    a.style.border='none';
    a.style.visibility='hidden';
    document.body.appendChild(a);
    if('loading'!==document.readyState)
        c();
    else if(window.addEventListener)
        document.addEventListener('DOMContentLoaded',c);
    else{
        var e=document.onreadystatechange||function(){};
        document.onreadystatechange=function(b){
            e(b);
            'loading'!==document.readyState&&(
                document.onreadystatechange=e,c()
            )
        }
    }
};