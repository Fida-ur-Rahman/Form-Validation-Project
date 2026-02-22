            document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('registrationForm');
            const inputs = form.querySelectorAll('input, select, textarea');
            const submitBtn = document.getElementById('submitBtn');
            const formMessage = document.getElementById('formMessage');
            const termsError = document.querySelector('.terms-error');
            
            // Validation functions
            const validators = {
                firstName: (value) => {
                    const regex = /^[A-Za-z]{2,}$/;
                    return regex.test(value.trim());
                },
                lastName: (value) => {
                    const regex = /^[A-Za-z]{2,}$/;
                    return regex.test(value.trim());
                },
                email: (value) => {
                    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return regex.test(value.trim());
                },
                password: (value) => {
                    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
                    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
                    return regex.test(value);
                },
                confirmPassword: (value) => {
                    const password = document.getElementById('password').value;
                    return value === password;
                },
                phone: (value) => {
                    // Allow various phone formats
                    const regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
                    return regex.test(value.trim());
                },
                country: (value) => {
                    return value !== '';
                },
                message: (value) => {
                    return value.length <= 500;
                },
                terms: (value) => {
                    return value === 'on';
                }
            };

            // Error messages for each field
            const errorMessages = {
                firstName: 'First name must be at least 2 characters long and contain only letters',
                lastName: 'Last name must be at least 2 characters long and contain only letters',
                email: 'Please enter a valid email address (e.g., name@domain.com)',
                password: 'Password must be at least 8 characters with uppercase, lowercase, and a number',
                confirmPassword: 'Passwords must match',
                phone: 'Please enter a valid 10-digit phone number',
                country: 'Please select your country',
                message: 'Message cannot exceed 500 characters',
                terms: 'You must agree to the terms and conditions'
            };

            // Validate a single field
            function validateField(field) {
                const fieldName = field.name || field.id;
                const value = field.type === 'checkbox' ? field.checked ? 'on' : '' : field.value;
                const isValid = validators[fieldName](value);
                const formGroup = field.closest('.form-group') || field.closest('.terms-group');
                
                // Reset field state
                formGroup.classList.remove('success', 'error');
                
                if (isValid) {
                    formGroup.classList.add('success');
                } else {
                    formGroup.classList.add('error');
                }
                
                // Special handling for terms checkbox
                if (fieldName === 'terms') {
                    termsError.style.visibility = isValid ? 'hidden' : 'visible';
                }
                
                return isValid;
            }

            // Validate entire form
            function validateForm() {
                let isValid = true;
                
                inputs.forEach(input => {
                    if (!validateField(input)) {
                        isValid = false;
                    }
                });
                
                // Special check for terms
                const termsCheckbox = document.getElementById('terms');
                if (!termsCheckbox.checked) {
                    document.querySelector('.terms-group').classList.add('error');
                    termsError.style.visibility = 'visible';
                    isValid = false;
                }
                
                return isValid;
            }

            // Show success/error message
            function showMessage(type, text) {
                formMessage.textContent = text;
                formMessage.className = 'message ' + type;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }

            // Handle form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm()) {
                    // Simulate form submission
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        showMessage('success', 'Form submitted successfully! Thank you for registering.');
                        form.reset();
                        
                        // Reset all visual states
                        document.querySelectorAll('.form-group, .terms-group').forEach(group => {
                            group.classList.remove('success', 'error');
                        });
                        
                        termsError.style.visibility = 'hidden';
                        submitBtn.innerHTML = 'Create Account';
                        submitBtn.disabled = false;
                    }, 2000);
                } else {
                    showMessage('error', 'Please fix the errors in the form before submitting.');
                }
            });

            // Real-time validation on input
            inputs.forEach(input => {
                // For text inputs, validate after user stops typing for 500ms
                if (input.type !== 'checkbox' && input.type !== 'submit') {
                    let timeout;
                    input.addEventListener('input', () => {
                        clearTimeout(timeout);
                        timeout = setTimeout(() => {
                            validateField(input);
                        }, 500);
                    });
                    
                    // Validate on blur (when user leaves the field)
                    input.addEventListener('blur', () => {
                        validateField(input);
                    });
                }
                
                // For checkbox, validate on change
                if (input.type === 'checkbox') {
                    input.addEventListener('change', () => {
                        validateField(input);
                    });
                }
            });

            // Validate on page load to show initial state
            inputs.forEach(input => {
                if (input.type !== 'submit') {
                    const formGroup = input.closest('.form-group') || input.closest('.terms-group');
                    formGroup.classList.remove('success', 'error');
                }
            });
        });
   