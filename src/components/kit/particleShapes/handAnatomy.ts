import * as THREE from "three";
import { cloud } from "./sample";
import type { ParticleSet, ShapeBuilder } from "./types";

type AddGeo = (geo: THREE.BufferGeometry, thr?: number) => void;

/**
 * Helper to orient a geometry along a direction vector `dir` from point `from`.
 */
function addOrientedCylinder(
  add: AddGeo,
  from: THREE.Vector3,
  dir: THREE.Vector3,
  length: number,
  rTop: number,
  rBottom: number,
  radialSegments = 14
) {
  const normDir = dir.clone().normalize();
  const cylinder = new THREE.CylinderGeometry(rTop, rBottom, length, radialSegments);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normDir);
  cylinder.applyQuaternion(q);
  const center = from.clone().addScaledVector(normDir, length / 2);
  cylinder.translate(center.x, center.y, center.z);
  add(cylinder);
}

/**
 * Builds an anatomically realistic human hand with natural palmar contours,
 * distinct thumb opposition, 5 flexed digits, knuckles, and wrist structure.
 */
function buildRealisticHand(add: AddGeo) {
  // 1. FOREARM & WRIST STRUCTURE
  // Radius (thumb side) & Ulna (pinky side)
  const radius = new THREE.CylinderGeometry(0.2, 0.16, 1.4, 16);
  radius.translate(-0.24, -0.7, 0.0);
  add(radius);

  const ulna = new THREE.CylinderGeometry(0.17, 0.14, 1.4, 16);
  ulna.translate(0.24, -0.7, 0.0);
  add(ulna);

  // Carpal arch / wrist joint
  const wrist = new THREE.CylinderGeometry(0.42, 0.38, 0.4, 18);
  wrist.scale(1.15, 1.0, 0.75).translate(0.0, -0.05, 0.02);
  add(wrist);

  // 2. PALM VOLUME & MUSCULATURE
  // Central palm
  const palmCenter = new THREE.BoxGeometry(0.85, 0.75, 0.3);
  palmCenter.translate(0.0, 0.35, 0.03);
  add(palmCenter);

  // Thenar Eminence (Thumb Muscle Pad - Palmar/Radial side)
  const thenar = new THREE.SphereGeometry(0.32, 16, 16);
  thenar.scale(0.85, 1.25, 0.8).translate(-0.32, 0.22, 0.14);
  add(thenar);

  // Hypothenar Eminence (Pinky Muscle Pad - Palmar/Ulnar side)
  const hypothenar = new THREE.SphereGeometry(0.28, 16, 16);
  hypothenar.scale(0.8, 1.3, 0.75).translate(0.3, 0.24, 0.12);
  add(hypothenar);

  // Interdigital webbing cushion
  const webSpace = new THREE.BoxGeometry(0.82, 0.15, 0.22);
  webSpace.translate(0.0, 0.72, 0.04);
  add(webSpace);

  // 3. MCP KNUCKLES ARCH
  const knuckles = [
    { x: -0.48, y: 0.32, z: 0.14, r: 0.15 }, // Thumb MCP
    { x: -0.32, y: 0.78, z: 0.05, r: 0.15 }, // Index MCP
    { x: -0.08, y: 0.83, z: 0.04, r: 0.15 }, // Middle MCP
    { x: 0.16,  y: 0.8,  z: 0.05, r: 0.14 }, // Ring MCP
    { x: 0.38,  y: 0.73, z: 0.06, r: 0.13 }, // Little MCP
  ];
  knuckles.forEach((k) => {
    const geo = new THREE.SphereGeometry(k.r, 14, 14);
    geo.translate(k.x, k.y, k.z);
    add(geo);
  });

  // 4. DIGITS (THUMB + 4 FINGERS) WITH PHALANGES & JOINTS
  const digits = [
    {
      name: "thumb",
      start: new THREE.Vector3(-0.48, 0.32, 0.14),
      segments: [
        { length: 0.42, rTop: 0.12, rBot: 0.13, dir: new THREE.Vector3(-0.55, 0.7, 0.45) },
        { length: 0.38, rTop: 0.1,  rBot: 0.11, dir: new THREE.Vector3(-0.45, 0.8, 0.35) },
      ],
    },
    {
      name: "index",
      start: new THREE.Vector3(-0.32, 0.78, 0.05),
      segments: [
        { length: 0.45, rTop: 0.11, rBot: 0.125, dir: new THREE.Vector3(-0.1, 0.95, 0.2) },
        { length: 0.35, rTop: 0.095, rBot: 0.105, dir: new THREE.Vector3(-0.08, 0.92, 0.35) },
        { length: 0.28, rTop: 0.08,  rBot: 0.09,  dir: new THREE.Vector3(-0.05, 0.88, 0.45) },
      ],
    },
    {
      name: "middle",
      start: new THREE.Vector3(-0.08, 0.83, 0.04),
      segments: [
        { length: 0.5,  rTop: 0.115, rBot: 0.13,  dir: new THREE.Vector3(0.0, 0.98, 0.15) },
        { length: 0.38, rTop: 0.1,   rBot: 0.11,  dir: new THREE.Vector3(0.0, 0.94, 0.32) },
        { length: 0.3,  rTop: 0.085, rBot: 0.095, dir: new THREE.Vector3(0.0, 0.9, 0.42) },
      ],
    },
    {
      name: "ring",
      start: new THREE.Vector3(0.16, 0.8, 0.05),
      segments: [
        { length: 0.46, rTop: 0.108, rBot: 0.12,  dir: new THREE.Vector3(0.08, 0.96, 0.18) },
        { length: 0.35, rTop: 0.092, rBot: 0.102, dir: new THREE.Vector3(0.06, 0.92, 0.35) },
        { length: 0.28, rTop: 0.078, rBot: 0.088, dir: new THREE.Vector3(0.04, 0.88, 0.45) },
      ],
    },
    {
      name: "little",
      start: new THREE.Vector3(0.38, 0.73, 0.06),
      segments: [
        { length: 0.38, rTop: 0.095, rBot: 0.11,  dir: new THREE.Vector3(0.2, 0.92, 0.22) },
        { length: 0.28, rTop: 0.08,  rBot: 0.09,  dir: new THREE.Vector3(0.18, 0.88, 0.38) },
        { length: 0.22, rTop: 0.07,  rBot: 0.078, dir: new THREE.Vector3(0.15, 0.84, 0.48) },
      ],
    },
  ];

  digits.forEach((digit) => {
    const curr = digit.start.clone();
    digit.segments.forEach((seg, sIdx) => {
      addOrientedCylinder(add, curr, seg.dir, seg.length, seg.rTop, seg.rBot);
      curr.addScaledVector(seg.dir.clone().normalize(), seg.length);

      // Joint head or fingertip pad
      if (sIdx < digit.segments.length - 1) {
        const jointSphere = new THREE.SphereGeometry(seg.rTop * 1.15, 12, 12);
        jointSphere.translate(curr.x, curr.y, curr.z);
        add(jointSphere);
      } else {
        const tipPad = new THREE.SphereGeometry(seg.rTop * 1.1, 12, 12);
        tipPad.scale(1.0, 1.1, 0.85);
        tipPad.translate(curr.x, curr.y, curr.z);
        add(tipPad);
      }
    });
  });

  // 5. DORSAL TENDONS (Clean parallel alignment along hand back)
  const dorsalX = [-0.3, -0.08, 0.14, 0.34];
  dorsalX.forEach((x) => {
    const tendon = new THREE.CylinderGeometry(0.035, 0.03, 0.9, 10);
    tendon.translate(x, 0.35, -0.08);
    add(tendon);
  });
}

function buildHandNerves(add: AddGeo) {
  buildRealisticHand(add);

  // Flexor Retinaculum (Carpal Tunnel Band)
  const retinaculum = new THREE.TorusGeometry(0.44, 0.06, 12, 28, Math.PI * 0.9);
  retinaculum.rotateX(Math.PI / 2).translate(0.0, 0.08, 0.12);
  add(retinaculum);

  // Median Nerve trunk through carpal tunnel
  const medianNerve = new THREE.CylinderGeometry(0.065, 0.055, 1.8, 12);
  medianNerve.translate(-0.06, 0.25, 0.1);
  add(medianNerve);

  // Ulnar Nerve through Guyon's canal
  const ulnarNerve = new THREE.CylinderGeometry(0.06, 0.05, 1.8, 12);
  ulnarNerve.translate(0.28, 0.25, 0.08);
  add(ulnarNerve);
}

function buildHandTendons(add: AddGeo) {
  buildRealisticHand(add);

  // Flexor Tendons running into palm & digits
  for (let i = 0; i < 6; i++) {
    const offset = -0.32 + i * 0.13;
    const tendon = new THREE.CylinderGeometry(0.035, 0.03, 1.6, 10);
    tendon.translate(offset, 0.35, 0.08);
    add(tendon);
  }
}

function buildHandBonesJoints(add: AddGeo) {
  buildRealisticHand(add);

  // Scaphoid & Trapezium joint detail
  const trapeziumDetail = new THREE.BoxGeometry(0.35, 0.3, 0.35);
  trapeziumDetail.translate(-0.4, 0.05, 0.1);
  add(trapeziumDetail);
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
