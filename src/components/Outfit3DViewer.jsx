import React, { Component, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import {
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Play,
  Pause,
  Box,
} from 'lucide-react';
import './Outfit3DViewer.css';
class ViewerErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="viewer-fallback">
          <Box size={32} />
          <h4>3D Preview Unavailable on This Device</h4>
          <p>
            WebGL rendering is unavailable in the current browser session. Please
            use the Image Gallery tabs to inspect this design.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function CoutureGarmentMesh({ preset, autoRotate }) {
  const groupRef = useRef(null);
  const {
    silhouette = 'lehenga',
    primaryColor = '#641E2B',
    secondaryColor = '#F5EAD8',
    zariColor = '#C59E59',
  } = preset || {};
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });
  const isBlouseOnly = silhouette === 'blouse';
  const isSaree = silhouette === 'saree';
  const isAnarkali = silhouette === 'anarkali';
  const isGown = silhouette === 'gown';

   return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Brass Mannequin Stand & Finial */}
      <mesh position={[0, -0.92, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1.35, 24]} />
        <meshStandardMaterial color={zariColor} metalness={0.82} roughness={0.26} />
      </mesh>
      <mesh position={[0, -1.58, 0]} receiveShadow>
        <cylinderGeometry args={[0.42, 0.5, 0.06, 36]} />
        <meshStandardMaterial color={zariColor} metalness={0.82} roughness={0.26} />
      </mesh>
      <mesh position={[0, 1.36, 0]} castShadow>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial color={zariColor} metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Linen Neck & Inner Dress Form */}
      <mesh position={[0, 1.18, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.14, 0.24, 28]} />
        <meshStandardMaterial color="#E7D8C2" roughness={0.85} />
      </mesh>
      {/* Sculpted Bodice / Blouse */}
      <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.31, 0.23, 0.52, 36]} />
        <meshStandardMaterial
          color={isSaree ? secondaryColor : primaryColor}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>

       {/* Bust Contour Detail */}
      <mesh position={[0, 0.9, 0.06]} scale={[1.05, 0.85, 0.82]} castShadow>
        <sphereGeometry args={[0.27, 32, 24]} />
        <meshStandardMaterial
          color={isSaree ? secondaryColor : primaryColor}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>
      {/* Left & Right Sculpted Sleeves */}
      <mesh position={[-0.36, 0.92, 0]} rotation={[0, 0, 0.48]} castShadow>
        <cylinderGeometry args={[0.095, 0.085, 0.34, 24]} />
        <meshStandardMaterial
          color={isSaree ? secondaryColor : primaryColor}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[0.36, 0.92, 0]} rotation={[0, 0, -0.48]} castShadow>
        <cylinderGeometry args={[0.095, 0.085, 0.34, 24]} />
        <meshStandardMaterial
          color={isSaree ? secondaryColor : primaryColor}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>

      {/* Sleeve Gold Zari Borders */}
      <mesh position={[-0.43, 0.78, 0]} rotation={[0, 0, 0.48]}>
        <torusGeometry args={[0.088, 0.015, 16, 32]} />
        <meshStandardMaterial color={zariColor} metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0.43, 0.78, 0]} rotation={[0, 0, -0.48]}>
        <torusGeometry args={[0.088, 0.015, 16, 32]} />
        <meshStandardMaterial color={zariColor} metalness={0.8} roughness={0.22} />
      </mesh>
      {/* Neckline Zari Collar Ring */}
      <mesh position={[0, 1.07, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.022, 16, 40]} />
        <meshStandardMaterial color={zariColor} metalness={0.84} roughness={0.22} />
      </mesh>
      {/* Waistband Gold Zari Belt */}
      <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.235, 0.026, 16, 48]} />
        <meshStandardMaterial color={zariColor} metalness={0.84} roughness={0.22} />
      </mesh>

       {/* Back Keyhole / Tassel Accents (visible when rotated to Back View) */}
      <mesh position={[0, 0.96, -0.22]} castShadow>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial color={zariColor} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[-0.05, 0.76, -0.23]} castShadow>
        <coneGeometry args={[0.025, 0.08, 16]} />
        <meshStandardMaterial color={zariColor} metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0.05, 0.76, -0.23]} castShadow>
        <coneGeometry args={[0.025, 0.08, 16]} />
        <meshStandardMaterial color={zariColor} metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Lower Skirt / Drape Assembly (for Saree, Lehenga, Anarkali, Gown) */}
      {!isBlouseOnly && (
        <group>
          <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
            <cylinderGeometry
              args={[
                0.24,
                isAnarkali || silhouette === 'lehenga' ? 0.78 : isSaree ? 0.54 : 0.66,
                1.48,
                isAnarkali ? 20 : 48,
              ]}
            />
            <meshStandardMaterial
              color={primaryColor}
              roughness={0.44}
              metalness={0.07}
            />
          </mesh>

          {/* Pleat Ridges Around Skirt */}
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx / 12) * Math.PI * 2;
            const radius = isSaree ? 0.37 : 0.49;
            return (
              <mesh
                key={idx}
                position={[Math.sin(angle) * radius, -0.2, Math.cos(angle) * radius]}
                rotation={[0, angle, 0]}
                castShadow
              >
                <boxGeometry args={[0.022, 1.44, 0.04]} />
                <meshStandardMaterial
                  color={secondaryColor}
                  roughness={0.48}
                  metalness={0.06}
                />
              </mesh>
            );
          })}

          {/* Rich Hem Zari Border */}
          <mesh position={[0, -0.89, 0]} castShadow>
            <cylinderGeometry
              args={[
                isAnarkali || silhouette === 'lehenga' ? 0.75 : isSaree ? 0.52 : 0.63,
                isAnarkali || silhouette === 'lehenga' ? 0.79 : isSaree ? 0.55 : 0.67,
                0.13,
                48,
              ]}
            />
            <meshStandardMaterial color={zariColor} metalness={0.78} roughness={0.25} />
          </mesh>

          {/* Saree Pallu / Dupatta / Couture Sash Drape across Torso */}
          {(isSaree || silhouette === 'lehenga' || isGown) && (
            <group>
              <mesh
                position={[0.04, 0.68, 0.04]}
                rotation={[0.2, 0.15, -0.58]}
                castShadow
              >
                <boxGeometry args={[0.24, 1.08, 0.36]} />
                <meshStandardMaterial
                  color={isSaree ? secondaryColor : secondaryColor}
                  roughness={0.42}
                  metalness={0.1}
                  transparent
                  opacity={silhouette === 'lehenga' ? 0.88 : 0.96}
                />
              </mesh>
              <mesh
                position={[-0.14, 0.58, -0.14]}
                rotation={[-0.22, -0.2, -0.52]}
                castShadow
              >
                <boxGeometry args={[0.2, 0.95, 0.14]} />
                <meshStandardMaterial color={zariColor} metalness={0.72} roughness={0.28} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </group>
  );
}
export default function Outfit3DViewer({ design }) {
  const controlsRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeView, setActiveView] = useState('front');
  const updateSphericalCamera = ({ theta, deltaTheta, zoomFactor, reset }) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const camera = controls.object;
    const target = controls.target;
    if (reset) {
      camera.position.set(0, 0.55, 3.85);
      target.set(0, 0.15, 0);
      controls.update();
      setActiveView('front');
      return;
    }
    const offset = camera.position.clone().sub(target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    if (typeof theta === 'number') {
      spherical.theta = theta;
    }
    if (typeof deltaTheta === 'number') {
      spherical.theta += deltaTheta;
    }
    if (typeof zoomFactor === 'number') {
      spherical.radius = THREE.MathUtils.clamp(spherical.radius * zoomFactor, 2.2, 6.2);
    }
    offset.setFromSpherical(spherical);
    camera.position.copy(target).add(offset);
    controls.update();
  };
  const handleFrontView = () => {
    setAutoRotate(false);
    setActiveView('front');
    updateSphericalCamera({ theta: 0 });
  };
  const handleBackView = () => {
    setAutoRotate(false);
    setActiveView('back');
    updateSphericalCamera({ theta: Math.PI });
  };
  const handleSideView = () => {
    setAutoRotate(false);
    setActiveView('side');
    updateSphericalCamera({ theta: Math.PI / 2 });
  };
  const handleRotateLeft = () => {
    setAutoRotate(false);
    setActiveView('custom');
    updateSphericalCamera({ deltaTheta: -Math.PI / 4 });
  };
  const handleRotateRight = () => {
    setAutoRotate(false);
    setActiveView('custom');
    updateSphericalCamera({ deltaTheta: Math.PI / 4 });
  };
  const handleZoomIn = () => {
    updateSphericalCamera({ zoomFactor: 0.85 });
  };
  const handleZoomOut = () => {
    updateSphericalCamera({ zoomFactor: 1.18 });
  };
  const handleReset = () => {
    setAutoRotate(true);
    updateSphericalCamera({ reset: true });
  };

  return (
    <div className="outfit-3d-shell">
      <div className="viewer-topbar div1">
        <span className="viewer-badge">
          <Box size={14} /> Interactive 360° 3D Couture Viewer
        </span>
        <span className="viewer-hint">Drag to rotate · Pinch or scroll to zoom</span>
      </div>
      <div className="viewer-canvas-wrap div2">
        <ViewerErrorBoundary>
            <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 0.55, 3.85], fov: 42 }}
          >
            <color attach="background" args={['#F7F0E4']} />
            <ambientLight intensity={0.75} />
            <directionalLight
              position={[4, 6, 4]}
              intensity={1.3}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#FFF3DF" />
            <pointLight position={[0, 2.5, 2.5]} intensity={0.45} color="#FFE9C7" />
            <CoutureGarmentMesh preset={design?.model3d} autoRotate={autoRotate} />
            <ContactShadows
              position={[0, -1.96, 0]}
              opacity={0.34}
              scale={4.5}
              blur={2.2}
              far={3}
              color="#392D27"
            />
            <OrbitControls
              ref={controlsRef}
              target={[0, 0.15, 0]}
              enablePan={false}
              enableZoom
              enableDamping
              dampingFactor={0.08}
              minDistance={2.2}
              maxDistance={6.2}
              minPolarAngle={Math.PI * 0.2}
              maxPolarAngle={Math.PI * 0.68}
            />
          </Canvas>
        </ViewerErrorBoundary>
      </div>
      <div className="viewer-controls-bar div3" role="toolbar" aria-label="3D Outfit Controls">
        <div className="control-group">
          <button
            type="button"
            className={`ctrl-btn${activeView === 'front' ? ' active' : ''}`}
            onClick={handleFrontView}
          >
            Front View
          </button>
          <button
            type="button"
            className={`ctrl-btn${activeView === 'back' ? ' active' : ''}`}
            onClick={handleBackView}
          >
            Back View
          </button>
          <button
            type="button"
            className={`ctrl-btn${activeView === 'side' ? ' active' : ''}`}
            onClick={handleSideView}
          >
            Side View
          </button>
        </div>
        <div className="control-group">
          <button
            type="button"
            className="ctrl-btn"
            onClick={handleRotateLeft}
            title="Rotate Left"
          >
            <RotateCcw size={15} /> Left
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={handleRotateRight}
            title="Rotate Right"
          >
            <RotateCw size={15} /> Right
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={handleZoomIn}
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn size={15} />
          </button>

          <button
            type="button"
            className="ctrl-btn"
            onClick={handleZoomOut}
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut size={15} />
          </button>
          <button
            type="button"
            className={`ctrl-btn${autoRotate ? ' active' : ''}`}
            onClick={() => setAutoRotate((prev) => !prev)}
            title={autoRotate ? 'Pause Auto-Rotate' : 'Start Auto-Rotate'}
          >
            {autoRotate ? <Pause size={15} /> : <Play size={15} />}
            {autoRotate ? 'Pause' : 'Spin'}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            onClick={handleReset}
            title="Reset Camera"
          >
            <RefreshCw size={15} /> Reset
          </button>
        </div>
      </div>

      <p className="viewer-placeholder-note">
        Interactive 3D couture silhouette preview rendered with Three.js. Actual
        custom <code>.glb</code> garment scans can replace this procedural model
        when supplied.
      </p>
    </div>
  );
}
      