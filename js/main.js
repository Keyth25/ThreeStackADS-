/* ============================================================
   ThreeStack — cinematic landing
   Three.js Digital Core scene + GSAP scroll + Lenis
   ============================================================ */
import * as THREE from "three";

const SITE = "https://threestack.onrender.com";
const EMAIL = "threestack344@gmail.com";
const mailto = (su) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(su)}`;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = window.matchMedia("(min-width: 1020px)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

/* ------------------------------------------------ systems */
const SYSTEMS = [
  {
    id: "littlelibrary", name: "Little Library", tagline: "Interactive storybook microsite",
    badge: "Most Popular", tone: "badge-violet", glow: "rgba(139,92,246,0.3)",
    cover: "assets/previews/littlelibrary/cover.jpg",
    stack: ["React", "Vite", "GSAP", "CSS3"],
  },
  {
    id: "restaurantbooking", name: "Restaurant Booking", tagline: "Fine dining site with live reservations",
    badge: "Best Seller", tone: "badge-gold", glow: "rgba(245,158,11,0.3)",
    cover: "assets/previews/restaurantbooking/cover.png",
    stack: ["React", "Vite", "PHP", "CSS3"],
  },
  {
    id: "luminadental", name: "Lumina Dental", tagline: "Clinic website with appointment booking",
    badge: "New", tone: "badge-green", glow: "rgba(52,211,153,0.3)",
    cover: "assets/previews/luminadental/cover.png",
    stack: ["React", "Vite", "Workers", "D1"],
  },
  {
    id: "matchastudio", name: "Matcha Studio", tagline: "Matcha café storefront with ordering & accounts",
    badge: "Featured", tone: "badge-cyan", glow: "rgba(34,211,238,0.3)",
    cover: "assets/previews/matchastudio/cover.jpg",
    stack: ["HTML5", "CSS3", "JavaScript", "Supabase"],
  },
  {
    id: "brewandco", name: "Brew & Co.", tagline: "Coffee shop site with cart & demo checkout",
    badge: "Popular", tone: "badge-pink", glow: "rgba(244,114,182,0.3)",
    cover: "assets/previews/brewandco/cover.png",
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "watch", name: "Timeless Precision", tagline: "Luxury watch storefront with cart & filtering",
    badge: "Premium", tone: "badge-blue", glow: "rgba(59,130,246,0.3)",
    cover: "assets/previews/watch/cover.jpg",
    stack: ["React", "Vite", "CSS3"],
  },
  {
    id: "clothingshop", name: "Clothing Shop", tagline: "Fashion storefront with a live catalog API",
    badge: "New", tone: "badge-green", glow: "rgba(52,211,153,0.3)",
    cover: "assets/previews/clothingshop/cover.png",
    stack: ["Flutter", "PHP", "MySQL", "REST API"],
  },
  {
    id: "impacttravelasia", name: "Impact Travel Asia", tagline: "Travel booking hub with dashboards & admin",
    badge: "New", tone: "badge-green", glow: "rgba(52,211,153,0.3)",
    cover: "assets/previews/impacttravelasia/cover.png",
    stack: ["PHP", "JavaScript", "CSS3", "Docker"],
  },
  {
    id: "realestate", name: "Real Estate System", tagline: "Luxury property platform with client & staff portals",
    badge: "Premium", tone: "badge-gold", glow: "rgba(245,158,11,0.3)",
    cover: "assets/previews/realestate/cover.png",
    stack: ["PHP", "MySQL", "JavaScript", "CSS3"],
  },
];

/* ------------------------------------------------ render cards */
const grid = document.getElementById("systemsGrid");
grid.innerHTML = SYSTEMS.map((s) => `
  <article class="sys-card" style="--card-glow:${s.glow}">
    <div class="sys-thumb">
      <img src="${s.cover}" alt="${s.name} preview" loading="lazy" />
      <span class="sys-badge ${s.tone}">${s.badge}</span>
    </div>
    <div class="sys-body">
      <h3>${s.name}</h3>
      <p class="sys-tag">${s.tagline}</p>
      <div class="sys-pills">${s.stack.map((t) => `<span class="sys-pill">${t}</span>`).join("")}</div>
      <div class="sys-foot">
        <a class="sys-preview" href="${SITE}/previews/${s.id}/" target="_blank" rel="noopener">
          Live preview
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
        <a class="sys-inquire" href="${mailto(`Inquiry: ${s.name} — ThreeStack`)}" target="_blank" rel="noopener">Inquire</a>
      </div>
    </div>
    <div class="sys-glare"></div>
  </article>
`).join("");

/* showreel shots */
const reelTrack = document.getElementById("reelTrack");
reelTrack.innerHTML = SYSTEMS.map((s, i) => `
  <figure class="reel-shot">
    <img src="${s.cover}" alt="${s.name} screenshot" loading="lazy" />
    <span class="reel-num">${String(i + 1).padStart(2, "0")} / ${SYSTEMS.length}</span>
    <figcaption class="reel-cap"><b>${s.name}</b><span>${s.tagline}</span></figcaption>
  </figure>
`).join("");

/* ------------------------------------------------ smooth scroll */
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* anchor links */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -70 });
    else target.scrollIntoView({ behavior: "smooth" });
    document.getElementById("nav").classList.remove("open");
    document.getElementById("navBurger").setAttribute("aria-expanded", "false");
  });
});

/* ------------------------------------------------ loader */
const loader = document.getElementById("loader");
const loaderFill = document.getElementById("loaderFill");
const loaderPct = document.getElementById("loaderPct");
const progress = { v: 0 };
let progressTarget = 12;
gsap.ticker.add(() => {
  progress.v += (progressTarget - progress.v) * 0.12;
  loaderFill.style.width = progress.v + "%";
  loaderPct.textContent = Math.round(progress.v) + "%";
});
const minTime = new Promise((r) => setTimeout(r, 1400));
const windowLoaded = new Promise((r) => {
  if (document.readyState === "complete") r();
  else window.addEventListener("load", r, { once: true });
});

/* ------------------------------------------------ three.js scene */
const heroEl = document.querySelector(".hero");
const canvas = document.getElementById("scene");
let sceneAPI = { ready: Promise.resolve(null), setScroll: () => {}, renderOnce: () => {} };

async function initScene() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  camera.position.set(0, 1.4, 12);

  /* lights — ambient kept near zero, form from key + rim + layer points */
  scene.add(new THREE.HemisphereLight(0x8899ff, 0x0a0e17, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(-4, 8, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8b5cf6, 1.4);
  rim.position.set(3, 2, -6);
  scene.add(rim);
  const pCyan = new THREE.PointLight(0x22d3ee, 18, 20);
  const pViolet = new THREE.PointLight(0x8b5cf6, 14, 20);
  const pPink = new THREE.PointLight(0xf472b6, 14, 20);
  pCyan.position.set(2.5, 3.4, 2.5);
  pViolet.position.set(-3.2, 0.6, 2);
  pPink.position.set(0.5, -3.2, 3);
  scene.add(pCyan, pViolet, pPink);

  /* Digital Core model — fall back to procedural stack if it can't load */
  let core = null;
  try {
    const res = await fetch("assets/models/ThreeStack-Digital-Core.json");
    const appJson = await res.json();
    const parsed = new THREE.ObjectLoader().parse(appJson.scene);
    core = parsed.getObjectByName("ThreeStack_Digital_Core") || parsed;
  } catch (err) {
    console.warn("Model load failed, using fallback stack", err);
    core = buildFallbackStack();
  }

  /* normalize scale + center */
  const box = new THREE.Box3().setFromObject(core);
  const size = box.getSize(new THREE.Vector3());
  const scale = 4.6 / Math.max(size.x, size.y, size.z);
  core.scale.setScalar(scale);
  box.setFromObject(core);
  const ctr = box.getCenter(new THREE.Vector3());
  core.position.sub(ctr);

  const rig = new THREE.Group(); // mouse parallax
  const spin = new THREE.Group(); // slow rotation
  spin.add(core);
  rig.add(spin);
  scene.add(rig);
  rig.position.x = isDesktop ? 2.6 : 0;
  if (!isDesktop) rig.scale.setScalar(0.8);

  /* collect layer + orbit parts */
  const layers = ["Layer_01_Cyan", "Layer_02_Violet", "Layer_03_Magenta"]
    .map((n) => core.getObjectByName(n))
    .filter(Boolean)
    .sort((a, b) => b.position.y - a.position.y); // top → bottom
  const baseY = layers.map((l) => l.position.y);
  const orbits = ["Orbit_Cyan", "Orbit_Violet", "Orbit_Magenta"]
    .map((n) => core.getObjectByName(n))
    .filter(Boolean);

  /* particle field */
  const COUNT = isDesktop ? 1500 : 650;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const palette = [new THREE.Color(0x22d3ee), new THREE.Color(0x8b5cf6), new THREE.Color(0xf472b6), new THREE.Color(0x3b82f6)];
  for (let i = 0; i < COUNT; i++) {
    const r = 9 + Math.random() * 22;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph) * 0.7;
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 4;
    const c = palette[(Math.random() * palette.length) | 0];
    col.set([c.r, c.g, c.b], i * 3);
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const points = new THREE.Points(pGeo, new THREE.PointsMaterial({
    size: 0.045, vertexColors: true, transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
  }));
  scene.add(points);

  /* mouse parallax */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (finePointer) {
    window.addEventListener("pointermove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    });
  }

  const scrollState = { sep: 0 };
  const clock = new THREE.Clock();
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 }).observe(heroEl);

  function resize() {
    const w = heroEl.clientWidth, h = heroEl.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderer.render(scene, camera);
  }
  resize();
  window.addEventListener("resize", resize);

  const applySep = (v) => {
    const spread = 3.0 * v;
    layers.forEach((l, i) => {
      const dir = i === 0 ? 1 : i === layers.length - 1 ? -1 : 0;
      l.position.y = baseY[i] + dir * spread;
    });
  };

  function tick() {
    if (reduceMotion) {
      renderer.render(scene, camera);
      return;
    }
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    spin.rotation.y = t * 0.22 + scrollState.sep * 1.4;
    core.position.y = Math.sin(t * 0.9) * 0.16;
    orbits.forEach((o, i) => { o.rotation.y = t * (0.35 + i * 0.14) * (i % 2 ? -1 : 1); });
    points.rotation.y = t * 0.02;
    rig.rotation.x = mouse.y * 0.14;
    rig.rotation.y = mouse.x * 0.3;
    camera.position.z = 12 - scrollState.sep * 5.5;
    camera.lookAt(rig.position.x * 0.85, 0, 0);
    renderer.render(scene, camera);
  }
  tick();

  return {
    ready: Promise.resolve(),
    setScroll: applySep,
    get rig() { return rig; }, get spin() { return spin; }, get core() { return core; },
  };
}

/* procedural fallback — three glowing slabs + rings */
function buildFallbackStack() {
  const g = new THREE.Group();
  g.name = "ThreeStack_Digital_Core";
  const cols = [0x22d3ee, 0x8b5cf6, 0xf472b6];
  ["Layer_01_Cyan", "Layer_02_Violet", "Layer_03_Magenta"].forEach((n, i) => {
    const layer = new THREE.Group();
    layer.name = n;
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.3, 0.28, 4, 1),
      new THREE.MeshStandardMaterial({ color: 0x0d1322, metalness: 0.6, roughness: 0.35, emissive: cols[i], emissiveIntensity: 0.25 })
    );
    mesh.rotation.y = Math.PI / 4;
    const edge = new THREE.Mesh(
      new THREE.CylinderGeometry(1.34, 1.34, 0.05, 4, 1),
      new THREE.MeshBasicMaterial({ color: cols[i] })
    );
    edge.rotation.y = Math.PI / 4;
    edge.position.y = -0.14;
    layer.add(mesh, edge);
    layer.position.y = 0.9 - i * 0.9;
    g.add(layer);
  });
  cols.forEach((c, i) => {
    const orbit = new THREE.Group();
    orbit.name = ["Orbit_Cyan", "Orbit_Violet", "Orbit_Magenta"][i];
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2 + i * 0.35, 0.012, 8, 90),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55 })
    );
    ring.rotation.x = Math.PI / 2 + (i - 1) * 0.28;
    orbit.add(ring);
    g.add(orbit);
  });
  return g;
}

/* ------------------------------------------------ boot sequence */
const scenePromise = initScene().catch((e) => {
  console.warn("3D disabled:", e);
  canvas.style.display = "none";
  return { setScroll: () => {} };
});
scenePromise.then(() => (progressTarget = 72));
windowLoaded.then(() => (progressTarget = Math.max(progressTarget, 88)));

Promise.all([scenePromise, windowLoaded, minTime]).then(([api]) => {
  progressTarget = 100;
  gsap.delayedCall(0.55, () => {
    window.__tsBooted = true;
    loader.classList.add("done");
    heroIntro();
  });
});

/* ------------------------------------------------ hero intro */
/* split an element's content into masked word spans (keeps <em> etc.) */
function splitWords(el) {
  const nodes = Array.from(el.childNodes);
  el.textContent = "";
  const inners = [];
  const wrap = (node) => {
    const w = document.createElement("span");
    w.className = "w";
    const wi = document.createElement("span");
    wi.className = "w-in";
    if (typeof node === "string") wi.textContent = node;
    else wi.appendChild(node);
    w.appendChild(wi);
    el.appendChild(w);
    inners.push(wi);
  };
  nodes.forEach((n) => {
    if (n.nodeType === 3) {
      n.textContent.split(/(\s+)/).forEach((piece) => {
        if (!piece) return;
        if (/^\s+$/.test(piece)) el.appendChild(document.createTextNode(piece));
        else wrap(piece);
      });
    } else wrap(n);
  });
  return inners;
}

function heroIntro() {
  if (reduceMotion) return;
  const words = [];
  document.querySelectorAll(".hero-title .line").forEach((l) => words.push(...splitWords(l)));
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.fromTo("[data-hero]", { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.09 })
    .fromTo(words,
      { yPercent: 118, rotate: 4, transformOrigin: "0% 100%" },
      { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.055 }, 0.12)
    .fromTo(".scene-chip", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, stagger: 0.12, ease: "back.out(2)" }, "-=0.6")
    .fromTo(".scroll-cue", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.4");
}

/* ------------------------------------------------ scroll effects */
scenePromise.then((api) => {
  if (!api || reduceMotion) return;

  if (isDesktop) {
    /* pinned hero — camera dollies in as the layers separate (the signature shot) */
    const st = { sep: 0 };
    gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "+=120%", pin: true, scrub: 0.6 },
    })
      .to(st, { sep: 1, duration: 1, ease: "none", onUpdate: () => { scrollApply(api, st.sep); } }, 0)
      .to(".hero-copy", { y: -90, opacity: 0, duration: 0.55, ease: "none" }, 0)
      .to(".scene-chip", { opacity: 0, scale: 0.7, duration: 0.4, ease: "none", stagger: 0.05 }, 0)
      .to(".scroll-cue", { opacity: 0, duration: 0.25 }, 0)
      .to(".hero-tag", { opacity: 0, duration: 0.25 }, 0)
      .to(".hero-canvas, .hero-aurora", { opacity: 0.12, duration: 0.3, ease: "none" }, 0.7);
  } else {
    /* mobile — fade scene as hero leaves, subtle separation without pin */
    ScrollTrigger.create({
      trigger: ".hero", start: "bottom 70%",
      onUpdate: (self) => scrollApply(api, self.progress * 0.6),
    });
  }

  function scrollApply(api, v) {
    api.setScroll(v);
    const rig = api.rig;
    if (rig) rig.scale.setScalar((isDesktop ? 1 : 0.8) * (1 + v * 0.55));
    heroEl.style.setProperty("--scan", (v * 1.3).toFixed(3));
  }
});

/* reveals */
if (reduceMotion) {
  document.querySelectorAll(".reveal").forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; });
} else {
  ScrollTrigger.batch(".reveal", {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, x: 0, y: 0, scale: 1, duration: 1, stagger: 0.12, ease: "power3.out", overwrite: true }),
  });
  /* system cards get a touch more travel + masked thumb reveal */
  gsap.set(".sys-card", { opacity: 0, y: 60 });
  ScrollTrigger.batch(".sys-card", {
    start: "top 92%", once: true,
    onEnter: (els) => {
      gsap.to(els, { opacity: 1, y: 0, duration: 1.05, stagger: 0.08, ease: "power3.out", overwrite: true });
      els.forEach((card, i) => {
        gsap.fromTo(card.querySelector(".sys-thumb"),
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 1, delay: 0.15 + i * 0.08, ease: "power3.inOut" });
      });
    },
  });
}

/* wordmark — giant words fitted to bleed the viewport edges (video's "sustainability" moment) */
const wordEls = gsap.utils.toArray(".word");
function fitWords() {
  wordEls.forEach((w) => {
    w.style.fontSize = "";
    const base = parseFloat(getComputedStyle(w).fontSize);
    const nat = w.scrollWidth;
    if (!nat || !base) return;
    w.style.fontSize = Math.min(base * (window.innerWidth * 1.04 / nat), window.innerHeight * 0.42) + "px";
  });
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWords);
else fitWords();
window.addEventListener("resize", fitWords);

if (!reduceMotion) {
  wordEls.forEach((w) => {
    gsap.fromTo(w,
      { backgroundPosition: "0% 50%, 50% 30%" },
      { backgroundPosition: "100% 50%, 50% 70%", ease: "none",
        scrollTrigger: { trigger: w.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } });
    gsap.fromTo(w,
      { xPercent: 4, scale: 0.86, opacity: 0.25 },
      { xPercent: -4, scale: 1, opacity: 1, ease: "none",
        scrollTrigger: { trigger: w.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } });
  });

  /* masked heading reveals — the video's wipe transitions */
  gsap.utils.toArray(".section-head h2, .cta-inner h2").forEach((h) => {
    gsap.set(h, { clipPath: "inset(0 100% 0 0)" });
    ScrollTrigger.create({
      trigger: h, start: "top 88%", once: true,
      onEnter: () => gsap.to(h, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.inOut" }),
    });
  });
}

/* ------------------------------------------------ wash — pinned color flood */
const washLines = document.querySelectorAll(".wash-title .line");
if (washLines.length) {
  if (reduceMotion) {
    gsap.set(".wash-flood", { opacity: 0.7 });
    gsap.set(".wash-gridlines", { opacity: 0.3 });
  } else {
    const washWords = [];
    washLines.forEach((l) => washWords.push(...splitWords(l)));
    if (isDesktop) {
      gsap.timeline({ scrollTrigger: { trigger: ".wash", start: "top top", end: "+=110%", pin: true, scrub: 0.6 } })
        .fromTo(".wash-flood", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.5, ease: "none" }, 0)
        .fromTo(".wash-gridlines", { opacity: 0 }, { opacity: 0.45, duration: 0.4, ease: "none" }, 0.1)
        .fromTo(washWords,
          { yPercent: 120, rotate: 3, transformOrigin: "0% 100%" },
          { yPercent: 0, rotate: 0, duration: 0.45, stagger: 0.05 }, 0.15)
        .fromTo(".wash-sub", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.55)
        .fromTo(".wash-spec", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.65);
    } else {
      gsap.fromTo(".wash-flood", { opacity: 0 }, { opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".wash", start: "top bottom", end: "top 25%", scrub: true } });
      gsap.fromTo(".wash-gridlines", { opacity: 0 }, { opacity: 0.35, ease: "none",
        scrollTrigger: { trigger: ".wash", start: "top bottom", end: "top 25%", scrub: true } });
      gsap.fromTo(washWords, { yPercent: 120 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: "power4.out",
        scrollTrigger: { trigger: ".wash", start: "top 70%", once: true } });
      gsap.fromTo(".wash-sub, .wash-spec", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".wash", start: "top 60%", once: true } });
    }
  }
}

/* showreel — pinned horizontal scroll on desktop, native swipe on mobile */
const reelFill = document.getElementById("reelFill");
const reelViewport = reelTrack.parentElement;
const reelDist = () => Math.max(0, reelTrack.scrollWidth - reelViewport.clientWidth);

/* centered shot gets the dashed focus ring; siblings dim — like the video's filmstrip */
const shots = gsap.utils.toArray(".reel-shot");
function updateReelFocus() {
  const cx = window.innerWidth / 2;
  let best = null, bd = 1e9;
  shots.forEach((s) => {
    const r = s.getBoundingClientRect();
    const d = Math.abs(r.left + r.width / 2 - cx);
    s.style.opacity = (1 - Math.min(d / (window.innerWidth * 0.7), 1) * 0.4).toFixed(3);
    if (d < bd) { bd = d; best = s; }
  });
  shots.forEach((s) => s.classList.toggle("is-focus", s === best));
}
if (!reduceMotion) updateReelFocus();

if (!reduceMotion && isDesktop) {
  const reelTween = gsap.to(reelTrack, {
    x: () => -reelDist(), ease: "none",
    scrollTrigger: {
      trigger: ".showreel", start: "top top",
      end: () => "+=" + reelDist(), pin: true, scrub: 0.5,
      invalidateOnRefresh: true,
      onUpdate: (self) => { reelFill.style.width = (self.progress * 100) + "%"; updateReelFocus(); },
    },
  });
  /* shots unclip as they slide in; image drifts inside the frame */
  gsap.utils.toArray(".reel-shot").forEach((shot) => {
    gsap.fromTo(shot,
      { clipPath: "inset(0 9% 0 9% round 24px)" },
      { clipPath: "inset(0 0% 0 0% round 24px)", ease: "none",
        scrollTrigger: { trigger: shot, containerAnimation: reelTween, start: "left 95%", end: "left 55%", scrub: 0.6 } });
    gsap.fromTo(shot.querySelector("img"),
      { xPercent: -6, scale: 1.13 },
      { xPercent: 6, scale: 1.13, ease: "none",
        scrollTrigger: { trigger: shot, containerAnimation: reelTween, start: "left right", end: "right left", scrub: true } });
  });
} else {
  reelViewport.addEventListener("scroll", () => {
    const d = reelDist();
    reelFill.style.width = (d ? (reelViewport.scrollLeft / d) * 100 : 0) + "%";
    if (!reduceMotion) updateReelFocus();
  }, { passive: true });
}

/* right-edge page scroll progress */
const progFill = document.getElementById("scrollProg");
if (progFill) {
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => { progFill.style.height = (self.progress * 100) + "%"; },
  });
}

/* counters */
document.querySelectorAll("[data-count]").forEach((el) => {
  const end = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = end + suffix; return; }
  const obj = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: "top 92%", once: true,
    onEnter: () => gsap.to(obj, {
      v: end, duration: 1.6, ease: "power2.out",
      onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
    }),
  });
});

/* nav scrolled */
ScrollTrigger.create({
  start: 40, end: "max",
  onUpdate: () => {},
  onToggle: (self) => document.getElementById("nav").classList.toggle("scrolled", self.isActive),
});
document.getElementById("navBurger").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  nav.classList.toggle("open");
  document.getElementById("navBurger").setAttribute("aria-expanded", nav.classList.contains("open"));
});

/* ------------------------------------------------ card tilt + glare */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".sys-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      gsap.to(card, { rotationY: (px - 0.5) * 10, rotationX: (0.5 - py) * 8, transformPerspective: 900, duration: 0.5, ease: "power2.out" });
      card.style.setProperty("--gx", px * 100 + "%");
      card.style.setProperty("--gy", py * 100 + "%");
    });
    card.addEventListener("pointerleave", () => {
      gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
    });
  });

  /* magnetic buttons */
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - r.left - r.width / 2) * 0.22,
        y: (e.clientY - r.top - r.height / 2) * 0.32,
        duration: 0.4, ease: "power2.out",
      });
    });
    btn.addEventListener("pointerleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    });
  });

  /* custom cursor */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { x: pos.x, y: pos.y };
  window.addEventListener("pointermove", (e) => {
    pos.x = e.clientX; pos.y = e.clientY;
    document.body.classList.add("cursor-on");
  });
  gsap.ticker.add(() => {
    ringPos.x += (pos.x - ringPos.x) * 0.16;
    ringPos.y += (pos.y - ringPos.y) * 0.16;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%,-50%)`;
  });
  document.querySelectorAll("a, button, .sys-card, summary").forEach((el) => {
    el.addEventListener("pointerenter", () => document.body.classList.add("cursor-hover"));
    el.addEventListener("pointerleave", () => document.body.classList.remove("cursor-hover"));
  });
}
