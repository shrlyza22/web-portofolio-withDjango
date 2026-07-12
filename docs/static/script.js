// Inisialisasi AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000, // Durasi animasi 1 detik
        once: false,    // Animasi dimainkan setiap kali di-scroll (up dan down)
        mirror: true,   // Memainkan animasi saat scroll ke atas
        offset: 100     // Jarak trigger
    });

    // Inisialisasi Latar Belakang DevOps & Cloud-Native
    initDevOpsBg();
});

function initDevOpsBg() {
    const canvas = document.getElementById('devops-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Mouse tracking
    const mouse = { x: null, y: null, radius: 180 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    const colors = {
        indigo: 'rgba(129, 140, 248, 0.6)',
        rose: 'rgba(251, 113, 133, 0.6)',
        cyan: 'rgba(34, 211, 238, 0.6)',
        purple: 'rgba(192, 132, 252, 0.6)',
    };

    const particles = [];
    const maxParticles = 55; // Increased density for richer network
    const ripples = [];

    // Drawing helper functions for DevOps icons with rotation
    function drawDocker(ctx, x, y, size, color, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.translate(-size/2, -size/2);
        ctx.fillStyle = color;
        
        // Stack of containers
        const boxSize = size * 0.14;
        ctx.fillRect(size*0.25, size*0.35, boxSize, boxSize);
        ctx.fillRect(size*0.42, size*0.35, boxSize, boxSize);
        ctx.fillRect(size*0.59, size*0.35, boxSize, boxSize);
        ctx.fillRect(size*0.34, size*0.18, boxSize, boxSize);
        ctx.fillRect(size*0.51, size*0.18, boxSize, boxSize);
        
        // Whale body
        ctx.beginPath();
        ctx.moveTo(size*0.1, size*0.55);
        ctx.bezierCurveTo(size*0.1, size*0.8, size*0.7, size*0.8, size*0.8, size*0.55);
        ctx.bezierCurveTo(size*0.85, size*0.48, size*0.9, size*0.42, size*0.96, size*0.32);
        ctx.bezierCurveTo(size*0.91, size*0.32, size*0.86, size*0.42, size*0.8, size*0.48);
        ctx.lineTo(size*0.15, size*0.55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function drawKubernetes(ctx, x, y, size, color, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.fillStyle = color;
        
        // Center hub
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner circle ring
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.32, 0, Math.PI * 2);
        ctx.stroke();

        // 8 Spoke lines and outer handles
        const spokes = 8;
        for (let i = 0; i < spokes; i++) {
            const angleSpoke = (i * Math.PI * 2) / spokes;
            const sX = Math.cos(angleSpoke) * (size * 0.16);
            const sY = Math.sin(angleSpoke) * (size * 0.16);
            const eX = Math.cos(angleSpoke) * (size * 0.48);
            const eY = Math.sin(angleSpoke) * (size * 0.48);
            
            ctx.beginPath();
            ctx.moveTo(sX, sY);
            ctx.lineTo(eX, eY);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(eX, eY, size * 0.08, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    function drawGit(ctx, x, y, size, color, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.2;

        // Main line stem
        ctx.beginPath();
        ctx.moveTo(-size*0.15, -size*0.4);
        ctx.lineTo(-size*0.15, size*0.4);
        ctx.stroke();

        // Branch curve
        ctx.beginPath();
        ctx.moveTo(-size*0.15, 0);
        ctx.bezierCurveTo(size*0.1, 0, size*0.18, -size*0.1, size*0.18, -size*0.4);
        ctx.stroke();

        // Nodes
        const nodeRadius = size * 0.11;
        ctx.beginPath();
        ctx.arc(-size*0.15, size*0.4, nodeRadius, 0, Math.PI*2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(-size*0.15, -size*0.4, nodeRadius, 0, Math.PI*2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(size*0.18, -size*0.4, nodeRadius, 0, Math.PI*2);
        ctx.fill();

        ctx.restore();
    }

    function drawPipeline(ctx, x, y, size, color, angle) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 1.8;

        // Two boxes connected in a feedback loop
        ctx.strokeRect(-size*0.42, -size*0.25, size*0.32, size*0.5);
        ctx.strokeRect(size*0.1, -size*0.25, size*0.32, size*0.5);

        // Arrows (top and bottom)
        ctx.beginPath();
        ctx.moveTo(-size*0.1, -size*0.1);
        ctx.lineTo(size*0.1, -size*0.1);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(size*0.04, -size*0.16);
        ctx.lineTo(size*0.1, -size*0.1);
        ctx.lineTo(size*0.04, -size*0.04);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(size*0.1, size*0.1);
        ctx.lineTo(-size*0.1, size*0.1);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-size*0.04, size*0.04);
        ctx.lineTo(-size*0.1, size*0.1);
        ctx.lineTo(-size*0.04, size*0.16);
        ctx.fill();

        ctx.restore();
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            
            // Random slowly moving velocity (slightly faster than before)
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;
            
            // Assign type
            const rand = Math.random();
            if (rand < 0.65) {
                this.type = 'standard';
                this.size = Math.random() * 3 + 1.5;
            } else {
                const types = ['docker', 'k8s', 'git', 'pipeline'];
                this.type = types[Math.floor(Math.random() * types.length)];
                this.size = Math.random() * 8 + 20; // Size 20px-28px
            }

            // Assign color
            const colorKeys = ['indigo', 'rose', 'cyan', 'purple'];
            this.colorName = colorKeys[Math.floor(Math.random() * colorKeys.length)];
            this.color = colors[this.colorName];

            this.pulseSpeed = Math.random() * 0.02 + 0.006;
            this.pulseVal = Math.random() * Math.PI;

            // Centered Rotation variables
            this.angle = Math.random() * Math.PI * 2;
            this.angleSpeed = (Math.random() - 0.5) * 0.007; // gentle spin
        }

        update() {
            // Apply mouse avoidance (stronger force)
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.vx += (dx / dist) * force * 0.12;
                    this.vy += (dy / dist) * force * 0.12;
                }
            }

            // Apply friction drag to keep movement smooth
            this.vx *= 0.97;
            this.vy *= 0.97;

            // Enforce minimum speed
            const speed = Math.sqrt(this.vx*this.vx + this.vy*this.vy);
            if (speed < 0.2) {
                this.vx += (Math.random() - 0.5) * 0.08;
                this.vy += (Math.random() - 0.5) * 0.08;
            }

            this.x += this.vx;
            this.y += this.vy;

            // Bounce on boundaries
            if (this.x < 0) { this.x = 0; this.vx *= -1; }
            if (this.x > width) { this.x = width; this.vx *= -1; }
            if (this.y < 0) { this.y = 0; this.vy *= -1; }
            if (this.y > height) { this.y = height; this.vy *= -1; }

            this.pulseVal += this.pulseSpeed;
            this.angle += this.angleSpeed;
        }

        draw() {
            const currentAlpha = 0.4 + Math.sin(this.pulseVal) * 0.25;
            const drawColor = this.color.replace('0.6', currentAlpha.toString());

            if (this.type === 'standard') {
                ctx.save();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = drawColor;
                ctx.shadowBlur = 12;
                ctx.shadowColor = drawColor;
                ctx.fill();
                ctx.restore();
            } else {
                ctx.save();
                ctx.shadowBlur = 15;
                ctx.shadowColor = drawColor;
                if (this.type === 'docker') {
                    drawDocker(ctx, this.x, this.y, this.size, drawColor, this.angle);
                } else if (this.type === 'k8s') {
                    drawKubernetes(ctx, this.x, this.y, this.size, drawColor, this.angle);
                } else if (this.type === 'git') {
                    drawGit(ctx, this.x, this.y, this.size, drawColor, this.angle);
                } else if (this.type === 'pipeline') {
                    drawPipeline(ctx, this.x, this.y, this.size, drawColor, this.angle);
                }
                ctx.restore();
            }
        }
    }

    // Packet Class: Comet Trail transmission effect
    class Packet {
        constructor(startNode, endNode, color) {
            this.startNode = startNode;
            this.endNode = endNode;
            this.progress = 0;
            this.speed = Math.random() * 0.012 + 0.008; // faster transmission
            this.color = color;
            this.x = startNode.x;
            this.y = startNode.y;
        }

        update() {
            this.progress += this.speed;
            this.x = this.startNode.x + (this.endNode.x - this.startNode.x) * this.progress;
            this.y = this.startNode.y + (this.endNode.y - this.startNode.y) * this.progress;
        }

        draw() {
            // Draw a trailing gradient line for "comet" speed effect
            const dx = this.endNode.x - this.startNode.x;
            const dy = this.endNode.y - this.startNode.y;
            
            const tailLength = 0.12;
            const tailStartProgress = Math.max(0, this.progress - tailLength);
            const tailX = this.startNode.x + dx * tailStartProgress;
            const tailY = this.startNode.y + dy * tailStartProgress;

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(tailX, tailY);

            const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
            gradient.addColorStop(0, this.color);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 3;
            ctx.stroke();

            // Glowing header dot
            ctx.beginPath();
            ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    // Radial Ripple Wave (Ping) Class
    class Ripple {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.radius = 0;
            this.maxRadius = Math.random() * 200 + 260; // radius 260px-460px
            this.speed = Math.random() * 2 + 2.5; // expansion speed
            this.color = color || 'rgba(34, 211, 238, 0.5)';
            this.alpha = 1.0;
        }

        update() {
            this.radius += this.speed;
            this.alpha = 1.0 - (this.radius / this.maxRadius);
        }

        draw() {
            if (this.alpha <= 0) return;
            ctx.save();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            const drawColor = this.color.replace('0.6', (this.alpha * 0.25).toString())
                                        .replace('0.9', (this.alpha * 0.25).toString())
                                        .replace('0.5', (this.alpha * 0.25).toString());
            ctx.strokeStyle = drawColor;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
        }
    }

    // Initialize Particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    const packets = [];
    const maxPackets = 30; // More parallel pipelines active

    // Mouse click event triggers ripple ping and pushes particles away violently
    window.addEventListener('mousedown', (e) => {
        ripples.push(new Ripple(e.clientX, e.clientY, 'rgba(34, 211, 238, 0.6)'));
        
        particles.forEach(p => {
            const dx = p.x - e.clientX;
            const dy = p.y - e.clientY;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 260) {
                const force = (260 - dist) / 260;
                p.vx += (dx / dist) * force * 5; // burst speed push
                p.vy += (dy / dist) * force * 5;
            }
        });
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Update & Draw Ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
            const r = ripples[i];
            r.update();
            r.draw();
            if (r.alpha <= 0) {
                ripples.splice(i, 1);
            }
        }

        // Update & Draw Particles
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Faint ping ripples emitted automatically from icon nodes
        if (Math.random() < 0.005) { // periodic pings
            const icons = particles.filter(p => p.type !== 'standard');
            if (icons.length > 0) {
                const source = icons[Math.floor(Math.random() * icons.length)];
                ripples.push(new Ripple(source.x, source.y, source.color));
            }
        }

        // Draw connections and spawn data flow packets
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx*dx + dy*dy);

                const maxConnectDist = 200; // Wider connection reach

                if (dist < maxConnectDist) {
                    const alpha = (1 - (dist / maxConnectDist)) * 0.18;
                    ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();

                    // Spawn data packets along the path
                    if (packets.length < maxPackets && Math.random() < 0.0025) {
                        const packetColor = p1.colorName === 'rose' || p2.colorName === 'rose'
                            ? 'rgba(251, 113, 133, 0.9)'
                            : (p1.colorName === 'cyan' || p2.colorName === 'cyan' ? 'rgba(34, 211, 238, 0.9)' : 'rgba(129, 140, 248, 0.9)');
                        
                        packets.push(new Packet(p1, p2, packetColor));
                    }
                }
            }
        }

        // Update & Draw Packets
        for (let i = packets.length - 1; i >= 0; i--) {
            const pkt = packets[i];
            pkt.update();
            pkt.draw();
            if (pkt.progress >= 1) {
                packets.splice(i, 1);
            }
        }

        // Draw connections to mouse and stream particles into it
        if (mouse.x !== null && mouse.y !== null) {
            particles.forEach(p => {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < mouse.radius) {
                    const alpha = (1 - (dist / mouse.radius)) * 0.28;
                    ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
                    ctx.lineWidth = 1.0;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            });
        }

        requestAnimationFrame(animate);
    }

    animate();
}