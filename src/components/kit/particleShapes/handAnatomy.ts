import * as THREE from "three";
import { cloud } from "./sample";
import type { ParticleSet, ShapeBuilder } from "./types";

type AddGeo = (geo: THREE.BufferGeometry, thr?: number) => void;

/**
 * Builds an anatomically realistic human hand in a natural, relaxed surgical posture.
 * Features complete palmar & muscle contours (thenar & hypothenar eminences, palm volume, interdigital webbing),
 * wrist & forearm (radius, ulna, carpal arch), prominent knuckles & finger joints (MCP, PIP, DIP condyles),
 * and 5 anatomically proportioned digits with skin volume and fingertip apical pads.
 */
function buildRealisticHand(add: AddGeo) {
  // --- FOREARM & WRIST ---
  // Radius (lateral / thumb side)
  const radius = new THREE.CylinderGeometry(0.24, 0.17, 2.2, 16);
  radius.rotateZ(0.1).translate(-0.36, -1.3, -0.05);
  add(radius);

  // Radial styloid process
  const radStyloid = new THREE.ConeGeometry(0.14, 0.45, 12);
  radStyloid.rotateZ(-0.25).translate(-0.56, -0.25, -0.05);
  add(radStyloid);

  // Ulna (medial / pinky side)
  const ulna = new THREE.CylinderGeometry(0.19, 0.14, 2.2, 16);
  ulna.rotateZ(-0.06).translate(0.36, -1.3, -0.05);
  add(ulna);

  // Ulnar styloid process
  const ulnStyloid = new THREE.ConeGeometry(0.12, 0.4, 12);
  ulnStyloid.rotateZ(0.2).translate(0.5, -0.25, -0.05);
  add(ulnStyloid);

  // Wrist joint capsule & Carpal Arch
  const wristCapsule = new THREE.CylinderGeometry(0.48, 0.42, 0.45, 18);
  wristCapsule.scale(1.2, 1.0, 0.7).translate(-0.02, -0.15, 0.02);
  add(wristCapsule);

  // --- PALM VOLUME & MUSCLE PADS ---
  // Main Palm Body Volume
  const palmBody = new THREE.BoxGeometry(0.95, 0.9, 0.32);
  palmBody.translate(-0.02, 0.35, 0.04);
  add(palmBody);

  // Palmar skin surface contour (front cushion)
  const palmFrontPad = new THREE.CylinderGeometry(0.48, 0.44, 0.85, 16);
  palmFrontPad.scale(1.15, 1.0, 0.4).rotateX(0.1).translate(-0.02, 0.38, 0.14);
  add(palmFrontPad);

  // Thenar Eminence (Thumb Muscle Mass - Radial/Palmar side)
  const thenarPad = new THREE.SphereGeometry(0.36, 16, 16);
  thenarPad.scale(0.9, 1.3, 0.85).rotateZ(-0.25).translate(-0.38, 0.15, 0.16);
  add(thenarPad);

  // Hypothenar Eminence (Pinky Muscle Mass - Ulnar/Palmar side)
  const hypothenarPad = new THREE.SphereGeometry(0.3, 16, 16);
  hypothenarPad.scale(0.8, 1.4, 0.75).rotateZ(0.15).translate(0.34, 0.18, 0.12);
  add(hypothenarPad);

  // Interdigital Webbing (Thumb-Index web space)
  const thumbWeb = new THREE.CylinderGeometry(0.04, 0.28, 0.55, 12);
  thumbWeb.rotateZ(-0.65).rotateX(0.2).translate(-0.44, 0.42, 0.1);
  add(thumbWeb);

  // Interdigital Webbing between finger bases
  const fingerWeb = new THREE.BoxGeometry(0.88, 0.18, 0.22);
  fingerWeb.translate(0.0, 0.72, 0.04);
  add(fingerWeb);

  // --- KNUCKLES (MCP JOINTS) ARCH ---
  const mcpKnuckles = [
    { x: -0.58, y: 0.32, z: 0.18, r: 0.17 }, // Thumb MCP
    { x: -0.36, y: 0.82, z: 0.06, r: 0.16 }, // Index MCP
    { x: -0.1,  y: 0.86, z: 0.05, r: 0.17 }, // Middle MCP
    { x: 0.16,  y: 0.83, z: 0.06, r: 0.16 }, // Ring MCP
    { x: 0.4,   y: 0.76, z: 0.07, r: 0.14 }, // Little MCP
  ];
  mcpKnuckles.forEach((k) => {
    const geo = new THREE.SphereGeometry(k.r, 14, 14);
    geo.translate(k.x, k.y, k.z);
    add(geo);
  });

  // --- FIVE ANATOMICAL DIGITS WITH JOINTS & PHALANGES ---
  const digits = [
    {
      name: "thumb",
      baseX: -0.58, baseY: 0.32, baseZ: 0.18,
      angleZ: -0.65, angleX: 0.38, // Opposition forward
      phalanges: [
        { len: 0.55, radius: 0.125, flexX: 0.18, flexZ: -0.08 }, // Proximal
        { len: 0.48, radius: 0.105, flexX: 0.22, flexZ: -0.05 }, // Distal
      ],
    },
    {
      name: "index",
      baseX: -0.36, baseY: 0.82, baseZ: 0.06,
      angleZ: -0.14, angleX: 0.14,
      phalanges: [
        { len: 0.62, radius: 0.12, flexX: 0.16, flexZ: -0.03 },  // Proximal
        { len: 0.44, radius: 0.105, flexX: 0.18, flexZ: -0.02 }, // Middle
        { len: 0.34, radius: 0.09, flexX: 0.15, flexZ: -0.01 },  // Distal
      ],
    },
    {
      name: "middle",
      baseX: -0.1, baseY: 0.86, baseZ: 0.05,
      angleZ: 0.0, angleX: 0.16,
      phalanges: [
        { len: 0.7,  radius: 0.125, flexX: 0.17, flexZ: 0.0 },   // Proximal
        { len: 0.48, radius: 0.11,  flexX: 0.2,  flexZ: 0.0 },   // Middle
        { len: 0.36, radius: 0.095, flexX: 0.16, flexZ: 0.0 },   // Distal
      ],
    },
    {
      name: "ring",
      baseX: 0.16, baseY: 0.83, baseZ: 0.06,
      angleZ: 0.12, angleX: 0.18,
      phalanges: [
        { len: 0.63, radius: 0.118, flexX: 0.18, flexZ: 0.02 },  // Proximal
        { len: 0.44, radius: 0.102, flexX: 0.22, flexZ: 0.02 },  // Middle
        { len: 0.34, radius: 0.088, flexX: 0.17, flexZ: 0.01 },  // Distal
      ],
    },
    {
      name: "little",
      baseX: 0.4, baseY: 0.76, baseZ: 0.07,
      angleZ: 0.28, angleX: 0.22,
      phalanges: [
        { len: 0.52, radius: 0.105, flexX: 0.2,  flexZ: 0.04 },  // Proximal
        { len: 0.36, radius: 0.09,  flexX: 0.24, flexZ: 0.03 },  // Middle
        { len: 0.28, radius: 0.078, flexX: 0.18, flexZ: 0.02 },  // Distal
      ],
    },
  ];

  digits.forEach((digit) => {
    const curr = new THREE.Vector3(digit.baseX, digit.baseY, digit.baseZ);
    const dir = new THREE.Vector3(0, 1, 0);

    dir.applyAxisAngle(new THREE.Vector3(0, 0, 1), digit.angleZ);
    dir.applyAxisAngle(new THREE.Vector3(1, 0, 0), digit.angleX);
    dir.normalize();

    digit.phalanges.forEach((ph, idx) => {
      // Flex joint
      dir.applyAxisAngle(new THREE.Vector3(1, 0, 0), ph.flexX);
      dir.applyAxisAngle(new THREE.Vector3(0, 0, 1), ph.flexZ);
      dir.normalize();

      // Segment shaft (phalanx barrel with skin volume)
      const segGeo = new THREE.CylinderGeometry(ph.radius * 1.05, ph.radius * 0.88, ph.len, 14);
      const center = curr.clone().addScaledVector(dir, ph.len / 2);

      const rotMat = new THREE.Matrix4().lookAt(curr, curr.clone().add(dir), new THREE.Vector3(0, 0, 1));
      segGeo.applyMatrix4(rotMat);
      segGeo.rotateX(Math.PI / 2);
      segGeo.translate(center.x, center.y, center.z);
      add(segGeo);

      curr.addScaledVector(dir, ph.len);

      // Joint Condyle (PIP / DIP joint head)
      if (idx < digit.phalanges.length - 1) {
        const jointHead = new THREE.SphereGeometry(ph.radius * 1.22, 12, 12);
        jointHead.translate(curr.x, curr.y, curr.z);
        add(jointHead);
      }

      // Fingertip Apical Pulp
      if (idx === digit.phalanges.length - 1) {
        const tipPad = new THREE.SphereGeometry(ph.radius * 1.2, 12, 12);
        tipPad.scale(1.0, 1.3, 0.85);
        tipPad.translate(curr.x, curr.y + 0.03, curr.z);
        add(tipPad);
      }
    });
  });

  // --- DORSAL EXTENSOR TENDONS ---
  const dorsalTendons = [-0.36, -0.1, 0.16, 0.4];
  dorsalTendons.forEach((tx) => {
    const tendon = new THREE.CylinderGeometry(0.045, 0.04, 1.1, 10);
    tendon.rotateZ(tx * 0.15).translate(tx * 0.9, 0.3, -0.08);
    add(tendon);
  });
}

/**
 * Builds nerve pathways through the realistic hand structure.
 */
function buildHandNerves(add: AddGeo) {
  buildRealisticHand(add);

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
    { x: -0.58, y: 1.4, z: 0.2, rotZ: -0.45 },
    { x: -0.32, y: 1.7, z: 0.1, rotZ: -0.12 },
    { x: -0.08, y: 1.9, z: 0.08, rotZ: 0.0 },
    { x: 0.18, y: 1.75, z: 0.1, rotZ: 0.12 },
    { x: 0.42, y: 1.45, z: 0.12, rotZ: 0.28 },
  ];

  nerveBranches.forEach((nb) => {
    const branch = new THREE.CylinderGeometry(0.045, 0.025, 2.0, 10);
    branch.rotateZ(nb.rotZ);
    branch.translate(nb.x, nb.y, nb.z);
    add(branch);
  });
}

/**
 * Builds flexor and extensor tendon structures across the realistic hand.
 */
function buildHandTendons(add: AddGeo) {
  buildRealisticHand(add);

  // Flexor Tendons running into palm & digits
  const tendonCount = 9;
  for (let i = 0; i < tendonCount; i++) {
    const offset = -0.48 + (i / (tendonCount - 1)) * 0.96;
    const tendon = new THREE.CylinderGeometry(0.045, 0.038, 3.8, 12);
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
  const fingerXs = [-0.36, -0.1, 0.16, 0.4];
  fingerXs.forEach((fx) => {
    [0.95, 1.45, 1.95].forEach((fy) => {
      const pulley = new THREE.TorusGeometry(0.12, 0.03, 10, 24);
      pulley.rotateX(Math.PI / 2);
      pulley.translate(fx, fy, 0.08);
      add(pulley);
    });
  });
}

/**
 * Builds joint & bone anatomical details across the realistic hand structure.
 */
function buildHandBonesJoints(add: AddGeo) {
  buildRealisticHand(add);

  // Trapezium Saddle Articular Surface
  const trapeziumDetail = new THREE.BoxGeometry(0.55, 0.45, 0.48);
  trapeziumDetail.rotateZ(-0.2).translate(-0.48, -0.1, 0.12);
  add(trapeziumDetail);

  // 1st Metacarpal Base
  const thumbBaseDetail = new THREE.CylinderGeometry(0.22, 0.28, 1.0, 16);
  thumbBaseDetail.rotateZ(-0.55);
  thumbBaseDetail.translate(-0.72, 0.38, 0.12);
  add(thumbBaseDetail);

  // CMC Joint Capsular Ligaments
  const cmcCapsule = new THREE.TorusGeometry(0.44, 0.09, 16, 32);
  cmcCapsule.rotateY(0.4).rotateX(0.8).translate(-0.56, 0.08, 0.12);
  add(cmcCapsule);

  // Scaphoid Articular Surface
  const scaphoidDetail = new THREE.SphereGeometry(0.28, 14, 14);
  scaphoidDetail.scale(1.2, 0.9, 1.0).translate(-0.38, -0.42, 0.02);
  add(scaphoidDetail);
}

const realisticHandShape: ShapeBuilder = (count) => ({ ...cloud(buildRealisticHand, count, 0.35), motion: "twist" });
const nerveShape: ShapeBuilder = (count) => ({ ...cloud(buildHandNerves, count, 0.35), motion: "twist" });
const tendonShape: ShapeBuilder = (count) => ({ ...cloud(buildHandTendons, count, 0.35), motion: "twist" });
const cmcShape: ShapeBuilder = (count) => ({ ...cloud(buildHandBonesJoints, count, 0.35), motion: "twist" });

export const handAnatomy: ParticleSet = {
  id: "handAnatomy",
  label: "Hand & Bone Anatomy",
  industries: ["orthopaedics", "hand surgery", "microsurgery", "anatomy"],
  hero: realisticHandShape,
  overview: nerveShape,
  scan: tendonShape,
  ambient: cmcShape,
  close: realisticHandShape,
  scanBox: true,
  heroLayout: "split",
  heroFill: 0.92,
  heroDensity: 1.0,
};
