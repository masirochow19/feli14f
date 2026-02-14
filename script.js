// Particle burst on button click
const loveButton = document.getElementById('loveButton');
const particlesContainer = document.getElementById('particlesContainer');

loveButton.addEventListener('click', function(e) {
    createParticleBurst(e.clientX, e.clientY);
    
    // Add shake animation to tulips
    const tulips = document.querySelectorAll('.tulip');
    tulips.forEach((tulip, index) => {
        setTimeout(() => {
            tulip.style.animation = 'none';
            setTimeout(() => {
                tulip.style.animation = '';
            }, 10);
        }, index * 100);
    });
    
    // Add glow effect to message box
    const messageBox = document.querySelector('.message-box');
    messageBox.style.transform = 'scale(1.05)';
    messageBox.style.boxShadow = '0 8px 32px rgba(255, 107, 157, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
    
    setTimeout(() => {
        messageBox.style.transform = 'scale(1)';
        messageBox.style.boxShadow = '0 4px 16px rgba(255, 107, 157, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
    }, 300);
});

function createParticleBurst(x, y) {
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position around click point
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2 + Math.random() * 3;
        const distance = 50 + Math.random() * 100;
        
        const offsetX = Math.cos(angle) * distance;
        const offsetY = Math.sin(angle) * distance;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--offset-x', offsetX + 'px');
        particle.style.setProperty('--offset-y', offsetY + 'px');
        
        particlesContainer.appendChild(particle);
        
        // Animate particle
        const animation = particle.animate([
            {
                transform: 'translate(0, 0) rotate(-45deg) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${offsetX}px, ${offsetY - 150}px) rotate(-45deg) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1500 + Math.random() * 500,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });
        
        animation.onfinish = () => {
            particle.remove();
        };
    }
}

// Interactive tulip hover effect
const tulips = document.querySelectorAll('.tulip');

tulips.forEach(tulip => {
    const flower = tulip.querySelector('.flower');
    
    tulip.addEventListener('mouseenter', () => {
        flower.style.transform = 'translateX(-50%) scale(1.2) rotate(5deg)';
        flower.style.transition = 'all 0.3s ease';
    });
    
    tulip.addEventListener('mouseleave', () => {
        flower.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
    });
});

// Parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const tulipGarden = document.querySelector('.tulip-garden');
    const content = document.querySelector('.content');
    
    tulipGarden.style.transform = `translateX(${(mouseX - 0.5) * 20}px) translateY(${(mouseY - 0.5) * 10}px)`;
    content.style.transform = `translateX(${(mouseX - 0.5) * -10}px) translateY(${(mouseY - 0.5) * -5}px)`;
});

// Random sparkle effect
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'particle';
    sparkle.style.position = 'fixed';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.width = '8px';
    sparkle.style.height = '8px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    
    document.body.appendChild(sparkle);
    
    const animation = sparkle.animate([
        {
            transform: 'scale(0) rotate(-45deg)',
            opacity: 0
        },
        {
            transform: 'scale(1) rotate(-45deg)',
            opacity: 1,
            offset: 0.5
        },
        {
            transform: 'scale(0) rotate(-45deg)',
            opacity: 0
        }
    ], {
        duration: 1500,
        easing: 'ease-in-out'
    });
    
    animation.onfinish = () => {
        sparkle.remove();
    };
}

// Create sparkles periodically
setInterval(createSparkle, 800);

// Petal falling animation
function createFallingPetal() {
    const petal = document.createElement('div');
    petal.style.position = 'fixed';
    petal.style.left = Math.random() * window.innerWidth + 'px';
    petal.style.top = '-50px';
    petal.style.width = '15px';
    petal.style.height = '20px';
    petal.style.background = 'linear-gradient(135deg, #ff4081, #f50057)';
    petal.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
    petal.style.opacity = '0.8';
    petal.style.pointerEvents = 'none';
    petal.style.zIndex = '1';
    petal.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
    
    document.body.appendChild(petal);
    
    const duration = 5000 + Math.random() * 3000;
    const drift = -50 + Math.random() * 100;
    
    const animation = petal.animate([
        {
            transform: 'translateY(0) translateX(0) rotate(0deg)',
            opacity: 0.8
        },
        {
            transform: `translateY(${window.innerHeight + 50}px) translateX(${drift}px) rotate(${360 + Math.random() * 360}deg)`,
            opacity: 0
        }
    ], {
        duration: duration,
        easing: 'linear'
    });
    
    animation.onfinish = () => {
        petal.remove();
    };
}

// Create falling petals periodically
setInterval(createFallingPetal, 1200);

// Add entrance animation to elements
window.addEventListener('load', () => {
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        content.style.transition = 'all 1s ease-out';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
    }, 500);
    
    const tulipGarden = document.querySelector('.tulip-garden');
    tulipGarden.style.opacity = '0';
    tulipGarden.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        tulipGarden.style.transition = 'all 1s ease-out';
        tulipGarden.style.opacity = '1';
        tulipGarden.style.transform = 'translateY(0)';
    }, 300);
});
