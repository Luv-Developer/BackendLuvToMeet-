 const userData = {
            rating: 4.7,
            totalCalls: 247,
            totalHours: 89,
            contacts: 42,
            streak: 14
        };

        // Initialize page with user data
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('ratingValue').textContent = userData.rating;
            document.getElementById('totalCalls').textContent = userData.totalCalls;
            document.getElementById('totalHours').textContent = userData.totalHours;
            document.getElementById('contacts').textContent = userData.contacts;
            document.getElementById('streak').textContent = userData.streak;
            
            // Set star rating
            updateStarRating(userData.rating);
            
            // Create more floating elements
            createFloatingElements();
            
            // Initialize avatar selection
            initializeAvatarSelection();
        });

        // Update star rating display
        function updateStarRating(rating) {
            const stars = document.querySelectorAll('#starRating i');
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            
            stars.forEach((star, index) => {
                star.classList.remove('filled', 'fa-star-half-alt');
                star.classList.add('fa-star');
                
                if (index < fullStars) {
                    star.classList.add('filled');
                } else if (index === fullStars && hasHalfStar) {
                    star.classList.add('filled', 'fa-star-half-alt');
                } else {
                    star.classList.remove('filled');
                }
            });
        }

        // Initialize avatar selection
        function initializeAvatarSelection() {
            const avatarOptions = document.querySelectorAll('.avatar-option');
            
            avatarOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove active class from all options
                    avatarOptions.forEach(opt => opt.classList.remove('active'));
                    
                    // Add active class to clicked option
                    this.classList.add('active');
                    
                    // Change cartoon avatar based on selection
                    changeAvatar(this.getAttribute('data-avatar'));
                });
            });
        }

        // Change cartoon avatar
        function changeAvatar(avatarType) {
            const cartoonAvatar = document.getElementById('cartoonAvatar');
            const face = cartoonAvatar.querySelector('.face');
            const hair = face.querySelector('.hair');
            const glasses = face.querySelector('.glasses');
            const mouth = face.querySelector('.mouth');
            
            // Reset to default
            hair.style.display = 'block';
            glasses.style.display = 'flex';
            
            // Change based on avatar type
            switch(avatarType) {
                case '1': // Default avatar
                    hair.style.background = '#8B4513';
                    hair.style.top = '-20px';
                    hair.style.height = '60px';
                    
                    glasses.style.display = 'flex';
                    glasses.style.borderColor = '#6c5ce7';
                    glasses.querySelectorAll('.glasses-lens').forEach(lens => {
                        lens.style.borderColor = '#6c5ce7';
                    });
                    
                    mouth.style.background = '#E75480';
                    mouth.style.height = '25px';
                    mouth.style.borderRadius = '0 0 30px 30px';
                    break;
                    
                case '2': // Ninja avatar
                    hair.style.background = '#2c3e50';
                    hair.style.top = '-15px';
                    hair.style.height = '70px';
                    
                    glasses.style.display = 'none';
                    
                    mouth.style.background = '#2c3e50';
                    mouth.style.height = '15px';
                    mouth.style.borderRadius = '50%';
                    break;
                    
                case '3': // Astronaut avatar
                    hair.style.display = 'none';
                    
                    glasses.style.borderColor = '#00cec9';
                    glasses.querySelectorAll('.glasses-lens').forEach(lens => {
                        lens.style.borderColor = '#00cec9';
                        lens.style.background = 'rgba(0, 206, 201, 0.2)';
                    });
                    
                    mouth.style.background = '#00cec9';
                    mouth.style.height = '20px';
                    mouth.style.borderRadius = '10px';
                    break;
                    
                case '4': // Business avatar
                    hair.style.background = '#fdcb6e';
                    hair.style.top = '-10px';
                    hair.style.height = '50px';
                    
                    glasses.style.borderColor = '#2c3e50';
                    glasses.querySelectorAll('.glasses-lens').forEach(lens => {
                        lens.style.borderColor = '#2c3e50';
                        lens.style.background = 'rgba(44, 62, 80, 0.1)';
                    });
                    
                    mouth.style.background = '#2c3e50';
                    mouth.style.height = '10px';
                    mouth.style.width = '40px';
                    mouth.style.borderRadius = '5px';
                    break;
            }
            
            // Add animation effect
            cartoonAvatar.style.transform = 'scale(1.1)';
            setTimeout(() => {
                cartoonAvatar.style.transform = 'scale(1)';
            }, 300);
        }


        // Header buttons
        document.getElementById('notificationsBtn').addEventListener('click', function() {
            // Animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });

        document.getElementById('settingsBtn').addEventListener('click', function() {
            // Animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });

        // Create floating elements
        function createFloatingElements() {
            const container = document.body;
            const callElements = ['video-bubble', 'video-window'];
            
            for (let i = 0; i < 8; i++) {
                const element = document.createElement('div');
                const type = callElements[Math.floor(Math.random() * callElements.length)];
                
                element.className = `call-element ${type}`;
                
                // Random size and position
                const size = type === 'video-bubble' ? Math.floor(Math.random() * 80) + 40 :
                            Math.floor(Math.random() * 100) + 60;
                
                const width = type === 'video-window' ? size * 1.5 : size;
                const height = size;
                
                const left = Math.floor(Math.random() * 90);
                const top = Math.floor(Math.random() * 90);
                const animationDelay = Math.random() * 5;
                const animationDuration = 10 + Math.random() * 10;
                
                element.style.cssText = `
                    width: ${width}px;
                    height: ${height}px;
                    top: ${top}%;
                    left: ${left}%;
                    animation-delay: ${animationDelay}s;
                `;
                
                if (type === 'video-bubble') {
                    element.style.animationDuration = `${animationDuration}s`;
                }
                
                container.appendChild(element);
            }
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

        // Add CSS for message animations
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

        // Animate stats on hover
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                const valueElement = this.querySelector('.stat-value');
                const originalValue = valueElement.textContent;
                
                // Animate the number
                if (this.id === 'totalCalls' || this.classList.contains('stat-item')) {
                    const targetValue = parseInt(originalValue);
                    let current = 0;
                    const increment = targetValue / 20;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= targetValue) {
                            valueElement.textContent = targetValue;
                            clearInterval(timer);
                        } else {
                            valueElement.textContent = Math.floor(current);
                        }
                    }, 50);
                }
            });
        });

        // Add blink animation to eyes
        setInterval(() => {
            const eyes = document.querySelectorAll('.eye');
            eyes.forEach(eye => {
                eye.style.height = '5px';
                eye.style.borderRadius = '0';
                
                setTimeout(() => {
                    eye.style.height = '25px';
                    eye.style.borderRadius = '50%';
                }, 200);
            });
        }, 3000);

        // Simulate live updates
        setInterval(() => {
            // Randomly update streak (for demo purposes)
            if (Math.random() > 0.7) {
                userData.streak += 1;
                document.getElementById('streak').textContent = userData.streak;
                
                // Animate the update
                const streakElement = document.getElementById('streak');
                streakElement.style.transform = 'scale(1.2)';
                streakElement.style.color = '#fdcb6e';
                
                setTimeout(() => {
                    streakElement.style.transform = 'scale(1)';
                    streakElement.style.color = 'white';
                }, 300);
            }
            
            // Randomly update total calls
            if (Math.random() > 0.8) {
                userData.totalCalls += 1;
                document.getElementById('totalCalls').textContent = userData.totalCalls;
            }
        }, 5000);