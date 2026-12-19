(function () {
  const container = document.getElementById('three-food-container');
  if (!container || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 2.2, 6.2);
  camera.lookAt(0, 0.2, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Warm Studio Lighting for Light Mode
  const ambientLight = new THREE.AmbientLight(0xfff6ea, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff2dc, 1.2);
  keyLight.position.set(5, 8, 5);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe8d9c5, 0.55);
  fillLight.position.set(-5, 3, -3);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xb68a4a, 0.6, 15);
  rimLight.position.set(0, 4, -4);
  scene.add(rimLight);

  // Root group for active 3D dish
  const dishGroup = new THREE.Group();
  scene.add(dishGroup);

  // Subtle ceramic plate base
  const plateGeo = new THREE.CylinderGeometry(2.3, 1.9, 0.14, 48);
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.2, metalness: 0.05 });
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.y = -0.95;
  plate.receiveShadow = true;
  dishGroup.add(plate);

  // Floating garnish particles
  const garnishGroup = new THREE.Group();
  const herbMat = new THREE.MeshStandardMaterial({ color: 0x5e715a, roughness: 0.6 });
  for (let i = 0; i < 8; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), herbMat);
    leaf.scale.set(1.4, 0.3, 0.8);
    const angle = (i / 8) * Math.PI * 2;
    leaf.position.set(Math.cos(angle) * 2.2, -0.3 + (i % 3) * 0.45, Math.sin(angle) * 2.2);
    garnishGroup.add(leaf);
  }
  dishGroup.add(garnishGroup);

  let currentModel = new THREE.Group();
  dishGroup.add(currentModel);

  function clearModel() {
    while (currentModel.children.length > 0) {
      currentModel.remove(currentModel.children[0]);
    }
  }

  function buildBurger() {
    clearModel();

    // Bottom Bun
    const bunMat = new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.55 });
    const bottomBun = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.25, 0.42, 36), bunMat);
    bottomBun.position.y = -0.6;
    currentModel.add(bottomBun);

    // Lettuce
    const lettuceMat = new THREE.MeshStandardMaterial({ color: 0x6b9e49, roughness: 0.65 });
    const lettuce = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.18, 12, 24), lettuceMat);
    lettuce.rotation.x = Math.PI / 2;
    lettuce.position.y = -0.32;
    currentModel.add(lettuce);

    // Tomato
    const tomatoMat = new THREE.MeshStandardMaterial({ color: 0xc9422c, roughness: 0.35 });
    const tomato = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.14, 32), tomatoMat);
    tomato.position.y = -0.18;
    currentModel.add(tomato);

    // Wagyu Patty
    const pattyMat = new THREE.MeshStandardMaterial({ color: 0x4f2c1d, roughness: 0.8 });
    const patty = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.42, 36), pattyMat);
    patty.position.y = 0.12;
    currentModel.add(patty);

    // Melted Gruyère Cheese
    const cheeseMat = new THREE.MeshStandardMaterial({ color: 0xf2b949, roughness: 0.3 });
    const cheese = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 2.1), cheeseMat);
    cheese.position.y = 0.37;
    cheese.rotation.y = Math.PI / 5;
    currentModel.add(cheese);

    // Top Brioche Bun
    const topBun = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2),
      bunMat
    );
    topBun.scale.y = 0.72;
    topBun.position.y = 0.42;
    currentModel.add(topBun);

    // Sesame Seeds
    const seedMat = new THREE.MeshStandardMaterial({ color: 0xfaf0dc, roughness: 0.4 });
    for (let i = 0; i < 24; i++) {
      const seed = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), seedMat);
      seed.scale.set(1.5, 0.5, 0.8);
      const phi = Math.random() * (Math.PI / 2.6);
      const theta = Math.random() * Math.PI * 2;
      seed.position.set(
        1.34 * Math.sin(phi) * Math.cos(theta),
        0.42 + 0.97 * Math.cos(phi),
        1.34 * Math.sin(phi) * Math.sin(theta)
      );
      currentModel.add(seed);
    }
  }

  function buildTart() {
    clearModel();

    // Golden Pastry Crust
    const crustMat = new THREE.MeshStandardMaterial({ color: 0xd49b54, roughness: 0.65 });
    const crust = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.25, 0.45, 28), crustMat);
    crust.position.y = -0.55;
    currentModel.add(crust);

    // Lemon / Yuzu Curd
    const curdMat = new THREE.MeshStandardMaterial({ color: 0xf5c84c, roughness: 0.25 });
    const curd = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.12, 32), curdMat);
    curd.position.y = -0.32;
    currentModel.add(curd);

    // Meringue Peaks
    const meringueMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.35 });
    for (let i = 0; i < 7; i++) {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 16), meringueMat);
      const angle = (i / 6) * Math.PI * 2;
      const r = i === 6 ? 0 : 0.72;
      peak.position.set(Math.cos(angle) * r, -0.02, Math.sin(angle) * r);
      currentModel.add(peak);
    }
  }

  function buildPasta() {
    clearModel();

    // Ceramic Bowl
    const bowlMat = new THREE.MeshStandardMaterial({ color: 0xf3ede2, roughness: 0.25, side: THREE.DoubleSide });
    const bowl = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 32, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      bowlMat
    );
    bowl.position.y = 0.2;
    currentModel.add(bowl);

    // Pasta Swirls
    const pastaMat = new THREE.MeshStandardMaterial({ color: 0xe6be6a, roughness: 0.45 });
    for (let i = 0; i < 4; i++) {
      const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.55 + i * 0.15, 0.1, 10, 28), pastaMat);
      swirl.rotation.x = Math.PI / 2 + (i % 2 === 0 ? 0.15 : -0.15);
      swirl.position.y = -0.35 + i * 0.08;
      currentModel.add(swirl);
    }

    // Truffle & Mushroom Accents
    const truffleMat = new THREE.MeshStandardMaterial({ color: 0x2c221e, roughness: 0.7 });
    for (let i = 0; i < 5; i++) {
      const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 14), truffleMat);
      const a = (i / 5) * Math.PI * 2;
      slice.position.set(Math.cos(a) * 0.45, -0.05 + i * 0.03, Math.sin(a) * 0.45);
      slice.rotation.z = 0.3;
      currentModel.add(slice);
    }
  }

  buildBurger();

  // Dish Switcher Buttons
  document.querySelectorAll('.dish-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dish-switch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const dish = btn.dataset.dish;
      if (dish === 'burger') buildBurger();
      if (dish === 'tart') buildTart();
      if (dish === 'pasta') buildPasta();
    });
  });

  // Drag to Rotate
  let isDragging = false;
  let prevX = 0;
  let targetRotationY = 0;

  container.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const delta = e.clientX - prevX;
    targetRotationY += delta * 0.01;
    prevX = e.clientX;
  });

  // Resize Handler
  window.addEventListener('resize', () => {
    if (!container.clientWidth || !container.clientHeight) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  // Animation Loop
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!isDragging) {
      targetRotationY += 0.004;
    }
    dishGroup.rotation.y += (targetRotationY - dishGroup.rotation.y) * 0.08;
    currentModel.position.y = Math.sin(t * 1.6) * 0.06;
    garnishGroup.rotation.y = -t * 0.25;

    renderer.render(scene, camera);
  }
  animate();
})();
