
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Configuration
    const count = 4000;
    const positions = new Float32Array(count * 3);
    const initialPositions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const baseColor = new THREE.Color('#3b82f6');
    const altColor = new THREE.Color('#8b5cf6');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 15;
      const y = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 15;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      initialPositions[i3] = x;
      initialPositions[i3 + 1] = y;
      initialPositions[i3 + 2] = z;

      colors[i3] = baseColor.r;
      colors[i3 + 1] = baseColor.g;
      colors[i3 + 2] = baseColor.b;

      sizes[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    camera.position.z = 5;

    let mouse = new THREE.Vector2(-100, -100);
    let targetMouse = new THREE.Vector2(-100, -100);

    const handleMouseMove = (event: MouseEvent) => {
      targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouse3D = new THREE.Vector3();

    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth mouse movement
      mouse.x += (targetMouse.x - mouse.x) * 0.1;
      mouse.y += (targetMouse.y - mouse.y) * 0.1;

      // Project mouse to 3D space
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(plane, mouse3D);

      const positionsAttr = geometry.attributes.position;
      const colorsAttr = geometry.attributes.color;
      const time = Date.now() * 0.001;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        
        // Original Position
        const ox = initialPositions[i3];
        const oy = initialPositions[i3 + 1];
        const oz = initialPositions[i3 + 2];

        // Wave effect
        const wave = Math.sin(time + ox * 0.5) * 0.2;
        
        // Current Position with subtle drift
        let cx = ox + Math.cos(time * 0.5 + oz) * 0.1;
        let cy = oy + Math.sin(time * 0.5 + ox) * 0.1 + wave;
        let cz = oz;

        // Interaction: Repulsion from mouse
        const dx = cx - mouse3D.x;
        const dy = cy - mouse3D.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const force = Math.max(0, 1.5 - dist) * 0.5;

        cx += (dx / dist) * force;
        cy += (dy / dist) * force;

        positionsAttr.setXYZ(i, cx, cy, cz);

        // Dynamic Color: Mix based on mouse distance and time
        const colorMix = Math.sin(time * 0.2 + dist * 0.5) * 0.5 + 0.5;
        const mixedColor = new THREE.Color().copy(baseColor).lerp(altColor, colorMix);
        
        // Intensify color near mouse
        if (dist < 2) {
          mixedColor.lerp(new THREE.Color('#ffffff'), (2 - dist) * 0.4);
        }

        colorsAttr.setXYZ(i, mixedColor.r, mixedColor.g, mixedColor.b);
      }

      positionsAttr.needsUpdate = true;
      colorsAttr.needsUpdate = true;

      points.rotation.y += 0.001;
      points.rotation.z += 0.0005;

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#030712] to-[#080d1a]">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="inline-block px-5 py-2 mb-10 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-extrabold text-[10px] tracking-[0.2em] uppercase animate-pulse backdrop-blur-sm">
          Académie Internationale Sfax
        </div>
        
        <h1 className="text-7xl md:text-[10rem] font-black mb-10 leading-[0.85] tracking-tighter text-white drop-shadow-2xl">
          POUVOIR DE <br />
          <span className="text-gradient">RÉUSSIR.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-400 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
          L'excellence professionnelle n'est pas un acte, c'est une habitude. <br className="hidden md:block" /> 
          Forgez votre avenir avec les meilleurs experts.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#courses" className="px-14 py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-xs tracking-widest transition-all shadow-[0_0_50px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95 uppercase">
            Nos Formations
          </a>
          <a href="#about" className="px-14 py-6 border border-slate-700 hover:border-slate-500 text-white rounded-2xl font-black text-xs tracking-widest transition-all backdrop-blur-md bg-white/5 hover:bg-white/10 uppercase">
            En savoir plus
          </a>
        </div>
      </div>
      
      {/* Decorative Blur Layers */}
      <div className="absolute top-1/4 -left-1/4 w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>
    </div>
  );
};

export default Hero;
