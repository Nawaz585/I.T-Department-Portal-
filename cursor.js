const cursor = document.querySelector('.custom-cursor');
// Removed follower cursor

if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Hover effects
    document.querySelectorAll('a, button, .hover-effect').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}


// Add this for trail particles
function createTrail(x, y) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: #ff0066;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9997;
        left: ${x}px;
        top: ${y}px;
        transition: all 0.3s ease-out;
    `;
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.transform = 'scale(0)';
        trail.style.opacity = '0';
        setTimeout(() => trail.remove(), 300);
    }, 50);
}