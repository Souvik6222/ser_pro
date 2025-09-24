// Food data
const foodData = {
    tandoori: {
        name: "Tandoori Chicken",
        price: "₹ 320",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=300&fit=crop&crop=center",
        recipe: "Tandoori chicken is a dish of roasted chicken marinated in yogurt and generously spiced, giving the meat its trademark red colour. It is named for the cylindrical clay oven in which it is cooked, a tandoor."
    },
    lollipop: {
        name: "Chicken Lollipop",
        price: "₹ 330",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=300&fit=crop&crop=center",
        recipe: "Chicken lollipop is a popular appetizer made from chicken wings. The meat is pushed to one end of the bone to create a lollipop-like appearance, then marinated and fried until crispy."
    },
    masala: {
        name: "Paneer Masala",
        price: "₹ 200",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=300&fit=crop&crop=center",
        recipe: "Paneer masala is a rich and creamy Indian curry made with paneer (cottage cheese) cooked in a spiced tomato-based gravy with onions, garlic, and aromatic spices."
    },
    bhaji: {
        name: "Pav Bhaji",
        price: "₹ 100",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=300&fit=crop&crop=center",
        recipe: "Pav bhaji is a popular Mumbai street food consisting of a thick vegetable curry served with soft bread rolls. The bhaji is made with mixed vegetables and aromatic spices."
    }
};

// Cart management
let cart = {
    items: [],
    total: 545,
    count: 2
};

// Navigation functions
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
}

function goToHome() {
    showPage('home-screen');
}

function goToDetail(foodId) {
    const food = foodData[foodId];
    if (food) {
        // Update detail page content
        document.getElementById('detail-image').src = food.image;
        document.getElementById('detail-title').textContent = food.name;
        document.getElementById('detail-price').textContent = food.price;
        document.getElementById('detail-recipe').textContent = food.recipe;
    }
    showPage('detail-screen');
}

function goToSplash() {
    showPage('splash-screen');
}

// Interactive functions
function toggleFavorite(element) {
    const icon = element.querySelector('.favorite-icon');
    if (icon.classList.contains('fas')) {
        icon.classList.remove('fas');
        icon.classList.add('far');
    } else {
        icon.classList.remove('far');
        icon.classList.add('fas');
    }
}

function addToCart(foodId) {
    // Add item to cart logic
    cart.count++;
    cart.total += parseInt(foodData[foodId].price.replace('₹ ', ''));
    updateCartDisplay();
    
    // Show feedback
    showNotification('Item added to cart!');
}

function updateCartDisplay() {
    const cartCounts = document.querySelectorAll('.item-count');
    const cartTotals = document.querySelectorAll('.total-price');
    
    cartCounts.forEach(count => {
        count.textContent = `${cart.count} Items`;
    });
    
    cartTotals.forEach(total => {
        total.textContent = `₹ ${cart.total}`;
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 1000;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: fadeInOut 2s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 2 seconds
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 2000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add click events to food items
    document.querySelectorAll('.food-item').forEach(item => {
        item.addEventListener('click', function(e) {
            // Prevent navigation if clicking on add button or favorite
            if (e.target.closest('.add-btn') || e.target.closest('.favorite-icon')) {
                return;
            }
        });
    });
    
    // Add click events to add buttons
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const foodItem = e.target.closest('.food-item');
            const foodName = foodItem.querySelector('h3').textContent.toLowerCase().replace(' ', '');
            addToCart(foodName);
        });
    });
    
    // Add click events to favorite icons
    document.querySelectorAll('.favorite-icon').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(e.target.closest('.food-item'));
        });
    });
    
    // Add click event to detail add button
    document.querySelector('.add-detail-btn').addEventListener('click', function() {
        const currentFood = document.getElementById('detail-title').textContent.toLowerCase().replace(' ', '');
        addToCart(currentFood);
    });
    
    // Add click event to detail favorite
    document.querySelector('.detail-favorite').addEventListener('click', function() {
        if (this.classList.contains('fas')) {
            this.classList.remove('fas');
            this.classList.add('far');
        } else {
            this.classList.remove('far');
            this.classList.add('fas');
        }
    });
    
    // Category tab functionality
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Update time every second
    setInterval(updateTime, 1000);
    updateTime();
});

function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    document.querySelectorAll('.time').forEach(timeElement => {
        timeElement.textContent = timeString;
    });
}

// Auto-start on splash screen
setTimeout(() => {
    if (document.getElementById('splash-screen').classList.contains('active')) {
        // Auto-navigate to home after 3 seconds if still on splash
        // goToHome();
    }
}, 3000);

// Touch and swipe gestures for mobile
let startX = 0;
let startY = 0;

document.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;
    
    // Swipe detection (minimum 50px movement)
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
            // Swipe left - could add navigation logic here
        } else {
            // Swipe right - could add navigation logic here
        }
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    switch(e.key) {
        case 'Escape':
            if (!document.getElementById('splash-screen').classList.contains('active')) {
                goToHome();
            }
            break;
        case 'Enter':
            if (document.getElementById('splash-screen').classList.contains('active')) {
                goToHome();
            }
            break;
    }
});
