// --- ENGINE 3D ---
let scene, camera, renderer, player, clock, interactables = [], petals = [], fireworks = [], playerParts = {}, guideArrow;
let moveForward = false, moveBackward = false, moveLeft = false, moveRight = false;
let quests = { education: false, experience: false, skills: false, hobbies: false, links: false, academy: false };
        let secrets = { volleyball: false, medal: false };
        let easterEggObjects = [];
        let konamiCode = [], konamiTarget = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown'];
        let isPartyMode = false;

function startMode(mode) {
    document.getElementById('choice-screen').style.display = 'none';
    
    if (mode === 'game') {
        // Mode JEU : On affiche les instructions 3D et l'interface du jeu
        document.getElementById('start-instruction').style.display = 'flex';
        document.getElementById('ui-overlay').style.display = 'block';
    } else {
        // Mode CLASSIQUE : On génère le contenu texte et on affiche le portfolio 2D
        renderClassicMode();
        document.getElementById('standard-portfolio').style.display = 'block';
    }
}

function renderClassicMode() {
            const container = document.getElementById('classic-content');
            const data = i18n[currentLang].sections;
            container.innerHTML = '';

             Object.keys(data).forEach(key => {
                // On n'affiche pas le secret dans le portfolio traditionnel
                if (key === 'secret') return;

                const section = data[key];
                container.innerHTML += `
                    <section class="bg-white p-10 rounded-[30px] border border-slate-100 shadow-sm transition-all hover:shadow-md">
                        <h2 class="text-3xl font-bold text-pink-600 mb-2 marker uppercase tracking-tight">${section.title}</h2>
                        <p class="text-sm text-gray-400 font-bold uppercase tracking-widest mb-6 border-b pb-4">${section.subtitle || ''}</p>
                        <div class="text-lg leading-relaxed text-slate-700">
                            ${section.content}
                        </div>
                    </section>
                `;
            });

            lucide.createIcons();
        }

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);
    scene.fog = new THREE.Fog(0x87CEEB, 20, 100);
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    document.body.appendChild(renderer.domElement);
    clock = new THREE.Clock();
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const sunLight = new THREE.DirectionalLight(0xffffff, 0.8);
    sunLight.position.set(40, 60, 40); scene.add(sunLight);
    createSun(); createLevel(); createPlayer(); createGuideArrow(); createAcademy(); createSakuraRows(); createInteractions(); createEasterEggs(); createPetals();
    lucide.createIcons(); changeLanguage('fr'); animate();
    }

function createSun() {
    const sun = new THREE.Group();
    sun.add(new THREE.Mesh(new THREE.SphereGeometry(5, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffff00 })));
    sun.add(new THREE.Mesh(new THREE.SphereGeometry(7, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffffaa, transparent: true, opacity: 0.3 })));
    sun.position.set(60, 80, -150); scene.add(sun);
    }

function createLevel() {
    const road = new THREE.Mesh(new THREE.PlaneGeometry(16, 500), new THREE.MeshPhongMaterial({ color: 0xdddddd }));
    road.rotation.x = -Math.PI / 2; scene.add(road);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(80, 1000), new THREE.MeshPhongMaterial({ color: 0x5a8a50 }));
    grass.rotation.x = -Math.PI / 2; grass.position.y = -0.05; scene.add(grass);
    for(let z = -200; z < 200; z += 12) { createFence(-20, z); createFence(20, z); }
    }

function createFence(x, z) {
    const fence = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 10), new THREE.MeshPhongMaterial({ color: 0x6d4c41 }));
    fence.position.set(x, 0.6, z); scene.add(fence);
    }

function createPlayer() {
    player = new THREE.Group();
    const skinMat = new THREE.MeshPhongMaterial({ color: 0xffe0bd });
    const hairMat = new THREE.MeshPhongMaterial({ color: 0x1a1a1a });
    const blueMat = new THREE.MeshPhongMaterial({ color: 0x223366 });
    const whiteMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
    playerParts.lLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.7), skinMat);
    playerParts.lLeg.position.set(-0.15, 0.35, 0); player.add(playerParts.lLeg);
    playerParts.rLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.7), skinMat);
    playerParts.rLeg.position.set(0.15, 0.35, 0); player.add(playerParts.rLeg);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 0.4), blueMat);
    skirt.position.y = 0.85; player.add(skirt);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.28), whiteMat);
    torso.position.y = 1.35; player.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28), skinMat);
    head.position.y = 1.75; player.add(head);
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.31), hairMat);
    hairTop.position.y = 1.8; player.add(hairTop);
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.15), hairMat);
    bangs.position.set(0, 1.92, 0.25); player.add(bangs);
    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.5, 0.3), hairMat);
    hairBack.position.set(0, 1.25, -0.18); player.add(hairBack);
    playerParts.belt = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 8, 32), new THREE.MeshPhongMaterial({color: 0x5d4037}));
    playerParts.belt.rotation.x = Math.PI / 2; playerParts.belt.position.y = 1; playerParts.belt.visible = false; player.add(playerParts.belt);
    player.position.set(0, 0, 120); scene.add(player);                
}

function createGuideArrow() {
    guideArrow = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.2, 4), new THREE.MeshBasicMaterial({ color: 0xffeb3b }));
    guideArrow.rotation.x = Math.PI; scene.add(guideArrow);
}

function createAcademy() {
    const academy = new THREE.Group();
    const wallMat = new THREE.MeshPhongMaterial({ color: 0xfafafa });
    const roofMat = new THREE.MeshPhongMaterial({ color: 0x2c3e50 });
    const glassMat = new THREE.MeshPhongMaterial({ color: 0xadd8e6, transparent: true, opacity: 0.6 });
    const woodMat = new THREE.MeshPhongMaterial({ color: 0x8d6e63 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(110, 2, 80), wallMat);
    base.position.y = -1; academy.add(base);
    const central = new THREE.Mesh(new THREE.BoxGeometry(40, 30, 30), wallMat);
    central.position.y = 15; academy.add(central);
    const createWing = (x) => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(35, 25, 60), wallMat);
        wing.position.set(x, 12.5, 15); academy.add(wing);
        const wRoof = new THREE.Mesh(new THREE.BoxGeometry(37, 2, 62), roofMat);
        wRoof.position.set(x, 25.5, 15); academy.add(wRoof);
        for(let z = -10; z <= 40; z += 10) {
            for(let y = 5; y <= 15; y += 10) {
                const win = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4, 3), glassMat);
                win.position.set(x > 0 ? 17.6 : -17.6, y, z); academy.add(win);
            }
        }
    };
    createWing(-37.5); createWing(37.5);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(15, 1, 10), roofMat);
    canopy.position.set(0, 12, 18); academy.add(canopy);
    const colL = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 12), woodMat);
    colL.position.set(-6, 6, 22); academy.add(colL);
    const colR = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 12), woodMat);
    colR.position.set(6, 6, 22); academy.add(colR);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(15, 60, 15), wallMat);
    tower.position.set(0, 30, 0); academy.add(tower);
    const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(11, 10, 4), roofMat);
    towerRoof.position.set(0, 65, 0); towerRoof.rotation.y = Math.PI/4; academy.add(towerRoof);
    const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 1), new THREE.MeshBasicMaterial({color:0xffffff}));
    clockFace.rotation.x = Math.PI/2; clockFace.position.set(0, 45, 7.6); academy.add(clockFace);
    academy.position.set(0, 0, -180); scene.add(academy);
}

function createSakuraRows() {
    for(let z = -160; z < 100; z += 20) { createSakuraTree(-11, z); createSakuraTree(11, z); }
}

function createSakuraTree(x, z) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 8), new THREE.MeshPhongMaterial({ color: 0x4e342e }));
    trunk.position.y = 4; group.add(trunk);
    const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(4.5, 0), new THREE.MeshPhongMaterial({ color: 0xffb7c5 }));
    leaves.position.y = 10; group.add(leaves);
    group.position.set(x, 0, z); scene.add(group);
}

function createInteractions() {
    interactables = [
        createPOI(0xff69b4, "education", -5, 80), createPOI(0x14b8a6, "experience", 5, 40),
        createPOI(0x3b82f6, "skills", -5, 0), createPOI(0xfbbf24, "hobbies", 5, -40),
        createPOI(0x0ea5e9, "links", -5, -80)
    ];
}

function createPOI(color, id, x, z) {
    const group = new THREE.Group(); group.userData.id = id; group.position.set(x, 0, z);
    const icon = new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.18), new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.3 }));
    icon.position.y = 1.8; group.add(icon); scene.add(group); return group;
}

function createEasterEggs() {
    const vbGroup = new THREE.Group();
    const vb = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 }));
    vbGroup.add(vb);
    const vbLight = new THREE.PointLight(0xffffff, 1, 10);
    vbGroup.add(vbLight);
    vbGroup.position.set(12, 1, 15); vbGroup.userData.id = "volleyball"; 
    scene.add(vbGroup); easterEggObjects.push(vbGroup);
    const medalGroup = new THREE.Group();
    const medal = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.1), new THREE.MeshPhongMaterial({color: 0x5d4037}));
    medalGroup.add(medal);
    const medalLight = new THREE.PointLight(0x5d4037, 1, 10);
    medalGroup.add(medalLight);
    medalGroup.position.set(-12, 1.5, -35); medalGroup.userData.id = "medal"; 
    scene.add(medalGroup); easterEggObjects.push(medalGroup);
}

function createPetals() {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffb7c5, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
    for(let i=0; i<300; i++) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), mat);
        p.position.set((Math.random()-0.5)*60, 15+Math.random()*15, (Math.random()-0.5)*400);
        scene.add(p); petals.push(p);
    }
}

function spawnFirework() {
    const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff, 0xffffff];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const fw = new THREE.Group(); fw.position.set((Math.random()-0.5)*120, 0, -180 + (Math.random()*80));
    const rocket = new THREE.Mesh(new THREE.SphereGeometry(0.4), new THREE.MeshBasicMaterial({color}));
    fw.add(rocket); fw.userData = { life: 0, state: 'rising', color: color, velocity: 1.2 + Math.random() * 0.5, explodeHeight: 40 + Math.random() * 30 };
    scene.add(fw); fireworks.push(fw);
}

function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getElapsedTime();
    const time = Date.now() * 0.005;
    if (moveLeft) player.rotation.y += 0.08;
    if (moveRight) player.rotation.y -= 0.08;
    const moveSpeed = isPartyMode ? 0.8 : 0.35;
    let isMoving = false;
    if (moveForward) { player.translateZ(moveSpeed); isMoving = true; } 
    if (moveBackward) { player.translateZ(-moveSpeed); isMoving = true; } 
    if(isMoving) {
        playerParts.lLeg.rotation.x = Math.sin(time*4)*0.8;
        playerParts.rLeg.rotation.x = -Math.sin(time*4)*0.8;
    } else { playerParts.lLeg.rotation.x = 0; playerParts.rLeg.rotation.x = 0; }
    if(playerParts.belt.visible) {
        playerParts.belt.rotation.z += 0.05; playerParts.belt.position.y = 1.1 + Math.sin(time*2)*0.1;
    }
    updateGuideArrow(delta);
    petals.forEach(p => {
        p.position.y -= isPartyMode ? 0.4 : 0.08; p.rotation.x += 0.04;
        if(isPartyMode) p.material.color.setHSL((Math.random()), 0.7, 0.7);
        if(p.position.y < 0) p.position.y = 40;
    });
    if(isPartyMode && Math.random() < 0.1) spawnFirework();
    for(let i = fireworks.length-1; i >= 0; i--) {
        const f = fireworks[i];
        if(f.userData.state === 'rising') {
            f.position.y += f.userData.velocity;
            if(f.position.y > f.userData.explodeHeight) {
                f.userData.state = 'exploding'; f.remove(f.children[0]);
                for(let j=0; j<60; j++) {
                    const part = new THREE.Mesh(new THREE.SphereGeometry(0.15), new THREE.MeshBasicMaterial({color: f.userData.color, transparent:true}));
                    const angle = Math.random() * Math.PI * 2; const force = 0.4 + Math.random() * 0.8;
                    part.userData = { v: new THREE.Vector3(Math.cos(angle)*force, (Math.random()-0.3)*force, Math.sin(angle)*force), gravity: -0.015, opacity: 1.0 };
                    f.add(part);
                }
            }
        } else {
            f.userData.life++;
            f.children.forEach(p => { if(p.userData.v) { p.position.add(p.userData.v); p.userData.v.y += p.userData.gravity; p.material.opacity -= 0.015; } });
            if(f.userData.life > 70) { scene.remove(f); fireworks.splice(i, 1); }
        }
    }
    easterEggObjects.forEach(obj => { obj.rotation.y += 0.05; obj.position.y = 1.2 + Math.sin(time*2.5)*0.3; });
    interactables.forEach(obj => { obj.children[0].rotation.y += 0.03; obj.children[0].position.y = 1.8 + Math.sin(delta * 2.5) * 0.4; });
    const camOffset = new THREE.Vector3(-Math.sin(player.rotation.y)*13, 8, -Math.cos(player.rotation.y)*13);
    camera.position.lerp(player.position.clone().add(camOffset), 0.1);
    camera.lookAt(player.position.x, player.position.y + 2.2, player.position.z);
    checkCollisions(); renderer.render(scene, camera);
}

function updateGuideArrow(delta) {
    let nextPOI = null;
    if(!quests.education) nextPOI = interactables[0];
    else if(!quests.experience) nextPOI = interactables[1];
    else if(!quests.skills) nextPOI = interactables[2];
    else if(!quests.hobbies) nextPOI = interactables[3];
    else if(!quests.links) nextPOI = interactables[4];
    else if(!quests.academy) nextPOI = { position: new THREE.Vector3(0, 0, -180) };
    if(nextPOI) {
        guideArrow.visible = true; guideArrow.position.set(player.position.x, player.position.y + 4.5 + Math.sin(delta*5)*0.3, player.position.z);
        const dir = nextPOI.position.clone().sub(player.position).normalize(); guideArrow.rotation.z = Math.atan2(dir.x, dir.z) + Math.PI;
    } else { guideArrow.visible = false; }
}

function checkCollisions() {
    let near = null;
    interactables.forEach(obj => { if (player.position.distanceTo(obj.position) < 4.5) near = obj.userData.id; });
    easterEggObjects.forEach(obj => { if(player.position.distanceTo(obj.position) < 3 && !secrets[obj.userData.id]) { secrets[obj.userData.id] = true; obj.visible = false; updateSecretsUI(); } });
    const allIntsDone = quests.education && quests.experience && quests.skills && quests.hobbies && quests.links;
    if(player.position.distanceTo(new THREE.Vector3(0, 0, -180)) < 30 && allIntsDone && !quests.academy) markQuestDone('academy');
    document.getElementById('interaction-prompt').style.display = near ? 'block' : 'none'; currentModal = near;
}

function updateSecretsUI() {
    const secretsEl = document.getElementById('secrets-count');
    if (!secretsEl) return;
    const count = Object.values(secrets).filter(v => v).length;
    secretsEl.innerText = count;
    if(count >= 2) {
        const badge = document.getElementById('secret-badge');
        if (badge) badge.style.display = 'block';
        if (playerParts.belt) playerParts.belt.visible = true;
    }
    checkFinalCompletion();
}

function checkFinalCompletion() {
    const allQDone = Object.values(quests).every(v => v);
    const allSDone = Object.values(secrets).every(v => v);
    if (allQDone && allSDone) {
        const fs = document.getElementById('final-screen');
        if (fs) {
            fs.style.display = 'flex';
            setTimeout(() => fs.style.opacity = '1', 100);
        }
    }
}

function markQuestDone(id) {
    if(quests[id]) return;
    quests[id] = true;
    const item = document.getElementById('q-' + id);
    if(item) item.classList.add('quest-done');
    const done = Object.values(quests).filter(v => v).length;
    document.getElementById('exp-bar').style.width = (done/6 * 100) + "%";
    if(id === 'academy') { isPartyMode = true; openModal('secret'); }
    checkFinalCompletion();
}

window.addEventListener('keydown', (e) => {
    konamiCode.push(e.code); if(konamiCode.length > konamiTarget.length) konamiCode.shift();
    if(konamiCode.join(',') === konamiTarget.join(',')) { isPartyMode = !isPartyMode; konamiCode = []; }
    switch(e.code) {
        case 'KeyW': case 'ArrowUp': moveForward = true; break;
        case 'KeyS': case 'ArrowDown': moveBackward = true; break;
        case 'KeyA': case 'ArrowLeft': moveLeft = true; break;
        case 'KeyD': case 'ArrowRight': moveRight = true; break;
        case 'Space': if(currentModal) { openModal(currentModal); markQuestDone(currentModal); } break;
    }
});
window.addEventListener('keyup', (e) => {
    switch(e.code) {
        case 'KeyW': case 'ArrowUp': moveForward = false; break;
        case 'KeyS': case 'ArrowDown': moveBackward = false; break;
        case 'KeyA': case 'ArrowLeft': moveLeft = false; break;
        case 'KeyD': case 'ArrowRight': moveRight = false; break;
    }
});

function openModal(id) {
    const title = document.getElementById('modal-title'); const subtitle = document.getElementById('modal-subtitle');
    const body = document.getElementById('modal-body'); const container = document.getElementById('modal-container');
    if(title) title.innerText = i18n[currentLang].sections[id].title;
    if(subtitle) subtitle.innerText = i18n[currentLang].sections[id].subtitle;
    if(body) body.innerHTML = i18n[currentLang].sections[id].content;
    if(container) container.style.display = 'flex';
    lucide.createIcons(); moveForward = moveBackward = moveLeft = moveRight = false;
}

function closeModal() { document.getElementById('modal-container').style.display = 'none'; }
window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });
init();                
