'use client';

import { useEffect, useRef } from 'react';
import styles from '../styles/CinematicLayer.module.css';

export default function CinematicLayer() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const sceneRef = useRef(null);

  useEffect(() => {
    let THREE;
    let renderer, scene, camera, particles, geometry, material;
    let disposed = false;

    async function init() {
      THREE = await import('three');

      const canvas = canvasRef.current;
      if (!canvas || disposed) return;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);

      scene = new THREE.Scene();
      sceneRef.current = scene;

      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
      camera.position.z = 50;

      // Create bokeh particles
      const COUNT = 280;
      geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(COUNT * 3);
      const colors = new Float32Array(COUNT * 3);
      const sizes = new Float32Array(COUNT);
      const phases = new Float32Array(COUNT);
      const speeds = new Float32Array(COUNT);

      // Warm orange palette from the reference image
      const palette = [
        new THREE.Color(0xff8c42),  // warm orange
        new THREE.Color(0xffb347),  // amber
        new THREE.Color(0xffd580),  // golden
        new THREE.Color(0xffffff),  // white
        new THREE.Color(0x88bbff),  // soft blue (monitor glow)
        new THREE.Color(0xff6b35),  // deep orange
      ];

      for (let i = 0; i < COUNT; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 120;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 10;

        const col = palette[Math.floor(Math.random() * palette.length)];
        colors[i * 3]     = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;

        sizes[i]  = Math.random() * 18 + 4;
        phases[i] = Math.random() * Math.PI * 2;
        speeds[i] = Math.random() * 0.3 + 0.08;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
      geometry.setAttribute('speed', new THREE.BufferAttribute(speeds, 1));

      // Glow sprite texture
      const texSize = 64;
      const texCanvas = document.createElement('canvas');
      texCanvas.width = texSize;
      texCanvas.height = texSize;
      const ctx = texCanvas.getContext('2d');
      const grad = ctx.createRadialGradient(
        texSize / 2, texSize / 2, 0,
        texSize / 2, texSize / 2, texSize / 2
      );
      grad.addColorStop(0,   'rgba(255,255,255,1)');
      grad.addColorStop(0.2, 'rgba(255,255,255,0.8)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.2)');
      grad.addColorStop(1,   'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, texSize, texSize);
      const texture = new THREE.CanvasTexture(texCanvas);

      material = new THREE.PointsMaterial({
        size: 1,
        map: texture,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
        opacity: 0.7,
      });

      // Override size per-particle via shader workaround: use ShaderMaterial
      material.dispose();
      material = new THREE.ShaderMaterial({
        uniforms: {
          uTime:    { value: 0 },
          uTexture: { value: texture },
          uMouse:   { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          attribute float size;
          attribute float phase;
          attribute float speed;
          uniform float uTime;
          uniform vec2 uMouse;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = color;
            float t = uTime * speed + phase;
            vec3 pos = position;
            pos.x += sin(t * 0.7 + phase) * 1.2;
            pos.y += cos(t * 0.5 + phase * 1.3) * 0.9;
            pos.z += sin(t * 0.3 + phase * 0.7) * 0.6;

            // Mouse parallax
            pos.x += uMouse.x * (pos.z + 30.0) * 0.008;
            pos.y += uMouse.y * (pos.z + 30.0) * 0.006;

            vAlpha = 0.35 + 0.45 * abs(sin(t * 0.4 + phase));

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * (60.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexture;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 tex = texture2D(uTexture, gl_PointCoord);
            gl_FragColor = vec4(vColor, tex.a * vAlpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexColors: true,
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Animation loop
      let lastTime = 0;
      function animate(time) {
        if (disposed) return;
        rafRef.current = requestAnimationFrame(animate);

        const delta = (time - lastTime) * 0.001;
        lastTime = time;

        material.uniforms.uTime.value = time * 0.001;

        // Smooth mouse lerp
        mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
        mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;
        material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);

        // Slow camera drift
        camera.position.x += (mouseRef.current.x * 0.5 - camera.position.x) * 0.02;
        camera.position.y += (mouseRef.current.y * 0.3 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      }
      rafRef.current = requestAnimationFrame(animate);

      // Resize
      function onResize() {
        if (!renderer || disposed) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
      window.addEventListener('resize', onResize);

      return () => window.removeEventListener('resize', onResize);
    }

    const cleanup = init();

    function onMouseMove(e) {
      mouseRef.current.targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * -2;
    }
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
