let currentPageIndex = 0;
const app = document.getElementById('app');
let currentTheme = 'roses';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Check if configuration exists in URL
    if (urlParams.has('sender')) {
        // Update config with URL params
        config.senderName = urlParams.get('sender') || config.senderName;
        config.recipientName = urlParams.get('recipient') || config.recipientName;
        config.startDate = urlParams.get('date') || config.startDate;
        
        // Update the first story image if provided
        const mediaParam = urlParams.get('media');
        if (mediaParam) {
            const storyPage = config.pages.find(p => p.type === 'story');
            if (storyPage) storyPage.image = mediaParam;
        }

        // Update Quiz if location is provided
        const locationParam = urlParams.get('location');
        if (locationParam) {
            const quizPage = config.pages.find(p => p.type === 'quiz');
            if (quizPage) {
                quizPage.question = "Where did we first meet?";
                
                const allLocations = [
                    "In the car 🚗", "At the park 🌳", "At a cafe ☕", 
                    "At school 🏫", "At a party 🎉", "Online 💻", 
                    "At work 💼", "At the beach 🏖️", "At the gym 🏋️", 
                    "At a concert 🎵", "At a restaurant 🍽️", "On the moon 🌑"
                ];
                
                // Filter out the correct answer to create a pool of wrong answers
                const wrongPool = allLocations.filter(loc => loc !== locationParam);
                
                // Select 3 random wrong answers
                const choices = wrongPool.sort(() => 0.5 - Math.random()).slice(0, 3).map(text => ({
                    text,
                    response: "Nope, try again! 😅"
                }));
                
                // Add the correct answer and shuffle
                choices.push({ text: locationParam, isCorrect: true, response: "That's the one! 🥰" });
                quizPage.choices = choices.sort(() => 0.5 - Math.random());
            }
        }

        // Render first page
        renderPage(currentPageIndex);
        createFloatingHearts();
    } else {
        // Setup Mode: Show form, hide app
        app.classList.add('hidden');
        document.getElementById('setup').classList.remove('hidden');
    }
});

// Parallax Effect
document.addEventListener('mousemove', (e) => {
    const bg = document.getElementById('parallaxBg');
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    bg.style.transform = `translate(${x}px, ${y}px)`;
    
    // Particle Interaction (Repulsion)
    document.querySelectorAll('.particle-icon').forEach(icon => {
        const rect = icon.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - (rect.left + rect.width/2), e.clientY - (rect.top + rect.height/2));
        if (dist < 100) {
            const angle = Math.atan2(e.clientY - (rect.top + rect.height/2), e.clientX - (rect.left + rect.width/2));
            icon.style.transform = `translate(${Math.cos(angle) * -30}px, ${Math.sin(angle) * -30}px)`;
        } else {
            icon.style.transform = 'translate(0, 0)';
        }
    });
});

function renderPage(index) {
    app.innerHTML = ''; // Clear current content
    const page = config.pages[index];
    
    const container = document.createElement('div');
    container.className = 'fade-in';
    
    if (page.type === 'landing') {
        container.innerHTML = `
            <h1>${page.text}</h1>
            <p>${page.subtext}</p>
            <button class="btn btn-primary" onclick="nextPage()">Start Journey ❤️</button>
        `;
    } 
    else if (page.type === 'story') {
        let mediaContent = '';
        // Check if the source is a video (basic extension check)
        if (page.image.match(/\.(mp4|webm|ogg)$/i)) {
            mediaContent = `<video src="${page.image}" class="memory-img" autoplay loop muted playsinline controls></video>`;
        } else {
            mediaContent = `<img src="${page.image}" class="memory-img" alt="Memory">`;
        }

        container.innerHTML = `
            ${mediaContent}
            <h1>${page.text}</h1>
            <p>${page.subtext}</p>
            <button class="btn btn-primary" onclick="nextPage()">
                Next 
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
        `;
    }
    else if (page.type === 'timer') {
        const days = calculateDays(config.startDate);
        container.innerHTML = `
            <h1>${page.text}</h1>
            <div class="timer-box">
                <div class="timer-count">${days} Days</div>
            </div>
            <p>${page.subtext}</p>
            <button class="btn btn-primary" onclick="nextPage()">Continue ✨</button>
        `;
    }
    else if (page.type === 'heart-meter') {
        container.innerHTML = `
            <h1>${page.text}</h1>
            <div class="heart-meter-container" id="heartMeter">
                <svg class="heart-bg-icon" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                <div class="heart-fill" id="heartFill">
                    <svg class="heart-fill-icon" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </div>
            </div>
            <p id="heartText">${page.subtext}</p>
            <button id="heartNextBtn" class="btn btn-primary hidden" onclick="nextPage()">
                Next
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
        `;
        
        setTimeout(() => initHeartMeter(page), 100);
    }
    else if (page.type === 'quiz') {
        let choicesHtml = '';
        page.choices.forEach((choice, i) => {
            choicesHtml += `<button class="quiz-btn" onclick="checkAnswer(${i})">${choice.text}</button>`;
        });

        container.innerHTML = `
            <h1>${page.question}</h1>
            <div class="quiz-grid">
                ${choicesHtml}
            </div>
            <p id="quizFeedback"></p>
            <button id="quizNextBtn" class="btn btn-primary hidden" onclick="nextPage()">Continue ✨</button>
        `;
    }
    else if (page.type === 'scratch') {
        container.innerHTML = `
            <h1>${page.text}</h1>
            <div class="scratch-container">
                <div class="scratch-content">${page.secretMessage}</div>
                <canvas id="scratchCanvas" class="scratch-canvas"></canvas>
            </div>
            <p>${page.subtext}</p>
            <button id="scratchNextBtn" class="btn btn-primary hidden" onclick="nextPage()">
                Next
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
        `;
        setTimeout(() => initScratch(), 100);
    }
    else if (page.type === 'proposal') {
        container.innerHTML = `
            <!-- Gift Box Initial State -->
            <div id="giftBoxState">
                <div class="gift-box-container" onclick="openGiftProposal()">
                    <div class="gift-emoji">🎁</div>
                    <p>Tap to Open</p>
                </div>
            </div>

            <!-- Proposal Content (Hidden initially) -->
            <div id="proposalContent" class="hidden">
                <img id="proposalBear" src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGIwZGE1N2YyN2Y4ZGVjNjFkODk5ZGRhZWIyM2Y4M2Y4M2Y4M2Y4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7TKoWXm3okO1kgHC/giphy.gif" class="bear-img" alt="Cute Bear">
                <h1 id="proposalText">${page.question}</h1>
                
                <div id="proposalButtons" class="btn-group">
                    <button id="yesBtn" class="btn btn-primary" onclick="acceptProposal()">YES! ❤️</button>
                    <button id="noBtn" class="btn btn-secondary" onclick="handleNoClick()">No 😅</button>
                </div>

                <div id="rejectionMsg" class="hidden">
                    <p>I promise you will like it! Please try again 🥺</p>
                    <button class="btn btn-secondary" onclick="resetProposal()">Go Back 🔙</button>
                </div>
            </div>
        `;
    }

    app.appendChild(container);
}

function nextPage() {
    currentPageIndex++;
    if (currentPageIndex < config.pages.length) {
        renderPage(currentPageIndex);
    }
}

function calculateDays(startDate) {
    const start = new Date(startDate);
    const now = new Date();
    const diff = now - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// --- Interaction Logic ---

function initHeartMeter(page) {
    let clicks = 0;
    const maxClicks = page.requiredClicks || 10;
    const meter = document.getElementById('heartMeter');
    const fill = document.getElementById('heartFill');
    const text = document.getElementById('heartText');
    const nextBtn = document.getElementById('heartNextBtn');

    meter.addEventListener('click', () => {
        if (clicks >= maxClicks) return;
        
        clicks++;
        const percentage = (clicks / maxClicks) * 100;
        fill.style.height = `${percentage}%`;
        
        // Random message
        if (page.messages && page.messages.length > 0) {
            text.innerText = page.messages[clicks % page.messages.length];
        }

        if (clicks >= maxClicks) {
            text.innerText = "My heart is full! ❤️";
            nextBtn.classList.remove('hidden');
            startConfetti(2000); // Small celebration (2 seconds)
        }
    });
}

window.checkAnswer = function(index) {
    const page = config.pages[currentPageIndex];
    const choice = page.choices[index];
    const feedback = document.getElementById('quizFeedback');
    const btns = document.querySelectorAll('.quiz-btn');
    const nextBtn = document.getElementById('quizNextBtn');

    if (choice.isCorrect) {
        btns[index].classList.add('correct');
        feedback.innerText = choice.response;
        nextBtn.classList.remove('hidden');
        // Disable all buttons
        btns.forEach(b => b.disabled = true);
    } else {
        btns[index].classList.add('wrong');
        feedback.innerText = choice.response;
        setTimeout(() => btns[index].classList.remove('wrong'), 500);
    }
}

function initScratch() {
    const canvas = document.getElementById('scratchCanvas');
    const ctx = canvas.getContext('2d');
    const nextBtn = document.getElementById('scratchNextBtn');
    
    canvas.width = 300;
    canvas.height = 150;
    
    // Fill with gray
    ctx.fillStyle = '#cccccc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    let isDrawing = false;

    function scratch(e) {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;
        
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();
        
        // Show next button after some interaction
        nextBtn.classList.remove('hidden');
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    canvas.addEventListener('touchstart', () => isDrawing = true);
    
    window.addEventListener('mouseup', () => isDrawing = false);
    window.addEventListener('touchend', () => isDrawing = false);
    
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('touchmove', scratch);
}

window.handleNoClick = function() {
    document.getElementById('proposalBear').src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGIwZGE1N2YyN2Y4ZGVjNjFkODk5ZGRhZWIyM2Y4M2Y4M2Y4M2Y4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/7SF5scGB2AFrgsXP63/giphy.gif"; // Sad bear
    document.getElementById('proposalButtons').classList.add('hidden');
    document.getElementById('proposalText').classList.add('hidden');
    document.getElementById('rejectionMsg').classList.remove('hidden');
}

window.resetProposal = function() {
    document.getElementById('proposalBear').src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGIwZGE1N2YyN2Y4ZGVjNjFkODk5ZGRhZWIyM2Y4M2Y4M2Y4M2Y4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1z/3o7TKoWXm3okO1kgHC/giphy.gif"; // Happy bear
    document.getElementById('proposalButtons').classList.remove('hidden');
    document.getElementById('proposalText').classList.remove('hidden');
    document.getElementById('rejectionMsg').classList.add('hidden');
}

function acceptProposal() {
    // Transition to Gift Menu
    renderGiftMenu();
    startConfetti(5000); // Celebration for 5 seconds
}

// --- Digital Gift Logic ---

window.openGiftProposal = function() {
    document.getElementById('giftBoxState').classList.add('hidden');
    document.getElementById('proposalContent').classList.remove('hidden');
    document.getElementById('proposalContent').classList.add('fade-in');
}

function renderGiftMenu() {
    app.innerHTML = `
        <div class="fade-in">
            <h1>Yay! I Love You! ❤️</h1>
            <p>Here is your Valentine's Gift Menu:</p>
            
            <div class="gift-menu">
                <div class="gift-item" onclick="renderSubPage('letter')">
                    <div class="gift-icon">💌</div>
                    <div class="gift-label">Love Letter</div>
                </div>
                <div class="gift-item" onclick="renderSubPage('gallery')">
                    <div class="gift-icon">📷</div>
                    <div class="gift-label">Our Memories</div>
                </div>
                <div class="gift-item" onclick="renderSubPage('vouchers')">
                    <div class="gift-icon">🎟️</div>
                    <div class="gift-label">Love Coupons</div>
                </div>
                <div class="gift-item" onclick="renderSubPage('timeline')">
                    <div class="gift-icon">⏰</div>
                    <div class="gift-label">Our Journey</div>
                </div>
            </div>
        </div>
    `;
}

window.renderSubPage = function(type) {
    let contentHtml = '';
    const backBtn = `<button class="btn btn-secondary" onclick="renderGiftMenu()" style="margin-top:20px;">⬅️ Back to Menu</button>`;

    if (type === 'letter') {
        contentHtml = `
            <h2>My Letter to You</h2>
            <div class="letter-content">${config.giftContent.letter}</div>
        `;
    } 
    else if (type === 'gallery') {
        const images = config.giftContent.gallery.map(src => 
            `<img src="${src}" class="gallery-img" onclick="window.open(this.src)">`
        ).join('');
        contentHtml = `
            <h2>Our Moments</h2>
            <div class="gallery-grid">${images}</div>
        `;
    }
    else if (type === 'vouchers') {
        const vouchers = config.giftContent.vouchers.map(v => `
            <div class="voucher-card">
                <div class="voucher-title">${v.title}</div>
                <div class="voucher-desc">${v.desc}</div>
            </div>
        `).join('');
        contentHtml = `
            <h2>Love Coupons</h2>
            <p>Redeem these anytime! 😉</p>
            ${vouchers}
        `;
    }
    else if (type === 'timeline') {
        const days = calculateDays(config.startDate);
        const start = new Date(config.startDate).toLocaleDateString();
        contentHtml = `
            <h2>Our Journey</h2>
            <div class="timer-box" style="margin: 20px 0;">
                <div class="timer-count">${days}</div>
                <p>Days of Love</p>
            </div>
            <p>Started on: <strong>${start}</strong></p>
            <p>And forever to go... 🚀</p>
        `;
    }

    app.innerHTML = `
        <div class="fade-in sub-page-container">
            ${contentHtml}
            <div style="text-align:center;">${backBtn}</div>
        </div>
    `;
}

function createFloatingHearts() {
    const container = document.body;
    const icons = {
        'roses': '🌹',
        'stars': '✨',
        'hearts': '💕'
    };
    const iconChar = icons[currentTheme] || '🌹';

    for(let i=0; i<15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-bg';
        heart.innerHTML = `<span class="particle-icon">${iconChar}</span>`;
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.style.opacity = Math.random() * 0.5;
        container.appendChild(heart);
    }
}

// Simple Confetti Implementation
let confettiAnimationId;
function startConfetti(duration = 3000) {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const pieces = [];
    const colors = ['#ff4d6d', '#d6336c', '#ffccd5', '#fff', '#ffd43b'];

    for (let i = 0; i < 300; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            rotation: Math.random() * 360,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            speed: Math.random() * 5 + 2
        });
    }

    const startTime = Date.now();
    if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (Date.now() - startTime > duration) {
            return; // Stop animation
        }

        pieces.forEach((p) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            p.y += p.speed;
            p.rotation += 2;

            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });
        confettiAnimationId = requestAnimationFrame(draw);
    }
    draw();
}

// Setup Form Logic
window.createLink = function() {
    const sender = document.getElementById('senderInput').value.trim();
    const recipient = document.getElementById('recipientInput').value.trim();
    const date = document.getElementById('dateInput').value;
    const media = document.getElementById('mediaInput').value.trim();
    const theme = document.getElementById('themeInput').value;
    const location = document.getElementById('locationInput').value;

    if (!sender || !recipient || !date) {
        alert("Please fill in names and date! ❤️");
        return;
    }

    const params = new URLSearchParams();
    params.set('sender', sender);
    params.set('recipient', recipient);
    params.set('date', date);
    if (media) params.set('media', media);
    params.set('theme', theme);
    params.set('location', location);

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    const linkInput = document.getElementById('shareLink');
    linkInput.value = shareUrl;
    document.getElementById('linkContainer').classList.remove('hidden');
}

window.copyLink = function() {
    const linkInput = document.getElementById('shareLink');
    linkInput.select();
    document.execCommand('copy');
    alert("Link copied! Send it to your Valentine 💌");
}