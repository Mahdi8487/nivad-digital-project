/* ============================================================================
   موتور سه‌بعدی Three.js (نسخه r170 محلی از پوشه libs/)
   شامل:
   1. لپ‌تاپ سه‌بعدی تعاملی با نورپردازی RoomEnvironment + پشتیبانی خودکار از فایل .glb (GLTFLoader)
   2. صحنه هولوگرافیک حلقه‌های مداری چرخان
   ============================================================================ */

import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

function createScreenTexture(laptop) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, "#050816");
  grad.addColorStop(0.55, "#0f172a");
  grad.addColorStop(1, laptop.screenAccent);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  ctx.beginPath();
  ctx.arc(360, 120, 130, 0, Math.PI * 2);
  ctx.fillStyle = laptop.screenAccent + "33";
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 320); ctx.stroke();
  }
  for (let y = 0; y < 320; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("NIVAD DIGITAL", 36, 95);

  ctx.fillStyle = laptop.screenAccent;
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(laptop.id.toUpperCase() + " // OLED", 36, 132);

  [0.92, 0.78, 0.88].forEach((val, idx) => {
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(36, 175 + idx * 30, 260, 12);
    ctx.fillStyle = laptop.screenAccent;
    ctx.fillRect(36, 175 + idx * 30, 260 * val, 12);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function initLaptop3D(initialLaptop) {
  const container = document.getElementById("laptop-3d-container");
  if (!container) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 1.55, 5.2);
  camera.lookAt(0, 0.25, 0);

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // نورپردازی استودیویی واقعی با RoomEnvironment
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const keyLight = new THREE.DirectionalLight(0x00e5ff, 1.4);
  keyLight.position.set(4, 5, 4);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xa558fb, 2.2, 12);
  rimLight.position.set(-3.5, 2.5, -2.5);
  scene.add(rimLight);

  const laptopRoot = new THREE.Group();
  scene.add(laptopRoot);

  // مدل پیش‌فرض سه‌بعدی لپ‌تاپ
  const proceduralGroup = new THREE.Group();
  laptopRoot.add(proceduralGroup);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: initialLaptop.bodyColor,
    metalness: 0.85,
    roughness: 0.22
  });

  const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.11, 1.85), bodyMat);
  proceduralGroup.add(baseMesh);

  const kbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.36, 0.02, 0.92),
    new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.3, roughness: 0.65 })
  );
  kbMesh.position.set(0, 0.06, -0.18);
  proceduralGroup.add(kbMesh);

  const tpMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.015, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.3 })
  );
  tpMesh.position.set(0, 0.06, 0.56);
  proceduralGroup.add(tpMesh);

  const stripMat = new THREE.MeshBasicMaterial({ color: initialLaptop.screenAccent });
  const stripMesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.022, 0.022), stripMat);
  stripMesh.position.set(0, 0, 0.93);
  proceduralGroup.add(stripMesh);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.055, -0.9);
  lidPivot.rotation.x = -0.22;
  proceduralGroup.add(lidPivot);

  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.75, 0.07), bodyMat);
  lidMesh.position.set(0, 0.875, 0);
  lidPivot.add(lidMesh);

  const screenMat = new THREE.MeshBasicMaterial({ map: createScreenTexture(initialLaptop) });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.54), screenMat);
  screenMesh.position.set(0, 0.88, 0.04);
  lidPivot.add(screenMesh);

  const baseRingMat = new THREE.MeshBasicMaterial({
    color: initialLaptop.screenAccent,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide
  });
  const baseRing = new THREE.Mesh(new THREE.RingGeometry(1.65, 1.72, 64), baseRingMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -0.35;
  scene.add(baseRing);

  // پشتیبانی از بارگذاری مدل سفارشی .glb از طریق GLTFLoader
  const gltfLoader = new GLTFLoader();
  let customModel = null;

  function loadOptionalGLB(url) {
    if (customModel) {
      laptopRoot.remove(customModel);
      customModel = null;
    }
    if (!url) {
      proceduralGroup.visible = true;
      return;
    }
    gltfLoader.load(
      url,
      (gltf) => {
        customModel = gltf.scene;
        const box = new THREE.Box3().setFromObject(customModel);
        const size = box.getSize(new THREE.Vector3());
        const scale = 2.6 / Math.max(size.x, size.y, size.z, 0.01);
        customModel.scale.setScalar(scale);
        proceduralGroup.visible = false;
        laptopRoot.add(customModel);
      },
      undefined,
      () => {
        proceduralGroup.visible = true;
      }
    );
  }

  let isDragging = false;
  let prevX = 0;
  let targetRotY = -0.42;

  renderer.domElement.addEventListener("mousedown", (e) => { isDragging = true; prevX = e.clientX; });
  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    targetRotY += (e.clientX - prevX) * 0.01;
    prevX = e.clientX;
  });
  window.addEventListener("mouseup", () => { isDragging = false; });

  renderer.domElement.addEventListener("touchstart", (e) => { isDragging = true; prevX = e.touches[0].clientX; }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!isDragging || !e.touches[0]) return;
    targetRotY += (e.touches[0].clientX - prevX) * 0.01;
    prevX = e.touches[0].clientX;
  }, { passive: true });
  window.addEventListener("touchend", () => { isDragging = false; });

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.014;
    if (!isDragging) targetRotY += 0.0032;
    laptopRoot.rotation.y += (targetRotY - laptopRoot.rotation.y) * 0.08;
    laptopRoot.position.y = Math.sin(clock * 1.4) * 0.09;
    baseRing.rotation.z = clock * 0.4;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    if (!container.clientWidth) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  if (initialLaptop.modelUrl) loadOptionalGLB(initialLaptop.modelUrl);

  return {
    updateLaptop(laptop) {
      bodyMat.color.setHex(laptop.bodyColor);
      stripMat.color.set(laptop.screenAccent);
      baseRingMat.color.set(laptop.screenAccent);
      keyLight.color.set(laptop.screenAccent);
      if (screenMat.map) screenMat.map.dispose();
      screenMat.map = createScreenTexture(laptop);
      screenMat.needsUpdate = true;
      targetRotY += Math.PI * 0.65;
      loadOptionalGLB(laptop.modelUrl);
    }
  };
}

export function initHologram3D() {
  const container = document.getElementById("holo-3d-container");
  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 2.2, 6.2);
  camera.lookAt(0, 0.2, 0);

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);

  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.025, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.85 })
  );
  ring1.rotation.x = Math.PI / 2.25;
  orbitGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.25, 0.02, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.72 })
  );
  ring2.rotation.x = Math.PI / 2.6;
  ring2.rotation.y = 0.4;
  orbitGroup.add(ring2);

  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(1.2, 0.018, 16, 80),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
  );
  ring3.rotation.x = Math.PI / 1.8;
  orbitGroup.add(ring3);

  const cone = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 0.35, 3.0, 36, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.09, side: THREE.DoubleSide })
  );
  cone.position.y = 0.4;
  orbitGroup.add(cone);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.68, 1),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.65 })
  );
  core.position.y = 0.45;
  orbitGroup.add(core);

  let t = 0;
  function animateHolo() {
    requestAnimationFrame(animateHolo);
    t += 0.01;
    ring1.rotation.z = t * 0.7;
    ring2.rotation.z = -t * 0.5;
    ring3.rotation.y = t * 0.9;
    core.rotation.y = t * 0.6;
    core.rotation.x = t * 0.35;
    renderer.render(scene, camera);
  }
  animateHolo();

  window.addEventListener("resize", () => {
    if (!container.clientWidth) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}
