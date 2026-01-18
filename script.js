// Enhanced Multimedia PC Consultant JavaScript
class PCConsultant {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeTheme();
        this.initializeCarousel();
        this.initializeMultimedia();
        this.initializeCanvas();
        this.initializeDynamicContent();
    }

    initializeElements() {
        this.startBtn = document.getElementById('startConsultation');
        this.consultationForm = document.getElementById('consultation-page');
        this.recommendationsSection = document.getElementById('recommendations');
        this.pcForm = document.getElementById('pcForm');
        this.recommendationResults = document.getElementById('recommendationResults');
        this.newConsultationBtn = document.getElementById('newConsultation');
        this.themeToggle = document.getElementById('themeToggle');
        
        // Navigation elements
        this.navLinks = document.querySelectorAll('.nav-link');
        this.pageSections = document.querySelectorAll('.page-section');
        
        // Feedback form elements
        this.feedbackForm = document.getElementById('feedbackForm');
        this.ratingStars = document.querySelectorAll('.rating-stars i');
        this.ratingText = document.getElementById('ratingText');
        this.clearFormBtn = document.getElementById('clearForm');
        this.selectedRating = 0;
        
        // Photo upload elements
        this.addPhotoBtn = document.getElementById('addPhotoBtn');
        this.photoModal = document.getElementById('photoModal');
        this.closeModal = document.getElementById('closeModal');
        this.photoUpload = document.getElementById('photoUpload');
        this.uploadArea = document.getElementById('uploadArea');
        this.previewArea = document.getElementById('previewArea');
        this.previewImage = document.getElementById('previewImage');
        this.confirmUpload = document.getElementById('confirmUpload');
        this.cancelUpload = document.getElementById('cancelUpload');
        this.customPhotos = []; // Store custom uploaded photos
        
        // Multimedia elements
        this.prevBtn = document.getElementById('prevImage');
        this.nextBtn = document.getElementById('nextImage');
        this.carouselImages = document.querySelectorAll('.pc-showcase');
        this.currentImageIndex = 0;
        
        // Video elements
        this.video = document.getElementById('demoVideo');
        this.playVideoBtn = document.getElementById('playVideo');
        
        // Audio elements
        this.audio = document.getElementById('audioReview');
        this.playAudioBtn = document.getElementById('playAudio');
        this.audioProgress = document.getElementById('audioProgress');
        this.timeDisplay = document.getElementById('timeDisplay');
        
        // Canvas element
        this.canvas = document.getElementById('pcAnimation');
        this.ctx = this.canvas.getContext('2d');
        
        // 3D PC showcase elements
        this.rotateLeftBtn = document.getElementById('rotateLeft');
        this.rotateRightBtn = document.getElementById('rotateRight');
        this.toggleRotationBtn = document.getElementById('toggleRotation');
        this.changeModelBtn = document.getElementById('changeModel');
        this.modelNameEl = document.getElementById('modelName');
        this.modelSpecsEl = document.getElementById('modelSpecs');
        
        // 3D PC showcase state
        this.rotation = 0;
        this.isRotating = true;
        this.currentModelIndex = 0;
        this.particles = [];
        
        // PC Models data
        this.pcModels = [
            {
                name: "Gaming PC",
                specs: "RTX 4070 • Intel i7",
                color: "#ff6b6b",
                components: ["GPU", "CPU", "RAM", "SSD", "PSU", "MB"]
            },
            {
                name: "Workstation",
                specs: "RTX A4000 • Xeon",
                color: "#4ecdc4",
                components: ["GPU", "CPU", "RAM", "SSD", "PSU", "MB", "COOLING"]
            },
            {
                name: "Creator PC",
                specs: "RTX 3080 • Ryzen 9",
                color: "#45b7d1",
                components: ["GPU", "CPU", "RAM", "SSD", "PSU", "MB", "RGB"]
            },
            {
                name: "Compact PC",
                specs: "RTX 3060 • Intel i5",
                color: "#96ceb4",
                components: ["GPU", "CPU", "RAM", "SSD", "PSU"]
            }
        ];
        
        // Dynamic content elements
        this.dynamicStats = document.getElementById('dynamicStats');
        this.trendingGrid = document.getElementById('trendingGrid');
        this.statNumbers = document.querySelectorAll('.stat-number');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.showConsultationForm());
        this.pcForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.newConsultationBtn.addEventListener('click', () => this.resetConsultation());
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Navigation events
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });
        
        // Feedback form events
        this.feedbackForm.addEventListener('submit', (e) => this.handleFeedbackSubmit(e));
        this.clearFormBtn.addEventListener('click', () => this.clearFeedbackForm());
        
        // Rating stars events
        this.ratingStars.forEach(star => {
            star.addEventListener('click', (e) => this.setRating(e));
            star.addEventListener('mouseenter', (e) => this.previewRating(e));
        });
        
        document.querySelector('.rating-stars').addEventListener('mouseleave', () => this.resetRatingPreview());
        
        // Photo upload events
        this.addPhotoBtn.addEventListener('click', () => this.openPhotoModal());
        this.closeModal.addEventListener('click', () => this.closePhotoModal());
        this.uploadArea.addEventListener('click', () => this.photoUpload.click());
        this.photoUpload.addEventListener('change', (e) => this.handlePhotoSelect(e));
        this.confirmUpload.addEventListener('click', () => this.confirmPhotoUpload());
        this.cancelUpload.addEventListener('click', () => this.resetPhotoUpload());
        
        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Carousel events
        this.prevBtn.addEventListener('click', () => this.previousImage());
        this.nextBtn.addEventListener('click', () => this.nextImage());
        
        // Video events
        this.playVideoBtn.addEventListener('click', () => this.toggleVideo());
        this.video.addEventListener('click', () => this.toggleVideo());
        
        // Audio events
        this.playAudioBtn.addEventListener('click', () => this.toggleAudio());
        this.audio.addEventListener('timeupdate', () => this.updateAudioProgress());
        this.audio.addEventListener('ended', () => this.resetAudioPlayer());
        
        // 3D PC showcase events
        this.rotateLeftBtn.addEventListener('click', () => this.rotateLeft());
        this.rotateRightBtn.addEventListener('click', () => this.rotateRight());
        this.toggleRotationBtn.addEventListener('click', () => this.toggleRotation());
        this.changeModelBtn.addEventListener('click', () => this.changeModel());
        
        // Mouse/touch interaction for 3D canvas
        this.canvas.addEventListener('mousedown', (e) => this.startDrag(e));
        this.canvas.addEventListener('mousemove', (e) => this.drag(e));
        this.canvas.addEventListener('mouseup', () => this.endDrag());
        this.canvas.addEventListener('mouseleave', () => this.endDrag());
        
        // Touch events for mobile
        this.canvas.addEventListener('touchstart', (e) => this.startDrag(e.touches[0]));
        this.canvas.addEventListener('touchmove', (e) => this.drag(e.touches[0]));
        this.canvas.addEventListener('touchend', () => this.endDrag());
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            this.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        this.themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }

    // Photo Upload Functions
    openPhotoModal() {
        this.photoModal.classList.add('active');
    }

    closePhotoModal() {
        this.photoModal.classList.remove('active');
        this.resetPhotoUpload();
    }

    handlePhotoSelect(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            this.previewPhoto(file);
        }
    }

    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.style.borderColor = 'var(--primary-color)';
        this.uploadArea.style.background = 'rgba(99, 102, 241, 0.05)';
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.style.borderColor = '';
        this.uploadArea.style.background = '';
    }

    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.style.borderColor = '';
        this.uploadArea.style.background = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            this.previewPhoto(files[0]);
        }
    }

    previewPhoto(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.previewImage.src = e.target.result;
            this.uploadArea.style.display = 'none';
            this.previewArea.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }

    confirmPhotoUpload() {
        const photoData = this.previewImage.src;
        this.customPhotos.push(photoData);
        
        // Add to photo pool and refresh trending
        this.loadTrendingConfigurations();
        
        this.showNotification('Photo added successfully to trending configurations!', 'success');
        this.closePhotoModal();
    }

    resetPhotoUpload() {
        this.photoUpload.value = '';
        this.uploadArea.style.display = 'block';
        this.previewArea.style.display = 'none';
        this.previewImage.src = '';
    }

    // Navigation Functions
    handleNavigation(e) {
        e.preventDefault();
        const targetPage = e.currentTarget.dataset.page;
        this.switchPage(targetPage);
    }

    switchPage(pageName) {
        // Update navigation links
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            }
        });

        // Update page sections
        this.pageSections.forEach(section => {
            section.classList.remove('active');
        });

        // Show target page
        const targetSection = document.getElementById(`${pageName}-page`);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Initialize page-specific features
        if (pageName === 'multimedia') {
            this.initializeMultimedia();
            this.initializeCanvas();
        } else if (pageName === 'consultation') {
            this.initializeDynamicContent();
        }
    }

    navigateToMultimedia(feature) {
        // Switch to multimedia page
        this.switchPage('multimedia');
        
        // Scroll to specific multimedia component after a short delay
        setTimeout(() => {
            let targetElement;
            switch(feature) {
                case 'video':
                    targetElement = document.querySelector('.multimedia-card:nth-child(1)');
                    break;
                case 'audio':
                    targetElement = document.querySelector('.multimedia-card:nth-child(2)');
                    break;
                case '3d':
                    targetElement = document.querySelector('.multimedia-card:nth-child(3)');
                    break;
            }
            
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                
                // Add highlight effect
                targetElement.style.transform = 'scale(1.05)';
                targetElement.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.2)';
                
                // Remove highlight after 2 seconds
                setTimeout(() => {
                    targetElement.style.transform = '';
                    targetElement.style.boxShadow = '';
                }, 2000);
            }
        }, 300);
    }

    // Image Carousel Functions
    initializeCarousel() {
        this.showImage(0);
        // Auto-rotate carousel
        setInterval(() => this.nextImage(), 5000);
    }

    showImage(index) {
        this.carouselImages.forEach((img, i) => {
            img.classList.toggle('active', i === index);
        });
        this.currentImageIndex = index;
    }

    nextImage() {
        const nextIndex = (this.currentImageIndex + 1) % this.carouselImages.length;
        this.showImage(nextIndex);
    }

    previousImage() {
        const prevIndex = (this.currentImageIndex - 1 + this.carouselImages.length) % this.carouselImages.length;
        this.showImage(prevIndex);
    }

    // Video Player Functions
    initializeMultimedia() {
        // Initialize video
        this.video.controls = false;
    }

    toggleVideo() {
        if (this.video.paused) {
            this.video.play();
            this.playVideoBtn.style.display = 'none';
            this.video.controls = true;
        } else {
            this.video.pause();
            this.playVideoBtn.style.display = 'flex';
            this.video.controls = false;
        }
    }

    // Audio Player Functions
    toggleAudio() {
        if (this.audio.paused) {
            this.audio.play();
            this.playAudioBtn.innerHTML = '<i class="fas fa-pause"></i>';
            this.animateVisualizer();
        } else {
            this.audio.pause();
            this.playAudioBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }

    updateAudioProgress() {
        const progress = (this.audio.currentTime / this.audio.duration) * 100;
        this.audioProgress.style.width = progress + '%';
        
        const currentMinutes = Math.floor(this.audio.currentTime / 60);
        const currentSeconds = Math.floor(this.audio.currentTime % 60);
        this.timeDisplay.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
    }

    resetAudioPlayer() {
        this.playAudioBtn.innerHTML = '<i class="fas fa-play"></i>';
        this.audioProgress.style.width = '0%';
        this.timeDisplay.textContent = '0:00';
    }

    animateVisualizer() {
        const bars = document.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            const randomHeight = Math.random() * 40 + 10;
            bar.style.height = randomHeight + 'px';
        });
        
        if (!this.audio.paused) {
            requestAnimationFrame(() => this.animateVisualizer());
        }
    }

    // Canvas Animation Functions
    initializeCanvas() {
        this.particles = [];
        this.isDragging = false;
        this.lastMouseX = 0;
        this.canvas.style.cursor = 'grab';
        this.updateModelInfo();
        this.createParticles();
        this.animateCanvas();
    }

    // 3D PC Showcase Functions
    rotateLeft() {
        this.rotation -= 0.1;
    }

    rotateRight() {
        this.rotation += 0.1;
    }

    toggleRotation() {
        this.isRotating = !this.isRotating;
        this.toggleRotationBtn.innerHTML = this.isRotating ? 
            '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    }

    changeModel() {
        this.currentModelIndex = (this.currentModelIndex + 1) % this.pcModels.length;
        this.updateModelInfo();
        this.createParticles(); // Recreate particles for new model
    }

    updateModelInfo() {
        const currentModel = this.pcModels[this.currentModelIndex];
        this.modelNameEl.textContent = currentModel.name;
        this.modelSpecsEl.textContent = currentModel.specs;
    }

    startDrag(e) {
        this.isDragging = true;
        this.lastMouseX = e.clientX || e.pageX;
        this.canvas.style.cursor = 'grabbing';
    }

    drag(e) {
        if (!this.isDragging) return;
        
        const currentX = e.clientX || e.pageX;
        const deltaX = currentX - this.lastMouseX;
        this.rotation += deltaX * 0.01;
        this.lastMouseX = currentX;
    }

    endDrag() {
        this.isDragging = false;
        this.canvas.style.cursor = 'grab';
    }

    createParticles() {
        this.particles = [];
        const currentModel = this.pcModels[this.currentModelIndex];
        const componentCount = currentModel.components.length;
        
        for (let i = 0; i < componentCount; i++) {
            this.particles.push({
                type: currentModel.components[i],
                angle: (Math.PI * 2 / componentCount) * i,
                radius: 60,
                x: 0,
                y: 0,
                size: 8 + Math.random() * 4,
                color: currentModel.color,
                glowIntensity: Math.random()
            });
        }
        
        // Add floating particles
        for (let i = 0; i < 30; i++) {
            this.particles.push({
                type: 'float',
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 1,
                vy: (Math.random() - 0.5) * 1,
                radius: Math.random() * 2 + 0.5,
                color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`,
                alpha: Math.random() * 0.5 + 0.3
            });
        }
    }

    animateCanvas() {
        // Clear canvas with fade effect
        this.ctx.fillStyle = 'rgba(102, 126, 234, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const currentModel = this.pcModels[this.currentModelIndex];

        // Auto-rotate if enabled
        if (this.isRotating && !this.isDragging) {
            this.rotation += 0.005;
        }

        // Draw 3D PC components
        this.particles.forEach((particle, index) => {
            if (particle.type === 'float') {
                // Animate floating particles
                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;

                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.globalAlpha = particle.alpha;
                this.ctx.fill();
                this.ctx.globalAlpha = 1;
            } else {
                // Draw 3D rotating components
                const rotatedAngle = particle.angle + this.rotation;
                const perspectiveScale = 1 + Math.sin(rotatedAngle) * 0.3;
                
                particle.x = centerX + Math.cos(rotatedAngle) * particle.radius * perspectiveScale;
                particle.y = centerY + Math.sin(rotatedAngle) * particle.radius * 0.5;

                // Draw component glow
                const glowSize = particle.size * (1.5 + Math.sin(Date.now() * 0.002 + index) * 0.3);
                const gradient = this.ctx.createRadialGradient(
                    particle.x, particle.y, 0,
                    particle.x, particle.y, glowSize
                );
                gradient.addColorStop(0, particle.color + 'ff');
                gradient.addColorStop(0.5, particle.color + '80');
                gradient.addColorStop(1, particle.color + '00');

                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
                this.ctx.fillStyle = gradient;
                this.ctx.fill();

                // Draw component core
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size * perspectiveScale, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.fill();
                this.ctx.strokeStyle = '#ffffff';
                this.ctx.lineWidth = 2;
                this.ctx.stroke();

                // Draw connecting lines
                if (index > 0) {
                    const prevParticle = this.particles[index - 1];
                    if (prevParticle.type !== 'float') {
                        this.ctx.beginPath();
                        this.ctx.moveTo(particle.x, particle.y);
                        this.ctx.lineTo(prevParticle.x, prevParticle.y);
                        this.ctx.strokeStyle = particle.color + '40';
                        this.ctx.lineWidth = 1;
                        this.ctx.stroke();
                    }
                }
            }
        });

        // Draw central PC case
        this.draw3DPC(centerX, centerY, currentModel.color);

        requestAnimationFrame(() => this.animateCanvas());
    }

    draw3DPC(x, y, color) {
        // Draw 3D PC case
        const width = 40;
        const height = 60;
        const depth = 20;
        
        // Calculate 3D rotation
        const cos = Math.cos(this.rotation);
        const sin = Math.sin(this.rotation);
        
        // Front face
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x - width/2, y - height/2, width, height);
        
        // Top face (3D effect)
        this.ctx.beginPath();
        this.ctx.moveTo(x - width/2, y - height/2);
        this.ctx.lineTo(x - width/2 + depth * cos, y - height/2 - depth * sin);
        this.ctx.lineTo(x + width/2 + depth * cos, y - height/2 - depth * sin);
        this.ctx.lineTo(x + width/2, y - height/2);
        this.ctx.closePath();
        this.ctx.fillStyle = this.lightenColor(color, 20);
        this.ctx.fill();
        
        // Side face (3D effect)
        this.ctx.beginPath();
        this.ctx.moveTo(x + width/2, y - height/2);
        this.ctx.lineTo(x + width/2 + depth * cos, y - height/2 - depth * sin);
        this.ctx.lineTo(x + width/2 + depth * cos, y + height/2 - depth * sin);
        this.ctx.lineTo(x + width/2, y + height/2);
        this.ctx.closePath();
        this.ctx.fillStyle = this.darkenColor(color, 20);
        this.ctx.fill();
        
        // Draw screen with glow
        const screenGradient = this.ctx.createRadialGradient(x, y, 0, x, y, width/3);
        screenGradient.addColorStop(0, '#ffffff80');
        screenGradient.addColorStop(0.5, '#ffffff40');
        screenGradient.addColorStop(1, '#ffffff00');
        
        this.ctx.fillStyle = screenGradient;
        this.ctx.fillRect(x - width/3, y - height/3, width*2/3, height*2/3);
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace("#",""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + 
                    (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255))
                    .toString(16).slice(1);
    }

    darkenColor(color, percent) {
        return this.lightenColor(color, -percent);
    }

    // Dynamic Content Functions
    initializeDynamicContent() {
        this.animateStats();
        this.loadTrendingConfigurations();
        this.startRealTimeUpdates();
    }

    animateStats() {
        this.statNumbers.forEach(stat => {
            const target = parseFloat(stat.dataset.target);
            const isDecimal = target % 1 !== 0;
            let current = 0;
            const increment = target / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
                    clearInterval(timer);
                } else {
                    stat.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
                }
            }, 20);
        });
    }

    loadTrendingConfigurations() {
        // Extended photo pool for trending configurations
        const photoPool = [
            "photos/gaming pc.png",
            "photos/work pc.png", 
            "photos/creater pc.png",
            "https://images.unsplash.com/photo-1591488322859-8b9114a2b2c5?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1517430815041-88540d719638?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1563013544-657b9fe1c6dc?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1603302576858-4e8b726ea6aa?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1587203215699-96a5a86f3d0e?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&h=150&fit=crop&auto=format",
            ...this.customPhotos // Add custom uploaded photos
        ];

        const trendingConfigs = [
            { 
                name: "Gaming Elite", 
                price: "$2,199", 
                views: 1234, 
                rating: 4.8,
                image: this.getRandomPhoto(photoPool)
            },
            { 
                name: "Office Pro", 
                price: "$899", 
                views: 892, 
                rating: 4.6,
                image: this.getRandomPhoto(photoPool)
            },
            { 
                name: "Creator Plus", 
                price: "$1,899", 
                views: 756, 
                rating: 4.9,
                image: this.getRandomPhoto(photoPool)
            },
            { 
                name: "Student Special", 
                price: "$649", 
                views: 2341, 
                rating: 4.5,
                image: this.getRandomPhoto(photoPool)
            }
        ];

        this.trendingGrid.innerHTML = trendingConfigs.map(config => `
            <div class="trending-item" onclick="window.pcConsultant.selectTrending('${config.name}')" data-config="${config.name}">
                <div class="trending-image-container">
                    <img src="${config.image}" alt="${config.name}" class="trending-image" onerror="this.src='photos/gaming pc.png'">
                    <div class="image-refresh-btn" onclick="event.stopPropagation(); window.pcConsultant.refreshImage('${config.name}')">
                        <i class="fas fa-sync-alt"></i>
                    </div>
                </div>
                <div class="trending-content">
                    <div class="trending-name">${config.name}</div>
                    <div class="trending-price">${config.price}</div>
                    <div class="trending-stats">
                        <span><i class="fas fa-eye"></i> ${config.views}</span>
                        <span><i class="fas fa-star"></i> ${config.rating}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    getRandomPhoto(photoPool) {
        return photoPool[Math.floor(Math.random() * photoPool.length)];
    }

    refreshImage(configName) {
        const photoPool = [
            "photos/gaming pc.png",
            "photos/work pc.png", 
            "photos/creater pc.png",
            "https://images.unsplash.com/photo-1591488322859-8b9114a2b2c5?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1517430815041-88540d719638?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1563013544-657b9fe1c6dc?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1603302576858-4e8b726ea6aa?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1587203215699-96a5a86f3d0e?w=200&h=150&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&h=150&fit=crop&auto=format",
            ...this.customPhotos // Include custom photos
        ];

        const trendingItem = document.querySelector(`[data-config="${configName}"]`);
        if (trendingItem) {
            const img = trendingItem.querySelector('.trending-image');
            const refreshBtn = trendingItem.querySelector('.image-refresh-btn i');
            
            // Add spinning animation to refresh button
            refreshBtn.style.animation = 'spin 0.5s ease-in-out';
            
            // Get new random photo
            const newPhoto = this.getRandomPhoto(photoPool);
            img.style.opacity = '0.5';
            
            setTimeout(() => {
                img.src = newPhoto;
                img.style.opacity = '1';
                refreshBtn.style.animation = '';
            }, 300);
        }
    }

    selectTrending(name) {
        this.showNotification(`Selected trending configuration: ${name}`);
        // Auto-fill form based on trending selection
        this.animateSelection();
    }

    animateSelection() {
        const form = this.pcForm;
        form.classList.add('pulse');
        setTimeout(() => form.classList.remove('pulse'), 1000);
    }

    startRealTimeUpdates() {
        // Update stats every 5 seconds
        setInterval(() => this.updateLiveStats(), 5000);
        
        // Update trending every 10 seconds
        setInterval(() => this.loadTrendingConfigurations(), 10000);
        
        // Auto-refresh photos every 15 seconds
        setInterval(() => this.autoRefreshPhotos(), 15000);
        
        // Add random user activity
        setInterval(() => this.simulateUserActivity(), 3000);
    }

    autoRefreshPhotos() {
        const trendingItems = document.querySelectorAll('.trending-item');
        const randomIndex = Math.floor(Math.random() * trendingItems.length);
        const randomItem = trendingItems[randomIndex];
        
        if (randomItem) {
            const configName = randomItem.dataset.config;
            if (configName) {
                this.refreshImage(configName);
                this.showNotification(`Auto-refreshed photo for ${configName}`, 'info');
            }
        }
    }

    updateLiveStats() {
        this.statNumbers.forEach(stat => {
            const currentValue = parseFloat(stat.textContent);
            const target = parseFloat(stat.dataset.target);
            const variation = (Math.random() - 0.5) * target * 0.1;
            const newValue = Math.max(0, currentValue + variation);
            
            if (stat.textContent.includes('.')) {
                stat.textContent = newValue.toFixed(1);
            } else {
                stat.textContent = Math.floor(newValue);
            }
        });
    }

    simulateUserActivity() {
        const activities = [
            "New consultation started",
            "PC recommendation generated",
            "User joined live session",
            "Configuration saved"
        ];
        
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        console.log(`Activity: ${randomActivity}`);
    }

    // Feedback Form Functions
    setRating(e) {
        this.selectedRating = parseInt(e.target.dataset.rating);
        this.updateRatingDisplay();
    }

    previewRating(e) {
        const rating = parseInt(e.target.dataset.rating);
        this.ratingStars.forEach((star, index) => {
            star.classList.toggle('active', index < rating);
        });
        
        const ratingTexts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
        this.ratingText.textContent = ratingTexts[rating];
    }

    resetRatingPreview() {
        this.updateRatingDisplay();
    }

    updateRatingDisplay() {
        this.ratingStars.forEach((star, index) => {
            star.classList.toggle('active', index < this.selectedRating);
        });
        
        const ratingTexts = ['', 'Click to rate', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
        this.ratingText.textContent = this.selectedRating > 0 ? ratingTexts[this.selectedRating] : ratingTexts[1];
    }

    handleFeedbackSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.feedbackForm);
        const feedbackData = {
            name: formData.get('name'),
            email: formData.get('email'),
            category: formData.get('category'),
            rating: this.selectedRating,
            message: formData.get('message'),
            newsletter: formData.get('newsletter') === 'on'
        };

        // Validate rating
        if (this.selectedRating === 0) {
            this.showNotification('Please provide a rating', 'error');
            return;
        }

        // Simulate form submission
        this.showNotification('Thank you for your feedback! We appreciate your input.', 'success');
        console.log('Feedback submitted:', feedbackData);
        
        // Reset form after successful submission
        setTimeout(() => {
            this.clearFeedbackForm();
        }, 2000);
    }

    clearFeedbackForm() {
        this.feedbackForm.reset();
        this.selectedRating = 0;
        this.updateRatingDisplay();
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px'
        });

        // Set background color based on type
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            info: '#6366f1'
        };
        notification.style.background = colors[type] || colors.info;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    drawPCShape() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const time = Date.now() * 0.001;

        // Animated PC monitor
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(centerX - 40, centerY - 30, 80, 50);
        
        // Screen glow effect
        const gradient = this.ctx.createRadialGradient(centerX, centerY - 5, 0, centerX, centerY - 5, 30);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(centerX - 35, centerY - 25, 70, 40);

        // Stand
        this.ctx.fillRect(centerX - 15, centerY + 20, 30, 5);
        this.ctx.fillRect(centerX - 25, centerY + 25, 50, 5);
    }

    // Original PC Consultant Functions
    showConsultationForm() {
        this.switchPage('consultation');
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.pcForm);
        const preferences = {
            budget: formData.get('budget'),
            usage: formData.get('usage'),
            portability: formData.get('portability')
        };

        this.generateRecommendations(preferences);
    }

    generateRecommendations(preferences) {
        const recommendations = this.getRecommendations(preferences);
        this.displayRecommendations(recommendations);
        this.showRecommendationsSection();
    }

    getRecommendations(preferences) {
        const { budget, usage, portability } = preferences;
        
        const pcConfigs = {
            gaming: {
                desktop: [
                    {
                        name: "Gaming Pro",
                        price: "$1,200",
                        image: "https://via.placeholder.com/300x200/ef4444/ffffff?text=Gaming+PC",
                        specs: {
                            "CPU": "Intel Core i5-12400F",
                            "GPU": "NVIDIA RTX 3060",
                            "RAM": "16GB DDR4",
                            "Storage": "512GB NVMe SSD"
                        },
                        icon: "fa-gamepad"
                    },
                    {
                        name: "Elite Gaming",
                        price: "$2,500",
                        image: "https://via.placeholder.com/300x200/dc2626/ffffff?text=Elite+Gaming",
                        specs: {
                            "CPU": "Intel Core i7-13700K",
                            "GPU": "NVIDIA RTX 4070",
                            "RAM": "32GB DDR5",
                            "Storage": "1TB NVMe SSD"
                        },
                        icon: "fa-crown"
                    }
                ],
                laptop: [
                    {
                        name: "Gaming Laptop",
                        price: "$1,800",
                        image: "https://via.placeholder.com/300x200/f97316/ffffff?text=Gaming+Laptop",
                        specs: {
                            "CPU": "Intel Core i7-12700H",
                            "GPU": "NVIDIA RTX 3060 Laptop",
                            "RAM": "16GB DDR5",
                            "Storage": "512GB NVMe SSD"
                        },
                        icon: "fa-laptop"
                    }
                ]
            },
            work: {
                desktop: [
                    {
                        name: "Office Pro",
                        price: "$800",
                        image: "https://via.placeholder.com/300x200/10b981/ffffff?text=Office+PC",
                        specs: {
                            "CPU": "Intel Core i5-12400",
                            "GPU": "Intel UHD Graphics 730",
                            "RAM": "16GB DDR4",
                            "Storage": "256GB SSD + 1TB HDD"
                        },
                        icon: "fa-briefcase"
                    }
                ],
                laptop: [
                    {
                        name: "Business Laptop",
                        price: "$1,200",
                        image: "https://via.placeholder.com/300x200/059669/ffffff?text=Business+Laptop",
                        specs: {
                            "CPU": "Intel Core i5-1235U",
                            "GPU": "Intel Iris Xe",
                            "RAM": "16GB LPDDR5",
                            "Storage": "512GB NVMe SSD"
                        },
                        icon: "fa-briefcase"
                    }
                ]
            },
            content: {
                desktop: [
                    {
                        name: "Creator PC",
                        price: "$2,000",
                        image: "https://via.placeholder.com/300x200/8b5cf6/ffffff?text=Creator+PC",
                        specs: {
                            "CPU": "AMD Ryzen 7 5800X",
                            "GPU": "NVIDIA RTX 3060 Ti",
                            "RAM": "32GB DDR4",
                            "Storage": "1TB NVMe SSD"
                        },
                        icon: "fa-palette"
                    }
                ],
                laptop: [
                    {
                        name: "Creator Laptop",
                        price: "$2,200",
                        image: "https://via.placeholder.com/300x200/7c3aed/ffffff?text=Creator+Laptop",
                        specs: {
                            "CPU": "Intel Core i7-13700H",
                            "GPU": "NVIDIA RTX 3070 Laptop",
                            "RAM": "32GB DDR5",
                            "Storage": "1TB NVMe SSD"
                        },
                        icon: "fa-laptop"
                    }
                ]
            },
            general: {
                desktop: [
                    {
                        name: "Home PC",
                        price: "$600",
                        image: "https://via.placeholder.com/300x200/6366f1/ffffff?text=Home+PC",
                        specs: {
                            "CPU": "Intel Core i3-12100",
                            "GPU": "Intel UHD Graphics 730",
                            "RAM": "8GB DDR4",
                            "Storage": "256GB SSD"
                        },
                        icon: "fa-home"
                    }
                ],
                laptop: [
                    {
                        name: "Everyday Laptop",
                        price: "$700",
                        image: "https://via.placeholder.com/300x200/4f46e5/ffffff?text=Everyday+Laptop",
                        specs: {
                            "CPU": "Intel Core i5-1235U",
                            "GPU": "Intel Iris Xe",
                            "RAM": "8GB LPDDR5",
                            "Storage": "256GB NVMe SSD"
                        },
                        icon: "fa-laptop"
                    }
                ]
            }
        };

        let recommendations = pcConfigs[usage]?.[portability] || pcConfigs.general.desktop;
        
        const budgetNum = parseInt(budget) || 1000;
        recommendations = recommendations.filter(pc => {
            const priceNum = parseInt(pc.price.replace(/[$,]/g, ''));
            return priceNum <= budgetNum;
        });

        return recommendations.slice(0, 3);
    }

    displayRecommendations(recommendations) {
        this.recommendationResults.innerHTML = '';

        recommendations.forEach((pc) => {
            const card = this.createRecommendationCard(pc);
            this.recommendationResults.appendChild(card);
        });

        if (recommendations.length === 0) {
            this.recommendationResults.innerHTML = `
                <div style="text-align: center; grid-column: 1 / -1;">
                    <h3>No recommendations found</h3>
                    <p>Try adjusting your budget or requirements</p>
                </div>
            `;
        }
    }

    createRecommendationCard(pc) {
        const card = document.createElement('div');
        card.className = 'recommendation-card';

        const specsList = Object.entries(pc.specs)
            .map(([key, value]) => `
                <li>
                    <span class="spec-label">${key}:</span>
                    <span class="spec-value">${value}</span>
                </li>
            `)
            .join('');

        card.innerHTML = `
            <div class="recommendation-header">
                <div class="recommendation-icon">
                    <i class="fas ${pc.icon}"></i>
                </div>
                <div>
                    <h3 class="recommendation-title">${pc.name}</h3>
                    <div class="recommendation-price">${pc.price}</div>
                </div>
            </div>
            <img src="${pc.image}" alt="${pc.name}" class="pc-image">
            <ul class="specs-list">
                ${specsList}
            </ul>
            <button class="cta-button" onclick="window.pcConsultant.showDetails('${pc.name}')">
                <i class="fas fa-info-circle"></i>
                View Details
            </button>
        `;

        return card;
    }

    showRecommendationsSection() {
        this.recommendationsSection.style.display = 'block';
        this.recommendationsSection.scrollIntoView({ behavior: 'smooth' });
    }

    showDetails(pcName) {
        this.showNotification(`Detailed information about ${pcName} would be shown here.`);
    }

    resetConsultation() {
        this.pcForm.reset();
        this.consultationForm.style.display = 'none';
        this.recommendationsSection.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--gradient);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            max-width: 300px;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.pcConsultant = new PCConsultant();
});
