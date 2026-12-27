import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Wide atmospheric cream-amber-slate halo matching the soft backlit haze behind the orb.
 */
function createOrbAuraTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, cx);
  grad.addColorStop(0.0, 'rgba(255, 224, 178, 0.92)');
  grad.addColorStop(0.11, 'rgba(255, 198, 132, 0.56)');
  grad.addColorStop(0.28, 'rgba(182, 162, 126, 0.22)');
  grad.addColorStop(0.54, 'rgba(72, 92, 98, 0.1)');
  grad.addColorStop(1.0, 'rgba(20, 28, 36, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Cylinder with very subtle crisp beveled rims.
 */
function createCrispCylinderGeometry(radius, height, bevel = 0.014, radialSegments = 48) {
  const r = radius;
  const h = height / 2;
  const b = Math.min(bevel, r * 0.2, h * 0.2);
  const cornerSteps = 3;

  const pts = [new THREE.Vector2(0, -h)];
  for (let i = 0; i <= cornerSteps; i++) {
    const a = -Math.PI / 2 + (i / cornerSteps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, -h + b + Math.sin(a) * b));
  }
  for (let i = 0; i <= cornerSteps; i++) {
    const a = (i / cornerSteps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - b + Math.cos(a) * b, h - b + Math.sin(a) * b));
  }
  pts.push(new THREE.Vector2(0, h));

  const geo = new THREE.LatheGeometry(pts, radialSegments);
  geo.computeVertexNormals();
  return geo;
}

const PALETTE = {
  dark: {
    mainCube: '#5c5a61',
    upperLeftCube: '#435869',
    lowerCube: '#2b2d36',
    upperCylinder: '#201e23',
    lowerCylinder: '#241c1c',
  },
  light: {
    mainCube: '#d2cfc9',
    upperLeftCube: '#c1cdd8',
    lowerCube: '#c9c6c2',
    upperCylinder: '#b4b1b0',
    lowerCylinder: '#beb8b5',
  },
};

function HeroSculpture({ isDark, reducedMotion, isMobile }) {
  const rootRef = useRef();
  const mainCubeRef = useRef();
  const upperLeftCubeRef = useRef();
  const lowerCubeRef = useRef();
  const upperCylRef = useRef();
  const lowerCylRef = useRef();
  const orbRef = useRef();

  const mainMatRef = useRef();
  const ulMatRef = useRef();
  const lowerMatRef = useRef();
  const uCylMatRef = useRef();
  const lCylMatRef = useRef();

  const targetColor = useMemo(() => new THREE.Color(), []);
  const auraTex = useMemo(() => createOrbAuraTexture(), []);

  const upperCylGeo = useMemo(() => createCrispCylinderGeometry(0.28, 1.38, 0.012, 48), []);
  const lowerCylGeo = useMemo(() => createCrispCylinderGeometry(0.26, 1.38, 0.012, 48), []);

  // Light peach-yellow → coral gradient sphere
  const orbShaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTopColor: { value: new THREE.Color('#ffd27a') },
          uMidColor: { value: new THREE.Color('#ffa672') },
          uBottomColor: { value: new THREE.Color('#ff7a6b') },
          uBrightness: { value: 0.98 },
        },
        vertexShader: `
          varying vec3 vNormalPos;
          varying vec3 vViewNormal;
          varying vec3 vViewDir;
          void main() {
            vNormalPos = normalize(position);
            vViewNormal = normalize(normalMatrix * normal);
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uTopColor;
          uniform vec3 uMidColor;
          uniform vec3 uBottomColor;
          uniform float uBrightness;
          varying vec3 vNormalPos;
          varying vec3 vViewNormal;
          varying vec3 vViewDir;
          void main() {
            float g = clamp(vNormalPos.y * 0.58 - vNormalPos.x * 0.28 + 0.5, 0.0, 1.0);
            vec3 base = mix(uBottomColor, uMidColor, smoothstep(0.0, 0.54, g));
            base = mix(base, uTopColor, smoothstep(0.48, 1.0, g));
            float ndotv = clamp(dot(vViewNormal, vViewDir), 0.0, 1.0);
            float core = mix(0.84, 1.04, pow(ndotv, 1.25));
            gl_FragColor = vec4(base * core * uBrightness, 1.0);
          }
        `,
        toneMapped: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      auraTex.dispose();
      upperCylGeo.dispose();
      lowerCylGeo.dispose();
      orbShaderMat.dispose();
    };
  }, [auraTex, upperCylGeo, lowerCylGeo, orbShaderMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const pal = PALETTE[isDark ? 'dark' : 'light'];

    const matPairs = [
      [mainMatRef, pal.mainCube],
      [ulMatRef, pal.upperLeftCube],
      [lowerMatRef, pal.lowerCube],
      [uCylMatRef, pal.upperCylinder],
      [lCylMatRef, pal.lowerCylinder],
    ];
    for (const [ref, hex] of matPairs) {
      if (ref.current) {
        targetColor.set(hex);
        ref.current.color.lerp(targetColor, dt * 3.5);
      }
    }

    orbShaderMat.uniforms.uBrightness.value = THREE.MathUtils.lerp(
      orbShaderMat.uniforms.uBrightness.value,
      isDark ? 0.98 : 0.92,
      dt * 3
    );

    if (reducedMotion) return;

    const t = state.clock.elapsedTime;
    // Slow, calm floating motion only — composition stays locked like the sculpture
    if (mainCubeRef.current) {
      mainCubeRef.current.position.y = 0.24 + Math.sin(t * 0.44) * 0.055;
    }
    if (upperLeftCubeRef.current) {
      upperLeftCubeRef.current.position.y = 1.72 + Math.sin(t * 0.38 + 1.1) * 0.065;
    }
    if (upperCylRef.current) {
      upperCylRef.current.position.y = 0.68 + Math.sin(t * 0.42 + 2.0) * 0.05;
    }
    if (lowerCubeRef.current) {
      lowerCubeRef.current.position.y = -1.62 + Math.sin(t * 0.36 + 0.7) * 0.05;
    }
    if (lowerCylRef.current) {
      lowerCylRef.current.position.y = -1.78 + Math.sin(t * 0.4 + 1.7) * 0.045;
    }
    if (orbRef.current) {
      orbRef.current.position.y = 1.58 + Math.sin(t * 0.56 + 0.4) * 0.055;
    }
  });

  const scale = isMobile ? 0.72 : 1;

  return (
    <group ref={rootRef} scale={scale} position={[0, 0.02, -0.8]}>
      {/* Main large center cube — one corner toward viewer so top, left, and right faces read clearly */}
      <RoundedBox
        ref={mainCubeRef}
        args={[2.0, 2.0, 2.0]}
        radius={0.02}
        smoothness={3}
        position={[-0.08, 0.24, 0]}
        rotation={[0.56, 0.68, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={mainMatRef}
          color={PALETTE[isDark ? 'dark' : 'light'].mainCube}
          roughness={0.8}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Top-left cube — tilted so dark blue left face, burnt-orange front face, and narrow bottom face show */}
      <RoundedBox
        ref={upperLeftCubeRef}
        args={[1.48, 1.48, 1.48]}
        radius={0.018}
        smoothness={3}
        position={[-1.48, 1.72, -0.78]}
        rotation={[-0.18, 0.68, -0.06]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={ulMatRef}
          color={PALETTE[isDark ? 'dark' : 'light'].upperLeftCube}
          roughness={0.8}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Soft local burnt-orange accent light dedicated to the top-left cube's front-right face */}
      <pointLight
        position={[-0.3, 1.85, 0.35]}
        color="#d96a2b"
        intensity={isDark ? 9 : 4}
        distance={4.8}
        decay={2}
      />

      {/* Soft warm light from the left giving the centre cube's left face an orange-brown tint */}
      <pointLight
        position={[-2.4, 0.18, 1.55]}
        color="#d97a42"
        intensity={isDark ? 9.5 : 4}
        distance={6.2}
        decay={2}
      />

      {/* Upper-right slim cylinder — shifted ~45px left and ~30px down to tuck behind the centre cube */}
      <mesh
        ref={upperCylRef}
        geometry={upperCylGeo}
        position={[1.26, 0.68, -0.32]}
        rotation={[0.38, -0.12, -0.18]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={uCylMatRef}
          color={PALETTE[isDark ? 'dark' : 'light'].upperCylinder}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Lower-center-right cube — scaled to 80% and raised so it stays cleanly inside the frame */}
      <RoundedBox
        ref={lowerCubeRef}
        args={[1.38, 1.38, 1.38]}
        radius={0.012}
        smoothness={2}
        position={[0.56, -1.62, -0.58]}
        rotation={[0.24, 0.22, -0.48]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={lowerMatRef}
          color={PALETTE[isDark ? 'dark' : 'light'].lowerCube}
          roughness={0.8}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Faint cool rim lights so the bottom cube's edges remain crisp and visible */}
      <pointLight
        position={[1.45, -0.85, -1.65]}
        color="#7fa4c8"
        intensity={isDark ? 7 : 3}
        distance={5.5}
        decay={2}
      />
      <pointLight
        position={[2.1, -2.0, 0.85]}
        color="#6b89ab"
        intensity={isDark ? 3.5 : 1.5}
        distance={4.8}
        decay={2}
      />

      {/* Lower-left slim angled cylinder shifted left & down so its round end and side show below the subtitle */}
      <mesh
        ref={lowerCylRef}
        geometry={lowerCylGeo}
        position={[-0.76, -1.78, -0.46]}
        rotation={[0.42, 0.14, 0.62]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          ref={lCylMatRef}
          color={PALETTE[isDark ? 'dark' : 'light'].lowerCylinder}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Light peach-yellow to coral glowing orb nudged ~30px down and slightly left */}
      <group ref={orbRef} position={[0.8, 1.58, 0.28]}>
        <mesh material={orbShaderMat}>
          <sphereGeometry args={[0.24, 36, 36]} />
        </mesh>

        {/* Soft dreamy atmospheric aura halo behind the orb */}
        <sprite position={[0, 0.04, -0.14]} scale={[3.5, 3.5, 1]}>
          <spriteMaterial
            map={auraTex}
            blending={THREE.AdditiveBlending}
            transparent
            opacity={isDark ? 0.72 : 0.34}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>

        {/* Deep orange point light at orb position — halved intensity so there is no white hotspot */}
        <pointLight
          position={[0, 0.1, 0]}
          color="#ff8a2a"
          intensity={isDark ? 17 : 8}
          distance={10}
          decay={2}
        />
      </group>
    </group>
  );
}

function SceneContent({ isDark, reducedMotion, isMobile }) {
  return (
    <>
      {/* Gentle slate ambient so mid-tones stay smooth instead of crushed black */}
      <ambientLight
        intensity={isDark ? 0.68 : 1.05}
        color={isDark ? '#8ba2ba' : '#fff8ee'}
      />
      {/* Cool slate-blue key light from upper-left (gives upper-left cube its signature steel-blue face) */}
      <directionalLight
        position={[-6, 5, 4]}
        intensity={isDark ? 1.15 : 1.2}
        color={isDark ? '#9ec0dc' : '#f4f8ff'}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Soft warm orange front-left fill so the centre cube's left face gets a warm orange tint */}
      <directionalLight
        position={[-4.5, -0.8, 5.5]}
        intensity={isDark ? 0.82 : 0.45}
        color={isDark ? '#f29354' : '#ffe8d4'}
      />
      {/* Very subtle cool rim from behind-right */}
      <directionalLight
        position={[5, -3, -2]}
        intensity={isDark ? 0.22 : 0.3}
        color={isDark ? '#6f849c' : '#e6edf4'}
      />

      <HeroSculpture
        isDark={isDark}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />
    </>
  );
}

export default function Scene3D({ isDark }) {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    return () => {
      window.removeEventListener('resize', checkViewport);
      mq.removeEventListener('change', onMqChange);
    };
  }, []);

  const backgroundGradient = isDark
    ? 'linear-gradient(180deg, #16202c 0%, #15212b 42%, #18171c 74%, #1c1a1f 100%)'
    : 'linear-gradient(180deg, #ece8e1 0%, #e6e1d9 100%)';

  return (
    <div
      className="pointer-events-none absolute inset-0 h-full w-full transition-all duration-700"
      style={{ background: backgroundGradient }}
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          shadows
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.05, 7.6], fov: isMobile ? 50 : 42, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <SceneContent
            isDark={isDark}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Very subtle bottom atmosphere fade so the bottom cube & cylinder stay crisp and legible */}
      {isDark && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 19, 24, 0) 0%, rgba(16, 15, 20, 0.28) 100%)',
          }}
        />
      )}
    </div>
  );
}
