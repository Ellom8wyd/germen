document.addEventListener('DOMContentLoaded', () => {
    
    const masterRig = document.getElementById('nav-master-rig');
    const spinner = document.getElementById('yin-yang-spinner');
    const textElement = document.getElementById('floating-bazaar-name');
    const sections = document.querySelectorAll('.page-section');
    const particleContainer = document.getElementById('particle-container');
    const ambientBlooms = document.querySelector('.ambient-blooms');

    // ==========================================
    // 1. BACKGROUND EFFECTS ENGINE
    // ==========================================
    
    // Interactive Mouse Parallax (Moves the ambient lights slightly)
    document.addEventListener('mousemove', (e) => {
        if (!document.body.classList.contains('bazaar-active')) {
            const x = (e.clientX / window.innerWidth - 0.5) * 40; 
            const y = (e.clientY / window.innerHeight - 0.5) * 40;
            ambientBlooms.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    // Particle Spawner (Drifting Gold/Red Embers)
    function createEmber() {
        const ember = document.createElement('div');
        ember.classList.add('ember');
        
        const size = Math.random() * 4 + 1; 
        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;
        ember.style.left = `${Math.random() * 100}vw`;
        ember.style.animationDuration = `${Math.random() * 10 + 5}s`; 
        
        particleContainer.appendChild(ember);
        
        // Memory cleanup to prevent lag
        setTimeout(() => { ember.remove(); }, 15000);
    }
    // Spawn a new particle every 300ms
    setInterval(createEmber, 300);


    // ==========================================
    // 2. YIN-YANG STATE MACHINE & UI LOGIC
    // ==========================================
    const stops = [
        { id: 'kapalicarsi', name: 'Kapalı Çarşı', position: '0%' },
        { id: 'kemeralti', name: 'Kemeraltı', position: '33.3%' },
        { id: 'misircarsisi', name: 'Mısır Çarşısı', position: '66.6%' },
        { id: 'uzunsokak', name: 'Uzun Sokak', position: '100%' }
    ];

    let currentIndex = 0;
    let direction = 1; 
    let isPatrolling = true;
    let stopTimer = null;
    const WAIT_TIME = 4000; 
    const TRAVEL_TIME = 2500; 

    // Kick off the animation loop
    moveToStop();

    function moveToStop() {
        if (!isPatrolling) return;
        masterRig.classList.remove('stopped');
        masterRig.style.left = stops[currentIndex].position;

        setTimeout(() => {
            if (isPatrolling) arriveAtStop();
        }, TRAVEL_TIME);
    }

    function arriveAtStop() {
        if (!isPatrolling) return;
        masterRig.classList.add('stopped');
        textElement.textContent = stops[currentIndex].name;

        stopTimer = setTimeout(() => {
            if (!isPatrolling) return;
            
            currentIndex += direction;
            if (currentIndex >= stops.length) {
                currentIndex = stops.length - 2;
                direction = -1;
            } else if (currentIndex < 0) {
                currentIndex = 1;
                direction = 1;
            }
            moveToStop();
        }, WAIT_TIME);
    }

    // Handles entering/exiting pages
    spinner.addEventListener('click', () => {
        if (document.body.classList.contains('bazaar-active')) {
            closeBazaar();
        } else {
            if (masterRig.classList.contains('stopped')) {
                openBazaar(stops[currentIndex].id);
            }
        }
    });

    function openBazaar(id) {
        isPatrolling = false;
        clearTimeout(stopTimer);
        
        document.body.classList.add('bazaar-active');
        masterRig.classList.remove('stopped');
        
        setTimeout(() => {
            document.getElementById(id).classList.add('active');
        }, 1500); 
    }

    function closeBazaar() {
        sections.forEach(sec => sec.classList.remove('active'));
        
        setTimeout(() => {
            document.body.classList.remove('bazaar-active');
            
            setTimeout(() => {
                isPatrolling = true;
                arriveAtStop(); 
            }, 1500); 
        }, 1200);
    }
});