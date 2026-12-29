import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Info, Sparkles, Activity, Layers } from 'lucide-react';

interface LiverScene3DProps {
  interactive?: boolean;
  stage?: number;
  className?: string;
  showOverlayLabels?: boolean;
}

export const LiverScene3D: React.FC<LiverScene3DProps> = ({
  interactive = true,
  stage = 1,
  className = "w-full h-full min-h-[420px]",
  showOverlayLabels = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePathway, setActivePathway] = useState<'all' | 'biliary' | 'vascular' | 'metabolic'>('all');
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [isRotating, setIsRotating] = useState(true);

  const hotspotDetails: Record<string, { name: string; desc: string; metrics: string }> = {
    'right-lobe': {
      name: 'Right Hepatic Lobe',
      desc: 'Largest functional hepatic segment containing dense micro-vascular architecture and hepatocyte cords.',
      metrics: 'Metabolic synthesis • Glycogen storage'
    },
    'left-lobe': {
      name: 'Left Hepatic Lobe',
      desc: 'Anterior-superior segment providing metabolic processing and drainage into left hepatic duct.',
      metrics: 'Protein processing • Bile synthesis'
    },
    'biliary-tree': {
      name: 'Intrahepatic Bile Ducts',
      desc: 'Fine ductal network collecting bile manufactured by hepatocytes, directing flow to the common hepatic duct.',
      metrics: 'Bile conduit • 800-1000 mL/day flow'
    },
    'portal-vascular': {
      name: 'Hepatic Portal Inflow',
      desc: 'Major vascular conduit delivering nutrient-rich blood from the gastrointestinal tract directly into the liver.',
      metrics: '75% of total hepatic blood supply'
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 450;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Master Group for continuous rotation & parallax
    const liverMasterGroup = new THREE.Group();
    scene.add(liverMasterGroup);

    // 1. ANATOMICAL LIVER GEOMETRY (Parametric organic dual-lobe smoothed form)
    // Custom organic shape using combined lathed & distorted spheres
    const rightLobeGeo = new THREE.SphereGeometry(2.0, 48, 48);
    // Deform right lobe to create characteristic wedge-like liver contour
    const pos = rightLobeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Anatomical shape tapering: right is thicker, left is thin, inferior border is sharp
      x = x * 1.35;
      if (x > 0) {
        y = y * 0.9 + Math.sin(x * 0.8) * 0.3;
        z = z * 0.85;
      } else {
        // Left lobe taper
        y = y * 0.75 - x * 0.15;
        z = z * 0.6;
        x = x * 1.1;
      }
      // Inferior visceral fossa indentation
      if (y < -0.5) {
        z = z * 0.7;
      }
      pos.setXYZ(i, x, y, z);
    }
    rightLobeGeo.computeVertexNormals();

    // Translucent Medical Glass Shader Material (Emerald / Teal / Gold glow)
    const liverMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x007F80),
      emissive: new THREE.Color(0x081C2C),
      emissiveIntensity: 0.25,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.82, // Translucent glass effect
      ior: 1.38,
      thickness: 1.8,
      transparent: true,
      opacity: 0.88,
      reflectivity: 0.6,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    });

    const liverMesh = new THREE.Mesh(rightLobeGeo, liverMaterial);
    liverMasterGroup.add(liverMesh);

    // 2. INTERNAL VASCULAR & BILIARY GLOWING PATHWAYS (Golden & Teal Curves)
    const biliaryGroup = new THREE.Group();
    const vascularGroup = new THREE.Group();
    liverMasterGroup.add(biliaryGroup);
    liverMasterGroup.add(vascularGroup);

    // Bile Tree Splines (Amber/Gold Glowing lines)
    const bilePaths = [
      [new THREE.Vector3(0, -1.2, 0.2), new THREE.Vector3(0.3, -0.4, 0.1), new THREE.Vector3(1.2, 0.4, 0.2), new THREE.Vector3(1.8, 0.7, -0.1)],
      [new THREE.Vector3(0.3, -0.4, 0.1), new THREE.Vector3(0.8, -0.1, 0.3), new THREE.Vector3(1.4, -0.2, 0.1)],
      [new THREE.Vector3(0, -1.2, 0.2), new THREE.Vector3(-0.4, -0.3, 0.1), new THREE.Vector3(-1.1, 0.3, 0.1), new THREE.Vector3(-1.7, 0.4, -0.1)],
      [new THREE.Vector3(-0.4, -0.3, 0.1), new THREE.Vector3(-0.8, -0.4, 0.2), new THREE.Vector3(-1.3, -0.5, 0.0)],
      [new THREE.Vector3(0.5, 0.2, 0.2), new THREE.Vector3(0.9, 0.8, 0.1), new THREE.Vector3(1.3, 1.1, -0.2)],
    ];

    bilePaths.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.045, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0xC6A674,
        emissive: 0xC6A674,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      biliaryGroup.add(tube);
    });

    // Portal / Hepatic Vascular Splines (Teal / Cyan Glowing conduits)
    const vascularPaths = [
      [new THREE.Vector3(0.1, -1.5, -0.2), new THREE.Vector3(0.2, -0.5, -0.1), new THREE.Vector3(0.9, 0.3, -0.2), new THREE.Vector3(1.7, 0.6, -0.3)],
      [new THREE.Vector3(0.2, -0.5, -0.1), new THREE.Vector3(-0.5, -0.1, -0.2), new THREE.Vector3(-1.2, 0.2, -0.2)],
      [new THREE.Vector3(0.9, 0.3, -0.2), new THREE.Vector3(1.4, -0.3, -0.2)],
      [new THREE.Vector3(0.2, 0.5, -0.1), new THREE.Vector3(0.4, 1.2, -0.1)],
    ];

    vascularPaths.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.055, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0x007F80,
        emissive: 0x007F80,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      vascularGroup.add(tube);
    });

    // Gallbladder subtle silhouette attached to inferior liver fossa
    const gbGeo = new THREE.SphereGeometry(0.45, 24, 24);
    gbGeo.scale(0.8, 1.4, 0.8);
    const gbMat = new THREE.MeshPhysicalMaterial({
      color: 0x007F80,
      emissive: 0xC6A674,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      transmission: 0.6,
      transparent: true,
      opacity: 0.8,
    });
    const gbMesh = new THREE.Mesh(gbGeo, gbMat);
    gbMesh.position.set(0.25, -1.3, 0.35);
    gbMesh.rotation.z = -0.2;
    liverMasterGroup.add(gbMesh);

    // 3. AMBIENT SCIENTIFIC PARTICLES (Metabolic & Flow points)
    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Inside & immediately surrounding liver bounds
      const px = (Math.random() - 0.45) * 4.2;
      const py = (Math.random() - 0.45) * 3.2;
      const pz = (Math.random() - 0.45) * 2.2;
      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;

      // Mix of Amber and Teal particles
      if (Math.random() > 0.45) {
        particleColors[i * 3] = 0.83; // Gold
        particleColors[i * 3 + 1] = 0.64;
        particleColors[i * 3 + 2] = 0.31;
      } else {
        particleColors[i * 3] = 0.06; // Teal
        particleColors[i * 3 + 1] = 0.53;
        particleColors[i * 3 + 2] = 0.48;
      }
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    liverMasterGroup.add(particles);

    // 4. LIGHTING RIG
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x007F80, 2.2);
    dirLight1.position.set(5, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xC6A674, 1.8);
    dirLight2.position.set(-4, -3, 3);
    scene.add(dirLight2);

    const backRimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    backRimLight.position.set(0, 4, -5);
    scene.add(backRimLight);

    // 5. INTERACTION & ANIMATION LOOP
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetRotationY = mouseX * 0.45;
      targetRotationX = -mouseY * 0.3;
    };

    if (interactive) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Subtle breathing organic pulsation
      const breath = Math.sin(elapsedTime * 1.2) * 0.025 + 1;
      liverMesh.scale.set(breath, breath, breath);

      // Slow baseline rotation if enabled
      if (isRotating) {
        liverMasterGroup.rotation.y += 0.0035;
      }

      // Smooth cursor parallax interpolation
      liverMasterGroup.rotation.y += (targetRotationY - liverMasterGroup.rotation.y) * 0.05;
      liverMasterGroup.rotation.x += (targetRotationX - liverMasterGroup.rotation.x) * 0.05;

      // Particle floating drift
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = Math.sin(elapsedTime * 0.02) * 0.1;

      // Dynamic pathway glow pulsation
      if (activePathway === 'biliary') {
        biliaryGroup.visible = true;
        vascularGroup.visible = false;
      } else if (activePathway === 'vascular') {
        biliaryGroup.visible = false;
        vascularGroup.visible = true;
      } else {
        biliaryGroup.visible = true;
        vascularGroup.visible = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      rightLobeGeo.dispose();
      liverMaterial.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [activePathway, isRotating, interactive]);

  return (
    <div className={`relative flex items-center justify-center select-none overflow-hidden ${className}`}>
      {/* 3D WebGL Canvas Target */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Scientific Annotation Hotspots */}
      {showOverlayLabels && (
        <>
          <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-1.5 bg-[#081C2C]/80 backdrop-blur-md p-1.5 rounded-xl border border-[#007F80]/30 text-xs">
            <button
              onClick={() => setActivePathway('all')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                activePathway === 'all'
                  ? 'bg-[#007F80] text-white font-semibold shadow-sm'
                  : 'text-[#B9E5DF]/80 hover:text-white'
              }`}
            >
              All Systems
            </button>
            <button
              onClick={() => setActivePathway('biliary')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                activePathway === 'biliary'
                  ? 'bg-[#C6A674] text-[#081C2C] font-semibold shadow-sm'
                  : 'text-[#B9E5DF]/80 hover:text-white'
              }`}
            >
              Bile Pathways
            </button>
            <button
              onClick={() => setActivePathway('vascular')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                activePathway === 'vascular'
                  ? 'bg-[#007F80] text-white font-semibold shadow-sm'
                  : 'text-[#B9E5DF]/80 hover:text-white'
              }`}
            >
              Portal Flow
            </button>
          </div>

          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              onClick={() => setIsRotating(!isRotating)}
              title={isRotating ? "Pause Rotation" : "Resume Rotation"}
              className="p-2 rounded-xl bg-[#081C2C]/80 backdrop-blur-md text-[#B9E5DF] border border-[#007F80]/30 hover:bg-[#007F80]/30 transition-all text-xs flex items-center gap-1.5"
            >
              <Activity className={`w-3.5 h-3.5 ${isRotating ? 'text-[#C6A674] animate-spin' : 'text-gray-400'}`} />
              <span className="hidden sm:inline">{isRotating ? 'Dynamic' : 'Static'}</span>
            </button>
          </div>

          {/* Interactive Anatomical Pins */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {/* Pin 1: Right Lobe */}
            <div
              className="absolute top-[32%] right-[24%] pointer-events-auto cursor-pointer group"
              onClick={() => setSelectedHotspot('right-lobe')}
            >
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A674] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C6A674] border-2 border-white"></span>
              </span>
              <div className="hidden group-hover:block absolute left-4 -top-2 bg-[#081C2C]/95 text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-[#007F80]/40 backdrop-blur-md z-30">
                Right Hepatic Lobe
              </div>
            </div>

            {/* Pin 2: Left Lobe */}
            <div
              className="absolute top-[42%] left-[28%] pointer-events-auto cursor-pointer group"
              onClick={() => setSelectedHotspot('left-lobe')}
            >
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#007F80] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#007F80] border-2 border-white"></span>
              </span>
              <div className="hidden group-hover:block absolute left-4 -top-2 bg-[#081C2C]/95 text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-[#007F80]/40 backdrop-blur-md z-30">
                Left Hepatic Lobe
              </div>
            </div>

            {/* Pin 3: Biliary Tree & Duct */}
            <div
              className="absolute bottom-[30%] left-[46%] pointer-events-auto cursor-pointer group"
              onClick={() => setSelectedHotspot('biliary-tree')}
            >
              <span className="flex h-3.5 w-3.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A674] opacity-90"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C6A674] border-2 border-[#081C2C]"></span>
              </span>
              <div className="hidden group-hover:block absolute left-4 -top-2 bg-[#081C2C]/95 text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl border border-[#C6A674]/40 backdrop-blur-md z-30">
                Biliary Network & Gallbladder Fossa
              </div>
            </div>
          </div>

          {/* Selected Hotspot Drawer Modal */}
          {selectedHotspot && hotspotDetails[selectedHotspot] && (
            <div className="absolute bottom-3 inset-x-3 sm:inset-x-6 z-30 bg-[#081C2C]/95 backdrop-blur-lg border border-[#007F80]/40 p-3.5 rounded-2xl text-white shadow-2xl animate-in fade-in slide-in-from-bottom-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#C6A674] animate-pulse" />
                  <h4 className="font-heading font-semibold text-sm text-[#F7F5EF]">
                    {hotspotDetails[selectedHotspot].name}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedHotspot(null)}
                  className="text-xs text-gray-400 hover:text-white px-2 py-0.5 rounded-lg bg-white/10"
                >
                  Close
                </button>
              </div>
              <p className="text-xs text-[#B9E5DF]/90 mt-1 leading-relaxed">
                {hotspotDetails[selectedHotspot].desc}
              </p>
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#C6A674]">
                <span>{hotspotDetails[selectedHotspot].metrics}</span>
                <span className="text-[10px] text-gray-400">Interactive Educational Visual</span>
              </div>
            </div>
          )}

          {/* Bottom subtle scientific indicator */}
          <div className="absolute bottom-3 left-4 z-10 pointer-events-none flex items-center gap-2 text-[11px] text-[#B9E5DF]/70">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#007F80]"></span>
            <span>3D Translucent Hepatic Model • Live Anatomical Shader</span>
          </div>
        </>
      )}
    </div>
  );
};
