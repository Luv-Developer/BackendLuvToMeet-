// Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Create more floating elements
            createFloatingElements();
            
            // Initialize stats with animation
            animateStats();
            
            // Start live stats updates
            startLiveUpdates();
        });

        // Button click handlers
        document.getElementById('loginBtn').addEventListener('click', function() {
            animateButton(this);
            setTimeout(() => {
            }, 800);
        });

        document.getElementById('registerBtn').addEventListener('click', function() {
            animateButton(this);
            
            setTimeout(() => {
            }, 800);
        });

        document.getElementById('profileBtn').addEventListener('click', function() {
            animateButton(this);
            setTimeout(() => {
            }, 800);
        });

        document.getElementById('createRoomBtn').addEventListener('click', function() {
            animateButton(this);
            
            // Show room creation modal
           // sh00owRoomCreationModal();
        });

        document.getElementById('enterRoomBtn').addEventListener('click', function() {
            animateButton(this);
            
            // Show room entry modal
          //  showRoomEntryModal();
        });

        // Button animation
        function animateButton(button) {
            // Add click animation
            button.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                button.style.transform = 'translateY(-5px) scale(1)';
            }, 150);
        }

        // Create floating elements
        function createFloatingElements() {
            const container = document.body;
            const callElements = ['video-bubble', 'video-window', 'call-control'];
            
            for (let i = 0; i < 12; i++) {
                const element = document.createElement('div');
                const type = callElements[Math.floor(Math.random() * callElements.length)];
                
                element.className = `call-element ${type}`;
                
                // Random size and position
                let size, width, height;
                
                if (type === 'video-bubble') {
                    size = Math.floor(Math.random() * 80) + 40;
                    width = size;
                    height = size;
                } else if (type === 'video-window') {
                    size = Math.floor(Math.random() * 100) + 60;
                    width = size * 1.5;
                    height = size;
                } else { // call-control
                    size = Math.floor(Math.random() * 50) + 30;
                    width = size;
                    height = size;
                    
                    // Add random icon
                    const icons = ['fa-microphone', 'fa-video', 'fa-phone', 'fa-user-friends', 'fa-cog', 'fa-volume-up'];
                    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
                    element.innerHTML = `<i class="fas ${randomIcon}"></i>`;
                    
                    // Random background color
                    const colors = [
                        'rgba(116, 185, 255, 0.2)',
                        'rgba(255, 118, 117, 0.2)',
                        'rgba(0, 184, 148, 0.2)',
                        'rgba(253, 203, 110, 0.2)',
                        'rgba(162, 155, 254, 0.2)'
                    ];
                    element.style.background = colors[Math.floor(Math.random() * colors.length)];
                    element.style.borderColor = colors[Math.floor(Math.random() * colors.length)].replace('0.2', '0.4');
                }
                
                const left = Math.floor(Math.random() * 90);
                const top = Math.floor(Math.random() * 90);
                const animationDelay = Math.random() * 5;
                
                element.style.cssText = `
                    width: ${width}px;
                    height: ${height}px;
                    top: ${top}%;
                    left: ${left}%;
                    animation-delay: ${animationDelay}s;
                `;
                
                container.appendChild(element);
            }
        }

        // Animate stats on load
        function animateStats() {
            const stats = {
                usersOnline: 12584,
                callsToday: 3247,
                totalUsers: 89432
            };
            
            // Animate each stat
            Object.keys(stats).forEach((statId, index) => {
                const element = document.getElementById(statId);
                const targetValue = stats[statId];
                let current = 0;
                const increment = targetValue / 40;
                const delay = 300 + (index * 200);
                
                setTimeout(() => {
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= targetValue) {
                            element.textContent = targetValue.toLocaleString();
                            clearInterval(timer);
                        } else {
                            element.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 30);
                }, delay);
            });
        }

        // Start live updates for stats
        function startLiveUpdates() {
            setInterval(() => {
                // Randomly update online users
                const usersOnlineElement = document.getElementById('usersOnline');
                let currentUsers = parseInt(usersOnlineElement.textContent.replace(/,/g, ''));
                
                // Random change between -50 and +50
                const change = Math.floor(Math.random() * 100) - 50;
                currentUsers += change;
                
                // Keep within reasonable bounds
                if (currentUsers < 12000) currentUsers = 12000;
                if (currentUsers > 13000) currentUsers = 13000;
                
                usersOnlineElement.textContent = currentUsers.toLocaleString();
                
                // Update calls today every few updates
                if (Math.random() > 0.7) {
                    const callsTodayElement = document.getElementById('callsToday');
                    let currentCalls = parseInt(callsTodayElement.textContent.replace(/,/g, ''));
                    currentCalls += Math.floor(Math.random() * 10);
                    callsTodayElement.textContent = currentCalls.toLocaleString();
                }
            }, 5000);
        }

        // Show room creation modal
        function showRoomCreationModal() {
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <h3><i class="fas fa-plus-circle"></i> Create New Room</h3>
                    <p>Enter a name for your new video conference room:</p>
                    <input type="text" id="roomName" placeholder="e.g., Team Meeting, Family Chat" maxlength="30">
                    <div class="modal-actions">
                        <button class="modal-btn cancel-btn">Cancel</button>
                        <button class="modal-btn create-btn">Create Room</button>
                    </div>
                </div>
            `;
            
            // Style the modal
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(5px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease-out;
            `;
            
            const modalContent = modal.querySelector('.modal-content');
            modalContent.style.cssText = `
                background: rgba(255, 255, 255, 0.12);
                backdrop-filter: blur(15px);
                border-radius: 20px;
                border: 1px solid rgba(255, 255, 255, 0.25);
                padding: 40px;
                max-width: 500px;
                width: 90%;
                color: white;
                animation: slideInUp 0.4s ease-out;
            `;
            
            modalContent.querySelector('h3').style.cssText = `
                font-size: 28px;
                margin-bottom: 20px;
                color: #ff7675;
                display: flex;
                align-items: center;
                gap: 15px;
            `;
            
            modalContent.querySelector('p').style.cssText = `
                margin-bottom: 25px;
                color: rgba(255, 255, 255, 0.9);
                font-size: 17px;
            `;
            
            const roomInput = modalContent.querySelector('input');
            roomInput.style.cssText = `
                width: 100%;
                padding: 18px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 12px;
                color: white;
                font-size: 16px;
                margin-bottom: 30px;
                outline: none;
                transition: all 0.3s;
            `;
            
            roomInput.addEventListener('focus', function() {
                this.style.borderColor = '#74b9ff';
                this.style.boxShadow = '0 0 0 3px rgba(116, 185, 255, 0.2)';
            });
            
            roomInput.addEventListener('blur', function() {
                this.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                this.style.boxShadow = 'none';
            });
            
            const modalActions = modalContent.querySelector('.modal-actions');
            modalActions.style.cssText = `
                display: flex;
                gap: 15px;
                justify-content: flex-end;
            `;
            
            const modalButtons = modalContent.querySelectorAll('.modal-btn');
            modalButtons.forEach(btn => {
                btn.style.cssText = `
                    padding: 14px 28px;
                    border-radius: 12px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    border: none;
                    transition: all 0.3s;
                `;
                
                if (btn.classList.contains('cancel-btn')) {
                    btn.style.background = 'rgba(255, 255, 255, 0.1)';
                    btn.style.color = 'white';
                    
                    btn.addEventListener('mouseenter', function() {
                        this.style.background = 'rgba(255, 255, 255, 0.2)';
                    });
                    
                    btn.addEventListener('mouseleave', function() {
                        this.style.background = 'rgba(255, 255, 255, 0.1)';
                    });
                    
                    btn.addEventListener('click', function() {
                        document.body.removeChild(modal);
                    });
                }
                
                if (btn.classList.contains('create-btn')) {
                    btn.style.background = 'linear-gradient(45deg, #ff7675, #e17055)';
                    btn.style.color = 'white';
                    
                    btn.addEventListener('mouseenter', function() {
                        this.style.transform = 'translateY(-3px)';
                        this.style.boxShadow = '0 10px 25px rgba(255, 118, 117, 0.3)';
                    });
                    
                    btn.addEventListener('mouseleave', function() {
                        this.style.transform = 'translateY(0)';
                        this.style.boxShadow = 'none';
                    });
                    
                    btn.addEventListener('click', function() {
                        const roomName = roomInput.value.trim();
                        if (roomName) {
                            // Generate a room code
                            const roomCode = generateRoomCode();
                            
                            showMessage(`Room "${roomName}" created! Room code: ${roomCode}`, 'success');
                            document.body.removeChild(modal);
                        } else {
                            roomInput.style.borderColor = '#ff7675';
                            setTimeout(() => {
                                roomInput.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                            }, 1000);
                        }
                    });
                }
            });
            
            document.body.appendChild(modal);
            
            // Close modal on outside click
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
            
            // Focus on input
            setTimeout(() => {
                roomInput.focus();
            }, 300);
        }

        // Show room entry modal
        function showRoomEntryModal() {
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <h3><i class="fas fa-door-open"></i> Enter Room</h3>
                    <p>Enter the 6-digit room code to join a video conference:</p>
                    <div class="code-input">
                        <input type="text" maxlength="1" data-index="0">
                        <input type="text" maxlength="1" data-index="1">
                        <input type="text" maxlength="1" data-index="2">
                        <input type="text" maxlength="1" data-index="3">
                        <input type="text" maxlength="1" data-index="4">
                        <input type="text" maxlength="1" data-index="5">
                    </div>
                    <div class="modal-actions">
                        <button class="modal-btn cancel-btn">Cancel</button>
                        <button class="modal-btn join-btn">Join Room</button>
                    </div>
                </div>
            `;
            
            // Style the modal (reusing similar styles from create modal)
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(5px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease-out;
            `;
            
            const modalContent = modal.querySelector('.modal-content');
            modalContent.style.cssText = `
                background: rgba(255, 255, 255, 0.12);
                backdrop-filter: blur(15px);
                border-radius: 20px;
                border: 1px solid rgba(255, 255, 255, 0.25);
                padding: 40px;
                max-width: 500px;
                width: 90%;
                color: white;
                animation: slideInUp 0.4s ease-out;
            `;
            
            modalContent.querySelector('h3').style.cssText = `
                font-size: 28px;
                margin-bottom: 20px;
                color: #fdcb6e;
                display: flex;
                align-items: center;
                gap: 15px;
            `;
            
            modalContent.querySelector('p').style.cssText = `
                margin-bottom: 25px;
                color: rgba(255, 255, 255, 0.9);
                font-size: 17px;
            `;
            
            const codeInput = modalContent.querySelector('.code-input');
            codeInput.style.cssText = `
                display: flex;
                gap: 12px;
                justify-content: center;
                margin-bottom: 30px;
            `;
            
            const inputs = codeInput.querySelectorAll('input');
            inputs.forEach(input => {
                input.style.cssText = `
                    width: 55px;
                    height: 65px;
                    text-align: center;
                    font-size: 28px;
                    font-weight: 700;
                    background: rgba(255, 255, 255, 0.1);
                    border: 2px solid rgba(255, 255, 255, 0.25);
                    border-radius: 10px;
                    color: white;
                    outline: none;
                    transition: all 0.3s;
                `;
                
                input.addEventListener('focus', function() {
                    this.style.borderColor = '#fdcb6e';
                    this.style.boxShadow = '0 0 0 3px rgba(253, 203, 110, 0.2)';
                });
                
                input.addEventListener('blur', function() {
                    this.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                    this.style.boxShadow = 'none';
                });
                
                // Handle input navigation
                input.addEventListener('input', function(e) {
                    const value = e.target.value;
                    const index = parseInt(this.getAttribute('data-index'));
                    
                    if (value && index < 5) {
                        inputs[index + 1].focus();
                    }
                    
                    // Auto-focus previous on backspace
                    if (e.inputType === 'deleteContentBackward' && index > 0) {
                        inputs[index - 1].focus();
                    }
                });
                
                // Handle paste
                input.addEventListener('paste', function(e) {
                    e.preventDefault();
                    const pastedData = e.clipboardData.getData('text').slice(0, 6);
                    
                    pastedData.split('').forEach((char, idx) => {
                        if (inputs[idx]) {
                            inputs[idx].value = char;
                        }
                    });
                    
                    if (pastedData.length === 6) {
                        inputs[5].focus();
                    } else if (pastedData.length > 0) {
                        inputs[pastedData.length].focus();
                    }
                });
            });
            
            const modalActions = modalContent.querySelector('.modal-actions');
            modalActions.style.cssText = `
                display: flex;
                gap: 15px;
                justify-content: flex-end;
            `;
            
            const modalButtons = modalContent.querySelectorAll('.modal-btn');
            modalButtons.forEach(btn => {
                btn.style.cssText = `
                    padding: 14px 28px;
                    border-radius: 12px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    border: none;
                    transition: all 0.3s;
                `;
                
                if (btn.classList.contains('cancel-btn')) {
                    btn.style.background = 'rgba(255, 255, 255, 0.1)';
                    btn.style.color = 'white';
                    
                    btn.addEventListener('mouseenter', function() {
                        this.style.background = 'rgba(255, 255, 255, 0.2)';
                    });
                    
                    btn.addEventListener('mouseleave', function() {
                        this.style.background = 'rgba(255, 255, 255, 0.1)';
                    });
                    
                    btn.addEventListener('click', function() {
                        document.body.removeChild(modal);
                    });
                }
                
                if (btn.classList.contains('join-btn')) {
                    btn.style.background = 'linear-gradient(45deg, #fdcb6e, #e17055)';
                    btn.style.color = 'white';
                    
                    btn.addEventListener('mouseenter', function() {
                        this.style.transform = 'translateY(-3px)';
                        this.style.boxShadow = '0 10px 25px rgba(253, 203, 110, 0.3)';
                    });
                    
                    btn.addEventListener('mouseleave', function() {
                        this.style.transform = 'translateY(0)';
                        this.style.boxShadow = 'none';
                    });
                    
                    btn.addEventListener('click', function() {
                        let code = '';
                        inputs.forEach(input => {
                            code += input.value;
                        });
                        
                        if (code.length === 6) {
                            showMessage(`Joining room with code: ${code}`, 'success');
                            document.body.removeChild(modal);
                        } else {
                            // Highlight empty inputs
                            inputs.forEach(input => {
                                if (!input.value) {
                                    input.style.borderColor = '#ff7675';
                                    setTimeout(() => {
                                        input.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                                    }, 1000);
                                }
                            });
                        }
                    });
                }
            });
            
            document.body.appendChild(modal);
            
            // Close modal on outside click
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
            
            // Focus on first input
            setTimeout(() => {
                inputs[0].focus();
            }, 300);
        }


        // Show message function
        function showMessage(message, type) {
            // Remove any existing message
            const existingMessage = document.querySelector('.message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            // Create message element
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${type}`;
            messageDiv.textContent = message;
            
            // Style based on type
            const bgColor = type === 'success' ? 'rgba(0, 184, 148, 0.9)' : 
                          type === 'error' ? 'rgba(255, 118, 117, 0.9)' : 
                          'rgba(108, 92, 231, 0.9)';
            
            messageDiv.style.cssText = `
                position: fixed;
                top: 100px;
                right: 30px;
                background: ${bgColor};
                color: white;
                padding: 15px 25px;
                border-radius: 12px;
                z-index: 1000;
                font-weight: 500;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 3s forwards;
                max-width: 300px;
                backdrop-filter: blur(5px);
                border: 1px solid rgba(255, 255, 255, 0.2);
            `;
            
            // Add to page
            document.body.appendChild(messageDiv);
            
            // Remove after animation
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 3500);
        }

        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { opacity: 0; transform: translateX(100px); }
                to { opacity: 1; transform: translateX(0); }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        // Animate feature items on scroll
        const observerOptions = {
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, observerOptions);

        // Observe feature items
        document.querySelectorAll('.feature-item').forEach(item => {
            item.style.animationPlayState = 'paused';
            observer.observe(item);
        });

        // Animate action buttons on scroll
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.style.animationPlayState = 'paused';
            observer.observe(btn);
        });