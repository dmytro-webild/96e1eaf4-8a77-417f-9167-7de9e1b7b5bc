import * as THREE from "three";
import { cloud } from "./sample";
import type { ParticleSet, ShapeBuilder } from "./types";

/**
 * Builds a anatomically proportioned human hand skeleton in a relaxed, functional surgical posture.
 * Includes distal radius & ulna, carpal arch, metacarpals, phalanges, and joint capsules.
 */
function buildHandSkeleton(add: (geo: THREE.BufferGeometry, thr?: number) => void) {
  // --- FOREARM: Radius (lateral) & Ulna (medial) ---
  const radius = new THREE.CylinderGeometry(0.22, 0.15, 2.4, 16);
  radius.rotateZ(0.12).translate(-0.38, -1.4, -0.05);
  add(radius);

  // Radial styloid process
  const radStyloid = new THREE.ConeGeometry(0.12, 0.4, 12);
  radStyloid.rotateZ(-0.3).translate(-0.58, -0.3, -0.05);
  add(radStyloid);

  const ulna = new THREE.CylinderGeometry(0.18, 0.13, 2.4, 16);
  ulna.rotateZ(-0.08).translate(0.38, -1.4, -0.05);
  add(ulna);

  // Ulnar styloid process
  const ulnStyloid = new THREE.ConeGeometry(0.1, 0.35, 12);
  ulnStyloid.rotateZ(0.2).translate(0.52, -0.3, -0.05);
  add(ulnStyloid);

  // Distal radioulnar joint capsule & TFCC complex
  const tfcc = new THREE.TorusGeometry(0.58, 0.07, 12, 32);
  tfcc.rotateX(Math.PI / 2).translate(0, -0.25, 0);
  add(tfcc);

  // --- WRIST: Carpal Bones Arch ---
  // Proximal row: Scaphoid, Lunate, Triquetrum, Pisiform
  const scaphoid = new THREE.SphereGeometry(0.18, 14, 14);
  scaphoid.scale(1.3, 0.9, 1.0).translate(-0.38, -0.08, 0.08);
  add(scaphoid);

  const lunate = new THREE.SphereGeometry(0.16, 14, 14);
  lunate.scale(1.0, 1.1, 0.9).translate(-0.12, -0.06, 0.04);
  add(lunate);

  const triquetrum = new THREE.SphereGeometry(0.15, 12, 12);
  triquetrum.translate(0.18, -0.08, 0.02);
  add(triquetrum);

  const pisiform = new THREE.SphereGeometry(0.12, 12, 12);
  pisiform.translate(0.28, -0.05, 0.22); // Anterior projection
  add(pisiform);

  // Distal row: Trapezium, Trapezoid, Capitate, Hamate
  const trapezium = new THREE.BoxGeometry(0.24, 0.22, 0.24);
  trapezium.rotateZ(-0.2).translate(-0.52, 0.14, 0.12);
  add(trapezium);

  const trapezoid = new THREE.BoxGeometry(0.2, 0.2, 0.2);
  trapezoid.translate(-0.26, 0.15, 0.06);
  add(trapezoid);

  const capitate = new THREE.SphereGeometry(0.22, 14, 14);
  capitate.scale(0.9, 1.2, 0.9).translate(0.0, 0.16, 0.04);
  add(capitate);

  const hamate = new THREE.BoxGeometry(0.24, 0.26, 0.24);
  hamate.translate(0.28, 0.14, 0.06);
  add(hamate);

  // Hook of hamate
  const hamateHook = new THREE.CylinderGeometry(0.06, 0.08, 0.22, 10);
  hamateHook.rotateX(0.8).translate(0.26, 0.12, 0.22);
  add(hamateHook);

  // Transverse carpal ligament (Carpal Tunnel Arch)
  const carpalArch = new THREE.TorusGeometry(0.55, 0.05, 10, 24, Math.PI);
  carpalArch.rotateX(Math.PI / 2).translate(-0.08, 0.08, 0.18);
  add(carpalArch);

  // --- DIGITS: 5 Metacarpals and Phalanges with anatomical posture & flex ---
  const digitDefs = [
    {
      name: "thumb",
      baseX: -0.54,
      baseY: 0.18,
      baseZ: 0.15,
      metaLen: 0.95,
      metaRadius: 0.1,
      angleZ: -0.62,
      angleX: 0.35, // Opposition
      phalanges: [
        { len: 0.52, flexX: 0.2, flexZ: -0.1, radius: 0.085 },
        { len: 0.42, flexX: 0.25, flexZ: -0.08, radius: 0.07 },
      ],
    },
    {
      name: "index",
      baseX: -0.3,
      baseY: 0.26,
      baseZ: 0.05,
      metaLen: 1.15,
      metaRadius: 0.09,
      angleZ: -0.16,
      angleX: 0.12,
      phalanges: [
        { len: 0.58, flexX: 0.18, flexZ: -0.04, radius: 0.078 },
        { len: 0.42, flexX: 0.22, flexZ: -0.03, radius: 0.068 },
        { len: 0.32, flexX: 0.18, flexZ: -0.02, radius: 0.058 },
      ],
    },
    {
      name: "middle",
      baseX: 0.0,
      baseY: 0.28,
      baseZ: 0.04,
      metaLen: 1.25,
      metaRadius: 0.095,
      angleZ: 0.0,
      angleX: 0.15,
      phalanges: [
        { len: 0.65, flexX: 0.2, flexZ: 0.0, radius: 0.082 },
        { len: 0.46, flexX: 0.24, flexZ: 0.0, radius: 0.07 },
        { len: 0.35, flexX: 0.2, flexZ: 0.0, radius: 0.06 },
      ],
    },
    {
      name: "ring",
      baseX: 0.28,
      baseY: 0.25,
      baseZ: 0.05,
      metaLen: 1.12,
      metaRadius: 0.088,
      angleZ: 0.15,
      angleX: 0.18,
      phalanges: [
        { len: 0.58, flexX: 0.22, flexZ: 0.03, radius: 0.076 },
        { len: 0.42, flexX: 0.25, flexZ: 0.02, radius: 0.066 },
        { len: 0.32, flexX: 0.2, flexZ: 0.02, radius: 0.056 },
      ],
    },
    {
      name: "little",
      baseX: 0.52,
      baseY: 0.22,
      baseZ: 0.06,
      metaLen: 0.95,
      metaRadius: 0.08,
      angleZ: 0.32,
      angleX: 0.22,
      phalanges: [
        { len: 0.48, flexX: 0.25, flexZ: 0.06, radius: 0.07 },
        { len: 0.34, flexX: 0.28, flexZ: 0.04, radius: 0.06 },
        { len: 0.28, flexX: 0.22, flexZ: 0.03, radius: 0.05 },
      ],
    },
  ];

  // Intermetacarpal ligament band (Knuckle arch)
  const mcpArch = new THREE.TorusGeometry(0.55, 0.04, 10, 24, Math.PI * 0.8);
  mcpArch.rotateX(Math.PI / 2).translate(0.08, 1.35, 0.08);
  add(mcpArch);

  digitDefs.forEach((digit) => {
    const curr = new THREE.Vector3(digit.baseX, digit.baseY, digit.baseZ);
    const dir = new THREE.Vector3(0, 1, 0);

    // Apply initial metacarpal orientation
    dir.applyAxisAngle(new THREE.Vector3(0, 0, 1), digit.angleZ);
    dir.applyAxisAngle(new THREE.Vector3(1, 0, 0), digit.angleX);
    dir.normalize();

    // Metacarpal shaft
    const metaGeo = new THREE.CylinderGeometry(digit.metaRadius * 1.1, digit.metaRadius * 0.85, digit.metaLen, 14);
    const metaCenter = curr.clone().addScaledVector(dir, digit.metaLen / 2);
    
    // Create orientation matrix for cylinder alignment
    const rotMat = new THREE.Matrix4().lookAt(curr, curr.clone().add(dir), new THREE.Vector3(0, 0, 1));
    metaGeo.applyMatrix4(rotMat);
    metaGeo.rotateX(Math.PI / 2); // Cylinder default points along Y
    metaGeo.translate(metaCenter.x, metaCenter.y, metaCenter.z);
    add(metaGeo);

    curr.addScaledVector(dir, digit.metaLen);

    // MCP Joint Condyle Head
    const mcpHead = new THREE.SphereGeometry(digit.metaRadius * 1.35, 12, 12);
    mcpHead.translate(curr.x, curr.y, curr.z);
    add(mcpHead);

    // Phalanges loop
    digit.phalanges.forEach((ph, idx) => {
      // Flex joint
      dir.applyAxisAngle(new THREE.Vector3(1, 0, 0), ph.flexX);
      dir.applyAxisAngle(new THREE.Vector3(0, 0, 1), ph.flexZ);
      dir.normalize();

      const phGeo = new THREE.CylinderGeometry(ph.radius * 1.05, ph.radius * 0.8, ph.len, 12);
      const phCenter = curr.clone().addScaledVector(dir, ph.len / 2);

      const pRotMat = new THREE.Matrix4().lookAt(curr, curr.clone().add(dir), new THREE.Vector3(0, 0, 1));
      phGeo.applyMatrix4(pRotMat);
      phGeo.rotateX(Math.PI / 2);
      phGeo.translate(phCenter.x, phCenter.y, phCenter.z);
      add(phGeo);

      curr.addScaledVector(dir, ph.len);

      // IP / DIP / PIP Joint head
      const ipHead = new THREE.SphereGeometry(ph.radius * 1.25, 10, 10);
      ipHead.translate(curr.x, curr.y, curr.z);
      add(ipHead);

      // Fingertip tuft on distal phalanx
      if (idx === digit.phalanges.length - 1) {
        const tipTuft = new THREE.SphereGeometry(ph.radius * 1.1, 10, 10);
        tipTuft.scale(1.0, 1.3, 0.7);
        tipTuft.translate(curr.x, curr.y + 0.04, curr.z);
        add(tipTuft);
      }
    });
  });
}

/**
 * Builds peripheral nerve pathways (Median, Ulnar, Radial) running through carpal tunnel and digital branches.
 */
function buildNerveTunnel(add: (geo: THREE.BufferGeometry, thr?: number) => void) {
  // Base Skeleton
  buildHandSkeleton(add);

  // Flexor Retinaculum (Carpal Tunnel Band)
  const retinaculum = new THREE.TorusGeometry(0.58, 0.09, 14, 36, Math.PI * 0.9);
  retinaculum.rotateX(Math.PI / 2).translate(-0.06, 0.08, 0.16);
  add(retinaculum);

  // Median Nerve trunk through carpal tunnel
  const medianNerve = new THREE.CylinderGeometry(0.085, 0.075, 3.2, 14);
  medianNerve.rotateZ(-0.04).translate(-0.08, 0.3, 0.14);
  add(medianNerve);

  // Recurrent motor branch of median nerve to thenar muscles
  const recurrentBranch = new THREE.TorusGeometry(0.22, 0.04, 10, 20, Math.PI * 0.7);
  recurrentBranch.rotateZ(-0.8).translate(-0.35, 0.28, 0.18);
  add(recurrentBranch);

  // Ulnar Nerve through Guyon's canal
  const ulnarNerve = new THREE.CylinderGeometry(0.075, 0.065, 3.0, 14);
  ulnarNerve.rotateZ(0.06).translate(0.38, 0.2, 0.12);
  add(ulnarNerve);

  // Palmar Digital Nerves extending into fingers
  const nerveBranches = [
    { x: -0.62, y: 1.5, z: 0.22, rotZ: -0.45 },
    { x: -0.32, y: 1.8, z: 0.12, rotZ: -0.12 },
    { x: 0.0, y: 2.0, z: 0.1, rotZ: 0.0 },
    { x: 0.3, y: 1.8, z: 0.12, rotZ: 0.12 },
    { x: 0.58, y: 1.5, z: 0.14, rotZ: 0.28 },
  ];

  nerveBranches.forEach((nb) => {
    const branch = new THREE.CylinderGeometry(0.045, 0.025, 2.0, 10);
    branch.rotateZ(nb.rotZ);
    branch.translate(nb.x, nb.y, nb.z);
    add(branch);
  });
}

/**
 * Builds flexor and extensor tendon structures, De Quervain's compartment, and annular pulleys.
 */
function buildTendonAssembly(add: (geo: THREE.BufferGeometry, thr?: number) => void) {
  // Base Skeleton
  buildHandSkeleton(add);

  // Flexor Tendons (FDP & FDS) running into palm & digits
  const tendonCount = 9;
  for (let i = 0; i < tendonCount; i++) {
    const offset = -0.48 + (i / (tendonCount - 1)) * 0.96;
    const tendon = new THREE.CylinderGeometry(0.045, 0.038, 4.0, 12);
    tendon.rotateZ(offset * 0.12);
    tendon.translate(offset * 0.8, 0.35, (i % 2 === 0 ? 0.15 : -0.12));
    add(tendon);
  }

  // De Quervain's 1st Extensor Compartment (EPB & APL tendons)
  const dqTendon1 = new THREE.CylinderGeometry(0.05, 0.04, 2.6, 12);
  dqTendon1.rotateZ(-0.48);
  dqTendon1.translate(-0.58, 0.2, 0.16);
  add(dqTendon1);

  const dqTendon2 = new THREE.CylinderGeometry(0.05, 0.04, 2.6, 12);
  dqTendon2.rotateZ(-0.52);
  dqTendon2.translate(-0.64, 0.2, 0.14);
  add(dqTendon2);

  // Annular Pulleys (A1, A2, A4 pulleys) along finger rays
  const fingerXs = [-0.3, 0.0, 0.28, 0.52];
  fingerXs.forEach((fx) => {
    [0.95, 1.55, 2.15].forEach((fy) => {
      const pulley = new THREE.TorusGeometry(0.11, 0.03, 10, 24);
      pulley.rotateX(Math.PI / 2);
      pulley.translate(fx, fy, 0.08);
      add(pulley);
    });
  });
}

/**
 * High-precision detail view of the Thumb Trapeziometacarpal (CMC) Saddle Joint.
 */
function buildThumbCMC(add: (geo: THREE.BufferGeometry, thr?: number) => void) {
  // Base Skeleton
  buildHandSkeleton(add);

  // Trapezium Saddle Articular Surface
  const trapeziumDetail = new THREE.BoxGeometry(0.55, 0.45, 0.48);
  trapeziumDetail.rotateZ(-0.2).translate(-0.48, -0.1, 0.12);
  add(trapeziumDetail);

  // 1st Metacarpal Base
  const thumbBaseDetail = new THREE.CylinderGeometry(0.22, 0.28, 1.0, 16);
  thumbBaseDetail.rotateZ(-0.55);
  thumbBaseDetail.translate(-0.72, 0.38, 0.12);
  add(thumbBaseDetail);

  // CMC Joint Capsular Ligaments (Beak Ligament / Anterior Oblique Ligament)
  const cmcCapsule = new THREE.TorusGeometry(0.44, 0.09, 16, 32);
  cmcCapsule.rotateY(0.4).rotateX(0.8).translate(-0.56, 0.08, 0.12);
  add(cmcCapsule);

  // Scaphoid Articular Surface
  const scaphoidDetail = new THREE.SphereGeometry(0.28, 14, 14);
  scaphoidDetail.scale(1.2, 0.9, 1.0).translate(-0.38, -0.42, 0.02);
  add(scaphoidDetail);
}

// Shape builders with organic floating motion ("twist") and rich edge definition
const skeletonShape: ShapeBuilder = (count) => ({ ...cloud(buildHandSkeleton, count, 0.5), motion: "twist" });
const nerveShape: ShapeBuilder = (count) => ({ ...cloud(buildNerveTunnel, count, 0.5), motion: "twist" });
const tendonShape: ShapeBuilder = (count) => ({ ...cloud(buildTendonAssembly, count, 0.5), motion: "twist" });
const cmcShape: ShapeBuilder = (count) => ({ ...cloud(buildThumbCMC, count, 0.5), motion: "twist" });

export const handAnatomy: ParticleSet = {
  id: "handAnatomy",
  label: "Hand & Bone Anatomy",
  industries: ["orthopaedics", "hand surgery", "microsurgery", "anatomy"],
  hero: skeletonShape,
  overview: nerveShape,
  scan: tendonShape,
  ambient: cmcShape,
  close: skeletonShape,
  scanBox: true,
  heroLayout: "split",
  heroFill: 0.88,
  heroDensity: 0.85,
};
