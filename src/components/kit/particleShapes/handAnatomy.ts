import * as THREE from "three";
import { cloud } from "./sample";
import type { ParticleSet, ShapeBuilder } from "./types";

function buildHandSkeleton(add: (geo: THREE.BufferGeometry) => void) {
  // Forearm: Radius and Ulna
  const radius = new THREE.CylinderGeometry(0.18, 0.14, 2.2, 16);
  radius.rotateZ(0.08).translate(-0.35, -1.3, 0);
  add(radius);

  const ulna = new THREE.CylinderGeometry(0.15, 0.12, 2.2, 16);
  ulna.rotateZ(-0.06).translate(0.35, -1.3, 0);
  add(ulna);

  // Wrist: Carpal bones cluster
  const carpalCenter = new THREE.Vector3(0, -0.1, 0);
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const r = 0.28 + (i % 2) * 0.1;
    const carpal = new THREE.SphereGeometry(0.12 + (i % 3) * 0.03, 12, 12);
    carpal.translate(
      carpalCenter.x + Math.cos(angle) * r * 0.9,
      carpalCenter.y + Math.sin(angle) * r * 0.5,
      (i % 2 === 0 ? 0.08 : -0.08),
    );
    add(carpal);
  }

  // Radiocarpal joint capsule
  const wristCapsule = new THREE.TorusGeometry(0.55, 0.06, 12, 32);
  wristCapsule.rotateX(Math.PI / 2).translate(0, -0.2, 0);
  add(wristCapsule);

  // 5 Metacarpals & Phalanges
  const fingers = [
    { name: "thumb", x: -0.65, spread: -0.55, metaLen: 0.9, pLen: [0.5, 0.4] },
    { name: "index", x: -0.32, spread: -0.18, metaLen: 1.1, pLen: [0.55, 0.4, 0.32] },
    { name: "middle", x: 0.0, spread: 0.0, metaLen: 1.2, pLen: [0.6, 0.45, 0.35] },
    { name: "ring", x: 0.3, spread: 0.18, metaLen: 1.05, pLen: [0.55, 0.4, 0.32] },
    { name: "little", x: 0.58, spread: 0.38, metaLen: 0.9, pLen: [0.45, 0.32, 0.28] },
  ];

  fingers.forEach((finger) => {
    let currY = 0.15;
    let currX = finger.x;

    // Metacarpal bone
    const metaMat = new THREE.CylinderGeometry(0.09, 0.07, finger.metaLen, 12);
    metaMat.rotateZ(finger.spread * 0.4);
    metaMat.translate(currX + finger.spread * 0.2, currY + finger.metaLen / 2, 0);
    add(metaMat);

    currX += finger.spread * 0.4;
    currY += finger.metaLen;

    // MCP Joint head
    const mcp = new THREE.SphereGeometry(0.12, 12, 12);
    mcp.translate(currX, currY, 0);
    add(mcp);

    // Phalanges
    finger.pLen.forEach((len, idx) => {
      const p = new THREE.CylinderGeometry(0.07 - idx * 0.01, 0.06 - idx * 0.01, len, 12);
      p.rotateZ(finger.spread * 0.5);
      p.translate(currX + finger.spread * (idx + 1) * 0.1, currY + len / 2, 0);
      add(p);

      currX += finger.spread * 0.15;
      currY += len;

      // Interphalangeal joint
      const ip = new THREE.SphereGeometry(0.09 - idx * 0.01, 10, 10);
      ip.translate(currX, currY, 0);
      add(ip);
    });
  });
}

function buildNerveTunnel(add: (geo: THREE.BufferGeometry) => void) {
  // Carpal Tunnel Retinaculum (flexor retinaculum ligament arch)
  const retinaculum = new THREE.TorusGeometry(0.65, 0.1, 16, 40, Math.PI);
  retinaculum.rotateX(Math.PI / 2).translate(0, -0.15, 0.1);
  add(retinaculum);

  // Median Nerve trunk through carpal tunnel
  const medianNerve = new THREE.CylinderGeometry(0.08, 0.08, 3.2, 16);
  medianNerve.translate(-0.08, 0.2, 0.05);
  add(medianNerve);

  // Ulnar Nerve trunk through Guyon's canal
  const ulnarNerve = new THREE.CylinderGeometry(0.07, 0.07, 3.0, 16);
  ulnarNerve.translate(0.42, 0.1, 0.02);
  add(ulnarNerve);

  // Digital nerve branches into palm and fingers
  for (let f = 0; f < 5; f++) {
    const x = -0.6 + f * 0.3;
    const branch = new THREE.CylinderGeometry(0.04, 0.02, 1.6, 10);
    branch.rotateZ((f - 2) * 0.18);
    branch.translate(x, 1.8, 0.05);
    add(branch);
  }

  // Cross-sectional canal ring
  const canalRing = new THREE.TorusGeometry(0.72, 0.04, 12, 32);
  canalRing.rotateX(Math.PI / 2).translate(0, -0.15, 0);
  add(canalRing);
}

function buildTendonAssembly(add: (geo: THREE.BufferGeometry) => void) {
  // Flexor & Extensor Tendons running from forearm into digits
  const tendonCount = 8;
  for (let i = 0; i < tendonCount; i++) {
    const offset = -0.5 + (i / (tendonCount - 1)) * 1.0;
    const tendon = new THREE.CylinderGeometry(0.04, 0.035, 4.2, 12);
    tendon.rotateZ(offset * 0.1);
    tendon.translate(offset * 0.8, 0.2, (i % 2 === 0 ? 0.12 : -0.12));
    add(tendon);
  }

  // De Quervain's 1st Extensor Compartment (EPB & APL tendons)
  const dqTendon1 = new THREE.CylinderGeometry(0.05, 0.04, 2.5, 12);
  dqTendon1.rotateZ(-0.4);
  dqTendon1.translate(-0.55, 0.3, 0.1);
  add(dqTendon1);

  const dqTendon2 = new THREE.CylinderGeometry(0.05, 0.04, 2.5, 12);
  dqTendon2.rotateZ(-0.45);
  dqTendon2.translate(-0.62, 0.3, 0.08);
  add(dqTendon2);

  // Annular pulleys along fingers (A1, A2, A4 pulleys)
  [-0.3, 0.0, 0.3].forEach((fx) => {
    [0.9, 1.5, 2.1].forEach((fy) => {
      const pulley = new THREE.TorusGeometry(0.11, 0.025, 8, 20);
      pulley.rotateX(Math.PI / 2);
      pulley.translate(fx, fy, 0.05);
      add(pulley);
    });
  });
}

function buildThumbCMC(add: (geo: THREE.BufferGeometry) => void) {
  // Trapeziometacarpal Saddle Joint Focus
  const trapezium = new THREE.BoxGeometry(0.45, 0.35, 0.4);
  trapezium.translate(-0.45, -0.15, 0);
  add(trapezium);

  const thumbMetacarpalBase = new THREE.CylinderGeometry(0.18, 0.24, 0.8, 16);
  thumbMetacarpalBase.rotateZ(-0.5);
  thumbMetacarpalBase.translate(-0.7, 0.35, 0);
  add(thumbMetacarpalBase);

  // Joint Capsule & Ligaments (Beak ligament, AOL)
  const cmcCapsule = new THREE.TorusGeometry(0.38, 0.08, 16, 28);
  cmcCapsule.rotateY(0.4).rotateX(0.8).translate(-0.52, 0.05, 0);
  add(cmcCapsule);

  // Surrounding Articular Surfaces
  const scaphoid = new THREE.SphereGeometry(0.22, 14, 14);
  scaphoid.translate(-0.35, -0.45, -0.05);
  add(scaphoid);
}

const skeletonShape: ShapeBuilder = (count) => ({ ...cloud(buildHandSkeleton, count, 0.35), motion: "static" });
const nerveShape: ShapeBuilder = (count) => ({ ...cloud(buildNerveTunnel, count, 0.35), motion: "static" });
const tendonShape: ShapeBuilder = (count) => ({ ...cloud(buildTendonAssembly, count, 0.35), motion: "static" });
const cmcShape: ShapeBuilder = (count) => ({ ...cloud(buildThumbCMC, count, 0.35), motion: "static" });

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
  heroFill: 1.1,
  heroDensity: 0.7,
};
