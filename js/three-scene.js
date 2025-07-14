// Three.js 3D Scene Manager
class ThreeSceneManager {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.mascot = null;
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.targetRotation = { x: 0, y: 0 };
        this.currentRotation = { x: 0, y: 0 };
        this.isLoaded = false;
        this.animationId = null;
        
        this.init();
    }

    init() {
        const container = document.getElementById('three-container');
        if (!container) return;

        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            alpha: true, 
            antialias: true,
            powerPreference: 'high-performance'
        });

        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        container.appendChild(this.renderer.domElement);

        // Camera position
        this.camera.position.z = 5;

        this.createMascot();
        this.createParticles();
        this.setupLighting();
        this.bindEvents();
        this.animate();
        
        this.isLoaded = true;
    }

    createMascot() {
        // Create a glowing geometric mascot (dodecahedron)
        const geometry = new THREE.DodecahedronGeometry(1, 0);
        
        // Create material with glow effect
        const material = new THREE.MeshPhysicalMaterial({
            color: 0x00f3ff,
            emissive: 0x001133,
            metalness: 0.1,
            roughness: 0.1,
            transmission: 0.9,
            ior: 1.5,
            thickness: 0.5,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
        });

        this.mascot = new THREE.Mesh(geometry, material);
        this.mascot.position.set(2, 0, 0);
        this.mascot.castShadow = true;
        this.scene.add(this.mascot);

        // Add wireframe overlay for extra effect
        const wireframeGeometry = new THREE.DodecahedronGeometry(1.05, 0);
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x8b5cf6,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        
        const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
        this.mascot.add(wireframe);

        // Create glow effect with a larger transparent sphere
        const glowGeometry = new THREE.SphereGeometry(1.5, 32, 32);
        const glowMaterial = new THREE.ShaderMaterial({
            uniforms: {
                c: { type: 'f', value: 0.3 },
                p: { type: 'f', value: 2.0 },
                glowColor: { type: 'c', value: new THREE.Color(0x00f3ff) },
                viewVector: { type: 'v3', value: this.camera.position }
            },
            vertexShader: `
                uniform vec3 viewVector;
                uniform float c;
                uniform float p;
                varying float intensity;
                void main() {
                    vec3 vNormal = normalize(normalMatrix * normal);
                    vec3 vNormel = normalize(normalMatrix * viewVector);
                    intensity = pow(c - dot(vNormal, vNormel), p);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 glowColor;
                varying float intensity;
                void main() {
                    vec3 glow = glowColor * intensity;
                    gl_FragColor = vec4(glow, intensity);
                }
            `,
            side: THREE.FrontSide,
            blending: THREE.AdditiveBlending,
            transparent: true
        });

        const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
        this.mascot.add(glowMesh);
    }

    createParticles() {
        const particleCount = 150;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Random positions
            positions[i3] = (Math.random() - 0.5) * 20;
            positions[i3 + 1] = (Math.random() - 0.5) * 20;
            positions[i3 + 2] = (Math.random() - 0.5) * 20;

            // Random colors (blue to purple spectrum)
            const colorChoice = Math.random();
            if (colorChoice < 0.33) {
                colors[i3] = 0; // R
                colors[i3 + 1] = 0.95; // G
                colors[i3 + 2] = 1; // B (neon-blue)
            } else if (colorChoice < 0.66) {
                colors[i3] = 0.55; // R
                colors[i3 + 1] = 0.36; // G
                colors[i3 + 2] = 0.96; // B (neon-purple)
            } else {
                colors[i3] = 0.96; // R
                colors[i3 + 1] = 0.45; // G
                colors[i3 + 2] = 0.71; // B (neon-pink)
            }

            sizes[i] = Math.random() * 3 + 1;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.ShaderMaterial({
            uniforms: {
                time: { value: 0.0 }
            },
            vertexShader: `
                attribute float size;
                attribute vec3 color;
                varying vec3 vColor;
                uniform float time;
                
                void main() {
                    vColor = color;
                    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                    gl_PointSize = size * (300.0 / -mvPosition.z) * (1.0 + sin(time + position.x) * 0.2);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                
                void main() {
                    float r = distance(gl_PointCoord, vec2(0.5, 0.5));
                    if (r > 0.5) discard;
                    
                    float alpha = 1.0 - smoothstep(0.0, 0.5, r);
                    gl_FragColor = vec4(vColor, alpha * 0.8);
                }
            `,
            transparent: true,
            blending: THREE.AdditiveBlending
        });

        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
    }

    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Main directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // Colored lights for atmosphere
        const blueLight = new THREE.PointLight(0x00f3ff, 2, 10);
        blueLight.position.set(-3, 2, 3);
        this.scene.add(blueLight);

        const purpleLight = new THREE.PointLight(0x8b5cf6, 2, 10);
        purpleLight.position.set(3, -2, 3);
        this.scene.add(purpleLight);
    }

    bindEvents() {
        // Mouse movement
        window.addEventListener('mousemove', (event) => {
            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
            
            this.targetRotation.y = this.mouse.x * 0.5;
            this.targetRotation.x = this.mouse.y * 0.3;
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Theme change
        window.addEventListener('themeChanged', (event) => {
            this.updateTheme(event.detail);
        });

        // Intersection observer for performance
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startAnimation();
                } else {
                    this.stopAnimation();
                }
            });
        });

        const heroSection = document.getElementById('home');
        if (heroSection) {
            observer.observe(heroSection);
        }
    }

    handleResize() {
        if (!this.camera || !this.renderer) return;

        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    updateTheme(theme) {
        if (!this.scene) return;

        // Update particle colors based on theme
        if (this.particleSystem) {
            const colors = this.particleSystem.geometry.attributes.color;
            const particleCount = colors.count;

            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                const colorChoice = Math.random();
                
                if (theme === 'dark') {
                    // Brighter colors for dark mode
                    if (colorChoice < 0.33) {
                        colors.array[i3] = 0.2;
                        colors.array[i3 + 1] = 1;
                        colors.array[i3 + 2] = 1;
                    } else if (colorChoice < 0.66) {
                        colors.array[i3] = 0.7;
                        colors.array[i3 + 1] = 0.4;
                        colors.array[i3 + 2] = 1;
                    } else {
                        colors.array[i3] = 1;
                        colors.array[i3 + 1] = 0.5;
                        colors.array[i3 + 2] = 0.8;
                    }
                } else {
                    // Softer colors for light mode
                    if (colorChoice < 0.33) {
                        colors.array[i3] = 0;
                        colors.array[i3 + 1] = 0.7;
                        colors.array[i3 + 2] = 0.9;
                    } else if (colorChoice < 0.66) {
                        colors.array[i3] = 0.4;
                        colors.array[i3 + 1] = 0.2;
                        colors.array[i3 + 2] = 0.8;
                    } else {
                        colors.array[i3] = 0.8;
                        colors.array[i3 + 1] = 0.3;
                        colors.array[i3 + 2] = 0.6;
                    }
                }
            }
            colors.needsUpdate = true;
        }
    }

    animate() {
        if (!this.isLoaded) return;

        this.animationId = requestAnimationFrame(() => this.animate());

        const time = Date.now() * 0.001;

        // Animate mascot
        if (this.mascot) {
            // Smooth rotation following mouse
            this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.05;
            this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.05;
            
            this.mascot.rotation.x = this.currentRotation.x + Math.sin(time * 0.5) * 0.1;
            this.mascot.rotation.y = this.currentRotation.y + time * 0.3;
            this.mascot.rotation.z = Math.sin(time * 0.3) * 0.1;
            
            // Floating animation
            this.mascot.position.y = Math.sin(time * 0.8) * 0.3;
            this.mascot.position.x = 2 + Math.cos(time * 0.5) * 0.2;
        }

        // Animate particles
        if (this.particleSystem) {
            this.particleSystem.rotation.y = time * 0.1;
            this.particleSystem.material.uniforms.time.value = time;
        }

        this.renderer.render(this.scene, this.camera);
    }

    startAnimation() {
        if (!this.animationId) {
            this.animate();
        }
    }

    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    destroy() {
        this.stopAnimation();
        
        if (this.renderer) {
            this.renderer.dispose();
            const container = document.getElementById('three-container');
            if (container && this.renderer.domElement) {
                container.removeChild(this.renderer.domElement);
            }
        }
        
        // Clean up geometries and materials
        this.scene?.traverse((object) => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}

// Fallback for devices that don't support WebGL
class FallbackAnimation {
    constructor() {
        this.init();
    }

    init() {
        const container = document.getElementById('three-container');
        if (!container) return;

        // Create CSS-based animation as fallback
        const fallbackElement = document.createElement('div');
        fallbackElement.className = 'fallback-mascot';
        fallbackElement.innerHTML = `
            <div class="floating-shape">
                <div class="shape-inner"></div>
            </div>
        `;
        
        // Add CSS for fallback
        const style = document.createElement('style');
        style.textContent = `
            .fallback-mascot {
                position: absolute;
                top: 50%;
                right: 10%;
                transform: translateY(-50%);
                z-index: 10;
            }
            
            .floating-shape {
                width: 150px;
                height: 150px;
                animation: float 4s ease-in-out infinite;
            }
            
            .shape-inner {
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, #00f3ff, #8b5cf6, #f472b6);
                border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
                animation: morph 8s ease-in-out infinite, glow 2s ease-in-out infinite alternate;
                filter: blur(1px);
            }
            
            @keyframes morph {
                0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
                25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
                50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
                75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
            }
            
            @keyframes glow {
                0% { box-shadow: 0 0 20px rgba(0, 243, 255, 0.5); }
                100% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.8); }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(fallbackElement);
    }
}

// Initialize Three.js scene or fallback
let sceneManager;

function initThreeScene() {
    // Check for WebGL support
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (gl && typeof THREE !== 'undefined') {
            sceneManager = new ThreeSceneManager();
        } else {
            sceneManager = new FallbackAnimation();
        }
    } catch (error) {
        console.warn('WebGL not supported, using fallback animation:', error);
        sceneManager = new FallbackAnimation();
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeScene);
} else {
    initThreeScene();
}

// Export for cleanup
window.threeSceneManager = sceneManager;
