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
            this.style.background = 'rgba(116, 185, 255, 0.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.background = 'transparent';
            }, 300);
        });
        
        // Form submission
        const loginForm = document.getElementById('loginForm');
        loginForm.addEventListener('submit', function(e) {
            loginForm.submit()
            e.preventDefault()
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            
            // Simple validation
            if (!validateEmail(email)) {
                showError('Please enter a valid email address');
                return;
            }
            
            if (password.length < 6) {
                showError('Password must be at least 6 characters long');
                return;
            }
            
            // Show loading animation
            const submitBtn = document.querySelector('.login-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
            submitBtn.style.background = 'linear-gradient(45deg, #00b894, #00cec9)';
            submitBtn.disabled = true;
        });
        
        
        // Show success message
        function showSuccess(message) {
            const successDiv = document.createElement('div');
            successDiv.className = 'success-message';
            successDiv.innerHTML = `
                <i class="fas fa-check-circle"></i> ${message}
            `;
            
            successDiv.style.cssText = `
                background: rgba(0, 184, 148, 0.2);
                border: 1px solid rgba(0, 184, 148, 0.5);
                color: #00b894;
                padding: 14px;
                border-radius: 10px;
                margin-top: 20px;
                text-align: center;
                animation: slideInUp 0.5s;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            `;
            
            // Add success message
            const form = document.getElementById('loginForm');
            form.appendChild(successDiv);
            
            // Remove after 4 seconds
            setTimeout(() => {
                successDiv.remove();
            }, 4000);
        }
        
       
        // Register link
        document.getElementById('registerLink').addEventListener('click', function(e) {
            const container = document.querySelector('.container');
            container.style.animation = 'fadeIn 0.8s ease-out reverse forwards';
            
            setTimeout(() => {
            }, 500);
        });
        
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
        
        // Create more floating UI elements
        function createCallUIElements() {
            const uiContainer = document.body;
            const callElements = ['video-bubble', 'video-window', 'video-control'];
            
            for (let i = 0; i < 12; i++) {
                const element = document.createElement('div');
                const type = callElements[Math.floor(Math.random() * callElements.length)];
                
                element.className = `call-ui ${type}`;
                
                // Random size and position
                const size = type === 'video-bubble' ? Math.floor(Math.random() * 100) + 40 :
                            type === 'video-window' ? Math.floor(Math.random() * 120) + 80 :
                            Math.floor(Math.random() * 50) + 40;
                
                const width = type === 'video-window' ? size * 1.5 : size;
                const height = size;
                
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
                
                // Add icon for video control
                if (type === 'video-control') {
                    const icons = ['fa-microphone', 'fa-video', 'fa-phone', 'fa-user-friends', 'fa-cog'];
                    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
                    element.innerHTML = `<i class="fas ${randomIcon}"></i>`;
                    
                    // Random background color
                    const colors = [
                        'rgba(116, 185, 255, 0.3)',
                        'rgba(255, 118, 117, 0.3)',
                        'rgba(0, 184, 148, 0.3)',
                        'rgba(253, 203, 110, 0.3)',
                        'rgba(162, 155, 254, 0.3)'
                    ];
                    element.style.background = colors[Math.floor(Math.random() * colors.length)];
                }
                
                uiContainer.appendChild(element);
            }
        }
        
        // Initialize UI elements on load
        window.addEventListener('load', createCallUIElements);