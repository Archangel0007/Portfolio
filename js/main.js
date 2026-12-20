/**
 * Futuristic Portfolio - Main JavaScript
 * Handles GSAP animations, canvas background, and interactive elements.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 2. Navigation Scroll Effect
    const navbar = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Background Canvas (Particles/Network)
    initCanvas();

    // 4. Hero System Animation
    initHeroSystem();

    // 5. GSAP Animations
    initAnimations();

    // 6. Small, intentional interaction details
    initInterfaceDetails();

});

/**
 * Toggles the visibility of system architecture diagrams in the Experience section
 */
function toggleSystemArchitecture(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const module = el.closest('.system-module');
    if (el.classList.contains('d-none')) {
        el.classList.remove('d-none');
        if (module) module.setAttribute('aria-expanded', 'true');
        gsap.fromTo(el, { opacity: 0, height: 0, scaleY: 0.96, transformOrigin: 'top' }, { opacity: 1, height: 'auto', scaleY: 1, duration: 0.42, ease: 'back.out(1.25)', clearProps: 'height,transform' });
        
        // Animate nodes sequentially
        const nodes = el.querySelectorAll('.arch-node, i');
        gsap.fromTo(nodes, 
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.3, delay: 0.2 }
        );
        
        const icon = module?.querySelector('.bi-chevron-down');
        if(icon) icon.style.transform = 'rotate(180deg)';
    } else {
        if (module) module.setAttribute('aria-expanded', 'false');
        gsap.to(el, { opacity: 0, height: 0, scaleY: 0.97, transformOrigin: 'top', duration: 0.22, ease: 'power2.in', onComplete: () => {
            el.classList.add('d-none');
            gsap.set(el, { clearProps: 'height,opacity,transform' });
        }});
        const icon = module?.querySelector('.bi-chevron-down');
        if(icon) icon.style.transform = 'rotate(0deg)';
    }
}

/** Add restrained navigation, button, and card micro-interactions. */
function initInterfaceDetails() {
    const navLinks = [...document.querySelectorAll('.glass-nav .nav-link[href^="#"]')];
    const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('.system-module[role="button"]').forEach(module => {
        module.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            const architecture = module.querySelector('.system-architecture');
            if (architecture) toggleSystemArchitecture(architecture.id);
        });
    });

    // Active section uses a gliding pill; the same state is reflected to assistive tech.
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            const visible = entries.filter(entry => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            navLinks.forEach(link => {
                const active = link.getAttribute('href') === `#${visible.target.id}`;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.4] });
        sections.forEach(section => sectionObserver.observe(section));
    }

    // Magnetic movement stays small and only runs for precise pointer devices.
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.hero-actions .btn').forEach(button => {
            button.addEventListener('pointermove', event => {
                const rect = button.getBoundingClientRect();
                const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
                const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
                button.style.setProperty('--mag-x', `${dx * 5}px`);
                button.style.setProperty('--mag-y', `${dy * 4}px`);
                button.classList.add('is-magnetic');
            });
            button.addEventListener('pointerleave', () => {
                button.style.setProperty('--mag-x', '0px');
                button.style.setProperty('--mag-y', '0px');
                button.classList.remove('is-magnetic');
            });
        });

        // Gentle velocity tilt adds depth to project cards without affecting layout.
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('pointermove', event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                card.style.setProperty('--tilt-x', `${(0.5 - y) * 2.2}deg`);
                card.style.setProperty('--tilt-y', `${(x - 0.5) * 2.2}deg`);
            });
            card.addEventListener('pointerleave', () => {
                card.style.setProperty('--tilt-x', '0deg');
                card.style.setProperty('--tilt-y', '0deg');
            });
        });
    }
}

/**
 * Initialize GSAP Scroll Animations
 */
function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    // Hero Elements
    gsap.from('.hero-content > *', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
    });

    // Section Headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: "top 85%",
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // About Pipeline
    gsap.from('.pipeline-node, .pipeline-connector', {
        scrollTrigger: {
            trigger: '.about-pipeline',
            start: "top 80%",
        },
        // opacity: 0,
        y: 20,
        duration: 0.5,
        // stagger: 0.1
    });

    // Timeline Items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // Projects Grid
    gsap.from('.project-col', {
        scrollTrigger: {
            trigger: '#projects',
            start: "top 80%",
        },
        y: 50,
        // opacity: 0,
            clipPath: 'inset(0 0 12% 0 round 18px)',
        duration: 0.6,
        stagger: 0.2,
        ease: "back.out(1.2)"
    });

    // Research Panels
    gsap.utils.toArray('.research-panel').forEach((panel) => {
        gsap.from(panel, {
            scrollTrigger: {
                trigger: panel,
                start: "top 80%",
            },
            scale: 0.95,
            // opacity: 0,
            clipPath: 'inset(0 0 8% 0 round 22px)',
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // Skills
    gsap.from('.skill-category', {
        scrollTrigger: {
            trigger: '#skills',
            start: "top 80%",
        },
        // opacity: 0,
        duration: 0.5,
        stagger: 0.1
    });
}

/**
 * Canvas Particle Network Background
 */
function initCanvas() {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 1.5 + 0.5;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 240, 255, 0.3)';
            ctx.fill();
        }
    }
    
    // Create particles based on screen size to keep it performant
    const particleCount = Math.min(Math.floor(width * height / 15000), 100);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Update and draw particles
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            // Draw connections
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 * (1 - distance/120)})`; // Reduced opacity for readability
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    // Only animate if reduced motion is not preferred
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        animate();
    } else {
        // Draw once statically
        for (let i = 0; i < particles.length; i++) {
            particles[i].draw();
        }
    }
}

/**
 * Interactive System Architecture for Hero Section
 */
function initHeroSystem() {
    const canvas = document.getElementById('hero-system-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const wrapper = document.getElementById('hero-nodes-wrapper');
    
    let width, height;
    let nodes = [];
    let packets = [];
    let mouse = { x: -1000, y: -1000 };
    
    // Define the sections to map to nodes
    const sections = [
        { id: 'about', label: 'About', baseAngle: 0, distance: 0.3 },
        { id: 'experience', label: 'Experience', baseAngle: Math.PI / 3, distance: 0.4 },
        { id: 'projects', label: 'Projects', baseAngle: Math.PI * 2/3, distance: 0.5 },
        { id: 'research', label: 'Research', baseAngle: Math.PI, distance: 0.4 },
        { id: 'skills', label: 'Skills', baseAngle: Math.PI * 4/3, distance: 0.35 },
        { id: 'contact', label: 'Contact', baseAngle: Math.PI * 5/3, distance: 0.45 }
    ];
    
    // Tech labels for random floating nodes
    const techLabels = ['Python', 'LLM', 'AI Agents', 'RAG', 'Vertex AI', 'Cloud', 'Data', 'Computer Vision'];
    let techNodes = [];

    function resize() {
        const container = document.getElementById('hero-system-container');
        width = container.clientWidth;
        height = container.clientHeight;
        canvas.width = width;
        canvas.height = height;
        initNodes();
    }
    
    function initNodes() {
        nodes = [];
        wrapper.innerHTML = '';
        const centerX = width > 991 ? width * 0.75 : width * 0.5; // Shift to right on desktop
        const centerY = height * 0.5;
        const maxDist = Math.min(width, height) * 0.4;
        
        // Primary Section Nodes (HTML Elements)
        sections.forEach((sec, i) => {
            const angle = sec.baseAngle + (Math.random() * 0.2 - 0.1);
            const dist = sec.distance * maxDist;
            const x = centerX + Math.cos(angle) * dist;
            const y = centerY + Math.sin(angle) * dist;
            
            // Create DOM element for clickability
            const el = document.createElement('a');
            el.href = `#${sec.id}`;
            el.className = 'system-node-html';
            el.innerHTML = `<span>${sec.label}</span>`;
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            wrapper.appendChild(el);
            
            nodes.push({
                x, y, 
                baseX: x, baseY: y,
                angle: angle,
                dist: dist,
                radius: 4,
                isPrimary: true,
                element: el,
                activeTime: 0
            });
        });
        
        // Secondary Tech Nodes (Canvas only)
        techNodes = [];
        for(let i=0; i < 8; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = (0.2 + Math.random() * 0.6) * maxDist;
            techNodes.push({
                x: centerX + Math.cos(angle) * dist,
                y: centerY + Math.sin(angle) * dist,
                baseX: centerX + Math.cos(angle) * dist,
                baseY: centerY + Math.sin(angle) * dist,
                label: techLabels[i % techLabels.length],
                radius: 2,
                isPrimary: false,
                activeTime: 0
            });
        }
        nodes = nodes.concat(techNodes);
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    // Mouse Interaction
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });
    
    function spawnPacket(fromNode, toNode) {
        packets.push({
            startX: fromNode.x,
            startY: fromNode.y,
            endX: toNode.x,
            endY: toNode.y,
            progress: 0,
            speed: 0.005 + Math.random() * 0.01,
            targetNode: toNode
        });
    }
    
    let time = 0;
    function animate() {
        time += 0.01;
        ctx.clearRect(0, 0, width, height);
        
        const isMobile = window.innerWidth < 768;
        
        // Randomly spawn packets
        if(Math.random() < (isMobile ? 0.02 : 0.05)) {
            const n1 = nodes[Math.floor(Math.random() * nodes.length)];
            const n2 = nodes[Math.floor(Math.random() * nodes.length)];
            if(n1 !== n2) spawnPacket(n1, n2);
        }
        
        // Update nodes (float around slightly)
        nodes.forEach(node => {
            if(!isMobile) {
                node.x = node.baseX + Math.sin(time + node.baseX) * 15;
                node.y = node.baseY + Math.cos(time + node.baseY) * 15;
            }
            if(node.element) {
                node.element.style.left = `${node.x}px`;
                node.element.style.top = `${node.y}px`;
            }
            if(node.activeTime > 0) node.activeTime -= 0.02;
            
            // Mouse repulse/attract
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if(dist < 150 && !isMobile) {
                node.activeTime = 1; // Highlight near mouse
            }
        });
        
        // Draw connections
        ctx.lineWidth = 1;
        for(let i=0; i<nodes.length; i++) {
            for(let j=i+1; j<nodes.length; j++) {
                const n1 = nodes[i];
                const n2 = nodes[j];
                const dx = n1.x - n2.x;
                const dy = n1.y - n2.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                
                if(dist < 250) {
                    const isActive = (n1.activeTime > 0 || n2.activeTime > 0);
                    ctx.beginPath();
                    ctx.strokeStyle = isActive ? `rgba(0, 240, 255, ${0.4 * (1-dist/250)})` : `rgba(255, 255, 255, ${0.05 * (1-dist/250)})`;
                    ctx.moveTo(n1.x, n1.y);
                    ctx.lineTo(n2.x, n2.y);
                    ctx.stroke();
                }
            }
        }
        
        // Update & Draw Packets
        for(let i = packets.length - 1; i >= 0; i--) {
            let p = packets[i];
            p.progress += p.speed;
            
            if(p.progress >= 1) {
                p.targetNode.activeTime = 1; // Activate node on arrival
                packets.splice(i, 1);
                continue;
            }
            
            const curX = p.startX + (p.endX - p.startX) * p.progress;
            const curY = p.startY + (p.endY - p.startY) * p.progress;
            
            ctx.beginPath();
            ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
            ctx.arc(curX, curY, 2, 0, Math.PI*2);
            ctx.fill();
            
            // Packet trail
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
            ctx.lineWidth = 2;
            ctx.moveTo(curX, curY);
            ctx.lineTo(curX - (p.endX - p.startX)*0.05, curY - (p.endY - p.startY)*0.05);
            ctx.stroke();
        }
        
        // Draw Canvas Nodes
        nodes.forEach(node => {
            if(!node.isPrimary) {
                ctx.beginPath();
                ctx.fillStyle = node.activeTime > 0 ? 'rgba(0, 240, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)';
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI*2);
                ctx.fill();
                
                // Draw tech labels
                if(node.activeTime > 0 && node.label) {
                    ctx.fillStyle = `rgba(0, 240, 255, ${node.activeTime})`;
                    ctx.font = '10px "JetBrains Mono", monospace';
                    ctx.fillText(node.label, node.x + 8, node.y + 4);
                }
            } else {
                // Primary nodes have DOM elements, just draw a subtle glow behind them on canvas
                if(node.activeTime > 0) {
                    ctx.beginPath();
                    const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 40);
                    gradient.addColorStop(0, 'rgba(0, 240, 255, 0.2)');
                    gradient.addColorStop(1, 'rgba(0, 240, 255, 0)');
                    ctx.fillStyle = gradient;
                    ctx.arc(node.x, node.y, 40, 0, Math.PI*2);
                    ctx.fill();
                }
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        animate();
    } else {
        // Just position nodes statically
        nodes.forEach(node => {
            if(node.element) {
                node.element.style.left = `${node.x}px`;
                node.element.style.top = `${node.y}px`;
            }
        });
    }
}
