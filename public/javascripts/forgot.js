  const resetForm = document.getElementById('resetForm');
        const submitBtn = document.getElementById('submitBtn');
        const successMessage = document.getElementById('successMessage');
        const emailField = document.getElementById('email');
        
        // Email validation function
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Show error message
        function showError(message) {
            // Remove any existing error
            const existingError = document.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Create error element
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.innerHTML = `
                <i class="fas fa-exclamation-circle"></i> ${message}
            `;
            
            // Style the error message
            errorDiv.style.cssText = `
                background: rgba(255, 107, 107, 0.2);
                border: 1px solid rgba(255, 107, 107, 0.5);
                color: #ff7675;
                padding: 16px;
                border-radius: 10px;
                margin-top: 20px;
                margin-bottom: 20px;
                text-align: center;
                animation: slideInUp 0.5s;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 12px;
            `;
            
            // Add error to form
            resetForm.appendChild(errorDiv);
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorDiv.remove();
            }, 5000);
        }
        
        // Create email animation
        function createEmailAnimation() {
            const emailAnimation = document.createElement('div');
            emailAnimation.className = 'email-animation';
            emailAnimation.innerHTML = '<i class="fas fa-envelope"></i>';
            
            // Position at the button location
            const buttonRect = submitBtn.getBoundingClientRect();
            emailAnimation.style.left = `${buttonRect.left + buttonRect.width/2 - 15}px`;
            emailAnimation.style.top = `${buttonRect.top + window.scrollY}px`;
            
            document.body.appendChild(emailAnimation);
            
            // Animate the email flying up
            emailAnimation.style.animation = 'emailSent 2s ease-in-out forwards';
            
            // Remove after animation completes
            setTimeout(() => {
                emailAnimation.remove();
            }, 2000);
        }
        
        // Form submission handler
        resetForm.addEventListener('submit', function(e) {
            
            const email = emailField.value.trim();
            
            // Validate email
            if (!validateEmail(email)) {
                showError('Please enter a valid email address');
                emailField.focus();
                return;
            }
            
            // Show loading state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            submitBtn.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
            
            // Create email animation
            createEmailAnimation();
            
            // Simulate API call
            setTimeout(() => {
                // Show success message
                successMessage.classList.add('show');
                
                // Reset button
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Password Sent!';
                submitBtn.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
                
                // Reset form
                emailField.value = '';
                
                // Change button back after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = 'linear-gradient(45deg, #6c5ce7, #74b9ff)';
                    submitBtn.disabled = false;
                }, 3000);
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 5000);
            }, 2000);
        });
        
        // Back to login link
        document.getElementById('backToLogin').addEventListener('click', function(e) {
            
            // Animation effect
            const container = document.querySelector('.container');
            container.style.animation = 'fadeIn 0.8s ease-out reverse forwards';
            
            // Show message
            showMessage('Redirecting to login page...', 'info');
            
            // In a real app, you would redirect to login page
            setTimeout(() => {
                // window.location.href = 'login.html';
                alert('Redirecting to login page...');
                container.style.animation = '';
            }, 500);
        });
        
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
        
        // Add focus effects to input field
        emailField.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        emailField.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Create more floating UI elements
        function createCallUIElements() {
            const uiContainer = document.body;
            const callElements = ['video-bubble', 'video-window', 'key-icon'];
            
            for (let i = 0; i < 10; i++) {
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
                } else { // key-icon
                    size = Math.floor(Math.random() * 50) + 30;
                    width = size;
                    height = size;
                    
                    // Add key icon
                    const icons = ['fa-key', 'fa-lock', 'fa-unlock', 'fa-shield-alt', 'fa-user-lock'];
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
                
                uiContainer.appendChild(element);
            }
        }
        
        // Initialize UI elements on load
        window.addEventListener('load', createCallUIElements);
        
        // Add typing effect to placeholder
        const placeholderTexts = [
            "Enter your registered email",
            "example@email.com",
            "your.email@domain.com"
        ];
        
        let currentPlaceholderIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typePlaceholder() {
            const currentText = placeholderTexts[currentPlaceholderIndex];
            
            if (isDeleting) {
                // Delete character
                emailField.placeholder = currentText.substring(0, charIndex - 1);
                charIndex--;
                
                if (charIndex === 0) {
                    isDeleting = false;
                    currentPlaceholderIndex = (currentPlaceholderIndex + 1) % placeholderTexts.length;
                    setTimeout(typePlaceholder, 500);
                } else {
                    setTimeout(typePlaceholder, 50);
                }
            } else {
                // Type character
                emailField.placeholder = currentText.substring(0, charIndex + 1);
                charIndex++;
                
                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(typePlaceholder, 1500);
                } else {
                    setTimeout(typePlaceholder, 100);
                }
            }
        }
        
        // Start typing effect if field is empty
        emailField.addEventListener('focus', function() {
            if (!this.value) {
                typePlaceholder();
            }
        });
        
        emailField.addEventListener('blur', function() {
            // Reset to default placeholder
            emailField.placeholder = "Enter your registered email";
            charIndex = 0;
            isDeleting = false;
        });