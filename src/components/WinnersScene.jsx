import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  Float,
  RoundedBox,
  MeshTransmissionMaterial,
  Billboard,
  ContactShadows,
} from '@react-three/drei';
import * as THREE from 'three';
import { DEPARTMENTS } from '../data/site';

/* ═══════════════════════════════════════════════════════════════════════════
   WINNERS SCENE
   ───────────────────────────────────────────────────────────────────────────
   A direct port of the cube scene from the WinnerPagetemp build. Everything
   below was read out of that bundle rather than eyeballed:

     · layout      — the seven cube positions on the XZ plane (chunk 750)
     · geometry    — 1×1×1 rounded box, corner radius 0.1
     · material    — transmission 1, roughness 0.04, metalness 0.11,
                     thickness 0.65, chromaticAberration 0.1, distortion 0.28,
                     distortionScale 1, temporalDistortion 0.2, envMap 0.1
     · float       — intensity 0.5, speed 5
     · lighting    — three coloured lightformers: #94b2cb @2.32, #3236d1
                     @1.54, #3dccff @0.5  (the fourth sits at intensity 0)
     · selection   — the chosen cube keeps its colour and gloss; every other
                     cube eases to #050505 with roughness 1, going matte black
   ═══════════════════════════════════════════════════════════════════════════ */

// Tighter layout so all 7 cubes fit on screen, even on mobile
const LAYOUT = {
  tech:      [-1.8, 0, -0.8],
  marketing: [-0.6, 0, -0.8],
  design:    [ 0.6, 0, -0.8],
  events:    [ 1.8, 0, -0.8],
  pr:        [-1.2, 0,  0.8],
  content:   [ 0.0, 0,  0.8],
  finance:   [ 1.2, 0,  0.8],
};

const SCENE_CENTER = new THREE.Vector3(0, 0, 0);
const CAMERA_HOME  = new THREE.Vector3(0, 7.5, 9);


const LIT = new THREE.Color('#dfefff');
const DARK = new THREE.Color('#050505');

/** Render an emoji to a canvas so we don't ship seven SVG files. */
function useEmojiTexture(emoji) {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.font = `${size * 0.7}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emoji, size / 2, size * 0.54);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [emoji]);
}

function Cube({ dept, selectedId, onSelect }) {
  const matRef = useRef();
  const tex = useEmojiTexture(dept.emoji);
  const dimmed = Boolean(selectedId) && selectedId !== dept.id;

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const k = Math.min(1, delta * 3.6);
    mat.color.lerp(dimmed ? DARK : LIT, k);
    mat.roughness += ((dimmed ? 1 : 0.04) - mat.roughness) * k;
  });

  useEffect(() => () => tex?.dispose(), [tex]);

  return (
    <group position={LAYOUT[dept.id] ?? [0, 0, 0]}>
      <Float floatIntensity={0.5} speed={5} rotationIntensity={0.35}>
        <RoundedBox
          args={[1, 1, 1]}
          radius={0.1}
          smoothness={5}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(selectedId === dept.id ? null : dept);
          }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <MeshTransmissionMaterial
            ref={matRef}
            transmission={1}
            roughness={0.04}
            metalness={0.11}
            thickness={0.65}
            chromaticAberration={0.1}
            distortion={0.28}
            distortionScale={1}
            temporalDistortion={0.2}
            envMapIntensity={0.1}
            color={LIT}
            resolution={256}
            samples={6}
          />
        </RoundedBox>

        {/* Team emoji suspended inside the glass, always facing the camera */}
        {tex && (
          <Billboard>
            <mesh>
              <planeGeometry args={[0.5, 0.5]} />
              <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          </Billboard>
        )}
      </Float>
    </group>
  );
}

/** Eases the camera in on the chosen cube, and drifts with the pointer otherwise. */
function CameraRig({ selectedId }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3().copy(SCENE_CENTER));
  const desired = useRef(new THREE.Vector3().copy(CAMERA_HOME));

  useFrame((state, delta) => {
    const pos = LAYOUT[selectedId];

    if (pos) {
      const cube = new THREE.Vector3(...pos);
      // Same viewing angle, just much closer in
      desired.current.copy(cube).add(
        CAMERA_HOME.clone().sub(SCENE_CENTER).multiplyScalar(0.42)
      );
      target.current.lerp(cube, Math.min(1, delta * 2.2));
    } else {
      desired.current
        .copy(CAMERA_HOME)
        .add(new THREE.Vector3(state.pointer.x * 0.7, -state.pointer.y * 0.5, 0));
      target.current.lerp(SCENE_CENTER, Math.min(1, delta * 2.2));
    }

    camera.position.lerp(desired.current, Math.min(1, delta * 1.9));
    camera.lookAt(target.current);
  });

  return null;
}

function Scene({ selectedId, onSelect }) {
  return (
    <>
      {/* Deselect when clicking the empty floor */}
      <mesh
        position={[0, -0.55, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={() => onSelect(null)}
      >
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {DEPARTMENTS.map((dept) => (
        <Cube key={dept.id} dept={dept} selectedId={selectedId} onSelect={onSelect} />
      ))}

      <ContactShadows
        position={[0, -0.56, 0]}
        scale={22}
        blur={2.6}
        far={4}
        opacity={0.55}
        color="#000000"
      />

      {/* Lighting rig lifted from the reference build */}
      <Environment resolution={256} frames={Infinity}>
        <Lightformer
          form="rect"
          color="#94b2cb"
          intensity={2.32}
          position={[-6, 1, -6]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[12, 12, 1]}
        />
        <Lightformer
          form="rect"
          color="#3236d1"
          intensity={1.54}
          position={[-2, 5, 3]}
          rotation={[-Math.PI / 3, 0, 0]}
          scale={[12, 12, 1]}
        />
        <Lightformer
          form="rect"
          color="#3dccff"
          intensity={0.5}
          position={[5, 3, -3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[10, 10, 1]}
        />
      </Environment>

      <ambientLight intensity={0.22} />
      <CameraRig selectedId={selectedId} />
    </>
  );
}

export default function WinnersScene({ selectedId, onSelect }) {
  return (
    <Canvas
      camera={{ position: CAMERA_HOME.toArray(), fov: 42 }}
      dpr={[1, 2]}
      // alpha so the stage's near-black radial shows through behind the cubes
      gl={{ antialias: true, alpha: true }}
      onPointerMissed={() => onSelect(null)}
      style={{ background: 'transparent' }}
    >
      <Scene selectedId={selectedId} onSelect={onSelect} />
    </Canvas>
  );
}
