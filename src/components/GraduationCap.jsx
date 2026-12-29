import React, { useRef, useMemo, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* Error boundary so WebGL issues always fall back gracefully */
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

/* Polished 3D SVG/CSS Fallback for low-power devices or reduced motion */
function GraduationCapFallback() {
  return (
    <div className="cap-fallback" aria-label="Graduation mortarboard cap illustration">
      <svg
        className="cap-fallback__svg"
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="capTopGrad" x1="60" y1="30" x2="290" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#353538" />
            <stop offset="48%" stopColor="#1B1B1D" />
            <stop offset="100%" stopColor="#0E0E10" />
          </linearGradient>
          <linearGradient id="capCrownGrad" x1="120" y1="100" x2="240" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#262629" />
            <stop offset="55%" stopColor="#151517" />
            <stop offset="100%" stopColor="#0A0A0B" />
          </linearGradient>
          <linearGradient id="goldTasselGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0E2C4" />
            <stop offset="45%" stopColor="#C6A96B" />
            <stop offset="100%" stopColor="#9E8145" />
          </linearGradient>
        </defs>

        {/* Crown Skullcap */}
        <path
          d="M114 114 V154 C114 168 144 178 180 178 C216 178 246 168 246 154 V114 Z"
          fill="url(#capCrownGrad)"
        />
        {/* Subtle Gold Trim Band */}
        <path
          d="M116 149 C116 162 145 171 180 171 C215 171 244 162 244 149"
          stroke="url(#goldTasselGrad)"
          strokeWidth="1.6"
          opacity="0.7"
        />

        {/* Mortarboard Edge Thickness */}
        <path
          d="M36 92 L180 144 L324 92 L324 98 L180 150 L36 98 Z"
          fill="#0F0F11"
        />

        {/* Mortarboard Top Diamond */}
        <polygon
          points="180,38 324,92 180,144 36,92"
          fill="url(#capTopGrad)"
          stroke="#4A453C"
          strokeWidth="0.9"
        />

        {/* Subtle Inner Stitching */}
        <polygon
          points="180,46 308,92 180,136 52,92"
          fill="none"
          stroke="#D8C39A"
          strokeOpacity="0.22"
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />

        {/* Gold Button */}
        <ellipse cx="180" cy="91" rx="8" ry="4.5" fill="url(#goldTasselGrad)" />

        {/* Draped Tassel Cord + Swaying Fringe */}
        <g className="cap-fallback__tassel">
          <path
            d="M180 91 C212 92, 245 96, 266 105 C271 108, 272 126, 272 142"
            stroke="url(#goldTasselGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="267" y="139" width="10" height="8" rx="3" fill="url(#goldTasselGrad)" />
          <path
            d="M266 147 L280 147 L284 181 C279 184 267 184 262 181 Z"
            fill="url(#goldTasselGrad)"
          />
          <line x1="270" y1="149" x2="269" y2="180" stroke="#8C7038" strokeWidth="0.8" opacity="0.55" />
          <line x1="275" y1="149" x2="276" y2="180" stroke="#F4E7CC" strokeWidth="0.8" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

/* Custom 3D Mortarboard + Champagne-Gold Tassel */
function MortarboardModel({ reducedMotion }) {
  const capGroup = useRef();
  const tasselPivot = useRef();

  // Subtle woven silk fabric sheen for the black mortarboard
  const capFabricMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#1b1b1e',
        roughness: 0.42,
        metalness: 0.08,
        clearcoat: 0.18,
        clearcoatRoughness: 0.55,
        sheen: 0.6,
        sheenColor: new THREE.Color('#4a4337'),
        sheenRoughness: 0.65,
      }),
    []
  );

  // Brushed metallic champagne-gold material for tassel & accents
  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d4b878',
        metalness: 0.88,
        roughness: 0.24,
      }),
    []
  );

  // Cord curve sweeping from top button over the right corner
  const cordGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.42, 0),
      new THREE.Vector3(0.32, 0.415, 0.18),
      new THREE.Vector3(0.68, 0.405, 0.36),
      new THREE.Vector3(0.98, 0.39, 0.46),
      new THREE.Vector3(1.09, 0.33, 0.48),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.024, 12, false);
  }, []);

  // Thin diamond mortarboard edge extrusion
  const boardGeometry = useMemo(() => {
    const size = 1.18;
    const shape = new THREE.Shape();
    shape.moveTo(0, size);
    shape.lineTo(size, 0);
    shape.lineTo(0, -size);
    shape.lineTo(-size, 0);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    });
    extrude.rotateX(Math.PI / 2);
    extrude.translate(0, 0.38, 0);
    return extrude;
  }, []);

  // Dispose geometries/materials on unmount
  useEffect(() => {
    return () => {
      capFabricMaterial.dispose();
      goldMaterial.dispose();
      cordGeometry.dispose();
      boardGeometry.dispose();
    };
  }, [capFabricMaterial, goldMaterial, cordGeometry, boardGeometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (capGroup.current && !reducedMotion) {
      capGroup.current.position.y = 0.06 + Math.sin(t * 1.15) * 0.095;
      capGroup.current.rotation.y = Math.sin(t * 0.42) * 0.36 - 0.18;
      capGroup.current.rotation.x = 0.24 + Math.cos(t * 0.72) * 0.055;
      capGroup.current.rotation.z = Math.sin(t * 0.55) * 0.04;
    }
    if (tasselPivot.current && !reducedMotion) {
      tasselPivot.current.rotation.z = 0.12 + Math.sin(t * 1.85) * 0.14;
      tasselPivot.current.rotation.x = Math.cos(t * 1.35) * 0.08;
    }
  });

  // Individual tassel strands for a fuller, realistic silk fringe
  const strandOffsets = useMemo(() => {
    const count = 12;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        x: Math.cos(angle) * 0.042,
        z: Math.sin(angle) * 0.042,
        rx: Math.sin(angle) * 0.08,
        rz: -Math.cos(angle) * 0.08,
      };
    });
  }, []);

  return (
    <group ref={capGroup} position={[0, 0.06, 0]} rotation={[0.24, -0.18, 0]} scale={1.06}>
      {/* Mortarboard top plate */}
      <mesh geometry={boardGeometry} material={capFabricMaterial} castShadow receiveShadow />

      {/* Skullcap / Crown */}
      <mesh position={[0, 0.02, 0]} material={capFabricMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.64, 0.69, 0.64, 48, 1, false]} />
      </mesh>

      {/* Refined thin champagne-gold rim accent at crown base */}
      <mesh position={[0, -0.27, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
        <torusGeometry args={[0.688, 0.012, 16, 64]} />
      </mesh>

      {/* Central Gold Top Button */}
      <mesh position={[0, 0.415, 0]} material={goldMaterial} castShadow>
        <cylinderGeometry args={[0.095, 0.105, 0.036, 32]} />
      </mesh>
      <mesh position={[0, 0.432, 0]} material={goldMaterial}>
        <sphereGeometry args={[0.06, 20, 16]} />
      </mesh>

      {/* Gold Cord across the board */}
      <mesh geometry={cordGeometry} material={goldMaterial} castShadow />

      {/* Hanging Tassel Pivot at the edge */}
      <group ref={tasselPivot} position={[1.09, 0.33, 0.48]}>
        {/* Vertical drop cord */}
        <mesh position={[0, -0.2, 0]} material={goldMaterial} castShadow>
          <cylinderGeometry args={[0.021, 0.021, 0.4, 14]} />
        </mesh>

        {/* Braided collar knot */}
        <mesh position={[0, -0.4, 0]} material={goldMaterial} castShadow>
          <cylinderGeometry args={[0.062, 0.068, 0.1, 20]} />
        </mesh>
        <mesh position={[0, -0.355, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
          <torusGeometry args={[0.056, 0.014, 12, 24]} />
        </mesh>

        {/* Tassel Core Cone */}
        <mesh position={[0, -0.66, 0]} material={goldMaterial} castShadow>
          <cylinderGeometry args={[0.048, 0.092, 0.46, 24]} />
        </mesh>

        {/* Outer Silky Strands */}
        {strandOffsets.map((s, idx) => (
          <mesh
            key={idx}
            position={[s.x, -0.67, s.z]}
            rotation={[s.rx, 0, s.rz]}
            material={goldMaterial}
          >
            <cylinderGeometry args={[0.011, 0.014, 0.48, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function GraduationCap() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  if (reducedMotion) {
    return (
      <div className="graduation-cap-wrap">
        <GraduationCapFallback />
      </div>
    );
  }

  return (
    <div className="graduation-cap-wrap" aria-label="Interactive 3D graduation cap">
      <WebGLErrorBoundary fallback={<GraduationCapFallback />}>
        <Canvas
          className="graduation-cap-canvas"
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.88, 4.15], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Warm Luxury Studio Lighting */}
          <ambientLight intensity={0.78} color="#fff9ee" />
          <directionalLight
            position={[4.5, 6, 5]}
            intensity={1.55}
            color="#fff6e0"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-4, 2.5, 3]} intensity={0.65} color="#e9dcc1" />
          <pointLight position={[2.2, 1.4, 2.4]} intensity={1.1} color="#f5e6c4" distance={9} />
          <pointLight position={[-2.5, 0.8, -2]} intensity={0.55} color="#ffffff" distance={8} />

          {/* Procedural Studio Environment for crisp metallic gold reflections */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#fff6e3"
              position={[0, 5, 2]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="circle"
              intensity={2.6}
              color="#f3dfc0"
              position={[4, 2, 3]}
              scale={2.5}
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              color="#ffffff"
              position={[-4, 1, 2]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[5, 3, 1]}
            />
          </Environment>

          <MortarboardModel reducedMotion={reducedMotion} />

          <ContactShadows
            position={[0, -0.78, 0]}
            opacity={0.28}
            scale={4.8}
            blur={2.4}
            far={2.6}
            color="#4a3e28"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
