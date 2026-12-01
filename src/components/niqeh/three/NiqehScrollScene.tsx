import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { FinishOption } from '../../../types/store';
import { buildPlaqueRig, PlaqueRig } from './plaqueGeometry';

interface NiqehScrollSceneProps {
  productId: string;
  productCode: string;
  finish: FinishOption;
  isDarkMode: boolean;
  scrollProgress: number;
  resetSignal?: number;
  onUserInteract?: () => void;
}

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
  } catch {
    return false;
  }
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Pre-allocated scratch objects (zero allocations inside RAF loop)
const _camTargetPos = new THREE.Vector3();
const _lookTargetPos = new THREE.Vector3();
const _targetBgColor = new THREE.Color();

export function NiqehScrollScene({
  productId,
  productCode,
  finish,
  isDarkMode,
  scrollProgress,
  resetSignal = 0,
  onUserInteract,
}: NiqehScrollSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Mutable live state read by the Three.js loop without re-creating the renderer
  const livePropsRef = useRef({
    scrollProgress,
    finish,
    isDarkMode,
    productId,
    productCode,
    onUserInteract,
  });
  livePropsRef.current = {
    scrollProgress,
    finish,
    isDarkMode,
    productId,
    productCode,
    onUserInteract,
  };

  const controlsRef = useRef({
    dragYaw: 0,
    dragPitch: 0,
    targetDragYaw: 0,
    targetDragPitch: 0,
    pointerX: 0,
    pointerY: 0,
    isDragging: false,
    lastClientX: 0,
    lastClientY: 0,
    spawnScale: 0.88,
    requestRender: () => {},
  });

  useEffect(() => {
    controlsRef.current.targetDragYaw = 0;
    controlsRef.current.targetDragPitch = 0;
    controlsRef.current.requestRender();
  }, [resetSignal]);

  // Trigger re-render when scrollProgress changes
  useEffect(() => {
    controlsRef.current.requestRender();
  }, [scrollProgress]);

  // Trigger finish/theme callbacks via ref bridge
  const rigBridgeRef = useRef<{
    rebuildPlaque: (id: string, code: string) => void;
    updateFinish: (f: FinishOption) => void;
    updateTheme: (dark: boolean) => void;
  } | null>(null);

  useEffect(() => {
    rigBridgeRef.current?.rebuildPlaque(productId, productCode);
    controlsRef.current.spawnScale = 0.86;
    controlsRef.current.targetDragYaw = 0;
    controlsRef.current.targetDragPitch = 0;
    controlsRef.current.requestRender();
  }, [productId, productCode]);

  useEffect(() => {
    rigBridgeRef.current?.updateFinish(finish);
    controlsRef.current.requestRender();
  }, [finish]);

  useEffect(() => {
    rigBridgeRef.current?.updateTheme(isDarkMode);
    controlsRef.current.requestRender();
  }, [isDarkMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      // Probe capability first with minimal temp context or create renderer directly
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const gl = renderer.getContext();
    const isSoftwareGl = detectSoftwareWebGL(gl);

    // Enforce Software-WebGL cost guard (same visual scene, scaled cost)
    if (isSoftwareGl) {
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
    } else {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = livePropsRef.current.isDarkMode ? '#141824' : '#ECEFF6';
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.Fog(initialBg, 7.5, 16);

    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0.85, 0.35, 4.5);

    // Procedural Studio Reflection Environment (essential for realistic 18K gold)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // 3-Point Studio Lighting + Warm/Cool Fill
    const hemiLight = new THREE.HemisphereLight('#fffaf0', '#8b99b5', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff2db', 2.4);
    keyLight.position.set(3.4, 4.6, 3.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.5;
      keyLight.shadow.camera.right = 2.5;
      keyLight.shadow.camera.top = 2.5;
      keyLight.shadow.camera.bottom = -2.5;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#dbe8ff', 1.45);
    rimLight.position.set(-3.6, 2.2, -3.2);
    scene.add(rimLight);

    const accentWarmLight = new THREE.PointLight('#ffdca3', 1.4, 9, 1.5);
    accentWarmLight.position.set(-1.8, -0.4, 2.4);
    scene.add(accentWarmLight);

    let rectLight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectLight = new THREE.RectAreaLight('#fff7e6', 2.8, 3.2, 1.6);
      rectLight.position.set(0, 2.8, 2.6);
      rectLight.lookAt(0, 0, 0);
      scene.add(rectLight);
    }

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy() || 1, isSoftwareGl ? 2 : 8);

    let currentRig: PlaqueRig = buildPlaqueRig(
      livePropsRef.current.productId,
      livePropsRef.current.productCode,
      maxAnisotropy,
      livePropsRef.current.finish,
      livePropsRef.current.isDarkMode
    );
    scene.add(currentRig.root);

    rigBridgeRef.current = {
      rebuildPlaque: (id: string, code: string) => {
        scene.remove(currentRig.root);
        currentRig.dispose();
        currentRig = buildPlaqueRig(
          id,
          code,
          maxAnisotropy,
          livePropsRef.current.finish,
          livePropsRef.current.isDarkMode
        );
        scene.add(currentRig.root);
      },
      updateFinish: (f: FinishOption) => {
        currentRig.applyFinish(f);
      },
      updateTheme: (dark: boolean) => {
        currentRig.applyTheme(dark);
      },
    };

    // Viewport sizing & desktop offset detection
    let viewportWidth = Math.max(container.clientWidth, 1);
    let viewportHeight = Math.max(container.clientHeight, 1);
    const updateSize = () => {
      viewportWidth = Math.max(container.clientWidth, 1);
      viewportHeight = Math.max(container.clientHeight, 1);
      camera.aspect = viewportWidth / viewportHeight;
      // Slightly wider FOV on compact mobile so full plaque + chain fits comfortably
      camera.fov = viewportWidth < 640 ? 40 : 34;
      camera.updateProjectionMatrix();
      renderer.setSize(viewportWidth, viewportHeight, false);
      controlsRef.current.requestRender();
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Visibility tracking
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) controlsRef.current.requestRender();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    // Pointer interaction (mouse drag rotates freely; touch only rotates horizontal swipe)
    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      controlsRef.current.isDragging = true;
      controlsRef.current.lastClientX = e.clientX;
      controlsRef.current.lastClientY = e.clientY;
      if (e.pointerType === 'mouse') {
        try {
          dom.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      livePropsRef.current.onUserInteract?.();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        controlsRef.current.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        controlsRef.current.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }

      if (controlsRef.current.isDragging) {
        const dx = e.clientX - controlsRef.current.lastClientX;
        const dy = e.clientY - controlsRef.current.lastClientY;
        controlsRef.current.lastClientX = e.clientX;
        controlsRef.current.lastClientY = e.clientY;

        if (e.pointerType !== 'touch' || Math.abs(dx) >= Math.abs(dy) * 0.7) {
          controlsRef.current.targetDragYaw += dx * 0.0085;
          controlsRef.current.targetDragPitch = THREE.MathUtils.clamp(
            controlsRef.current.targetDragPitch + dy * 0.0045,
            -0.45,
            0.45
          );
        }
      }
      controlsRef.current.requestRender();
    };

    const onPointerUp = (e: PointerEvent) => {
      controlsRef.current.isDragging = false;
      if (e.pointerType === 'mouse') {
        try {
          dom.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    // WebGL Context Loss Recovery
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      controlsRef.current.requestRender();
    };
    dom.addEventListener('webglcontextlost', onContextLost);
    dom.addEventListener('webglcontextrestored', onContextRestored);

    // Animation loop state
    let rafId = 0;
    let isDisposed = false;
    let lastTime = performance.now();
    let lastDrawDuration = 0;
    let smoothedScroll = livePropsRef.current.scrollProgress;
    let smoothedYaw = 0;
    let smoothedPitch = 0;
    let ambientTime = 0;
    let dirty = true;

    const scheduleFrame = () => {
      if (isDisposed || rafId !== 0 || !isVisible || document.hidden) return;
      rafId = window.requestAnimationFrame(tick);
    };

    controlsRef.current.requestRender = () => {
      dirty = true;
      scheduleFrame();
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible) {
        lastTime = performance.now();
        controlsRef.current.requestRender();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const tick = (now: number) => {
      rafId = 0;
      if (isDisposed || !isVisible || document.hidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Software-GL pacing: avoid flooding slow software rasterizers
      if (isSoftwareGl && lastDrawDuration > 36 && !controlsRef.current.isDragging) {
        // Skip heavy ambient frames when scroll/drag has settled
        const scrollDelta = Math.abs(livePropsRef.current.scrollProgress - smoothedScroll);
        if (scrollDelta < 0.0005 && !dirty) {
          return;
        }
      }

      const targetScroll = livePropsRef.current.scrollProgress;
      const dampLambda = prefersReducedMotion ? 24 : 8.5;

      smoothedScroll = THREE.MathUtils.damp(smoothedScroll, targetScroll, dampLambda, dt);
      controlsRef.current.dragYaw = THREE.MathUtils.damp(
        controlsRef.current.dragYaw,
        controlsRef.current.targetDragYaw,
        10,
        dt
      );
      controlsRef.current.dragPitch = THREE.MathUtils.damp(
        controlsRef.current.dragPitch,
        controlsRef.current.targetDragPitch,
        10,
        dt
      );
      controlsRef.current.spawnScale = THREE.MathUtils.damp(
        controlsRef.current.spawnScale,
        1.0,
        9,
        dt
      );

      if (!prefersReducedMotion) {
        ambientTime += dt;
      }

      const p = smoothedScroll;

      // 4-Act Scroll Choreography:
      // Act 1 (0.00 -> 0.28): Hero showcase, gentle 3/4 angle
      // Act 2 (0.28 -> 0.56): Exploded craft view & profile zoom
      // Act 3 (0.56 -> 0.82): 180-deg reverse orbit showing NIQEH 750 hallmark + finish luster
      // Act 4 (0.82 -> 1.00): Return to sculptural front finale
      const tAct2In = smoothstep(0.20, 0.40, p);
      const tAct2Out = smoothstep(0.46, 0.62, p);
      const explodeWeight = Math.max(0, tAct2In - tAct2Out);

      const tAct3 = smoothstep(0.50, 0.72, p);
      const tAct4 = smoothstep(0.78, 0.96, p);

      // Plaque Yaw across the 4 acts
      let baseYaw = 0.28 * (1 - tAct2In) + 0.68 * tAct2In;
      baseYaw = THREE.MathUtils.lerp(baseYaw, Math.PI + 0.24, tAct3);
      baseYaw = THREE.MathUtils.lerp(baseYaw, Math.PI * 2 - 0.22, tAct4);

      const basePitch =
        -0.05 * (1 - tAct2In) +
        0.11 * explodeWeight -
        0.04 * tAct3 +
        0.02 * tAct4;

      const hoverParallaxX = prefersReducedMotion ? 0 : controlsRef.current.pointerX * 0.12;
      const hoverParallaxY = prefersReducedMotion ? 0 : controlsRef.current.pointerY * 0.06;

      smoothedYaw = THREE.MathUtils.damp(
        smoothedYaw,
        baseYaw + controlsRef.current.dragYaw + hoverParallaxX,
        10,
        dt
      );
      smoothedPitch = THREE.MathUtils.damp(
        smoothedPitch,
        basePitch + controlsRef.current.dragPitch + hoverParallaxY,
        10,
        dt
      );

      const floatOffset = prefersReducedMotion ? 0 : Math.sin(ambientTime * 1.45) * 0.045;

      currentRig.assembly.rotation.y = smoothedYaw;
      currentRig.assembly.rotation.x = smoothedPitch;
      currentRig.assembly.position.y = 0.24 + floatOffset + explodeWeight * 0.06;
      currentRig.assembly.scale.setScalar(controlsRef.current.spawnScale);
      currentRig.setExplodeProgress(explodeWeight);

      // Plinth drops slightly during Act 2 exploded focus, rises cleanly in Acts 1 & 4
      currentRig.plinthGroup.position.y = THREE.MathUtils.lerp(-1.24, -1.52, explodeWeight);

      // Dynamic Desktop RTL Framing: shift lookAt target right (+X) so plaque sits on open left space
      const isDesktopSplit = viewportWidth >= 900;
      const frameOffsetX = isDesktopSplit ? 0.88 : 0.0;

      // Camera choreography across acts
      const camZ =
        4.35 -
        explodeWeight * 0.72 -
        tAct3 * 0.45 +
        tAct4 * 0.35;
      const camY =
        0.34 +
        explodeWeight * 0.28 -
        tAct3 * 0.08 +
        tAct4 * 0.14;
      const camX =
        frameOffsetX +
        explodeWeight * (isDesktopSplit ? 0.45 : 0.82) -
        tAct3 * 0.38 +
        tAct4 * 0.25;

      _camTargetPos.set(camX, camY, camZ);
      _lookTargetPos.set(frameOffsetX, 0.12 + explodeWeight * 0.08, 0);

      camera.position.lerp(_camTargetPos, 1 - Math.exp(-8 * dt));
      camera.lookAt(_lookTargetPos);

      // Move key & accent lights subtly with scroll so gold specular glides across brushed surface
      keyLight.position.x = 3.4 - tAct3 * 5.2 + tAct4 * 4.5;
      keyLight.position.z = 3.8 - tAct3 * 1.2;

      // Smooth theme background + fog transition
      const dark = livePropsRef.current.isDarkMode;
      _targetBgColor.set(dark ? '#141824' : '#ECEFF6');
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_targetBgColor, 1 - Math.exp(-9 * dt));
      }
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.lerp(_targetBgColor, 1 - Math.exp(-9 * dt));
      }
      hemiLight.intensity = dark ? 0.65 : 0.92;
      keyLight.intensity = dark ? 2.65 : 2.35;
      rimLight.intensity = dark ? 1.85 : 1.35;

      const drawStart = performance.now();
      renderer.render(scene, camera);
      lastDrawDuration = performance.now() - drawStart;

      // Determine whether more frames are needed
      const scrollSettled = Math.abs(targetScroll - smoothedScroll) < 0.0004;
      const dragSettled =
        Math.abs(controlsRef.current.dragYaw - controlsRef.current.targetDragYaw) < 0.0005 &&
        Math.abs(controlsRef.current.dragPitch - controlsRef.current.targetDragPitch) < 0.0005;
      const scaleSettled = Math.abs(1.0 - controlsRef.current.spawnScale) < 0.001;
      const bgSettled =
        scene.background instanceof THREE.Color &&
        Math.abs(scene.background.r - _targetBgColor.r) < 0.002;

      dirty = false;

      if (!prefersReducedMotion && (!isSoftwareGl || !scrollSettled || !dragSettled)) {
        scheduleFrame();
      } else if (!scrollSettled || !dragSettled || !scaleSettled || !bgSettled) {
        scheduleFrame();
      }
    };

    scheduleFrame();

    return () => {
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('webglcontextlost', onContextLost);
      dom.removeEventListener('webglcontextrestored', onContextRestored);

      rigBridgeRef.current = null;
      currentRig.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#ECEFF6] text-xs font-medium text-slate-500 dark:bg-[#141824] dark:text-slate-400">
        نمای سه‌بعدی در حال آماده‌سازی مجدد است...
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="نمای تعاملی سه‌بعدی پلاک طلای ۱۸ عیار نیکه"
      className="h-full w-full touch-pan-y select-none cursor-grab active:cursor-grabbing"
    />
  );
}
