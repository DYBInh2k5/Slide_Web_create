// Advanced Slide Editor Application
class SlideEditorApp {
    constructor() {
        this.slides = [];
        this.currentSlide = 0;
        this.mode = 'edit';
        this.theme = 'default';
        this.selectedElement = null;
        this.isDragging = false;
        this.isResizing = false;
        this.timer = null;
        this.timerSeconds = 0;
        this.history = [];
        this.historyIndex = -1;
        
        this.init();
    }

    init() {
        this.createInitialSlides();
        this.setupEventListeners();
        this.renderSlides();
        this.updateUI();
        this.startTimer();
    }

    createInitialSlides() {
        // Create sample slides with different layouts
        this.slides = [
            {
                id: 'slide-1',
                layout: 'title',
                background: '#ffffff',
                transition: 'fade',
                elements: [
                    {
                        id: 'elem-1',
                        type: 'text',
                        content: 'Slide Master Pro',
                        x: 50,
                        y: 30,
                        width: 600,
                        height: 80,
                        fontSize: '48px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textAlign: 'center',
                        animation: 'fadeIn',
                        animationDuration: 0.5
                    },
                    {
                        id: 'elem-2',
                        type: 'text',
                        content: 'Professional Slide Editor',
                        x: 50,
                        y: 50,
                        width: 600,
                        height: 60,
                        fontSize: '24px',
                        fontWeight: 'normal',
                        color: '#6b7280',
                        textAlign: 'center',
                        animation: 'slideIn',
                        animationDuration: 0.7
                    }
                ]
            },
            {
                id: 'slide-2',
                layout: 'content',
                background: '#ffffff',
                transition: 'slide',
                elements: [
                    {
                        id: 'elem-3',
                        type: 'text',
                        content: 'Key Features',
                        x: 50,
                        y: 20,
                        width: 600,
                        height: 60,
                        fontSize: '36px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textAlign: 'center',
                        animation: 'fadeIn',
                        animationDuration: 0.5
                    },
                    {
                        id: 'elem-4',
                        type: 'text',
                        content: 'Advanced editing tools\nMultiple themes\nExport options\nCollaboration features',
                        x: 50,
                        y: 40,
                        width: 600,
                        height: 200,
                        fontSize: '18px',
                        fontWeight: 'normal',
                        color: '#4b5563',
                        textAlign: 'left',
                        animation: 'slideIn',
                        animationDuration: 0.7
                    }
                ]
            },
            {
                id: 'slide-3',
                layout: 'two-column',
                background: '#ffffff',
                transition: 'zoom',
                elements: [
                    {
                        id: 'elem-5',
                        type: 'text',
                        content: 'Benefits',
                        x: 25,
                        y: 30,
                        width: 300,
                        height: 60,
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textAlign: 'center',
                        animation: 'fadeIn',
                        animationDuration: 0.5
                    },
                    {
                        id: 'elem-6',
                        type: 'text',
                        content: 'Easy to use\nProfessional results\nTime saving',
                        x: 25,
                        y: 50,
                        width: 300,
                        height: 150,
                        fontSize: '16px',
                        fontWeight: 'normal',
                        color: '#4b5563',
                        textAlign: 'left',
                        animation: 'slideIn',
                        animationDuration: 0.7
                    },
                    {
                        id: 'elem-7',
                        type: 'text',
                        content: 'Use Cases',
                        x: 65,
                        y: 30,
                        width: 300,
                        height: 60,
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                        textAlign: 'center',
                        animation: 'fadeIn',
                        animationDuration: 0.5
                    },
                    {
                        id: 'elem-8',
                        type: 'text',
                        content: 'Presentations\nTraining\nMarketing',
                        x: 65,
                        y: 50,
                        width: 300,
                        height: 150,
                        fontSize: '16px',
                        fontWeight: 'normal',
                        color: '#4b5563',
                        textAlign: 'left',
                        animation: 'slideIn',
                        animationDuration: 0.7
                    }
                ]
            }
        ];
    }

    setupEventListeners() {
        // Mode switching
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchMode(e.target.closest('.mode-btn').dataset.mode);
            });
        });

        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => this.previousSlide());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());

        // Add slide button
        document.getElementById('addSlideBtn').addEventListener('click', () => this.addSlide());

        // Layout selection
        document.querySelectorAll('.layout-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.applyLayout(e.target.closest('.layout-item').dataset.layout);
            });
        });

        // Theme selection
        document.querySelectorAll('.theme-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.applyTheme(e.target.closest('.theme-item').dataset.theme);
            });
        });

        // Editor toolbar
        this.setupToolbarEvents();

        // Properties panel
        this.setupPropertiesEvents();

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch/mouse events for drag and drop
        this.setupDragAndDrop();

        // File uploads
        this.setupFileUploads();

        // Modals
        this.setupModals();

        // Menu toggle
        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });

        // Save/Export/Share
        document.getElementById('saveBtn').addEventListener('click', () => this.savePresentation());
        document.getElementById('exportBtn').addEventListener('click', () => this.openExportModal());
        document.getElementById('shareBtn').addEventListener('click', () => this.openShareModal());
    }

    setupToolbarEvents() {
        // Text formatting buttons
        document.querySelectorAll('.toolbar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.closest('.toolbar-btn').dataset.action;
                this.handleToolbarAction(action);
            });
        });

        // Font and color controls
        document.getElementById('fontFamily').addEventListener('change', (e) => {
            this.updateSelectedElement('fontFamily', e.target.value);
        });

        document.getElementById('fontSize').addEventListener('change', (e) => {
            this.updateSelectedElement('fontSize', e.target.value);
        });

        document.getElementById('textColor').addEventListener('change', (e) => {
            this.updateSelectedElement('color', e.target.value);
        });
    }

    setupPropertiesEvents() {
        // Close properties panel
        document.getElementById('closeProperties').addEventListener('click', () => {
            document.getElementById('propertiesPanel').classList.remove('open');
        });

        // Background color
        document.getElementById('slideBgColor').addEventListener('change', (e) => {
            this.updateSlideProperty('background', e.target.value);
        });

        // Background image
        document.getElementById('bgImageBtn').addEventListener('click', () => {
            this.addBackgroundImage();
        });

        // Transition
        document.getElementById('slideTransition').addEventListener('change', (e) => {
            this.updateSlideProperty('transition', e.target.value);
        });

        // Element properties
        document.getElementById('posX').addEventListener('change', (e) => {
            this.updateSelectedElement('x', parseInt(e.target.value));
        });

        document.getElementById('posY').addEventListener('change', (e) => {
            this.updateSelectedElement('y', parseInt(e.target.value));
        });

        document.getElementById('width').addEventListener('change', (e) => {
            this.updateSelectedElement('width', parseInt(e.target.value));
        });

        document.getElementById('height').addEventListener('change', (e) => {
            this.updateSelectedElement('height', parseInt(e.target.value));
        });

        document.getElementById('opacity').addEventListener('change', (e) => {
            this.updateSelectedElement('opacity', e.target.value / 100);
        });

        // Animation properties
        document.getElementById('entranceAnim').addEventListener('change', (e) => {
            this.updateSelectedElement('animation', e.target.value);
        });

        document.getElementById('animDuration').addEventListener('change', (e) => {
            this.updateSelectedElement('animationDuration', parseFloat(e.target.value));
        });
    }

    setupDragAndDrop() {
        let startX, startY, initialX, initialY;

        document.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('slide-element')) {
                this.selectElement(e.target);
                this.isDragging = true;
                startX = e.clientX;
                startY = e.clientY;
                initialX = this.selectedElement.offsetLeft;
                initialY = this.selectedElement.offsetTop;
                e.preventDefault();
            } else if (e.target.classList.contains('resize-handle')) {
                this.isResizing = true;
                startX = e.clientX;
                startY = e.clientY;
                initialWidth = this.selectedElement.offsetWidth;
                initialHeight = this.selectedElement.offsetHeight;
                e.preventDefault();
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (this.isDragging && this.selectedElement) {
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                const newX = initialX + dx;
                const newY = initialY + dy;
                
                this.selectedElement.style.left = `${newX}px`;
                this.selectedElement.style.top = `${newY}px`;
                
                this.updateSelectedElement('x', newX);
                this.updateSelectedElement('y', newY);
                this.updatePropertiesPanel();
            } else if (this.isResizing && this.selectedElement) {
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                const newWidth = initialWidth + dx;
                const newHeight = initialHeight + dy;
                
                this.selectedElement.style.width = `${newWidth}px`;
                this.selectedElement.style.height = `${newHeight}px`;
                
                this.updateSelectedElement('width', newWidth);
                this.updateSelectedElement('height', newHeight);
                this.updatePropertiesPanel();
            }
        });

        document.addEventListener('mouseup', () => {
            if (this.isDragging || this.isResizing) {
                this.saveToHistory();
            }
            this.isDragging = false;
            this.isResizing = false;
        });
    }

    setupFileUploads() {
        document.getElementById('imageUpload').addEventListener('change', (e) => {
            this.handleImageUpload(e.target.files[0]);
        });

        document.getElementById('videoUpload').addEventListener('change', (e) => {
            this.handleVideoUpload(e.target.files[0]);
        });

        document.getElementById('pptxUpload').addEventListener('change', (e) => {
            this.handlePowerPointImport(e.target.files[0]);
        });
    }

    setupModals() {
        // Export modal
        document.getElementById('closeExportModal').addEventListener('click', () => {
            this.closeModal('exportModal');
        });

        document.querySelectorAll('.export-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const format = e.target.closest('.export-option').dataset.format;
                this.exportPresentation(format);
            });
        });

        // Share modal
        document.getElementById('closeShareModal').addEventListener('click', () => {
            this.closeModal('shareModal');
        });

        document.getElementById('copyLinkBtn').addEventListener('click', () => {
            this.copyShareLink();
        });

        // Close modals on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }

    handleToolbarAction(action) {
        if (!this.selectedElement) return;

        switch (action) {
            case 'bold':
                this.toggleTextStyle('fontWeight', 'bold');
                break;
            case 'italic':
                this.toggleTextStyle('fontStyle', 'italic');
                break;
            case 'underline':
                this.toggleTextStyle('textDecoration', 'underline');
                break;
            case 'align-left':
                this.updateSelectedElement('textAlign', 'left');
                break;
            case 'align-center':
                this.updateSelectedElement('textAlign', 'center');
                break;
            case 'align-right':
                this.updateSelectedElement('textAlign', 'right');
                break;
            case 'add-text':
                this.addTextElement();
                break;
            case 'add-image':
                document.getElementById('imageUpload').click();
                break;
            case 'add-video':
                document.getElementById('videoUpload').click();
                break;
            case 'add-chart':
                this.addChartElement();
                break;
            case 'undo':
                this.undo();
                break;
            case 'redo':
                this.redo();
                break;
        }
    }

    toggleTextStyle(property, value) {
        if (!this.selectedElement) return;
        
        const current = this.selectedElement.style[property];
        const newValue = current === value ? '' : value;
        this.selectedElement.style[property] = newValue;
        this.updateSelectedElement(property, newValue);
        this.saveToHistory();
    }

    switchMode(mode) {
        this.mode = mode;
        
        // Update mode buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });

        // Update UI based on mode
        const editorArea = document.querySelector('.editor-area');
        const canvas = document.querySelector('.canvas-container');
        
        switch (mode) {
            case 'edit':
                editorArea.style.display = 'flex';
                document.querySelector('.editor-toolbar').style.display = 'flex';
                document.getElementById('presentationControls').style.display = 'flex';
                break;
            case 'present':
                editorArea.style.display = 'flex';
                document.querySelector('.editor-toolbar').style.display = 'none';
                document.getElementById('presentationControls').style.display = 'flex';
                this.enterPresentationMode();
                break;
            case 'overview':
                this.showOverview();
                break;
        }
    }

    renderSlides() {
        const wrapper = document.getElementById('slidesWrapper');
        const slidesList = document.getElementById('slidesList');
        
        wrapper.innerHTML = '';
        slidesList.innerHTML = '';

        this.slides.forEach((slide, index) => {
            // Render main slide
            const slideEl = this.createSlideElement(slide, index);
            wrapper.appendChild(slideEl);

            // Render thumbnail
            const thumbnail = this.createSlideThumbnail(slide, index);
            slidesList.appendChild(thumbnail);
        });

        this.showSlide(this.currentSlide);
    }

    createSlideElement(slide, index) {
        const slideEl = document.createElement('div');
        slideEl.className = 'slide';
        slideEl.dataset.slideId = slide.id;
        slideEl.style.background = slide.background;

        const content = document.createElement('div');
        content.className = 'slide-content';
        content.contentEditable = this.mode === 'edit';

        slide.elements.forEach(element => {
            const elementEl = this.createElementElement(element);
            content.appendChild(elementEl);
        });

        slideEl.appendChild(content);
        return slideEl;
    }

    createElementElement(element) {
        const elementEl = document.createElement('div');
        elementEl.className = `slide-element ${element.type}`;
        elementEl.dataset.elementId = element.id;
        elementEl.style.left = `${element.x}px`;
        elementEl.style.top = `${element.y}%`;
        elementEl.style.width = `${element.width}px`;
        elementEl.style.height = `${element.height}px`;
        elementEl.style.fontSize = element.fontSize;
        elementEl.style.fontWeight = element.fontWeight;
        elementEl.style.color = element.color;
        elementEl.style.textAlign = element.textAlign;
        
        if (element.animation && element.animation !== 'none') {
            elementEl.style.animation = `${element.animation} ${element.animationDuration}s ease-out`;
        }

        if (element.type === 'text') {
            elementEl.contentEditable = this.mode === 'edit';
            elementEl.innerHTML = element.content.replace(/\n/g, '<br>');
        } else if (element.type === 'image') {
            elementEl.innerHTML = `<img src="${element.src}" style="max-width: 100%; max-height: 100%; object-fit: contain;">`;
        } else if (element.type === 'video') {
            elementEl.innerHTML = `<video src="${element.src}" controls style="max-width: 100%; max-height: 100%;"></video>`;
        } else if (element.type === 'chart') {
            elementEl.innerHTML = this.createChartHTML(element.chartData);
        }

        // Add resize handle for selected elements
        const resizeHandle = document.createElement('div');
        resizeHandle.className = 'resize-handle';
        elementEl.appendChild(resizeHandle);

        // Add event listeners
        elementEl.addEventListener('click', (e) => {
            e.stopPropagation();
            this.selectElement(elementEl);
        });

        elementEl.addEventListener('dblclick', (e) => {
            if (elementEl.contentEditable !== 'false') {
                elementEl.focus();
            }
        });

        return elementEl;
    }

    createSlideThumbnail(slide, index) {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'slide-thumbnail';
        thumbnail.dataset.slideIndex = index;
        
        if (index === this.currentSlide) {
            thumbnail.classList.add('active');
        }

        const slideNumber = document.createElement('div');
        slideNumber.className = 'slide-number';
        slideNumber.textContent = index + 1;
        thumbnail.appendChild(slideNumber);

        const preview = document.createElement('div');
        preview.className = 'thumbnail-preview';
        preview.innerHTML = `
            <div style="font-size: 8px; color: #6b7280; text-align: center;">
                ${slide.elements[0]?.content?.substring(0, 20) || 'Empty slide'}...
            </div>
        `;
        thumbnail.appendChild(preview);

        thumbnail.addEventListener('click', () => {
            this.goToSlide(index);
        });

        return thumbnail;
    }

    createChartHTML(data) {
        // Simple bar chart implementation
        const maxValue = Math.max(...data.values);
        return data.values.map((value, index) => `
            <div style="display: inline-block; margin: 0 2px; vertical-align: bottom;">
                <div style="width: 20px; height: ${(value / maxValue) * 100}px; background: #6366f1; margin-bottom: 2px;"></div>
                <div style="font-size: 10px; text-align: center;">${data.labels[index]}</div>
            </div>
        `).join('');
    }

    selectElement(elementEl) {
        // Remove previous selection
        document.querySelectorAll('.slide-element').forEach(el => {
            el.classList.remove('selected');
        });

        // Add selection to current element
        elementEl.classList.add('selected');
        this.selectedElement = elementEl;

        // Update properties panel
        this.updatePropertiesPanel();
        
        // Open properties panel if closed
        document.getElementById('propertiesPanel').classList.add('open');
    }

    updatePropertiesPanel() {
        if (!this.selectedElement) return;

        const elementId = this.selectedElement.dataset.elementId;
        const slide = this.slides[this.currentSlide];
        const element = slide.elements.find(el => el.id === elementId);

        if (!element) return;

        // Update position inputs
        document.getElementById('posX').value = element.x;
        document.getElementById('posY').value = element.y;
        document.getElementById('width').value = element.width;
        document.getElementById('height').value = element.height;
        document.getElementById('opacity').value = (element.opacity || 1) * 100;

        // Update animation inputs
        document.getElementById('entranceAnim').value = element.animation || 'none';
        document.getElementById('animDuration').value = element.animationDuration || 0.5;
    }

    updateSelectedElement(property, value) {
        if (!this.selectedElement) return;

        const elementId = this.selectedElement.dataset.elementId;
        const slide = this.slides[this.currentSlide];
        const element = slide.elements.find(el => el.id === elementId);

        if (element) {
            element[property] = value;
            
            // Update DOM element
            switch (property) {
                case 'x':
                    this.selectedElement.style.left = `${value}px`;
                    break;
                case 'y':
                    this.selectedElement.style.top = `${value}%`;
                    break;
                case 'width':
                    this.selectedElement.style.width = `${value}px`;
                    break;
                case 'height':
                    this.selectedElement.style.height = `${value}px`;
                    break;
                case 'color':
                    this.selectedElement.style.color = value;
                    break;
                case 'fontSize':
                    this.selectedElement.style.fontSize = value;
                    break;
                case 'fontWeight':
                    this.selectedElement.style.fontWeight = value;
                    break;
                case 'textAlign':
                    this.selectedElement.style.textAlign = value;
                    break;
                case 'opacity':
                    this.selectedElement.style.opacity = value;
                    break;
                case 'animation':
                    if (value && value !== 'none') {
                        this.selectedElement.style.animation = `${value} ${element.animationDuration}s ease-out`;
                    } else {
                        this.selectedElement.style.animation = 'none';
                    }
                    break;
                case 'animationDuration':
                    if (element.animation && element.animation !== 'none') {
                        this.selectedElement.style.animation = `${element.animation} ${value}s ease-out`;
                    }
                    break;
            }
        }
    }

    updateSlideProperty(property, value) {
        const slide = this.slides[this.currentSlide];
        slide[property] = value;

        if (property === 'background') {
            const slideEl = document.querySelector(`[data-slide-id="${slide.id}"]`);
            if (slideEl) {
                slideEl.style.background = value;
            }
        }
    }

    showSlide(index) {
        if (index < 0 || index >= this.slides.length) return;

        // Update slide classes
        document.querySelectorAll('.slide').forEach((slide, i) => {
            slide.classList.remove('active', 'prev', 'next');
            
            if (i === index) {
                slide.classList.add('active');
            } else if (i < index) {
                slide.classList.add('prev');
            } else {
                slide.classList.add('next');
            }
        });

        // Update thumbnails
        document.querySelectorAll('.slide-thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });

        this.currentSlide = index;
        this.updateUI();
    }

    nextSlide() {
        if (this.currentSlide < this.slides.length - 1) {
            this.showSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.showSlide(this.currentSlide - 1);
        }
    }

    goToSlide(index) {
        this.showSlide(index);
    }

    addSlide() {
        const newSlide = {
            id: `slide-${this.slides.length + 1}`,
            layout: 'title',
            background: '#ffffff',
            transition: 'fade',
            elements: [
                {
                    id: `elem-${Date.now()}`,
                    type: 'text',
                    content: 'New Slide',
                    x: 50,
                    y: 40,
                    width: 600,
                    height: 80,
                    fontSize: '36px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                    textAlign: 'center',
                    animation: 'fadeIn',
                    animationDuration: 0.5
                }
            ]
        };

        this.slides.push(newSlide);
        this.renderSlides();
        this.goToSlide(this.slides.length - 1);
        this.saveToHistory();
    }

    applyLayout(layout) {
        const slide = this.slides[this.currentSlide];
        slide.layout = layout;

        // Apply layout template
        switch (layout) {
            case 'title':
                this.applyTitleLayout(slide);
                break;
            case 'content':
                this.applyContentLayout(slide);
                break;
            case 'two-column':
                this.applyTwoColumnLayout(slide);
                break;
            case 'image':
                this.applyImageLayout(slide);
                break;
        }

        this.renderSlides();
        this.saveToHistory();
    }

    applyTitleLayout(slide) {
        slide.elements = [
            {
                id: `elem-${Date.now()}-1`,
                type: 'text',
                content: 'Title Slide',
                x: 50,
                y: 30,
                width: 600,
                height: 80,
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#1f2937',
                textAlign: 'center',
                animation: 'fadeIn',
                animationDuration: 0.5
            },
            {
                id: `elem-${Date.now()}-2`,
                type: 'text',
                content: 'Subtitle text here',
                x: 50,
                y: 50,
                width: 600,
                height: 60,
                fontSize: '24px',
                fontWeight: 'normal',
                color: '#6b7280',
                textAlign: 'center',
                animation: 'slideIn',
                animationDuration: 0.7
            }
        ];
    }

    applyContentLayout(slide) {
        slide.elements = [
            {
                id: `elem-${Date.now()}-1`,
                type: 'text',
                content: 'Content Title',
                x: 50,
                y: 20,
                width: 600,
                height: 60,
                fontSize: '36px',
                fontWeight: 'bold',
                color: '#1f2937',
                textAlign: 'center',
                animation: 'fadeIn',
                animationDuration: 0.5
            },
            {
                id: `elem-${Date.now()}-2`,
                type: 'text',
                content: 'Your content goes here.\n\nAdd bullet points, paragraphs, or other text elements.',
                x: 50,
                y: 40,
                width: 600,
                height: 200,
                fontSize: '18px',
                fontWeight: 'normal',
                color: '#4b5563',
                textAlign: 'left',
                animation: 'slideIn',
                animationDuration: 0.7
            }
        ];
    }

    applyTwoColumnLayout(slide) {
        slide.elements = [
            {
                id: `elem-${Date.now()}-1`,
                type: 'text',
                content: 'Left Column',
                x: 25,
                y: 30,
                width: 300,
                height: 60,
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#1f2937',
                textAlign: 'center',
                animation: 'fadeIn',
                animationDuration: 0.5
            },
            {
                id: `elem-${Date.now()}-2`,
                type: 'text',
                content: 'Left content',
                x: 25,
                y: 50,
                width: 300,
                height: 150,
                fontSize: '16px',
                fontWeight: 'normal',
                color: '#4b5563',
                textAlign: 'left',
                animation: 'slideIn',
                animationDuration: 0.7
            },
            {
                id: `elem-${Date.now()}-3`,
                type: 'text',
                content: 'Right Column',
                x: 65,
                y: 30,
                width: 300,
                height: 60,
                fontSize: '28px',
                fontWeight: 'bold',
                color: '#1f2937',
                textAlign: 'center',
                animation: 'fadeIn',
                animationDuration: 0.5
            },
            {
                id: `elem-${Date.now()}-4`,
                type: 'text',
                content: 'Right content',
                x: 65,
                y: 50,
                width: 300,
                height: 150,
                fontSize: '16px',
                fontWeight: 'normal',
                color: '#4b5563',
                textAlign: 'left',
                animation: 'slideIn',
                animationDuration: 0.7
            }
        ];
    }

    applyImageLayout(slide) {
        slide.elements = [
            {
                id: `elem-${Date.now()}-1`,
                type: 'text',
                content: 'Image Title',
                x: 50,
                y: 20,
                width: 600,
                height: 60,
                fontSize: '36px',
                fontWeight: 'bold',
                color: '#1f2937',
                textAlign: 'center',
                animation: 'fadeIn',
                animationDuration: 0.5
            },
            {
                id: `elem-${Date.now()}-2`,
                type: 'image',
                src: 'https://via.placeholder.com/400x300/6366f1/ffffff?text=Image+Placeholder',
                x: 50,
                y: 40,
                width: 400,
                height: 300,
                animation: 'zoomIn',
                animationDuration: 0.7
            }
        ];
    }

    applyTheme(theme) {
        this.theme = theme;
        
        // Update theme selection
        document.querySelectorAll('.theme-item').forEach(item => {
            item.classList.toggle('active', item.dataset.theme === theme);
        });

        // Apply theme to body
        document.body.className = theme === 'dark' ? 'theme-dark' : '';

        // Update slide colors based on theme
        this.slides.forEach(slide => {
            switch (theme) {
                case 'dark':
                    slide.background = '#1a202c';
                    slide.elements.forEach(element => {
                        if (element.type === 'text') {
                            element.color = '#f7fafc';
                        }
                    });
                    break;
                case 'business':
                    slide.background = '#ffffff';
                    slide.elements.forEach(element => {
                        if (element.type === 'text') {
                            element.color = '#2b6cb0';
                        }
                    });
                    break;
                case 'creative':
                    slide.background = '#fef3c7';
                    slide.elements.forEach(element => {
                        if (element.type === 'text') {
                            element.color = '#92400e';
                        }
                    });
                    break;
                default:
                    slide.background = '#ffffff';
                    slide.elements.forEach(element => {
                        if (element.type === 'text') {
                            element.color = '#1f2937';
                        }
                    });
            }
        });

        this.renderSlides();
    }

    addTextElement() {
        const newElement = {
            id: `elem-${Date.now()}`,
            type: 'text',
            content: 'New Text',
            x: 50,
            y: 50,
            width: 200,
            height: 50,
            fontSize: '16px',
            fontWeight: 'normal',
            color: '#1f2937',
            textAlign: 'left',
            animation: 'fadeIn',
            animationDuration: 0.5
        };

        this.slides[this.currentSlide].elements.push(newElement);
        this.renderSlides();
        this.saveToHistory();
    }

    addChartElement() {
        const chartData = {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            values: [65, 85, 45, 90]
        };

        const newElement = {
            id: `elem-${Date.now()}`,
            type: 'chart',
            chartData: chartData,
            x: 50,
            y: 40,
            width: 400,
            height: 200,
            animation: 'fadeIn',
            animationDuration: 0.5
        };

        this.slides[this.currentSlide].elements.push(newElement);
        this.renderSlides();
        this.saveToHistory();
    }

    handleImageUpload(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const newElement = {
                id: `elem-${Date.now()}`,
                type: 'image',
                src: e.target.result,
                x: 50,
                y: 40,
                width: 400,
                height: 300,
                animation: 'fadeIn',
                animationDuration: 0.5
            };

            this.slides[this.currentSlide].elements.push(newElement);
            this.renderSlides();
            this.saveToHistory();
        };
        reader.readAsDataURL(file);
    }

    handleVideoUpload(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const newElement = {
                id: `elem-${Date.now()}`,
                type: 'video',
                src: e.target.result,
                x: 50,
                y: 40,
                width: 400,
                height: 300,
                animation: 'fadeIn',
                animationDuration: 0.5
            };

            this.slides[this.currentSlide].elements.push(newElement);
            this.renderSlides();
            this.saveToHistory();
        };
        reader.readAsDataURL(file);
    }

    handlePowerPointImport(file) {
        // This would require a library like pptx2json or similar
        // For now, just show a placeholder implementation
        alert('PowerPoint import requires additional library support. This feature is coming soon!');
    }

    addBackgroundImage() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const slide = this.slides[this.currentSlide];
                    slide.backgroundImage = event.target.result;
                    const slideEl = document.querySelector(`[data-slide-id="${slide.id}"]`);
                    if (slideEl) {
                        slideEl.style.backgroundImage = `url(${event.target.result})`;
                        slideEl.style.backgroundSize = 'cover';
                        slideEl.style.backgroundPosition = 'center';
                    }
                    this.saveToHistory();
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    }

    handleKeyboard(e) {
        if (this.mode === 'present') {
            switch(e.key) {
                case ' ':
                case 'ArrowRight':
                case 'PageDown':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'PageUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'Escape':
                    this.switchMode('edit');
                    break;
            }
        } else if (this.mode === 'edit') {
            // Handle editing shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'z':
                        e.preventDefault();
                        this.undo();
                        break;
                    case 'y':
                        e.preventDefault();
                        this.redo();
                        break;
                    case 's':
                        e.preventDefault();
                        this.savePresentation();
                        break;
                }
            }
        }
    }

    saveToHistory() {
        // Remove any states after current index
        this.history = this.history.slice(0, this.historyIndex + 1);
        
        // Add current state
        this.history.push(JSON.stringify(this.slides));
        this.historyIndex++;
        
        // Limit history size
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
    }

    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.slides = JSON.parse(this.history[this.historyIndex]);
            this.renderSlides();
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.slides = JSON.parse(this.history[this.historyIndex]);
            this.renderSlides();
        }
    }

    savePresentation() {
        const presentationData = {
            slides: this.slides,
            theme: this.theme,
            currentSlide: this.currentSlide,
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('slideEditorPresentation', JSON.stringify(presentationData));
        
        // Show save confirmation
        this.showNotification('Presentation saved successfully!');
    }

    loadPresentation() {
        const saved = localStorage.getItem('slideEditorPresentation');
        if (saved) {
            const data = JSON.parse(saved);
            this.slides = data.slides || [];
            this.theme = data.theme || 'default';
            this.currentSlide = data.currentSlide || 0;
            
            this.applyTheme(this.theme);
            this.renderSlides();
            this.goToSlide(this.currentSlide);
        }
    }

    exportPresentation(format) {
        switch (format) {
            case 'pdf':
                this.exportToPDF();
                break;
            case 'pptx':
                this.exportToPowerPoint();
                break;
            case 'images':
                this.exportToImages();
                break;
            case 'json':
                this.exportToJSON();
                break;
        }
        
        this.closeModal('exportModal');
    }

    exportToPDF() {
        // Implementation using jsPDF and html2canvas
        const { jsPDF } = window.jspdf;
        
        this.slides.forEach((slide, index) => {
            const slideEl = document.querySelector(`[data-slide-id="${slide.id}"]`);
            
            html2canvas(slideEl).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF();
                pdf.addImage(imgData, 'PNG', 0, 0, 210, 148);
                
                if (index === 0) {
                    pdf.save('presentation.pdf');
                } else {
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, 0, 210, 148);
                }
            });
        });
    }

    exportToPowerPoint() {
        // This would require a library like pptxgenjs
        alert('PowerPoint export requires additional library support. This feature is coming soon!');
    }

    exportToImages() {
        this.slides.forEach((slide, index) => {
            const slideEl = document.querySelector(`[data-slide-id="${slide.id}"]`);
            
            html2canvas(slideEl).then(canvas => {
                const link = document.createElement('a');
                link.download = `slide-${index + 1}.png`;
                link.href = canvas.toDataURL();
                link.click();
            });
        });
    }

    exportToJSON() {
        const presentationData = {
            slides: this.slides,
            theme: this.theme,
            currentSlide: this.currentSlide,
            timestamp: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(presentationData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const link = document.createElement('a');
        link.setAttribute('href', dataUri);
        link.setAttribute('download', 'presentation.json');
        link.click();
    }

    openExportModal() {
        document.getElementById('exportModal').classList.add('open');
    }

    openShareModal() {
        // Generate share link
        const shareLink = `${window.location.origin}${window.location.pathname}?presentation=${btoa(JSON.stringify(this.slides))}`;
        document.getElementById('shareLink').value = shareLink;
        document.getElementById('shareModal').classList.add('open');
    }

    copyShareLink() {
        const shareLink = document.getElementById('shareLink');
        shareLink.select();
        document.execCommand('copy');
        this.showNotification('Share link copied to clipboard!');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('open');
    }

    showOverview() {
        // Implementation for overview mode
        alert('Overview mode coming soon!');
    }

    enterPresentationMode() {
        // Hide editing elements
        document.querySelectorAll('.slide-element').forEach(el => {
            el.style.border = 'none';
            el.classList.remove('selected');
        });
        
        // Hide panels
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('propertiesPanel').classList.remove('open');
    }

    startTimer() {
        this.timer = setInterval(() => {
            this.timerSeconds++;
            const minutes = Math.floor(this.timerSeconds / 60);
            const seconds = this.timerSeconds % 60;
            document.getElementById('timerText').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    resetTimer() {
        this.stopTimer();
        this.timerSeconds = 0;
        document.getElementById('timerText').textContent = '00:00';
        this.startTimer();
    }

    showNotification(message) {
        // Simple notification implementation
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    updateUI() {
        // Update slide counter
        document.getElementById('currentSlide').textContent = this.currentSlide + 1;
        document.getElementById('totalSlides').textContent = this.slides.length;

        // Update progress bar
        const progress = ((this.currentSlide + 1) / this.slides.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const app = new SlideEditorApp();
    
    // Make app globally accessible
    window.slideEditorApp = app;
    
    // Load saved presentation if exists
    app.loadPresentation();
    
    // Auto-save every 30 seconds
    setInterval(() => {
        app.savePresentation();
    }, 30000);
});

// Prevent scrolling with arrow keys
window.addEventListener('keydown', (e) => {
    if(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
    }
});
