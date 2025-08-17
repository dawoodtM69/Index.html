// Three.js Scene Setup
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.setZ(30);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
  antialias: true,
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// Handle Window Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Lighting
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(10, 15, 25);
scene.add(pointLight);

// ------------------------------
// Helper Functions
// ------------------------------
function addStar() {
  const geometry = new THREE.SphereGeometry(0.15, 24, 24);
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(geometry, material);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(200));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(300).fill().forEach(addStar);

// Torus Knot
const torusGeometry = new THREE.TorusKnotGeometry(10, 3, 128, 32);
const torusMaterial = new THREE.MeshStandardMaterial({
  color: 0xff0066,
  wireframe: true,
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(torus);

// Animation Loop
function animate() {
  requestAnimationFrame(animate);

  torus.rotation.x += 0.005;
  torus.rotation.y += 0.007;

  renderer.render(scene, camera);
}
animate();

// Parallax Camera Movement on Scroll
const scrollHandler = () => {
  const t = document.body.getBoundingClientRect().top;
  camera.position.z = 30 + t * -0.02;
  camera.position.x = t * -0.0005;
  camera.rotation.y = t * -0.0005;
};

document.body.onscroll = scrollHandler;

// Initial call to set position if page not at top
scrollHandler();