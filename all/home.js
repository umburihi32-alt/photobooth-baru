(function () {
    // DOM elements
    const startBtn = document.getElementById('startExperienceBtn');
    const modal = document.getElementById('magicModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    const navPhotobooth = document.getElementById('nav-photobooth');
    const navHome = document.getElementById('nav-home');
    const navAbout = document.getElementById('nav-about');
    const navPrivacy = document.getElementById('nav-privacy');
    const navContact = document.getElementById('nav-contact');

    // Helper: show floating message
    function showFloatingMessage(message, duration = 1800) {
        const toast = document.createElement('div');
        toast.innerText = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '30px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.backgroundColor = '#1F1B17';
        toast.style.color = '#FEF2E4';
        toast.style.padding = '10px 24px';
        toast.style.borderRadius = '100px';
        toast.style.fontSize = '0.85rem';
        toast.style.fontWeight = '500';
        toast.style.fontFamily = "'Inter', system-ui, sans-serif";
        toast.style.zIndex = '1100';
        toast.style.backdropFilter = 'blur(8px)';
        toast.style.background = 'rgba(30, 25, 21, 0.9)';
        toast.style.boxShadow = '0 10px 18px rgba(0,0,0,0.1)';
        toast.style.pointerEvents = 'none';
        toast.style.letterSpacing = '0.3px';
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.2s';
            setTimeout(() => {
                if (toast && toast.remove) toast.remove();
            }, 200);
        }, duration);
    }

    // Navigation handlers
    if (navPhotobooth) {
        navPhotobooth.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showFloatingMessage('📸 back to photobooth · 2025');
        });
    }
    if (navHome) {
        navHome.addEventListener('click', (e) => {
            e.preventDefault();
            showFloatingMessage('🏠 home · every moment begins here');
        });
    }
    if (navAbout) {
        navAbout.addEventListener('click', (e) => {
            e.preventDefault();
            showFloatingMessage('🎞️ about · instant film, timeless love');
        });
    }
    if (navPrivacy) {
        navPrivacy.addEventListener('click', (e) => {
            e.preventDefault();
            showFloatingMessage('🔒 privacy policy · your memories stay yours');
        });
    }
    if (navContact) {
        navContact.addEventListener('click', (e) => {
            e.preventDefault();
            showFloatingMessage('✉️ contact · hello@photobooth.studio');
        });
    }

    // Modal functions
    function openModal() {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            showFloatingMessage('✨ love preserved · magic continues ✨', 1500);
        }
    }

    // Camera flash effect
    function addCameraFlash() {
        const flashDiv = document.createElement('div');
        flashDiv.style.position = 'fixed';
        flashDiv.style.top = '0';
        flashDiv.style.left = '0';
        flashDiv.style.width = '100%';
        flashDiv.style.height = '100%';
        flashDiv.style.backgroundColor = 'white';
        flashDiv.style.pointerEvents = 'none';
        flashDiv.style.zIndex = '9999';
        flashDiv.style.opacity = '0.8';
        flashDiv.style.transition = 'opacity 0.2s ease';
        document.body.appendChild(flashDiv);
        setTimeout(() => {
            flashDiv.style.opacity = '0';
            setTimeout(() => {
                if (flashDiv && flashDiv.remove) flashDiv.remove();
            }, 250);
        }, 70);
    }

    // START button handler
    if (startBtn) {
        startBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addCameraFlash();
            setTimeout(() => {
                window.location.href = "../layout.html";
            }, 300);
        });
    }

    // Close modal handlers
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            closeModal();
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // ESC key support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Initialization on load
    window.addEventListener('load', () => {
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
        console.log('📸 photobooth 2025 | capture the moment, cherish the magic, relive the love');
    });
})();