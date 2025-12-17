import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 2, 0.1, 100);
camera.position.set(0, 0.6, 2.8);

const light = new THREE.DirectionalLight(0xffffff, 1.2);
light.position.set(2, 2, 3);
scene.add(light);
scene.add(new THREE.AmbientLight(0xffffff, 0.25));

const geometry = new THREE.IcosahedronGeometry(0.75, 1);
const material = new THREE.MeshStandardMaterial({
  color: 0x6cf0c2,
  metalness: 0.2,
  roughness: 0.35
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const ringGeo = new THREE.TorusGeometry(1.3, 0.02, 16, 100);
const ringMat = new THREE.MeshBasicMaterial({ color: 0x3bdca4 });
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = Math.PI / 3;
scene.add(ring);

const clock = new THREE.Clock();
let targetRotX = 0, targetRotY = 0;

function resizeRenderer() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (canvas.width !== width || canvas.height !== height) {
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
}

function animate() {
  resizeRenderer();
  const t = clock.getElapsedTime();
  mesh.rotation.x += 0.0025;
  mesh.rotation.y += 0.0035;
  mesh.position.y = Math.sin(t * 1.2) * 0.06;
  mesh.rotation.x += (targetRotX - mesh.rotation.x) * 0.02;
  mesh.rotation.y += (targetRotY - mesh.rotation.y) * 0.02;
  ring.rotation.z += 0.002;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  targetRotY = x * 0.8;
  targetRotX = y * 0.5;
});

animate();