let activeWindow = null;
        let isDragging = false;
        let isResizing = false;
        let currentWindow = null;
        let offsetX, offsetY;
        let startX, startY, startWidth, startHeight;
        let zIndexCounter = 100;

        // Make windows draggable
        document.querySelectorAll('.window').forEach(window => {
            const header = window.querySelector('.window-header');
            const resizeHandle = window.querySelector('.resize-handle');
            
            // DragMouse
            header.addEventListener('mousedown', (e) => {
                if (e.target.classList.contains('control-btn')) return;
                
                isDragging = true;
                currentWindow = window;
                setActiveWindow(window);
                
                const rect = window.getBoundingClientRect();
                offsetX = e.clientX - rect.left;
                offsetY = e.clientY - rect.top;
                
                window.style.cursor = 'grabbing';
                header.style.cursor = 'grabbing';
            });

            // Redimentionner
            if (resizeHandle) {
                resizeHandle.addEventListener('mousedown', (e) => {
                    e.stopPropagation();
                    isResizing = true;
                    currentWindow = window;
                    setActiveWindow(window);
                    
                    startX = e.clientX;
                    startY = e.clientY;
                    startWidth = parseInt(window.style.width);
                    startHeight = window.offsetHeight;
                });
            }

            // Click to activate
            window.addEventListener('mousedown', () => {
                setActiveWindow(window);
            });
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging && currentWindow) {
                const x = e.clientX - offsetX;
                const y = e.clientY - offsetY;
                
                currentWindow.style.left = `${x}px`;
                currentWindow.style.top = `${y}px`;
            }
            
            if (isResizing && currentWindow) {
                const width = startWidth + (e.clientX - startX);
                const height = startHeight + (e.clientY - startY);
                
                if (width > 300) currentWindow.style.width = `${width}px`;
                if (height > 200) currentWindow.style.height = `${height}px`;
            }
        });

        document.addEventListener('mouseup', () => {
            if (currentWindow) {
                currentWindow.style.cursor = 'auto';
                const header = currentWindow.querySelector('.window-header');
                if (header) header.style.cursor = 'move';
            }
            
            isDragging = false;
            isResizing = false;
            currentWindow = null;
        });

        function setActiveWindow(window) {
            document.querySelectorAll('.window').forEach(w => {
                w.classList.remove('active');
            });
            window.classList.add('active');
            window.style.zIndex = ++zIndexCounter;
            activeWindow = window;
        }

        function minimizeWindow(windowId) {
            const window = document.getElementById(windowId);
            window.classList.add('minimized');
        }

        function openWindow(windowId) {
            console.log('Opening window:', windowId);
            const window = document.getElementById(windowId);
            if (!window) {
                console.error('Window not found:', windowId);
                return;
            }
            console.log('Window found, removing minimized class');
            window.classList.remove('minimized');
            setActiveWindow(window);
            
            // Animate window opening
            window.style.opacity = '0';
            window.style.transform = 'scale(0.9)';
            setTimeout(() => {
                window.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                window.style.opacity = '1';
                window.style.transform = 'scale(1)';
            }, 10);
        }

        // Set initial active window
        // setActiveWindow(document.getElementById('window1'));

        // Desktop icon double-click func
        console.log('Setting up desktop icons...');
        const icons = document.querySelectorAll('.desktop-icon');
        console.log('Found icons:', icons.length);
        
        icons.forEach((icon, index) => {
            console.log('Setting up icon', index);
            
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const windowId = this.getAttribute('data-window');
                console.log('Icon clicked!', windowId);
                openWindow(windowId);
            });
            
            icon.addEventListener('dblclick', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const windowId = this.getAttribute('data-window');
                console.log('Icon double-clicked!', windowId);
                openWindow(windowId);
            });
        });

        // Click handlers buttons
        document.querySelectorAll('.mod-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const rect = btn.getBoundingClientRect();
                const ripple = document.createElement('div');
                ripple.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: rgba(255,255,255,0.5);
                    border-radius: 50%;
                    pointer-events: none;
                    left: ${rect.left + rect.width/2}px;
                    top: ${rect.top + rect.height/2}px;
                    transform: translate(-50%, -50%);
                    animation: ripple 0.6s ease-out;
                `;
                document.body.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    width: 100px;
                    height: 100px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Footer icon interactions
        document.querySelectorAll('.footer-icon').forEach(icon => {
            icon.addEventListener('click', function() {
                this.style.transform = 'scale(0.9) translateY(-2px)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });