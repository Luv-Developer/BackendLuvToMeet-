        const togglePassword = document.getElementById('togglePassword');
        const passwordField = document.getElementById('password');
        
        togglePassword.addEventListener('click', function() {
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            
            // Toggle eye icon
            const eyeIcon = this.querySelector('i');
            eyeIcon.classList.toggle('fa-eye');
            eyeIcon.classList.toggle('fa-eye-slash');
            
            // Add animation effect
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
        
        // Form submission
        const registerForm = document.getElementById('registerForm');
        
        registerForm.addEventListener('submit', function(e) {
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (username.length < 3) {
                showError('Username must be at least 3 characters long');
                return;
            }
            
            if (!validateEmail(email)) {
                showError('Please enter a valid email address');
                return;
            }
            
            if (password.length < 8) {
                showError('Password must be at least 8 characters long');
                return;
            }
            
            // Show success animation
            const submitBtn = document.querySelector('.register-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            submitBtn.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
                submitBtn.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = 'linear-gradient(45deg, #6c5ce7, #74b9ff)';
                    
                    // Show success message
                    alert(`Welcome to LuvToMeet, ${username}! Your account has been created successfully.`);
                }, 2000);
            }, 1500);
        });
        
        // Email validation
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Show error function
        function showError(message) {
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
                padding: 12px;
                border-radius: 8px;
                margin-top: 20px;
                text-align: center;
                animation: fadeIn 0.5s;
            `;
            
            // Remove any existing error
            const existingError = document.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Add error to form
            registerForm.appendChild(errorDiv);
            
            // Remove error after 5 seconds
            setTimeout(() => {
                errorDiv.remove();
            }, 5000);
        }
        
        // Add floating bubbles dynamically
        function createFloatingBubbles() {
            const bubbleContainer = document.body;
            
            for (let i = 0; i < 8; i++) {
                const bubble = document.createElement('div');
                bubble.className = 'video-bubble';
                
                // Random size and position
                const size = Math.floor(Math.random() * 100) + 40;
                const left = Math.floor(Math.random() * 90);
                const top = Math.floor(Math.random() * 90);
                const animationDelay = Math.random() * 5;
                
                bubble.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    top: ${top}%;
                    left: ${left}%;
                    animation-delay: ${animationDelay}s;
                `;
                
                bubbleContainer.appendChild(bubble);
            }
        }
        
        // Initialize bubbles on load
        window.addEventListener('load', createFloatingBubbles);
        
        // Add focus effects to input fields
        const inputFields = document.querySelectorAll('.input-field');
        inputFields.forEach(field => {
            field.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            field.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });