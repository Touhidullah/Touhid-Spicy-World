// Order Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const minusButtons = document.querySelectorAll('.minus-btn');
    const plusButtons = document.querySelectorAll('.plus-btn');
    const quantityInputs = document.querySelectorAll('.quantity-input');
    const removeButtons = document.querySelectorAll('.remove-item-btn');
    const deliveryOptions = document.querySelectorAll('.delivery-option');
    const instructionTagButtons = document.querySelectorAll('.instruction-tag-btn');
    const instructionsTextarea = document.querySelector('.instructions-textarea');
    const applyPromoButton = document.getElementById('applyPromo');
    const promoInput = document.getElementById('promoCode');
    const quickAddButtons = document.querySelectorAll('.quick-add-btn');
    const proceedCheckoutButton = document.querySelector('.proceed-checkout-btn');
    const continueShoppingButton = document.querySelector('.continue-shopping-btn');
    const modalCloseButtons = document.querySelectorAll('.modal-close');
    const successModal = document.getElementById('successModal');
    const confirmModal = document.getElementById('confirmModal');
    const continueModalButton = document.querySelector('.continue-btn');
    const viewCartModalButton = document.querySelector('.view-cart-btn');
    const cancelModalButton = document.querySelector('.cancel-btn');
    const confirmRemoveModalButton = document.querySelector('.confirm-remove-btn');
    
    // Current item to remove
    let itemToRemove = null;
    
    // Initialize order summary
    updateOrderSummary();
    
    // Quantity minus button
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-item');
            const input = document.querySelector(`.quantity-input[data-item="${itemId}"]`);
            
            if (parseInt(input.value) > 1) {
                input.value = parseInt(input.value) - 1;
                updateItemTotal(itemId);
                updateOrderSummary();
                
                // Animation
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 300);
            }
        });
    });
    
    // Quantity plus button
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-item');
            const input = document.querySelector(`.quantity-input[data-item="${itemId}"]`);
            
            if (parseInt(input.value) < 10) {
                input.value = parseInt(input.value) + 1;
                updateItemTotal(itemId);
                updateOrderSummary();
                
                // Animation
                this.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 300);
            }
        });
    });
    
    // Quantity input change
    quantityInputs.forEach(input => {
        input.addEventListener('change', function() {
            const itemId = this.getAttribute('data-item');
            let value = parseInt(this.value);
            
            if (isNaN(value) || value < 1) {
                value = 1;
                this.value = 1;
            } else if (value > 10) {
                value = 10;
                this.value = 10;
            }
            
            updateItemTotal(itemId);
            updateOrderSummary();
        });
    });
    
    // Remove item button
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            itemToRemove = this.getAttribute('data-item');
            showModal(confirmModal);
        });
    });
    
    // Delivery options
    deliveryOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            deliveryOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Update the radio button
            const radioInput = this.querySelector('input[type="radio"]');
            if (radioInput) {
                radioInput.checked = true;
            }
            
            updateOrderSummary();
            
            // Animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
    
    // Instruction tag buttons
    instructionTagButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.getAttribute('data-text');
            const currentText = instructionsTextarea.value;
            
            if (currentText.includes(text)) {
                // Remove if already exists
                const newText = currentText.replace(text + ', ', '').replace(', ' + text, '').replace(text, '');
                instructionsTextarea.value = newText.trim();
                this.style.background = '';
                this.style.color = '';
            } else {
                // Add if not exists
                instructionsTextarea.value = currentText ? currentText + ', ' + text : text;
                this.style.background = 'var(--primary-spicy)';
                this.style.color = 'white';
            }
            
            // Animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
    
    // Apply promo code
    applyPromoButton.addEventListener('click', function() {
        const promoCode = promoInput.value.trim();
        
        if (!promoCode) {
            showNotification('Please enter a promo code', 'warning');
            promoInput.focus();
            return;
        }
        
        // Simulate promo code validation
        if (promoCode.toUpperCase() === 'SPICY20') {
            showNotification('Promo code applied! You got 20% discount!', 'success');
            promoInput.value = '';
            promoInput.style.borderColor = 'var(--primary-spicy)';
            
            // In a real app, you would update the order total with discount
            // For demo, we'll just show a success message
            setTimeout(() => {
                showNotification('Discount of ৳ 385.60 applied to your order!', 'success');
            }, 500);
        } else {
            showNotification('Invalid promo code. Try "SPICY20" for 20% off', 'error');
            promoInput.style.borderColor = '#e74c3c';
            
            // Reset border color after 2 seconds
            setTimeout(() => {
                promoInput.style.borderColor = '';
            }, 2000);
        }
        
        // Animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
    });
    
    // Quick add buttons
    quickAddButtons.forEach(button => {
        button.addEventListener('click', function() {
            const item = this.getAttribute('data-item');
            const itemName = this.closest('.recent-item-card').querySelector('.recent-item-title').textContent;
            
            // Show success modal
            showModal(successModal);
            
            // Update button state
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = '#27ae60';
            
            // Reset after 3 seconds
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i> Add';
                this.style.background = '';
            }, 3000);
            
            // Update cart count
            const cartCount = document.querySelector('.cart-count');
            let count = parseInt(cartCount.textContent);
            cartCount.textContent = count + 1;
            
            // Animation for cart count
            cartCount.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCount.style.transform = '';
            }, 300);
        });
    });
    
    // Proceed to checkout
    proceedCheckoutButton.addEventListener('click', function() {
        // Animation
        this.style.transform = 'scale(0.95)';
        
        // Simulate processing
        setTimeout(() => {
            this.style.transform = '';
            showNotification('Redirecting to secure checkout...', 'info');
            
            // In a real app, this would redirect to checkout page
            // window.location.href = 'checkout.html';
        }, 300);
    });
    
    // Continue shopping
    continueShoppingButton.addEventListener('click', function(e) {
        // Animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
        
        // Navigation is handled by the link href
    });
    
    // Modal close buttons
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            hideModal(modal);
        });
    });
    
    // Continue shopping from modal
    if (continueModalButton) {
        continueModalButton.addEventListener('click', function() {
            hideModal(successModal);
            window.location.href = 'index.html#menu';
        });
    }
    
    // View cart from modal
    if (viewCartModalButton) {
        viewCartModalButton.addEventListener('click', function() {
            hideModal(successModal);
            // Already on cart page
        });
    }
    
    // Cancel remove from modal
    if (cancelModalButton) {
        cancelModalButton.addEventListener('click', function() {
            hideModal(confirmModal);
            itemToRemove = null;
        });
    }
    
    // Confirm remove from modal
    if (confirmRemoveModalButton) {
        confirmRemoveModalButton.addEventListener('click', function() {
            if (itemToRemove) {
                removeItem(itemToRemove);
                hideModal(confirmModal);
                itemToRemove = null;
            }
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target);
        }
    });
    
    // Functions
    function updateItemTotal(itemId) {
        const itemCard = document.querySelector(`.order-item-card[data-item-id="${itemId}"]`);
        const price = parseFloat(itemCard.querySelector('.item-price').textContent.replace('৳', '').replace(',', '').trim());
        const quantity = parseInt(itemCard.querySelector('.quantity-input').value);
        const total = price * quantity;
        
        itemCard.querySelector('.total-amount').textContent = `৳ ${total.toLocaleString()}`;
    }
    
    function updateOrderSummary() {
        let subtotal = 0;
        let totalItems = 0;
        
        // Calculate subtotal and total items
        document.querySelectorAll('.order-item-card').forEach(item => {
            if (item.style.display !== 'none') {
                const price = parseFloat(item.querySelector('.item-price').textContent.replace('৳', '').replace(',', '').trim());
                const quantity = parseInt(item.querySelector('.quantity-input').value);
                subtotal += price * quantity;
                totalItems += quantity;
            }
        });
        
        // Get delivery fee
        const deliveryOption = document.querySelector('.delivery-option.selected');
        let deliveryFee = 50; // Default
        if (deliveryOption) {
            deliveryFee = parseFloat(deliveryOption.querySelector('.option-price').textContent.replace('৳', '').trim());
        }
        
        // Calculate other charges
        const serviceCharge = 30;
        const vat = Math.round(subtotal * 0.05);
        const total = subtotal + deliveryFee + serviceCharge + vat;
        
        // Update summary display
        document.getElementById('summary-subtotal').textContent = `৳ ${subtotal.toLocaleString()}`;
        document.getElementById('summary-delivery').textContent = `৳ ${deliveryFee}`;
        document.getElementById('summary-service').textContent = `৳ ${serviceCharge}`;
        document.getElementById('summary-tax').textContent = `৳ ${vat}`;
        document.getElementById('summary-total').textContent = `৳ ${total.toLocaleString()}`;
        
        // Update checkout section
        document.querySelector('.checkout-amount').textContent = `৳ ${total.toLocaleString()}`;
        
        // Update item count
        document.querySelector('.item-count').textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
        document.querySelector('.order-subtitle').innerHTML = `You have <span class="item-count">${totalItems} item${totalItems !== 1 ? 's' : ''}</span> in your cart`;
        
        // Update cart count in navbar
        document.querySelector('.cart-count').textContent = totalItems;
        
        // Update subtotal label
        document.querySelector('.summary-label').textContent = `Subtotal (${totalItems} item${totalItems !== 1 ? 's' : ''})`;
    }
    
    function removeItem(itemId) {
        const itemCard = document.querySelector(`.order-item-card[data-item-id="${itemId}"]`);
        
        // Animation
        itemCard.style.transform = 'translateX(-100%)';
        itemCard.style.opacity = '0';
        
        setTimeout(() => {
            itemCard.style.display = 'none';
            updateOrderSummary();
            showNotification('Item removed from cart', 'success');
        }, 300);
    }
    
    function showModal(modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    function hideModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function showNotification(message, type = 'success') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification-toast');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #27ae60, #229954)' : 
                         type === 'error' ? 'linear-gradient(135deg, #e74c3c, #c0392b)' : 
                         'linear-gradient(135deg, #3498db, #2980b9)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius);
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 1001;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            max-width: 350px;
            animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-out 2.7s;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.remove();
        });
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 3000);
        
        // Add CSS for animations if not exists
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Parallax effect for order items
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const orderItems = document.querySelector('.order-items-list');
        
        if (orderItems) {
            const yPos = -(scrolled * 0.05);
            orderItems.style.transform = `translateY(${yPos}px)`;
        }
    });
    
    // Initialize instruction tags based on textarea content
    function updateInstructionTags() {
        const currentText = instructionsTextarea.value;
        instructionTagButtons.forEach(button => {
            const text = button.getAttribute('data-text');
            if (currentText.includes(text)) {
                button.style.background = 'var(--primary-spicy)';
                button.style.color = 'white';
            } else {
                button.style.background = '';
                button.style.color = '';
            }
        });
    }
    
    instructionsTextarea.addEventListener('input', updateInstructionTags);
    
    // Initialize on page load
    updateInstructionTags();
});