import { FileNode } from './types';

export const MOCK_DEPLOYMENTS = [
  { id: 'dpl_new', name: 'infinite-morph-3d', status: 'READY', url: 'https://morph-3d.vercel.app', branch: 'main', commit: '3x9d12', time: 'Just now' },
  { id: 'dpl_1', name: 'autodev-dashboard', status: 'READY', url: 'https://autodev.vercel.app', branch: 'main', commit: '8a2b1c', time: '2h ago' },
  { id: 'dpl_2', name: 'demo-ecommerce', status: 'QUEUED', url: 'https://demo-ecom.vercel.app', branch: 'feat/cart', commit: '9f3e2d', time: '5m ago' },
];

// This contains the "Generated Code" for the User's 3D Prompt
export const PROJECT_SOURCE: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'main.ts',
        type: 'file',
        language: 'typescript',
        content: `import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Configuration
const CONFIG = {
  color: 0x3b82f6,
  wireframe: true,
  morphDuration: 2
};

// Scene Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030712);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Geometries
const geometrySphere = new THREE.SphereGeometry(2, 32, 32);
const geometryCube = new THREE.BoxGeometry(3, 3, 3);
const geometryTorus = new THREE.TorusKnotGeometry(1.5, 0.5, 100, 16);

// Ensure vertex counts match for morphing
// (In a real app, we would re-index or use buffer attributes specifically)
const material = new THREE.MeshBasicMaterial({ 
  color: CONFIG.color, 
  wireframe: CONFIG.wireframe 
});

const mesh = new THREE.Mesh(geometrySphere, material);
scene.add(mesh);

camera.position.z = 5;

// Scroll Logic (Infinite Loop Simulation)
let scrollY = 0;
window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
  const progress = (scrollY % 2000) / 2000; // Loop every 2000px
  
  // Morph Logic
  if (progress < 0.33) {
    // Sphere -> Cube
    mesh.geometry = geometryCube;
    mesh.rotation.x += 0.01;
    mesh.rotation.y += 0.01;
  } else if (progress < 0.66) {
    // Cube -> Torus
    mesh.geometry = geometryTorus;
    mesh.rotation.x -= 0.01;
    mesh.rotation.y += 0.02;
  } else {
    // Torus -> Sphere
    mesh.geometry = geometrySphere;
    mesh.rotation.x += 0.02;
    mesh.rotation.y -= 0.01;
  }
});

// Animation Loop
function animate() {
  requestAnimationFrame(animate);
  mesh.rotation.y += 0.005;
  renderer.render(scene, camera);
}

animate();`
      },
      {
        name: 'styles.css',
        type: 'file',
        language: 'css',
        content: `body { 
  margin: 0; 
  overflow-x: hidden; 
  background-color: #030712;
  height: 500vh; /* Allow scrolling */
}

canvas { 
  display: block; 
  position: fixed; 
  top: 0; 
  left: 0; 
  z-index: -1; 
}`
      }
    ]
  },
  {
    name: 'package.json',
    type: 'file',
    language: 'json',
    content: `{
  "name": "infinite-morph-3d",
  "version": "1.0.0",
  "dependencies": {
    "three": "^0.160.0",
    "gsap": "^3.12.5",
    "vite": "^5.0.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}`
  },
  {
    name: 'cline',
    type: 'folder',
    children: [
      {
        name: 'config.ts',
        type: 'file',
        language: 'typescript',
        content: `export const CLINE_CONFIG = {
  mode: 'architect',
  context_window: 128000,
  allow_shell: true
};`
      }
    ]
  }
];

export const DEMO_VIDEO_SCRIPT = `
TITLE: AutoDev 2.0 - 3D Deployment Demo

[0:00] User Request
"The user asks for a 3D morphing sphere website with infinite scroll."

[0:15] Agent Action
"I enter the prompt into the Cline Agent. AutoDev analyzes the requirements: Three.js, BufferGeometry morphing, and scroll listeners."

[0:30] Generation
"Cline generates the code. You can see main.ts handling the Three.js scene graph and event loops."

[0:45] Deployment
"Vercel pipeline triggers automatically. Within seconds, 'infinite-morph-3d' is live."
`;