import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

/**
 * This module is a faithful, behavior-preserving port of the original
 * site's inline <script> IIFE. The original used global `THREE`, `gsap`,
 * `ScrollTrigger`, and `Lenis` objects loaded via CDN <script> tags; here
 * they're proper ES module imports instead, but every other line of logic,
 * every constant, every comment, and every animation value is unchanged.
 *
 * initSiteAnimations() runs once on mount (called from App.jsx's useEffect)
 * and returns a cleanup function that tears down all GSAP/ScrollTrigger
 * instances, Three.js renderers, and event listeners — required in React
 * since (unlike a static HTML page) this effect can re-run on hot reload
 * or unmount, and leftover ScrollTriggers/rAF loops would leak and stack.
 */
export function initSiteAnimations() {
    'use strict';

    const cleanupFns = [];
    const rafIds = [];
    const eventListeners = [];

    function addCleanup(fn) { cleanupFns.push(fn); }
    function trackRaf(id) { rafIds.push(id); return id; }
    function addWindowListener(type, fn) {
        window.addEventListener(type, fn);
        eventListeners.push({ type, fn });
    }

    /* ─── Utilities ─── */
    function rp(st, a, b) { return Math.max(0, Math.min(1, (st - a) / (b - a))); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function easeInOutCubic(t) { return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }

    function splitChars(text, container) {
        if (!container) return [];
        container.innerHTML = '';
        Array.from(text).forEach(ch => {
            const s = document.createElement('span');
            s.className = 'char';
            s.textContent = ch === ' ' ? '\u00A0' : ch;
            container.appendChild(s);
        });
        return container.querySelectorAll('.char');
    }

    /* ─── 0. LENIS smooth scroll ─── */
    gsap.registerPlugin(ScrollTrigger);

    let lenis;
    try {
        lenis = new Lenis({ duration: 1.4, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        const lenisRaf = time => lenis.raf(time * 1000);
        gsap.ticker.add(lenisRaf);
        gsap.ticker.lagSmoothing(0);
        lenis.on('scroll', () => ScrollTrigger.update());
        addCleanup(() => {
            gsap.ticker.remove(lenisRaf);
            lenis.destroy();
        });
    } catch (e) { console.warn('Lenis init failed.', e); }

    /* ─── 1. CURSOR ─── */
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    if (cursor && cursorRing && window.innerWidth > 768) {
        let mx = 0, my = 0, rx = 0, ry = 0, shown = false;
        let cursorRafActive = true;
        const onMouseMove = e => {
            mx = e.clientX; my = e.clientY;
            cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
            if (!shown) { rx = mx; ry = my; cursor.style.opacity = '1'; cursorRing.style.opacity = '1'; shown = true; }
        };
        document.addEventListener('mousemove', onMouseMove);
        addCleanup(() => document.removeEventListener('mousemove', onMouseMove));

        (function animRing() {
            rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
            cursorRing.style.left = rx + 'px'; cursorRing.style.top = ry + 'px';
            if (cursorRafActive) trackRaf(requestAnimationFrame(animRing));
        })();
        addCleanup(() => { cursorRafActive = false; });
    }

    /* ─── 2. FLOATING BOOK BUTTON ─── */
    const floatBtn = document.getElementById('floating-book');
    gsap.set(floatBtn, { y: 100, opacity: 0 });
    const floatBtnTrigger = ScrollTrigger.create({
        start: '20%',
        onEnter: () => { floatBtn.classList.add('visible'); gsap.to(floatBtn, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' }); },
        onLeaveBack: () => { floatBtn.classList.remove('visible'); gsap.to(floatBtn, { y: 80, opacity: 0, duration: .4, ease: 'power2.in' }); },
    });

    /* ─── 2b. HEADER NAV ─── */
    const mainNav = document.getElementById('hh-main-nav');
    if (mainNav) {
        ScrollTrigger.create({
            start: 80,
            onEnter:     () => mainNav.classList.add('scrolled'),
            onLeaveBack: () => mainNav.classList.remove('scrolled'),
        });

        // Smooth anchor scroll via Lenis
        mainNav.querySelectorAll('a[href^="#"]').forEach(link => {
            const onAnchorClick = e => {
                const id = link.getAttribute('href');
                const target = document.querySelector(id);
                if (target && lenis) {
                    e.preventDefault();
                    lenis.scrollTo(target, { offset: -80, duration: 1.4 });
                }
            };
            link.addEventListener('click', onAnchorClick);
            addCleanup(() => link.removeEventListener('click', onAnchorClick));
        });

        // Magnetic hover on the Book Now button
        const hhBookBtn = document.getElementById('hh-book-btn');
        if (hhBookBtn) {
            const onMagMove = function(e) {
                const r = this.getBoundingClientRect();
                const dx = e.clientX - (r.left + r.width  / 2);
                const dy = e.clientY - (r.top  + r.height / 2);
                gsap.to(this, { x: dx * .28, y: dy * .28, duration: .35, ease: 'power2.out' });
            };
            const onMagLeave = function() {
                gsap.to(this, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1, 0.5)' });
            };
            hhBookBtn.addEventListener('mousemove', onMagMove);
            hhBookBtn.addEventListener('mouseleave', onMagLeave);
            addCleanup(() => {
                hhBookBtn.removeEventListener('mousemove', onMagMove);
                hhBookBtn.removeEventListener('mouseleave', onMagLeave);
            });
        }
    }

    /* ─── 3. HERO ─── */
    const line1Chars = splitChars('HAMPTONS', document.getElementById('hero-line-1'));
    const line2Chars = splitChars('Hair Co.', document.getElementById('hero-line-2'));

    gsap.set('.hero-eyebrow', { opacity: 0, y: 24 });
    gsap.set('.hero-sub', { opacity: 0, y: 20 });
    gsap.set('.hero-cta-wrap', { opacity: 0, y: 20 });
    gsap.set('.scroll-hint', { opacity: 0 });

    const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    heroTl
        .to(line1Chars, { y: '0%', duration: 1.1, stagger: 0.045 }, 0.1)
        .to(line2Chars, { y: '0%', duration: 1.0, stagger: 0.04 }, 0.35)
        .to('.hero-eyebrow', { opacity: 1, y: 0, duration: .9 }, 0.5)
        .to('.hero-sub', { opacity: 1, y: 0, duration: .8 }, 0.75)
        .to('.hero-cta-wrap', { opacity: 1, y: 0, duration: .8 }, 0.9)
        .to('.scroll-hint', { opacity: 1, duration: .6 }, 1.2);

    gsap.to('#hero .hero-title', { scale: 0.65, opacity: 0, scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.4 } });
    gsap.to('.hero-img-layer', { scale: 1.12, opacity: 0.14, scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 2 } });
    gsap.to('.hero-bg', { scale: 1.08, scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.8 } });

    /* ─── 4. FLOATING SVG TOOLS (hero/about ambient) ─── */
    const toolDefs = [
        { id: 'tool-scissors-1', yEnd: -380, rotate: 80, xShift: 40 },
        { id: 'tool-scissors-2', yEnd: -260, rotate: -65, xShift: -30 },
        { id: 'tool-comb-1',     yEnd: -320, rotate: 45, xShift: 25 },
        { id: 'tool-comb-2',     yEnd: -200, rotate: -40, xShift: -20 },
    ];
    toolDefs.forEach(def => {
        const el = document.getElementById(def.id);
        if (!el) return;
        gsap.to(el, { y: def.yEnd, x: def.xShift, rotation: def.rotate, ease: 'none', scrollTrigger: { start: 'top top', end: 'bottom bottom', scrub: 2.5 } });
    });

    const DESKTOP = window.innerWidth > 1024;

    /* ═══════════════════════════════════════════════════
       GENERIC "FLYOVER" TOOL ENGINE
       ═══════════════════════════════════════════════════
       Each flyover tool gets its own canvas + Three.js scene. Its model's
       position/rotation are driven directly by the scroll progress of a
       dedicated ScrollTrigger: lerp from entryPoint to exitPoint across
       the trigger's start/end window.
    ═══════════════════════════════════════════════════ */
    const flyoverInstances = [];

    function createFlyoverTool(opts) {
        const canvas = document.getElementById(opts.canvasId);
        if (!canvas || !DESKTOP) return null;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(devicePixelRatio, window.innerWidth <= 768 ? 1 : 2));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
        camera.position.set(0, 0, 5.5);
        camera.lookAt(0, 0, 0);

        scene.add(new THREE.AmbientLight(0xffffff, 1.4));
        const key = new THREE.DirectionalLight(0xfff5e0, 2.6); key.position.set(3, 5, 5); scene.add(key);
        const rim = new THREE.DirectionalLight(0xC8A86B, 2.2); rim.position.set(-4, 1, -3); scene.add(rim);
        const fill = new THREE.DirectionalLight(0xffffff, 0.7); fill.position.set(0, -3, 4); scene.add(fill);

        let model = null;
        let modelLoaded = false;
        let lastAppliedOpacity = -1;
        let modelBoundRadius = 0;
        let destroyed = false;

        function visibleHalfExtentsAtZ(zPlane) {
            const distance = camera.position.z - zPlane;
            const vFOV = camera.fov * Math.PI / 180;
            const halfHeight = Math.tan(vFOV / 2) * distance;
            const halfWidth = halfHeight * camera.aspect;
            return { halfWidth, halfHeight };
        }

        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        loader.load(opts.url, gltf => {
            if (destroyed) return;
            const root = gltf.scene;
            const box = new THREE.Box3().setFromObject(root);
            const ctr = box.getCenter(new THREE.Vector3());
            const sz = box.getSize(new THREE.Vector3());
            root.position.sub(ctr);

            const maxDim = Math.max(sz.x, sz.y, sz.z, 0.0001);
            root.scale.setScalar(opts.targetUnit / maxDim);

            const diag = Math.sqrt(sz.x * sz.x + sz.y * sz.y + sz.z * sz.z);
            modelBoundRadius = (diag / 2) * (opts.targetUnit / maxDim);

            root.traverse(c => {
                if (!c.isMesh) return;
                c.frustumCulled = false;
                if (c.material) {
                    if (c.material.roughness !== undefined) c.material.roughness = Math.min(c.material.roughness, 0.6);
                    if (c.material.metalness !== undefined) c.material.metalness = Math.max(c.material.metalness, 0.45);
                    c.material.transparent = true;
                    c.material.opacity = 0;
                    c.material.depthWrite = true;
                }
            });

            model = root;
            scene.add(model);
            modelLoaded = true;
            computePath();
            applyFrame(true);
            ScrollTrigger.refresh();
        }, undefined, err => {
            console.warn('Flyover GLB failed to load:', opts.url, err);
            canvas.style.display = 'none';
        });

        let path = null;
        function computePath() {
            const rect = canvas.getBoundingClientRect();
            const aspect = Math.max(rect.width, 1) / Math.max(rect.height, 1);
            camera.aspect = aspect;
            camera.updateProjectionMatrix();

            const nearPlane = visibleHalfExtentsAtZ(opts.path.zNear);
            const farPlane = visibleHalfExtentsAtZ(opts.path.zFar);

            const margin = opts.path.edgeMargin || 1.18;

            const startX = opts.path.startSide === 'right' ? nearPlane.halfWidth * margin : -nearPlane.halfWidth * margin;
            const endX = opts.path.startSide === 'right' ? -farPlane.halfWidth * margin : farPlane.halfWidth * margin;

            const safeNearY = Math.max(nearPlane.halfHeight - modelBoundRadius, nearPlane.halfHeight * 0.12);
            const safeFarY = Math.max(farPlane.halfHeight - modelBoundRadius, farPlane.halfHeight * 0.12);

            const reqStartY = nearPlane.halfHeight * (opts.path.startYFrac || 0);
            const reqEndY = farPlane.halfHeight * (opts.path.endYFrac || 0);

            path = {
                start: {
                    x: startX,
                    y: Math.max(-safeNearY, Math.min(safeNearY, reqStartY)),
                    z: opts.path.zNear,
                    rx: opts.path.start.rx || 0,
                    ry: opts.path.start.ry || 0,
                    rz: opts.path.start.rz || 0,
                },
                end: {
                    x: endX,
                    y: Math.max(-safeFarY, Math.min(safeFarY, reqEndY)),
                    z: opts.path.zFar,
                    rx: opts.path.end.rx || 0,
                    ry: opts.path.end.ry || 0,
                    rz: opts.path.end.rz || 0,
                },
            };
        }

        function resize() {
            const rect = canvas.getBoundingClientRect();
            const w = Math.max(rect.width, 1);
            const h = Math.max(rect.height, 1);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            computePath();
        }
        resize();
        addWindowListener('resize', resize);

        let isVisible = true;
        const visibilityObserver = new IntersectionObserver(entries => {
            isVisible = entries[0].isIntersecting;
        }, { rootMargin: '200px 0px 200px 0px' });
        visibilityObserver.observe(canvas);

        const instance = { canvas, renderer, scene, camera, opts, getModel: () => model, progress: 0 };

        const st = ScrollTrigger.create({
            trigger: opts.triggerSelector,
            start: opts.start || 'top bottom',
            end: opts.end || 'bottom top',
            scrub: opts.scrub !== undefined ? opts.scrub : 1.2,
            onUpdate: self => { instance.progress = self.progress; },
        });
        instance.scrollTriggerInstance = st;

        function applyFrame(force) {
            if (!modelLoaded || !model || !path) return;

            const p = easeInOutCubic(instance.progress);

            model.position.x = lerp(path.start.x, path.end.x, p);
            model.position.y = lerp(path.start.y, path.end.y, p);
            model.position.z = lerp(path.start.z, path.end.z, p);

            model.rotation.x = lerp(path.start.rx, path.end.rx, p);
            model.rotation.y = lerp(path.start.ry, path.end.ry, p);
            model.rotation.z = lerp(path.start.rz, path.end.rz, p);

            const fadeIn = rp(instance.progress, 0, 0.14);
            const fadeOut = 1 - rp(instance.progress, 0.86, 1.0);
            const opacity = Math.min(fadeIn, fadeOut);

            if (force || Math.abs(opacity - lastAppliedOpacity) > 0.01) {
                model.traverse(c => {
                    if (c.isMesh && c.material) c.material.opacity = opacity;
                });
                lastAppliedOpacity = opacity;
            }
        }

        const clock = new THREE.Clock();
        function tick() {
            if (destroyed) return;
            trackRaf(requestAnimationFrame(tick));
            if (document.hidden || !isVisible) { return; }
            if (!modelLoaded || !model || !path) { renderer.render(scene, camera); return; }

            const et = clock.getElapsedTime();
            applyFrame(false);
            model.rotation.x += Math.sin(et * 0.6) * (opts.idleTilt || 0.04);

            renderer.render(scene, camera);
        }
        tick();

        addCleanup(() => {
            destroyed = true;
            window.removeEventListener('resize', resize);
            visibilityObserver.disconnect();
            st.kill();
            renderer.dispose();
        });

        flyoverInstances.push(instance);
        return instance;
    }

    /* ═══════════════════════════════════════════════════
       SCISSORS JOURNEY
       Uses GSAP pin (same as chair) so it works with Lenis.
       end:'bottom bottom' = 180vh active window (280-100).
       Phase 1 (0-0.38): flyover right → left
       Phase 2 (0.38-0.54): return left → centre, zoom in
       Phase 3 (0.54-0.76): full-screen showcase hold
       Phase 4 (0.76-1.0): exit left
    ═══════════════════════════════════════════════════ */
    function initScissorsJourney() {
        const canvas = document.getElementById('scissors-journey-canvas');
        if (!canvas) return;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(devicePixelRatio, window.innerWidth <= 768 ? 1 : 2));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
        camera.position.set(0, 0, 5.5);
        camera.lookAt(0, 0, 0);

        scene.add(new THREE.AmbientLight(0xffffff, 1.8));
        const key = new THREE.DirectionalLight(0xfff5e0, 3.2); key.position.set(3, 5, 5); scene.add(key);
        const rim = new THREE.DirectionalLight(0xC8A86B, 2.6); rim.position.set(-4, 1, -3); scene.add(rim);
        const fill = new THREE.DirectionalLight(0xffffff, 1.2); fill.position.set(0, -3, 4); scene.add(fill);

        // model = the Group that moves; root = actual GLB inside it
        let model = null, destroyed = false, progress = 0, lastOpacity = -1;

        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        loader.load('/models/bird_scissors.glb', gltf => {
            if (destroyed) return;
            const root = gltf.scene;
            const box = new THREE.Box3().setFromObject(root);
            const ctr = box.getCenter(new THREE.Vector3());
            const sz  = box.getSize(new THREE.Vector3());
            root.position.sub(ctr);

            const bs = 0.8 / Math.max(sz.x, sz.y, sz.z);
            root.scale.setScalar(bs);
            root.traverse(c => {
                if (!c.isMesh) return;
                c.frustumCulled = false;
                if (c.material) {
                    c.material.roughness   = Math.min(c.material.roughness   !== undefined ? c.material.roughness   : 0.5, 0.4);
                    c.material.metalness   = Math.max(c.material.metalness   !== undefined ? c.material.metalness   : 0.0, 0.7);
                    c.material.transparent = true;
                    c.material.opacity     = 0;
                }
            });

            // Wrap in group so we can apply base orientation fix
            // without interfering with per-frame animation rotations
            const group = new THREE.Group();
            group.userData.bs = bs;
            // Rotate so scissors stand upright (handles down, blades up)
            root.rotation.x = Math.PI / 2;
            group.add(root);
            scene.add(group);
            model = group;
            ScrollTrigger.refresh();
        });

        function resize() {
            const w = window.innerWidth, h = window.innerHeight;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }
        resize();
        addWindowListener('resize', resize);

        // GSAP pin — same pattern as chair section.
        // end:'bottom bottom' maps progress 0→1 over exactly 180vh (280-100).
        const sjST = ScrollTrigger.create({
            trigger: '#scissors-journey',
            start: 'top top',
            end: 'bottom bottom',
            pin: '#scissors-journey-pin',
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 1.4,
            onUpdate: self => { progress = self.progress; },
        });

        // Labels: positions as % of 280vh section mapping to 180vh active window
        // phase1 end ~24%, phase3 start ~35%, phase3 end ~49%
        gsap.fromTo('#sj-label-fly', { opacity: 0, y: 16 }, { opacity: 1, y: 0,
            scrollTrigger: { trigger: '#scissors-journey', start: 'top top', end: '5% top', scrub: 0.8 } });
        gsap.to('#sj-label-fly', { opacity: 0, y: -16,
            scrollTrigger: { trigger: '#scissors-journey', start: '20% top', end: '27% top', scrub: 0.8 } });

        gsap.fromTo('#sj-label-show', { opacity: 0, y: 16 }, { opacity: 1, y: 0,
            scrollTrigger: { trigger: '#scissors-journey', start: '36% top', end: '42% top', scrub: 0.8 } });
        gsap.to('#sj-label-show', { opacity: 0, y: -16,
            scrollTrigger: { trigger: '#scissors-journey', start: '49% top', end: '57% top', scrub: 0.8 } });

        // isVisible = true so rendering starts immediately (IO only stops it when far off-screen)
        let isVisible = true;
        const io = new IntersectionObserver(entries => { isVisible = entries[0].isIntersecting; },
            { rootMargin: '400px 0px 400px 0px' });
        io.observe(canvas);

        const clock = new THREE.Clock();

        function tick() {
            if (destroyed) return;
            trackRaf(requestAnimationFrame(tick));
            if (document.hidden || !isVisible || !model) { renderer.render(scene, camera); return; }

            const p  = progress;
            const et = clock.getElapsedTime();
            const bs = model.userData.bs || 1;
            let x, z, ry, rz, opacity, scaleMult;

            if (p < 0.38) {
                const t  = easeInOutCubic(p / 0.38);
                x = lerp(8.0, -8.0, t); z = lerp(0.4, -0.4, t);
                ry = lerp(-3.2, 0.4, t); rz = lerp(-0.5, 0.5, t);
                scaleMult = 1;
                opacity   = Math.min(1, p / 0.04);
            } else if (p < 0.54) {
                const t  = easeInOutCubic((p - 0.38) / 0.16);
                x = lerp(-8.0, 0, t); z = lerp(-0.4, 0.5, t);
                ry = lerp(0.4, -0.2, t); rz = lerp(0.5, 0, t);
                scaleMult = 1;
                opacity   = 1;
            } else if (p < 0.76) {
                const t  = (p - 0.54) / 0.22;
                x = 0; z = 0.5;
                ry = lerp(-0.2, 0.25, t); rz = 0;
                scaleMult = 1;
                opacity   = 1;
            } else {
                const t  = easeInOutCubic((p - 0.76) / 0.24);
                x = lerp(0, -8.0, t); z = lerp(0.5, -0.4, t);
                ry = lerp(0.25, 3.6, t); rz = lerp(0, 0.5, t);
                scaleMult = 1;
                opacity   = Math.max(0, 1 - t / 0.4);
            }

            model.scale.setScalar(bs * scaleMult);
            model.position.set(x, 0, z);
            model.rotation.y = ry + Math.sin(et * 0.4) * 0.008;
            model.rotation.z = rz;

            const op = Math.max(0, Math.min(1, opacity));
            if (Math.abs(op - lastOpacity) > 0.008) {
                model.traverse(c => { if (c.isMesh && c.material) c.material.opacity = op; });
                lastOpacity = op;
            }
            renderer.render(scene, camera);
        }
        tick();

        addCleanup(() => {
            destroyed = true;
            sjST.kill();
            io.disconnect();
            renderer.dispose();
        });
    }

    /* ═══════════════════════════════════════════════════
       TOOLS SHOWCASE — razor then trimmer, same scene.
       GSAP pin, end:'bottom bottom' = 150vh window (250-100).
       Both sweep diagonally top-right → bottom-left.
    ═══════════════════════════════════════════════════ */
    function initToolsShowcase() {
        const canvas = document.getElementById('tools-showcase-canvas');
        if (!canvas) return;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(devicePixelRatio, window.innerWidth <= 768 ? 1 : 2));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
        camera.position.set(0, 0, 5.5);
        camera.lookAt(0, 0, 0);

        scene.add(new THREE.AmbientLight(0xffffff, 1.4));
        const key = new THREE.DirectionalLight(0xfff5e0, 2.8); key.position.set(3, 5, 5); scene.add(key);
        const rim = new THREE.DirectionalLight(0xC8A86B, 2.2); rim.position.set(-4, 1, -3); scene.add(rim);
        const fill = new THREE.DirectionalLight(0xffffff, 0.8); fill.position.set(0, -3, 4); scene.add(fill);

        let razorModel = null, trimmerModel = null, destroyed = false, progress = 0;
        let lastRazorOp = -1, lastTrimmerOp = -1;

        function loadTool(url, targetUnit, cb) {
            const l = new GLTFLoader();
            l.setMeshoptDecoder(MeshoptDecoder);
            l.load(url, gltf => {
                if (destroyed) return;
                const root = gltf.scene;
                const box = new THREE.Box3().setFromObject(root);
                root.position.sub(box.getCenter(new THREE.Vector3()));
                const sz = box.getSize(new THREE.Vector3());
                root.scale.setScalar(targetUnit / Math.max(sz.x, sz.y, sz.z));
                root.traverse(c => {
                    if (!c.isMesh) return;
                    c.frustumCulled = false;
                    if (c.material) {
                        c.material.roughness   = Math.min(c.material.roughness   !== undefined ? c.material.roughness   : 0.5, 0.55);
                        c.material.metalness   = Math.max(c.material.metalness   !== undefined ? c.material.metalness   : 0.0, 0.5);
                        c.material.transparent = true;
                        c.material.opacity     = 0;
                    }
                });
                scene.add(root);
                cb(root);
                ScrollTrigger.refresh();
            });
        }

        loadTool('/models/barber_razor.glb', 3.8, root => { razorModel = root; });
        loadTool('/models/trimmer.glb',      3.8, root => { trimmerModel = root; });

        function resize() {
            const w = window.innerWidth, h = window.innerHeight;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        }
        resize();
        addWindowListener('resize', resize);

        // GSAP pin — end:'bottom bottom' = 150vh active window (250-100)
        const tsST = ScrollTrigger.create({
            trigger: '#tools-showcase',
            start: 'top top',
            end: 'bottom bottom',
            pin: '#tools-showcase-pin',
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 1.2,
            onUpdate: self => { progress = self.progress; },
        });

        // Labels: % of 250vh section, active window = 150vh
        // razor p=0-0.50 → 0-75vh → 0-30% of section
        // trimmer p=0.50-1.0 → 75-150vh → 30-60% of section
        gsap.fromTo('#tools-label-razor', { opacity: 0, y: 14 }, { opacity: 1, y: 0,
            scrollTrigger: { trigger: '#tools-showcase', start: 'top top', end: '6% top', scrub: 0.7 } });
        gsap.to('#tools-label-razor', { opacity: 0, y: -14,
            scrollTrigger: { trigger: '#tools-showcase', start: '24% top', end: '30% top', scrub: 0.7 } });

        gsap.fromTo('#tools-label-trimmer', { opacity: 0, y: 14 }, { opacity: 1, y: 0,
            scrollTrigger: { trigger: '#tools-showcase', start: '31% top', end: '37% top', scrub: 0.7 } });
        gsap.to('#tools-label-trimmer', { opacity: 0, y: -14,
            scrollTrigger: { trigger: '#tools-showcase', start: '55% top', end: '60% top', scrub: 0.7 } });

        // isVisible = true so rendering starts immediately
        let isVisible = true;
        const io = new IntersectionObserver(entries => { isVisible = entries[0].isIntersecting; },
            { rootMargin: '400px 0px 400px 0px' });
        io.observe(canvas);

        const clock = new THREE.Clock();

        function tick() {
            if (destroyed) return;
            trackRaf(requestAnimationFrame(tick));
            if (document.hidden || !isVisible) { renderer.render(scene, camera); return; }

            const p  = progress;
            const et = clock.getElapsedTime();

            // RAZOR: diagonal top-right → bottom-left (p 0 → 0.50)
            if (razorModel) {
                const rt = easeInOutCubic(Math.max(0, Math.min(1, p / 0.50)));
                razorModel.position.set(lerp(7.0, -7.0, rt), lerp(3.0, -3.0, rt), 0);
                razorModel.rotation.x = lerp(0.5, -0.3, rt) + Math.sin(et * 0.5) * 0.018;
                razorModel.rotation.y = lerp(-2.8, 0.5, rt);
                razorModel.rotation.z = lerp(-0.5, 0.4, rt);
                const rop = Math.max(0, Math.min(1, Math.min(rp(p, 0, 0.07), 1 - rp(p, 0.43, 0.50))));
                if (Math.abs(rop - lastRazorOp) > 0.008) {
                    razorModel.traverse(c => { if (c.isMesh && c.material) c.material.opacity = rop; });
                    lastRazorOp = rop;
                }
            }

            // TRIMMER: diagonal top-left → bottom-right (p 0.50 → 1.0)
            if (trimmerModel) {
                const tt = easeInOutCubic(Math.max(0, Math.min(1, (p - 0.50) / 0.50)));
                trimmerModel.position.set(lerp(-7.0, 7.0, tt), lerp(3.0, -3.0, tt), 0);
                trimmerModel.rotation.x = lerp(-0.4, 0.3, tt) + Math.sin(et * 0.45) * 0.018;
                trimmerModel.rotation.y = lerp(-3.0, -0.6, tt);
                trimmerModel.rotation.z = lerp(-0.5, 0.4, tt);
                const top = Math.max(0, Math.min(1, Math.min(rp(p, 0.50, 0.57), 1 - rp(p, 0.93, 1.0))));
                if (Math.abs(top - lastTrimmerOp) > 0.008) {
                    trimmerModel.traverse(c => { if (c.isMesh && c.material) c.material.opacity = top; });
                    lastTrimmerOp = top;
                }
            }

            renderer.render(scene, camera);
        }
        tick();

        addCleanup(() => {
            destroyed = true;
            tsST.kill();
            io.disconnect();
            renderer.dispose();
        });
    }

    function initFlyoverTools() {
        initScissorsJourney();
        initToolsShowcase();
    }

    /* ═══════════════════════════════════════════════════
       CHAIR SCROLL — clean, chair only
    ═══════════════════════════════════════════════════ */
    let chairObj = null;
    const chairCanvas = document.getElementById('chair-canvas');
    const entryVeil = document.getElementById('chair-entry-veil');
    const exitVeil = document.getElementById('chair-exit-veil');
    let chairDestroyed = false;

    if (chairCanvas) {
        const isMobile = window.innerWidth <= 768;
        const renderer3d = new THREE.WebGLRenderer({ canvas: chairCanvas, antialias: !isMobile, alpha: true, powerPreference: 'high-performance' });
        renderer3d.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1 : 2));
        renderer3d.setClearColor(0x000000, 0);
        renderer3d.setSize(window.innerWidth, window.innerHeight);

        const scene3d = new THREE.Scene();
        const camera3d = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
        const CAM = { x: 0, y: 0.5, z: 4.5, lx: 0, ly: 0, lz: 0 };
        camera3d.position.set(CAM.x, CAM.y, CAM.z);

        scene3d.add(new THREE.AmbientLight(0xffffff, 1.2));
        const keyL = new THREE.DirectionalLight(0xfff5e0, 2.8); keyL.position.set(4, 7, 5); scene3d.add(keyL);
        const rimL = new THREE.DirectionalLight(0xC8A86B, 2.0); rimL.position.set(-5, 3, -4); scene3d.add(rimL);

        const floorM = new THREE.Mesh(
            new THREE.PlaneGeometry(60, 60),
            new THREE.MeshStandardMaterial({ color: 0x060504, roughness: 0.15, metalness: 0.85 })
        );
        floorM.rotation.x = -Math.PI / 2; floorM.position.y = -1.6; scene3d.add(floorM);

        const PC = isMobile ? 200 : 500;
        const pGeo = new THREE.BufferGeometry();
        const pPos = new Float32Array(PC * 3);
        for (let i = 0; i < PC; i++) { pPos[i*3]=(Math.random()-.5)*18; pPos[i*3+1]=(Math.random()-.5)*14; pPos[i*3+2]=(Math.random()-.5)*18; }
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
        scene3d.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
            color: 0xC8A86B, size: .035, transparent: true, opacity: .3,
            sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false
        })));

        const CHAIR_SCALE = 2.0;
        const CHAIR_ENTRY = { pos: [-3.4, 0.1, -1.6], rotY: -1.5 };
        const loader3d = new GLTFLoader();
        loader3d.setMeshoptDecoder(MeshoptDecoder);
        loader3d.load(
            '/models/barber-chair.glb',
            (gltf) => {
                if (chairDestroyed) return;
                chairObj = gltf.scene;
                const box = new THREE.Box3().setFromObject(chairObj);
                const ctr = box.getCenter(new THREE.Vector3()); chairObj.position.sub(ctr);
                const sz = box.getSize(new THREE.Vector3());
                chairObj.scale.setScalar(CHAIR_SCALE / Math.max(sz.x, sz.y, sz.z));
                chairObj.position.set(CHAIR_ENTRY.pos[0], CHAIR_ENTRY.pos[1], CHAIR_ENTRY.pos[2]);
                chairObj.rotation.y = CHAIR_ENTRY.rotY;
                chairObj.traverse(c => {
                    if (!c.isMesh) return;
                    c.frustumCulled = false;
                    if (c.material) {
                        c.material.roughness = Math.min(c.material.roughness || .5, .7);
                        c.material.metalness = Math.max(c.material.metalness || 0, .35);
                        c.material.transparent = true;
                        c.material.opacity = 0;
                    }
                });
                scene3d.add(chairObj);
                ScrollTrigger.refresh();
            }
        );

        const K = {
            entry: { pos: [-3.4, 0.1, -1.6], rotY: -1.5,       cam: [0,    0.5, 4.5] },
            s1:    { pos: [0,    -0.2, 0],    rotY: -0.3,        cam: [0,    0.5, 4.5] },
            s2:    { pos: [-2.0, 0,   0],     rotY:  0.55,       cam: [-0.4, 0.5, 5.2] },
            // s3: chair floats to center facing backward, camera zooms in close
            s3:    { pos: [0,    -0.1, 0.6],  rotY: Math.PI,     cam: [0,    0.6, 2.2] },
            // exit: chair drifts slowly off to the right
            exit:  { pos: [5.8, -0.15, -0.4], rotY: Math.PI + 0.25, cam: [0.4, 0.5, 3.8] }
        };

        const cTl1 = gsap.timeline({ paused: true })
            .to('#cs1-eye', { y: 0, opacity: 1, duration: 0.4 }, 0.2)
            .to('#cs1-h',   { y: 0, opacity: 1, duration: 0.6 }, 0.3)
            .to('#cs1-cta', { y: 0, opacity: 1, duration: 0.4 }, 0.6);

        const cTl2 = gsap.timeline({ paused: true })
            .to('#cs2-lbl',   { x: 0, opacity: 1, duration: 0.4 }, 0)
            .to('#cs2-h',     { x: 0, opacity: 1, duration: 0.5 }, 0.1)
            .to('.chair-svc', { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 }, 0.2);

        const cTl3 = gsap.timeline({ paused: true })
            .to('#cs3-eye',  { y: 0, opacity: 1, duration: 0.4 }, 0)
            .to('#cs3-h',    { y: 0, opacity: 1, duration: 0.5 }, 0.1)
            .to('#cs3-body', { y: 0, opacity: 1, duration: 0.4 }, 0.25);

        const scrollProxy = { p: 0 };
        let chairLastOpacity = -1;

        // Phase layout for 420vh section:
        // 0.00–0.08  entry → s1
        // 0.04–0.10  s1 show;  0.20–0.28 s1 hide
        // 0.08–0.28  s1 → s2
        // 0.25–0.33  s2 show;  0.47–0.55 s2 hide
        // 0.28–0.50  hold s2
        // 0.50–0.65  s2 → s3  (camera zooms in, chair faces back)
        // 0.60–0.68  s3 show;  0.80–0.88 s3 hide
        // 0.65–0.82  hold s3
        // 0.82–1.00  s3 → exit (slow right drift, 75.6 vh)
        const chairScrollTrigger = ScrollTrigger.create({
            trigger: '#chair-scroll-journey',
            start: 'top top',
            end: 'bottom bottom',
            pin: '#chair-pin',
            pinSpacing: true,
            anticipatePin: 1,
            onUpdate: self => {
                const raw = self.progress;

                if (entryVeil) gsap.set(entryVeil, { opacity: 1 - rp(raw, 0.0, 0.06) });
                if (exitVeil)  gsap.set(exitVeil,  { opacity: rp(raw, 0.93, 1.0) });

                gsap.to(scrollProxy, {
                    p: raw, duration: 1.0, ease: 'power2.out', overwrite: 'auto',
                    onUpdate: () => {
                        const st = scrollProxy.p;

                        // — scene 1 —
                        const s1Show = rp(st, 0.04, 0.10);
                        const s1Hide = 1 - rp(st, 0.20, 0.28);
                        gsap.set('#chair-s1', { opacity: Math.min(s1Show, s1Hide) });
                        cTl1.progress(rp(st, 0.04, 0.20));

                        // — scene 2 —
                        const s2Show = rp(st, 0.25, 0.33);
                        const s2Hide = 1 - rp(st, 0.47, 0.55);
                        gsap.set('#chair-s2', { opacity: Math.min(s2Show, s2Hide) });
                        cTl2.progress(rp(st, 0.25, 0.48));

                        // — scene 3 —
                        const s3Show = rp(st, 0.60, 0.68);
                        const s3Hide = 1 - rp(st, 0.80, 0.88);
                        gsap.set('#chair-s3', { opacity: Math.min(s3Show, s3Hide) });
                        cTl3.progress(rp(st, 0.60, 0.80));

                        gsap.set('#chair-s1', { pointerEvents: st < 0.20 ? 'all' : 'none' });
                        gsap.set('#chair-s2', { pointerEvents: st > 0.25 && st < 0.47 ? 'all' : 'none' });
                        gsap.set('#chair-s3', { pointerEvents: st > 0.60 && st < 0.80 ? 'all' : 'none' });

                        if (!chairObj) return;

                        let from, to, segP;
                        if (st <= 0.08) {
                            from = K.entry; to = K.s1; segP = easeInOutCubic(rp(st, 0, 0.08));
                        } else if (st <= 0.28) {
                            from = K.s1; to = K.s2; segP = easeInOutCubic(rp(st, 0.08, 0.28));
                        } else if (st <= 0.50) {
                            from = K.s2; to = K.s2; segP = 0;
                        } else if (st <= 0.65) {
                            from = K.s2; to = K.s3; segP = easeInOutCubic(rp(st, 0.50, 0.65));
                        } else if (st <= 0.82) {
                            from = K.s3; to = K.s3; segP = 0;
                        } else {
                            from = K.s3; to = K.exit; segP = easeInOutCubic(rp(st, 0.82, 1.0));
                        }

                        chairObj.position.set(
                            lerp(from.pos[0], to.pos[0], segP),
                            lerp(from.pos[1], to.pos[1], segP),
                            lerp(from.pos[2], to.pos[2], segP)
                        );
                        chairObj.rotation.y = lerp(from.rotY, to.rotY, segP);
                        CAM.x = lerp(from.cam[0], to.cam[0], segP);
                        CAM.y = lerp(from.cam[1], to.cam[1], segP);
                        CAM.z = lerp(from.cam[2], to.cam[2], segP);

                        const chairOpacity = Math.min(rp(st, 0, 0.08), 1 - rp(st, 0.94, 1.0));
                        if (Math.abs(chairOpacity - chairLastOpacity) > 0.01) {
                            chairObj.traverse(c => {
                                if (c.isMesh && c.material) c.material.opacity = chairOpacity;
                            });
                            chairLastOpacity = chairOpacity;
                        }
                    }
                });
            }
        });

        let chairVisible = true;
        const chairVisibilityObserver = new IntersectionObserver(entries => {
            chairVisible = entries[0].isIntersecting;
        }, { rootMargin: '300px 0px 300px 0px' });
        const chairJourneySection = document.getElementById('chair-scroll-journey');
        if (chairJourneySection) chairVisibilityObserver.observe(chairJourneySection);

        const clock = new THREE.Clock();
        function tick3d() {
            if (chairDestroyed) return;
            trackRaf(requestAnimationFrame(tick3d));
            if (document.hidden || !chairVisible) return;
            const et = clock.getElapsedTime();
            camera3d.position.set(
                CAM.x + Math.sin(et * 0.7) * 0.008,
                CAM.y + Math.sin(et * 0.5) * 0.012,
                CAM.z + Math.cos(et * 0.45) * 0.006
            );
            camera3d.lookAt(CAM.lx, CAM.ly, CAM.lz);
            const pa = pGeo.attributes.position;
            for (let i = 0; i < PC; i++) {
                pa.array[i*3+1] += Math.sin(et * 0.28 + i * 0.48) * 0.00025;
                pa.array[i*3]   += Math.cos(et * 0.19 + i * 0.66) * 0.00018;
            }
            pa.needsUpdate = true;
            renderer3d.render(scene3d, camera3d);
        }
        tick3d();

        const chairResize = () => {
            renderer3d.setSize(window.innerWidth, window.innerHeight);
            camera3d.aspect = window.innerWidth / window.innerHeight;
            camera3d.updateProjectionMatrix();
        };
        addWindowListener('resize', chairResize);

        addCleanup(() => {
            chairDestroyed = true;
            chairVisibilityObserver.disconnect();
            chairScrollTrigger.kill();
            renderer3d.dispose();
        });

    }

    /* ═══════════════════════════════════════════════════
       HORIZONTAL GALLERY — rebuilt with robust math
    ═══════════════════════════════════════════════════ */
    const galleryPin = document.getElementById('gallery-pin');
    const galleryTrack = document.getElementById('gallery-track');
    let hScrollGallery = null;

    function buildGalleryScroll() {
        if (!galleryTrack || !galleryPin) return null;
        if (window.innerWidth <= 768) return null;

        if (hScrollGallery) {
            hScrollGallery.scrollTrigger && hScrollGallery.scrollTrigger.kill();
            hScrollGallery.kill();
            hScrollGallery = null;
        }
        gsap.set(galleryTrack, { x: 0, clearProps: 'transform' });
        gsap.set(galleryTrack, { x: 0 });

        void galleryTrack.offsetWidth;

        const trackWidth = galleryTrack.scrollWidth;
        const viewportWidth = window.innerWidth;
        const dist = Math.max(trackWidth - viewportWidth, 0);

        if (dist <= 0) return null;

        hScrollGallery = gsap.to(galleryTrack, {
            x: -dist,
            ease: 'none',
            scrollTrigger: {
                trigger: galleryPin,
                start: 'top top',
                end: '+=' + dist,
                pin: true,
                anticipatePin: 1,
                scrub: 1,
                invalidateOnRefresh: true,
            },
        });

        document.querySelectorAll('.gallery-panel img').forEach((img, i) => {
            gsap.to(img, {
                x: 50 * (i % 2 === 0 ? -1 : 1),
                ease: 'none',
                scrollTrigger: {
                    trigger: galleryPin,
                    start: 'top top',
                    end: '+=' + dist,
                    scrub: 1,
                },
            });
        });

        return hScrollGallery;
    }

    function whenGalleryReady(cb) {
        if (!galleryTrack) return cb();
        const imgs = Array.from(galleryTrack.querySelectorAll('img'));
        let pending = imgs.length;
        let done = false;
        const finish = () => { if (!done) { done = true; clearTimeout(safety); cb(); } };
        const safety = setTimeout(finish, 4000);
        if (!pending) return finish();
        imgs.forEach(img => {
            if (img.complete && img.naturalWidth > 0) { if (!--pending) finish(); }
            else {
                const fn = () => { img.removeEventListener('load', fn); img.removeEventListener('error', fn); if (!--pending) finish(); };
                img.addEventListener('load', fn);
                img.addEventListener('error', fn);
            }
        });
    }

    /* ═══════════════════════════════════════════════════
       INIT ALL OTHER SCROLL TRIGGERS
    ═══════════════════════════════════════════════════ */
    function initAllScrollTriggers() {
        gsap.utils.toArray('.fade-up').forEach(el => {
            gsap.fromTo(el, { opacity: 0, y: 40 }, {
                opacity: 1, y: 0, duration: .9, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
            });
        });

        gsap.from('.exp-image-wrap', { x: -80, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.exp-image-wrap', start: 'top 80%' } });
        gsap.from('.exp-stat-pill', { scale: .75, opacity: 0, duration: 1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.exp-stat-pill', start: 'top 85%' } });
        gsap.from('.exp-pillar', { y: 30, opacity: 0, stagger: .12, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: '.exp-pillars', start: 'top 85%' } });

        gsap.utils.toArray('.section-title').forEach(el => {
            gsap.fromTo(el, { scale: 1.35, opacity: 0, z: 80, filter: 'blur(12px)' }, {
                scale: 1, opacity: 1, z: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' },
            });
        });

        gsap.from('.review-card', { y: 50, opacity: 0, stagger: .1, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: '.reviews-grid', start: 'top 80%' } });

        gsap.from('.footer-inner > *', { y: 30, opacity: 0, stagger: .12, duration: .75, ease: 'power2.out', scrollTrigger: { trigger: '#footer', start: 'top 88%' } });
        gsap.from('.footer-bottom', { opacity: 0, duration: .6, ease: 'power2.out', scrollTrigger: { trigger: '#footer', start: 'bottom 95%' } });

        /* Products journey */
        (function () {
            const pjPin       = document.getElementById('pj-pin');
            const pjFlagship  = document.getElementById('pj-flagship');
            const pjAhead     = document.getElementById('pj-a-head');
            const pjSupport   = document.getElementById('pj-support');
            const pjDetailL   = document.getElementById('pj-detail-left');
            const pjDetailR   = document.getElementById('pj-detail-right');
            const pjWm        = document.querySelector('.pj-watermark');
            const pjFill      = document.getElementById('pj-progress-fill');
            const pjGlowB     = document.querySelector('.pj-glow-b');
            if (!pjPin || !pjFlagship) return;

            if (window.innerWidth < 1025) {
                // Step 1: GSAP set — applies inline immediately (sync), hiding everything
                gsap.set([pjAhead, pjFlagship, pjSupport, pjDetailL, pjDetailR], { clearProps: 'all' });
                if (pjAhead)    gsap.set(pjAhead,    { opacity: 0, y: 36 });
                if (pjFlagship) gsap.set(pjFlagship, { opacity: 0, rotationY: -80, scale: 0.88, transformPerspective: 700 });
                if (pjSupport)  gsap.set(pjSupport,  { opacity: 0, y: 24 });
                if (pjDetailL)  gsap.set(pjDetailL,  { opacity: 0, y: 36 });
                if (pjDetailR)  gsap.set(pjDetailR,  { opacity: 0, y: 36 });
                gsap.set('.pj-attrs li',                     { opacity: 0, x: -22 });
                gsap.set('.pj-thumb-item',                   { opacity: 0, scale: 0.72 });
                gsap.set('.pj-detail-right .product-cta',   { opacity: 0, y: 14 });

                // Step 2: IntersectionObserver fires ASYNC — GSAP hidden state is already painted
                // GSAP 'to' then animates the element into view over its duration
                const mobAnim = (el, props, thresh) => {
                    if (!el) return;
                    const io = new IntersectionObserver(entries => {
                        if (!entries[0].isIntersecting) return;
                        gsap.to(el, { opacity: 1, ...props });
                        io.disconnect();
                    }, { threshold: thresh || 0.12 });
                    io.observe(el);
                };

                // Section header — fade up
                mobAnim(pjAhead,    { y: 0, duration: 0.85, ease: 'power3.out' });

                // Flagship image — scroll-scrubbed 3-D flip (reverses on scroll up)
                if (pjFlagship) {
                    gsap.to(pjFlagship, {
                        opacity: 1,
                        rotationY: 0,
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: pjFlagship,
                            start: 'top 85%',    // begin flip as image enters view
                            end: 'center center', // fully flipped when image centred
                            scrub: 0.6,           // tied to scroll, reverses on scroll up
                        },
                    });
                }

                // Thumbnails — pop in
                if (pjSupport) {
                    const io = new IntersectionObserver(entries => {
                        if (!entries[0].isIntersecting) return;
                        gsap.to(pjSupport,     { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
                        gsap.to('.pj-thumb-item', { opacity: 1, scale: 1, duration: 0.55, stagger: 0.14, ease: 'back.out(1.6)', delay: 0.1 });
                        io.disconnect();
                    }, { threshold: 0.2 });
                    io.observe(pjSupport);
                }

                // Detail text panels
                mobAnim(pjDetailL, { y: 0, duration: 0.85, ease: 'power3.out' });
                mobAnim(pjDetailR, { y: 0, duration: 0.85, ease: 'power3.out', delay: 0.1 });

                // Attribute rows — stagger slide from left
                const attrsEl = document.querySelector('.pj-attrs');
                if (attrsEl) {
                    const io = new IntersectionObserver(entries => {
                        if (!entries[0].isIntersecting) return;
                        gsap.to('.pj-attrs li', { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' });
                        io.disconnect();
                    }, { threshold: 0.18 });
                    io.observe(attrsEl);
                }

                // CTA button
                const ctaEl = document.querySelector('.pj-detail-right .product-cta');
                if (ctaEl) {
                    const io = new IntersectionObserver(entries => {
                        if (!entries[0].isIntersecting) return;
                        gsap.to(ctaEl, { opacity: 1, y: 0, duration: 0.6, delay: 0.15, ease: 'power2.out' });
                        io.disconnect();
                    }, { threshold: 0.1 });
                    io.observe(ctaEl);
                }

                return;
            }

            const flagDx = () => window.innerWidth * -0.30;
            const flagDy = () => window.innerHeight * 0.42 - window.innerWidth * 0.16;
            const flagExitDx = () => window.innerWidth * 0.34;
            const flagExitDy = () => window.innerHeight * 0.30;

            gsap.set(pjAhead,    { yPercent: -50, x: -60, opacity: 0 });
            gsap.set(pjFlagship, { opacity: 0, scale: 0.82 });
            gsap.set('#pj-support .pj-thumb-item', { y: 24, opacity: 0 });
            gsap.set(pjDetailL,  { yPercent: -50, x: -80, opacity: 0 });
            gsap.set(pjDetailR,  { yPercent: -50, x: 80,  opacity: 0 });
            gsap.set('.pj-attrs li', { y: 18, opacity: 0 });
            gsap.set('.pj-detail-right .product-cta', { y: 14, opacity: 0 });
            gsap.set(pjWm, { opacity: 0 }); gsap.set(pjGlowB, { opacity: 0 });

            const pjTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#products', start: 'top top', end: '+=420%',
                    pin: '#pj-pin', anticipatePin: 1, scrub: 1.5, invalidateOnRefresh: true,
                    onUpdate: self => { if (pjFill) pjFill.style.width = (self.progress * 100) + '%'; },
                },
            });

            pjTl
                .to(pjAhead,    { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0)
                .to(pjFlagship, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' }, 0.15)
                .to('#pj-support .pj-thumb-item', { y: 0, opacity: 1, stagger: .15, duration: .7 }, 0.5)
                .to(pjSupport,  { y: 28, opacity: 0, duration: .6 }, 1.7)
                .to(pjAhead,    { x: -50, opacity: 0, duration: .6 }, 1.85)
                .to(pjFlagship, { x: flagDx, y: flagDy, scale: 1.38, duration: 1.5, ease: 'power2.inOut', invalidateOnRefresh: true }, 2.4)
                .to(pjGlowB,   { opacity: 1, duration: 1.1 }, 2.4)
                .to(pjWm,      { opacity: 1, duration: .9 }, 2.65)
                .to(pjDetailL, { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out' }, 3.0)
                .to(pjDetailR, { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out' }, 3.15)
                .to('.pj-attrs li', { y: 0, opacity: 1, stagger: .1, duration: .55 }, 3.5)
                .to('.pj-detail-right .product-cta', { y: 0, opacity: 1, duration: .5 }, 3.95)
                .to('.pj-detail-right .product-cta', { y: -14, opacity: 0, duration: .45 }, 4.6)
                .to('.pj-attrs li', { y: -14, opacity: 0, stagger: .06, duration: .4 }, 4.6)
                .to(pjDetailR, { x: 70, opacity: 0, duration: .7, ease: 'power2.in' }, 4.75)
                .to(pjDetailL, { x: -70, opacity: 0, duration: .7, ease: 'power2.in' }, 4.8)
                .to(pjWm,      { opacity: 0, duration: .8 }, 4.9)
                .to(pjGlowB,   { opacity: 0, duration: 1.0 }, 5.0)
                .to(pjFlagship, {
                    x: flagExitDx, y: flagExitDy, scale: 0.45, opacity: 0,
                    duration: 1.6, ease: 'power2.inOut', invalidateOnRefresh: true,
                }, 5.1);
        })();

        ScrollTrigger.refresh();
    }

    let loadHandled = false;
    function onLoadInit() {
        if (loadHandled) return;
        loadHandled = true;
        whenGalleryReady(() => {
            hScrollGallery = buildGalleryScroll();
            trackRaf(requestAnimationFrame(() => {
                trackRaf(requestAnimationFrame(() => {
                    initAllScrollTriggers();
                    initFlyoverTools();
                    ScrollTrigger.refresh();
                }));
            }));
        });
    }

    // In the original static HTML, `window.addEventListener('load', ...)`
    // fires once after all images/assets resolve. In a React app mounted
    // client-side, `document.readyState` may already be 'complete' by the
    // time this effect runs (especially on fast dev-server reloads), so we
    // check for that case directly instead of waiting on an event that may
    // never fire again.
    if (document.readyState === 'complete') {
        onLoadInit();
    } else {
        addWindowListener('load', onLoadInit);
    }

    /* Resize handler — full rebuild to avoid stale measurements */
    let resizeTimer, lastW = window.innerWidth;
    const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (Math.abs(window.innerWidth - lastW) > 10) {
                lastW = window.innerWidth;
                ScrollTrigger.getAll().forEach(st => st.kill());
                if (hScrollGallery) { hScrollGallery.kill(); hScrollGallery = null; }
                hScrollGallery = buildGalleryScroll();
                trackRaf(requestAnimationFrame(() => trackRaf(requestAnimationFrame(() => {
                    initAllScrollTriggers();
                    ScrollTrigger.refresh();
                }))));
            }
        }, 300);
    };
    addWindowListener('resize', onResize);
    addCleanup(() => clearTimeout(resizeTimer));

    /* ═══════════════════════════════════════════════════
       CLEANUP — React-specific: not present in the original static HTML,
       but required here so remounts (StrictMode double-invoke, hot reload,
       route changes) don't leak ScrollTriggers, rAF loops, or WebGL
       contexts. Tears down everything tracked above.
    ═══════════════════════════════════════════════════ */
    return function cleanup() {
        floatBtnTrigger.kill();
        ScrollTrigger.getAll().forEach(st => st.kill());
        gsap.globalTimeline.clear();
        rafIds.forEach(id => cancelAnimationFrame(id));
        eventListeners.forEach(({ type, fn }) => window.removeEventListener(type, fn));
        cleanupFns.forEach(fn => fn());
    };
}
