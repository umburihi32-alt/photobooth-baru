(function () {
    // Layout data based on the image
    const layouts = [
        { id: 1, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 2, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 3, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 4, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 5, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 6, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 7, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 8, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 9, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 10, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 11, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 12, name: "LAYOUT", type: "Standard", previewType: "standard" },
        { id: 13, name: "layout A", type: "Classic", previewType: "classic" },
        { id: 14, name: "layout B", type: "Classic", previewType: "classic" },
        { id: 15, name: "Hearts Filter Layout", type: "Filter", previewType: "hearts" },
        { id: 16, name: "Vintage Layout", type: "Vintage", previewType: "vintage" },
        { id: 17, name: "Size 6x2 Strip (3 Pose)", type: "Strip", previewType: "strip3" },
        { id: 18, name: "Size 6x2 Strip (4 Pose)", type: "Strip", previewType: "strip4" },
        { id: 19, name: "Size 6x2 Strip (4 Pose)", type: "Strip", previewType: "strip4" },
        { id: 20, name: "Dog Filter Layout", type: "Filter", previewType: "dog" },
        { id: 21, name: "Size 6x2 Strip (4 Pose)", type: "Strip", previewType: "strip4" }
    ];

    // Function to render preview based on type
    function renderPreview(previewType) {
        switch (previewType) {
            case 'hearts':
                return `
          <div class="filter-preview">
            ❤️✨
          </div>
        `;
            case 'vintage':
                return `
          <div class="filter-preview" style="background: linear-gradient(135deg, #C4A882, #A88B6A);">
            📻🎞️
          </div>
        `;
            case 'dog':
                return `
          <div class="filter-preview">
            🐶🐾
          </div>
        `;
            case 'strip3':
                return `
          <div class="preview-3pose">
            <div class="pose">📸 1</div>
            <div class="pose">📸 2</div>
            <div class="pose">📸 3</div>
          </div>
        `;
            case 'strip4':
                return `
          <div class="preview-4pose">
            <div class="pose-cell">📸</div>
            <div class="pose-cell">📸</div>
            <div class="pose-cell">📸</div>
            <div class="pose-cell">📸</div>
          </div>
        `;
            case 'classic':
                return `
          <div class="film-strip-preview">
            <div class="film-frame two-row">🎞️</div>
            <div class="film-frame two-row">📷</div>
          </div>
        `;
            default:
                return `
          <div class="film-strip-preview">
            <div class="film-frame two-row">📸</div>
            <div class="film-frame two-row">✨</div>
          </div>
        `;
        }
    }

    // Function to get display name
    function getDisplayName(layout) {
        if (layout.name === "LAYOUT") {
            return "LAYOUT";
        }
        return layout.name;
    }

    // Render all layout cards
    function renderLayouts() {
        const gridContainer = document.getElementById('layoutGrid');
        if (!gridContainer) return;

        gridContainer.innerHTML = layouts.map(layout => `
      <div class="layout-card" data-layout-id="${layout.id}" data-layout-name="${layout.name}" data-layout-type="${layout.type}">
        <div class="layout-preview">
          ${renderPreview(layout.previewType)}
        </div>
        <div class="layout-info">
          <div class="layout-name">${getDisplayName(layout)}</div>
          <div class="layout-type">${layout.type}</div>
        </div>
      </div>
    `).join('');

        // Add click event listeners to all cards
        document.querySelectorAll('.layout-card').forEach(card => {
            card.addEventListener('click', () => {
                const layoutName = card.dataset.layoutName;
                const layoutType = card.dataset.layoutType;
                openLayoutModal(layoutName, layoutType);
            });
        });
    }

    // Modal functionality
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.id = 'layoutModal';
    modalOverlay.innerHTML = `
    <div class="modal-card">
      <div class="modal-icon">📸✨</div>
      <h3 id="modalLayoutName">Layout Selected</h3>
      <p id="modalLayoutDesc">You've chosen a wonderful layout for your photobooth experience!</p>
      <button class="modal-close" id="modalCloseBtn">Continue</button>
    </div>
  `;
    document.body.appendChild(modalOverlay);

    function openLayoutModal(layoutName, layoutType) {
        const modalTitle = document.getElementById('modalLayoutName');
        const modalDesc = document.getElementById('modalLayoutDesc');

        if (modalTitle) {
            modalTitle.textContent = layoutName === "LAYOUT" ? `${layoutType} Layout` : layoutName;
        }

        if (modalDesc) {
            let message = '';
            if (layoutName === "Hearts Filter Layout") {
                message = 'Add a touch of love with hearts filter! 💕 Perfect for romantic moments.';
            } else if (layoutName === "Dog Filter Layout") {
                message = 'Paw-some choice! Dog filter brings playful energy to every shot. 🐶';
            } else if (layoutName === "Vintage Layout") {
                message = 'Timeless vintage vibes. Your memories will look classic and elegant. 📻';
            } else if (layoutName.includes("Strip")) {
                message = 'Film strip layout selected! Capture the sequence of your special moments. 🎞️';
            } else if (layoutName === "layout A" || layoutName === "layout B") {
                message = `${layoutName} selected — a clean and classic photobooth experience.`;
            } else {
                message = `"${layoutName || layoutType}" layout chosen. Get ready to capture magical moments! ✨`;
            }
            modalDesc.textContent = message;
        }

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close modal events
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    const closeBtn = document.getElementById('modalCloseBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Navigation handlers (for demo purposes)
    function setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Remove active class from all
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked
                link.classList.add('active');

                // Show floating message (optional)
                showFloatingMessage(`${link.textContent} section coming soon! 🎉`, 1500);
            });
        });
    }

    // Floating message helper
    function showFloatingMessage(message, duration = 1800) {
        const existingToast = document.querySelector('.floating-toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = 'floating-toast';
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

    // Setup interactive image slider
    function setupImageSlider() {
        const track = document.getElementById('sliderTrack');
        const prevBtn = document.getElementById('prevSlideBtn');
        const nextBtn = document.getElementById('nextSlideBtn');
        
        if (!track || !prevBtn || !nextBtn) return;
        
        const slides = track.querySelectorAll('.slider-slide');
        const totalSlides = slides.length;
        let currentSlide = 0;
        let visibleSlides = getVisibleSlidesCount();
        
        function getVisibleSlidesCount() {
            if (window.innerWidth <= 480) return 1;
            if (window.innerWidth <= 768) return 2;
            return 3;
        }
        
        function updateSlider() {
            visibleSlides = getVisibleSlidesCount();
            const maxSlide = Math.max(0, totalSlides - visibleSlides);
            
            // Adjust currentSlide if it exceeds maxSlide after screen resize
            if (currentSlide > maxSlide) {
                currentSlide = maxSlide;
            }
            
            // Move track: translate by currentSlide * width of single slide
            const shiftPercent = currentSlide * (100 / visibleSlides);
            track.style.transform = `translateX(-${shiftPercent}%)`;
            
            // Update arrows active/disabled status
            if (currentSlide === 0) {
                prevBtn.classList.add('disabled');
            } else {
                prevBtn.classList.remove('disabled');
            }
            
            if (currentSlide === maxSlide) {
                nextBtn.classList.add('disabled');
            } else {
                nextBtn.classList.remove('disabled');
            }
        }
        
        // Event listeners
        prevBtn.addEventListener('click', () => {
            if (currentSlide > 0) {
                currentSlide--;
                updateSlider();
            }
        });
        
        nextBtn.addEventListener('click', () => {
            const maxSlide = Math.max(0, totalSlides - visibleSlides);
            if (currentSlide < maxSlide) {
                currentSlide++;
                updateSlider();
            }
        });
        
        // Key support inside slider
        document.addEventListener('keydown', (e) => {
            const maxSlide = Math.max(0, totalSlides - visibleSlides);
            if (e.key === 'ArrowLeft' && document.activeElement.tagName !== 'INPUT') {
                if (currentSlide > 0) {
                    currentSlide--;
                    updateSlider();
                }
            } else if (e.key === 'ArrowRight' && document.activeElement.tagName !== 'INPUT') {
                if (currentSlide < maxSlide) {
                    currentSlide++;
                    updateSlider();
                }
            }
        });
        
        // Touch swipe support for mobile
        let startX = 0;
        let isSwiping = false;
        
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isSwiping = true;
        });
        
        track.addEventListener('touchend', (e) => {
            if (!isSwiping) return;
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            const maxSlide = Math.max(0, totalSlides - visibleSlides);
            
            if (diffX > 50) { // Swiped left -> next
                if (currentSlide < maxSlide) {
                    currentSlide++;
                    updateSlider();
                }
            } else if (diffX < -50) { // Swiped right -> prev
                if (currentSlide > 0) {
                    currentSlide--;
                    updateSlider();
                }
            }
            isSwiping = false;
        });
        
        // Window resize support
        window.addEventListener('resize', () => {
            updateSlider();
        });
        
        // Add click listener to navigate to camera.html
        slides.forEach(slide => {
            slide.style.cursor = 'pointer';
            slide.addEventListener('click', () => {
                const caption = slide.querySelector('.slide-caption');
                let layoutParam = 'standard';
                if (caption && caption.textContent.toLowerCase().includes('chelsea')) {
                    layoutParam = 'chelsea';
                } else if (caption && caption.textContent.toLowerCase().includes('barcelona')) {
                    layoutParam = 'barcelona';
                } else if (caption && caption.textContent.toLowerCase().includes('man city')) {
                    layoutParam = 'mancity';
                } else if (caption && caption.textContent.toLowerCase().includes('real madrid')) {
                    layoutParam = 'realmadrid';
                } else if (caption && caption.textContent.toLowerCase().includes('cat wizard')) {
                    layoutParam = 'catwizard';
                } else if (caption && caption.textContent.toLowerCase().includes('strip')) {
                    layoutParam = 'strip';
                }
                window.location.href = `camera.html?layout=${layoutParam}`;
            });
        });

        // Initial update
        updateSlider();
    }

    // Initialize everything
    function init() {
        renderLayouts();
        setupNavigation();
        setupImageSlider(); // Called setupImageSlider
        
        // Set active state for photobooth (or spotlight based on image)
        const spotlightLink = document.getElementById('nav-spotlight');
        if (spotlightLink) {
            spotlightLink.classList.add('active');
        }
        
        console.log('📸 Photobooth Layout Gallery — ready!');
        setupAIAssistant();
    }

    // Start the app
    init();

    // AI Assistant Chatbox Setup
    function setupAIAssistant() {
        const toggleBtn = document.getElementById('aiChatToggle');
        const chatBox = document.getElementById('aiChatBox');
        const closeBtn = document.getElementById('aiChatClose');
        const messagesContainer = document.getElementById('aiChatMessages');
        const chatInput = document.getElementById('aiChatInput');
        const micBtn = document.getElementById('aiMicBtn');
        const stopMicBtn = document.getElementById('aiStopMicBtn');
        const sendBtn = document.getElementById('aiSendBtn');

        if (!toggleBtn || !chatBox) return;

        // Toggle chatbox
        toggleBtn.addEventListener('click', () => {
            chatBox.classList.add('open');
            chatInput.focus();
        });

        closeBtn.addEventListener('click', () => {
            chatBox.classList.remove('open');
        });

        function addMessage(text, sender = 'user') {
            const msgDiv = document.createElement('div');
            msgDiv.className = `message ${sender}-message`;
            msgDiv.textContent = text;
            messagesContainer.appendChild(msgDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        // Handle user input
        function handleUserInput(text) {
            if (!text.trim()) return;
            
            // Add user message to chat
            addMessage(text, 'user');
            chatInput.value = '';

            const lowerText = text.toLowerCase();
            
            // Simulate AI thinking
            setTimeout(() => {
                const slides = document.querySelectorAll('.slider-slide');
                let matchedSlide = null;

                // Keyword search in slides
                slides.forEach(slide => {
                    const caption = slide.querySelector('.slide-caption');
                    if (caption) {
                        const captionText = caption.textContent.toLowerCase();
                        const keywords = lowerText.split(' ');
                        for (let word of keywords) {
                            if (word.length > 2 && captionText.includes(word)) {
                                matchedSlide = slide;
                            }
                        }
                        if (lowerText.includes(captionText) || captionText.includes(lowerText)) {
                            matchedSlide = slide;
                        }
                    }
                });

                // Special check for 'chelsea' or 'barcelona'
                if (lowerText.includes('chelsea') || lowerText.includes('celsi')) {
                    slides.forEach(slide => {
                        if (slide.textContent.toLowerCase().includes('chelsea')) {
                            matchedSlide = slide;
                        }
                    });
                } else if (lowerText.includes('barcelona') || lowerText.includes('barsa')) {
                    slides.forEach(slide => {
                        if (slide.textContent.toLowerCase().includes('barcelona')) {
                            matchedSlide = slide;
                        }
                    });
                } else if (lowerText.includes('man city') || lowerText.includes('city') || lowerText.includes('mancity')) {
                    slides.forEach(slide => {
                        if (slide.textContent.toLowerCase().includes('man city')) {
                            matchedSlide = slide;
                        }
                    });
                } else if (lowerText.includes('real madrid') || lowerText.includes('madrid')) {
                    slides.forEach(slide => {
                        if (slide.textContent.toLowerCase().includes('real madrid')) {
                            matchedSlide = slide;
                        }
                    });
                } else if (lowerText.includes('cat wizard') || lowerText.includes('cat') || lowerText.includes('kucing') || lowerText.includes('wizard')) {
                    slides.forEach(slide => {
                        if (slide.textContent.toLowerCase().includes('cat wizard')) {
                            matchedSlide = slide;
                        }
                    });
                }

                if (matchedSlide) {
                    const layoutName = matchedSlide.querySelector('.slide-caption').textContent;
                    addMessage(`Saya menemukan bingkai yang cocok: "${layoutName}". Sedang memilih bingkai...`, 'ai');
                    
                    setTimeout(() => {
                        matchedSlide.click(); // Automatically trigger click to go to camera.html
                    }, 1500);
                } else if (lowerText.includes('halo') || lowerText.includes('hai')) {
                    addMessage('Halo! Ada bingkai yang sedang kamu cari? Sebutkan saja namanya!', 'ai');
                } else {
                    addMessage(`Maaf, saya tidak dapat menemukan bingkai yang cocok dengan "${text}". Coba sebutkan nama lain seperti Standard, Chelsea, atau Barcelona.`, 'ai');
                }
            }, 500);
        }

        // Event listeners for sending text
        sendBtn.addEventListener('click', () => handleUserInput(chatInput.value));
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserInput(chatInput.value);
        });

        // Speech Recognition Setup
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            micBtn.style.display = 'none';
            stopMicBtn.style.display = 'none';
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'id-ID'; // Indonesian
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        
        let isListening = false;

        micBtn.addEventListener('click', () => {
            if (!isListening) {
                try {
                    recognition.start();
                } catch(e) {
                    console.error("Mic error:", e);
                }
            }
        });

        stopMicBtn.addEventListener('click', () => {
            if (isListening) {
                recognition.stop();
            }
        });

        recognition.onstart = function() {
            isListening = true;
            micBtn.classList.add('hidden');
            stopMicBtn.classList.remove('hidden');
            chatInput.placeholder = "Mendengarkan...";
        };

        recognition.onresult = function(event) {
            const speechResult = event.results[0][0].transcript;
            chatInput.value = speechResult;
            handleUserInput(speechResult);
        };

        recognition.onspeechend = function() {
            recognition.stop();
        };

        recognition.onend = function() {
            isListening = false;
            micBtn.classList.remove('hidden');
            stopMicBtn.classList.add('hidden');
            chatInput.placeholder = "Ketik pesan atau ngomong...";
        };

        recognition.onerror = function(event) {
            isListening = false;
            micBtn.classList.remove('hidden');
            stopMicBtn.classList.add('hidden');
            chatInput.placeholder = "Ketik pesan atau ngomong...";
            addMessage(`Terjadi kesalahan mic: ${event.error}`, 'ai');
        };
    }
})();