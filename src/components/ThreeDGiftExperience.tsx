import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GiftDraft, OCCASION_META, OccasionId } from '../data/everafterData';
import { BirthdayJourneyExperience } from './birthday/BirthdayJourneyExperience';
import { MaterialIcon } from './MaterialIcon';
import { SafeImage } from './SafeImage';

// Pre-allocated math helpers at module scope (Zero GC inside render loop)
const _vec3 = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();

type CameraPreset = 'overview' | 'closeup' | 'memories';

interface ThreeDGiftExperienceProps {
  gift: GiftDraft;
  musicPlaying: boolean;
  onToggleMusic: (song?: string) => void;
  isPreviewBanner?: boolean;
}

interface ScenePalette {
  bgHex: number;
  fogHex: number;
  plinthHex: number;
  plinthTrimHex: number;
  boxHex: number;
  ribbonHex: number;
  accentHex: number;
  particleHex: number;
  keyLightHex: number;
}

const SCENE_PALETTES: Record<OccasionId, ScenePalette> = {
  birthday: {
    bgHex: 0x2a1428,
    fogHex: 0x2a1428,
    plinthHex: 0xfbe8ee,
    plinthTrimHex: 0xc9a461,
    boxHex: 0xd96b8a,
    ribbonHex: 0xe8c17b,
    accentHex: 0xf3ecf9,
    particleHex: 0xffd1e0,
    keyLightHex: 0xfff3e0,
  },
  anniversary: {
    bgHex: 0x220813,
    fogHex: 0x220813,
    plinthHex: 0x3b1020,
    plinthTrimHex: 0xc9a461,
    boxHex: 0x6b1734,
    ribbonHex: 0xe6c37a,
    accentHex: 0xfbe8ee,
    particleHex: 0xffb3c6,
    keyLightHex: 0xffecd6,
  },
  love: {
    bgHex: 0x290711,
    fogHex: 0x290711,
    plinthHex: 0x4a0e1c,
    plinthTrimHex: 0xf29bb2,
    boxHex: 0x9e1b32,
    ribbonHex: 0xffd9e0,
    accentHex: 0xff5478,
    particleHex: 0xff9eb5,
    keyLightHex: 0xffe4e8,
  },
  friendship: {
    bgHex: 0x26170c,
    fogHex: 0x26170c,
    plinthHex: 0xfff1e0,
    plinthTrimHex: 0xd97736,
    boxHex: 0xd97736,
    ribbonHex: 0xfde68a,
    accentHex: 0x5c3419,
    particleHex: 0xfcd34d,
    keyLightHex: 0xfff7e6,
  },
  christmas: {
    bgHex: 0x0a1e19,
    fogHex: 0x0a1e19,
    plinthHex: 0x13352c,
    plinthTrimHex: 0xc9a461,
    boxHex: 0x9e1b32,
    ribbonHex: 0xe8c17b,
    accentHex: 0x1f6b52,
    particleHex: 0xfdf9f6,
    keyLightHex: 0xfff1d6,
  },
  newyear: {
    bgHex: 0x090f20,
    fogHex: 0x090f20,
    plinthHex: 0x121c38,
    plinthTrimHex: 0xd4af37,
    boxHex: 0x1a274d,
    ribbonHex: 0xf4cf67,
    accentHex: 0xffe8a3,
    particleHex: 0xfbbf24,
    keyLightHex: 0xfff5d6,
  },
  graduation: {
    bgHex: 0x0a1426,
    fogHex: 0x0a1426,
    plinthHex: 0x162647,
    plinthTrimHex: 0xd4af37,
    boxHex: 0x101d36,
    ribbonHex: 0xd4af37,
    accentHex: 0xf8f4ec,
    particleHex: 0xfde047,
    keyLightHex: 0xfff4dc,
  },
  thankyou: {
    bgHex: 0x15271d,
    fogHex: 0x15271d,
    plinthHex: 0xeaf2eb,
    plinthTrimHex: 0xc9a461,
    boxHex: 0x8b5e3c,
    ribbonHex: 0xc9a461,
    accentHex: 0x2e5a44,
    particleHex: 0xd9f99d,
    keyLightHex: 0xfff8e7,
  },
  justbecause: {
    bgHex: 0x131126,
    fogHex: 0x131126,
    plinthHex: 0x231f42,
    plinthTrimHex: 0xc4b5fd,
    boxHex: 0x352d63,
    ribbonHex: 0xffeed7,
    accentHex: 0xfbbf24,
    particleHex: 0xddd6fe,
    keyLightHex: 0xfff2db,
  },
};

function createPhotoCardTexture(caption: string, imageSrc?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const drawFallback = () => {
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 512, 600);
    grad.addColorStop(0, '#FDF9F6');
    grad.addColorStop(1, '#F3ECF9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 600);

    // Polaroid mat
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(20, 20, 472, 560);

    const artGrad = ctx.createLinearGradient(44, 44, 468, 440);
    artGrad.addColorStop(0, '#FBE8EE');
    artGrad.addColorStop(1, '#E8C17B');
    ctx.fillStyle = artGrad;
    ctx.fillRect(44, 44, 424, 420);

    ctx.fillStyle = '#31032C';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(caption.slice(0, 24) || 'Cherished Memory', 256, 520);
    tex.needsUpdate = true;
  };

  drawFallback();

  if (imageSrc && ctx) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        ctx.fillStyle = '#FDF9F6';
        ctx.fillRect(0, 0, 512, 600);

        const pad = 34;
        const boxW = 512 - pad * 2;
        const boxH = 440;
        const ratio = Math.max(boxW / img.width, boxH / img.height);
        const drawW = img.width * ratio;
        const drawH = img.height * ratio;
        const dx = pad + (boxW - drawW) / 2;
        const dy = pad + (boxH - drawH) / 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(pad, pad, boxW, boxH);
        ctx.clip();
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();

        ctx.fillStyle = '#31032C';
        ctx.font = '600 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(caption.slice(0, 28) || 'Memory', 256, 534);
        tex.needsUpdate = true;
      } catch {
        drawFallback();
      }
    };
    img.src = imageSrc;
  }

  return tex;
}

function createHeartShape(scale = 1): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.25 * scale);
  shape.bezierCurveTo(0, 0.25 * scale, -0.05 * scale, 0.55 * scale, -0.3 * scale, 0.55 * scale);
  shape.bezierCurveTo(-0.65 * scale, 0.55 * scale, -0.65 * scale, 0.1 * scale, -0.65 * scale, 0.1 * scale);
  shape.bezierCurveTo(-0.65 * scale, -0.25 * scale, -0.28 * scale, -0.52 * scale, 0, -0.75 * scale);
  shape.bezierCurveTo(0.28 * scale, -0.52 * scale, 0.65 * scale, -0.25 * scale, 0.65 * scale, 0.1 * scale);
  shape.bezierCurveTo(0.65 * scale, 0.1 * scale, 0.65 * scale, 0.55 * scale, 0.3 * scale, 0.55 * scale);
  shape.bezierCurveTo(0.05 * scale, 0.55 * scale, 0, 0.25 * scale, 0, 0.25 * scale);
  return shape;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0,0,0,0.52)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export const ThreeDGiftExperience: React.FC<ThreeDGiftExperienceProps> = (props) => {
  if (props.gift.occasion === 'birthday') {
    return (
      <BirthdayJourneyExperience
        gift={props.gift}
        mode="3d"
        musicPlaying={props.musicPlaying}
        onToggleMusic={props.onToggleMusic}
        isPreviewBanner={props.isPreviewBanner}
      />
    );
  }
  return <OccasionThreeDExperience {...props} />;
};

const OccasionThreeDExperience: React.FC<ThreeDGiftExperienceProps> = ({
  gift,
  musicPlaying,
  onToggleMusic,
  isPreviewBanner = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const meta = OCCASION_META[gift.occasion];
  const palette = SCENE_PALETTES[gift.occasion];

  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [boxUnwrapped, setBoxUnwrapped] = useState(false);
  const [candlesLit, setCandlesLit] = useState<boolean[]>([true, true, true, true, true]);
  const [fireworkTrigger, setFireworkTrigger] = useState(0);
  const [activeMemoryIdx, setActiveMemoryIdx] = useState<number>(0);
  const [letterOpen, setLetterOpen] = useState(true);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [webglError, setWebglError] = useState(false);

  // Sync mutable flags into refs so React state never tears down WebGL context
  const stateRef = useRef({
    boxUnwrapped: false,
    candlesLit: [true, true, true, true, true],
    fireworkPulse: 0,
    cameraPreset: 'overview' as CameraPreset,
    cameraAnimating: false,
  });

  useEffect(() => {
    stateRef.current.boxUnwrapped = boxUnwrapped;
  }, [boxUnwrapped]);

  useEffect(() => {
    stateRef.current.candlesLit = candlesLit;
  }, [candlesLit]);

  useEffect(() => {
    if (fireworkTrigger > 0) {
      stateRef.current.fireworkPulse = 1.0;
    }
  }, [fireworkTrigger]);

  const handleSelectCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    stateRef.current.cameraPreset = preset;
    stateRef.current.cameraAnimating = true;
  };

  const memoriesKey = useMemo(
    () => gift.memories.map((m) => `${m.id}:${m.caption}:${m.src.slice(0, 48)}`).join('|'),
    [gift.memories]
  );

  // Main Three.js WebGL Lifecycle (re-builds only when occasion or uploaded photos list changes)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setWebglError(false);

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(palette.bgHex);
    scene.fog = new THREE.FogExp2(palette.fogHex, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, 3.2, isMobile ? 7.6 : 6.4);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 12;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.target.set(0, 1.05, 0);
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;

    controls.addEventListener('start', () => {
      stateRef.current.cameraAnimating = false;
    });

    // Balanced 3-Point Studio Lighting (<= 2 Shadow Casters)
    const hemiLight = new THREE.HemisphereLight(0xdce6ff, palette.bgHex, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(palette.keyLightHex, 2.2);
    keyLight.position.set(4.5, 7.5, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.ribbonHex, 1.15);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    // Disposal registry
    const disposables: { dispose: () => void }[] = [envTarget];
    const track = <T extends { dispose: () => void }>(res: T): T => {
      disposables.push(res);
      return res;
    };

    // Grounded Contact Shadow & Sculpted Stage Plinth
    const shadowTex = track(createContactShadowTexture());
    const contactPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(6.5, 6.5)),
      track(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.55,
        })
      )
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.01;
    scene.add(contactPlane);

    const plinthGroup = new THREE.Group();
    const plinthBase = new THREE.Mesh(
      track(new THREE.CylinderGeometry(2.35, 2.55, 0.24, 48)),
      track(
        new THREE.MeshStandardMaterial({
          color: palette.plinthHex,
          roughness: 0.42,
          metalness: 0.12,
        })
      )
    );
    plinthBase.position.y = 0.12;
    plinthBase.receiveShadow = true;
    plinthGroup.add(plinthBase);

    const plinthTrim = new THREE.Mesh(
      track(new THREE.TorusGeometry(2.34, 0.045, 16, 64)),
      track(
        new THREE.MeshStandardMaterial({
          color: palette.plinthTrimHex,
          roughness: 0.22,
          metalness: 0.88,
        })
      )
    );
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.position.y = 0.245;
    plinthGroup.add(plinthTrim);
    scene.add(plinthGroup);

    const stageTopY = 0.24;

    // Shared Interactive Gift Box Builder (3-12 part composite Group)
    let giftBoxLidPivot: THREE.Group | null = null;
    const clickableTargets: THREE.Object3D[] = [];

    function buildInteractiveGiftBox(scale = 1, posX = 0, posZ = 0, posY = stageTopY) {
      const boxGroup = new THREE.Group();
      boxGroup.position.set(posX, posY, posZ);
      boxGroup.scale.setScalar(scale);

      const velvetMat = track(
        new THREE.MeshStandardMaterial({
          color: palette.boxHex,
          roughness: 0.58,
          metalness: 0.08,
        })
      );
      const goldSilkMat = track(
        new THREE.MeshStandardMaterial({
          color: palette.ribbonHex,
          roughness: 0.24,
          metalness: 0.82,
        })
      );

      // Lower box body (bottom-center grounded)
      const bodyGeo = track(new THREE.BoxGeometry(1.18, 0.84, 1.18));
      const body = new THREE.Mesh(bodyGeo, velvetMat);
      body.position.y = 0.42;
      body.castShadow = true;
      body.receiveShadow = true;
      body.userData = { action: 'toggleBox' };
      boxGroup.add(body);
      clickableTargets.push(body);

      // Vertical Ribbon Straps on Base
      const strapFront = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.85, 1.21)), goldSilkMat);
      strapFront.position.y = 0.42;
      boxGroup.add(strapFront);

      const strapSide = new THREE.Mesh(track(new THREE.BoxGeometry(1.21, 0.85, 0.18)), goldSilkMat);
      strapSide.position.y = 0.42;
      boxGroup.add(strapSide);

      // Inner Glowing Keepsake Core (visible when lid lifts)
      const glowGem = new THREE.Mesh(
        track(new THREE.OctahedronGeometry(0.28, 1)),
        track(
          new THREE.MeshStandardMaterial({
            color: palette.ribbonHex,
            emissive: palette.ribbonHex,
            emissiveIntensity: 0.85,
            roughness: 0.18,
            metalness: 0.65,
          })
        )
      );
      glowGem.position.y = 0.62;
      boxGroup.add(glowGem);

      // Hinged Lid Pivot at back-top edge
      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.86, -0.6);

      const lidMesh = new THREE.Mesh(track(new THREE.BoxGeometry(1.28, 0.22, 1.28)), velvetMat);
      lidMesh.position.set(0, 0.11, 0.6);
      lidMesh.castShadow = true;
      lidMesh.userData = { action: 'toggleBox' };
      lidPivot.add(lidMesh);
      clickableTargets.push(lidMesh);

      const lidRibbonA = new THREE.Mesh(track(new THREE.BoxGeometry(0.2, 0.23, 1.3)), goldSilkMat);
      lidRibbonA.position.set(0, 0.11, 0.6);
      lidPivot.add(lidRibbonA);

      const lidRibbonB = new THREE.Mesh(track(new THREE.BoxGeometry(1.3, 0.23, 0.2)), goldSilkMat);
      lidRibbonB.position.set(0, 0.11, 0.6);
      lidPivot.add(lidRibbonB);

      // 4-Loop Sculpted Ribbon Bow
      const bowGroup = new THREE.Group();
      bowGroup.position.set(0, 0.24, 0.6);
      const loopGeo = track(new THREE.TorusGeometry(0.16, 0.045, 12, 24));
      for (let i = 0; i < 4; i++) {
        const loop = new THREE.Mesh(loopGeo, goldSilkMat);
        loop.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
        loop.rotation.x = Math.PI / 3;
        loop.position.set(Math.sin(loop.rotation.y) * 0.12, 0.06, Math.cos(loop.rotation.y) * 0.12);
        loop.userData = { action: 'toggleBox' };
        bowGroup.add(loop);
        clickableTargets.push(loop);
      }
      const knot = new THREE.Mesh(track(new THREE.SphereGeometry(0.085, 16, 16)), goldSilkMat);
      knot.position.y = 0.06;
      bowGroup.add(knot);
      lidPivot.add(bowGroup);

      boxGroup.add(lidPivot);
      giftBoxLidPivot = lidPivot;
      scene.add(boxGroup);
      return { boxGroup, glowGem };
    }

    // Dynamic animated handles
    const flameMeshes: THREE.Mesh[] = [];
    const floatingOrnaments: THREE.Object3D[] = [];
    let rotatingHero: THREE.Object3D | null = null;
    let tasselPivot: THREE.Group | null = null;
    let clockSecondHand: THREE.Object3D | null = null;
    let clockMinuteHand: THREE.Object3D | null = null;
    let glowCoreMesh: THREE.Mesh | null = null;

    // ==================== OCCASION-SPECIFIC COMPOSITE 3D HERO WORLDS ====================
    if (gift.occasion === 'birthday') {
      // 3-Tier Sculpted Birthday Cake + 5 Interactive Clickable Candles + Side Gift Box + Balloons
      const cakeGroup = new THREE.Group();
      cakeGroup.position.set(-0.25, stageTopY, 0);

      const frostingMat = track(
        new THREE.MeshStandardMaterial({ color: 0xfff0f5, roughness: 0.45, metalness: 0.05 })
      );
      const blushIcingMat = track(
        new THREE.MeshStandardMaterial({ color: 0xf4a6c0, roughness: 0.38, metalness: 0.08 })
      );
      const goldTrimMat = track(
        new THREE.MeshStandardMaterial({ color: 0xe8c17b, roughness: 0.22, metalness: 0.85 })
      );

      const tier1 = new THREE.Mesh(track(new THREE.CylinderGeometry(1.05, 1.08, 0.52, 40)), frostingMat);
      tier1.position.y = 0.26;
      tier1.castShadow = true;
      tier1.receiveShadow = true;
      cakeGroup.add(tier1);

      const tier2 = new THREE.Mesh(track(new THREE.CylinderGeometry(0.78, 0.8, 0.46, 36)), blushIcingMat);
      tier2.position.y = 0.75;
      tier2.castShadow = true;
      cakeGroup.add(tier2);

      const tier3 = new THREE.Mesh(track(new THREE.CylinderGeometry(0.52, 0.54, 0.38, 32)), frostingMat);
      tier3.position.y = 1.17;
      tier3.castShadow = true;
      cakeGroup.add(tier3);

      // Scalloped gold pearl trim rings
      const beadGeo = track(new THREE.SphereGeometry(0.045, 12, 12));
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const b1 = new THREE.Mesh(beadGeo, goldTrimMat);
        b1.position.set(Math.cos(a) * 1.04, 0.52, Math.sin(a) * 1.04);
        cakeGroup.add(b1);
      }

      // 5 Interactive Candles on Top Tier
      const candleColors = [0xd96b8a, 0xe8c17b, 0xc4b5fd, 0xf472b6, 0xffe099];
      const flameGeo = track(new THREE.ConeGeometry(0.045, 0.14, 12));
      const flameMat = track(
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const cx = Math.cos(angle) * 0.3;
        const cz = Math.sin(angle) * 0.3;

        const candleStick = new THREE.Mesh(
          track(new THREE.CylinderGeometry(0.032, 0.034, 0.34, 14)),
          track(new THREE.MeshStandardMaterial({ color: candleColors[i], roughness: 0.35, metalness: 0.1 }))
        );
        candleStick.position.set(cx, 1.53, cz);
        candleStick.castShadow = true;
        candleStick.userData = { action: 'toggleCandle', index: i };
        cakeGroup.add(candleStick);
        clickableTargets.push(candleStick);

        const flame = new THREE.Mesh(flameGeo, flameMat);
        flame.position.set(cx, 1.77, cz);
        flame.userData = { action: 'toggleCandle', index: i };
        cakeGroup.add(flame);
        flameMeshes.push(flame);
        clickableTargets.push(flame);
      }

      scene.add(cakeGroup);

      // Interactive Gift Box beside cake
      const { glowGem } = buildInteractiveGiftBox(0.68, 1.25, 0.45, stageTopY);
      glowCoreMesh = glowGem;

      // Floating 3D Pastel Balloons
      const balloonPalette = [0xf4a6c0, 0xd8b4fe, 0xfde68a];
      for (let i = 0; i < 3; i++) {
        const bGroup = new THREE.Group();
        bGroup.position.set(-1.55 + i * 0.45, 2.3 + (i % 2) * 0.35, -0.85 + i * 0.3);
        const sphere = new THREE.Mesh(
          track(new THREE.SphereGeometry(0.24, 20, 20)),
          track(new THREE.MeshStandardMaterial({ color: balloonPalette[i], roughness: 0.2, metalness: 0.15 }))
        );
        sphere.scale.set(1, 1.2, 1);
        bGroup.add(sphere);
        const stringMesh = new THREE.Mesh(
          track(new THREE.CylinderGeometry(0.006, 0.006, 0.9, 6)),
          goldTrimMat
        );
        stringMesh.position.y = -0.68;
        bGroup.add(stringMesh);
        scene.add(bGroup);
        floatingOrnaments.push(bGroup);
      }
    } else if (gift.occasion === 'anniversary' || gift.occasion === 'love') {
      // Interactive Velvet Jewelry / Keepsake Box + 3D Crystal Heart + Sculpted Velvet Roses + Gold Rings
      const { glowGem } = buildInteractiveGiftBox(0.95, 0, 0, stageTopY);
      glowCoreMesh = glowGem;

      // Hovering Faceted Crystal Heart above box
      const heartGeo = track(
        new THREE.ExtrudeGeometry(createHeartShape(0.62), {
          depth: 0.22,
          bevelEnabled: true,
          bevelThickness: 0.08,
          bevelSize: 0.06,
          bevelSegments: 4,
        })
      );
      heartGeo.center();
      const heartMat = track(
        new THREE.MeshPhysicalMaterial({
          color: gift.occasion === 'love' ? 0xe11d48 : 0xd96b8a,
          roughness: 0.12,
          metalness: 0.18,
          clearcoat: 1.0,
          emissive: 0x5c0b24,
          emissiveIntensity: 0.45,
        })
      );
      const heartMesh = new THREE.Mesh(heartGeo, heartMat);
      heartMesh.position.set(0, 1.88, 0);
      heartMesh.castShadow = true;
      heartMesh.userData = { action: 'toggleBox' };
      clickableTargets.push(heartMesh);
      scene.add(heartMesh);
      rotatingHero = heartMesh;

      // Interlocking Gold Rings for Anniversary
      if (gift.occasion === 'anniversary') {
        const ringMat = track(
          new THREE.MeshStandardMaterial({ color: 0xe8c17b, roughness: 0.15, metalness: 0.95 })
        );
        const r1 = new THREE.Mesh(track(new THREE.TorusGeometry(0.28, 0.045, 16, 40)), ringMat);
        r1.position.set(1.05, stageTopY + 0.28, 0.5);
        r1.rotation.x = Math.PI / 3;
        scene.add(r1);
        const r2 = new THREE.Mesh(track(new THREE.TorusGeometry(0.28, 0.045, 16, 40)), ringMat);
        r2.position.set(1.28, stageTopY + 0.28, 0.55);
        r2.rotation.x = -Math.PI / 3;
        scene.add(r2);
      }

      // Sculpted Multi-Petal 3D Roses around plinth
      const roseMat = track(
        new THREE.MeshStandardMaterial({
          color: gift.occasion === 'love' ? 0xbe123c : 0x9e1b32,
          roughness: 0.48,
          metalness: 0.05,
        })
      );
      const leafMat = track(
        new THREE.MeshStandardMaterial({ color: 0x1b4d3e, roughness: 0.55, metalness: 0.05 })
      );
      const rosePositions = [
        [-1.15, 0.55],
        [-1.05, -0.65],
        [1.15, -0.65],
      ];
      rosePositions.forEach(([rx, rz]) => {
        const rose = new THREE.Group();
        rose.position.set(rx, stageTopY, rz);
        const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.03, 0.04, 0.35, 10)), leafMat);
        stem.position.y = 0.175;
        rose.add(stem);
        for (let p = 0; p < 5; p++) {
          const petal = new THREE.Mesh(track(new THREE.SphereGeometry(0.14, 12, 12)), roseMat);
          const pa = (p / 5) * Math.PI * 2;
          petal.scale.set(1, 0.7, 0.5);
          petal.position.set(Math.cos(pa) * 0.09, 0.38, Math.sin(pa) * 0.09);
          petal.rotation.y = pa;
          rose.add(petal);
        }
        const bud = new THREE.Mesh(track(new THREE.SphereGeometry(0.11, 12, 12)), roseMat);
        bud.position.y = 0.42;
        rose.add(bud);
        scene.add(rose);
      });
    } else if (gift.occasion === 'christmas') {
      // Multi-Tier 3D Pine Tree + Gold Star + Metallic Ornaments + Clickable Ruby Present
      const treeGroup = new THREE.Group();
      treeGroup.position.set(-0.35, stageTopY, -0.2);

      const trunk = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.18, 0.24, 0.48, 16)),
        track(new THREE.MeshStandardMaterial({ color: 0x4b2e1b, roughness: 0.82 }))
      );
      trunk.position.y = 0.24;
      treeGroup.add(trunk);

      const pineMat = track(
        new THREE.MeshStandardMaterial({ color: 0x14533c, roughness: 0.65, metalness: 0.06 })
      );
      const snowMat = track(
        new THREE.MeshStandardMaterial({ color: 0xfdf9f6, roughness: 0.38, metalness: 0.05 })
      );

      const tiers = [
        { r: 1.05, h: 0.85, y: 0.72 },
        { r: 0.82, h: 0.75, y: 1.24 },
        { r: 0.58, h: 0.65, y: 1.72 },
        { r: 0.34, h: 0.52, y: 2.12 },
      ];
      tiers.forEach((t) => {
        const cone = new THREE.Mesh(track(new THREE.ConeGeometry(t.r, t.h, 24)), pineMat);
        cone.position.y = t.y;
        cone.castShadow = true;
        treeGroup.add(cone);

        const rim = new THREE.Mesh(track(new THREE.TorusGeometry(t.r * 0.86, 0.035, 8, 28)), snowMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = t.y - t.h * 0.42;
        treeGroup.add(rim);
      });

      // Gold Star Topper
      const star = new THREE.Mesh(
        track(new THREE.OctahedronGeometry(0.22, 0)),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xf4cf67,
            emissive: 0xe8b942,
            emissiveIntensity: 0.9,
            roughness: 0.15,
            metalness: 0.9,
          })
        )
      );
      star.position.y = 2.52;
      treeGroup.add(star);
      rotatingHero = star;

      // Baubles
      const baubleColors = [0x9e1b32, 0xe8c17b, 0xfdf9f6];
      const baubleGeo = track(new THREE.SphereGeometry(0.075, 14, 14));
      for (let b = 0; b < 12; b++) {
        const angle = b * 1.45;
        const layer = b % 3;
        const radius = 0.85 - layer * 0.22;
        const bauble = new THREE.Mesh(
          baubleGeo,
          track(
            new THREE.MeshStandardMaterial({
              color: baubleColors[b % 3],
              roughness: 0.18,
              metalness: 0.85,
            })
          )
        );
        bauble.position.set(Math.cos(angle) * radius, 0.6 + layer * 0.48, Math.sin(angle) * radius);
        treeGroup.add(bauble);
      }

      scene.add(treeGroup);
      const { glowGem } = buildInteractiveGiftBox(0.78, 1.05, 0.55, stageTopY);
      glowCoreMesh = glowGem;
    } else if (gift.occasion === 'newyear') {
      // 3D Gilded Midnight Clock Monument + Champagne Flutes + Clickable Celebration Chest
      const clockGroup = new THREE.Group();
      clockGroup.position.set(0, stageTopY, -0.25);

      const midnightMat = track(
        new THREE.MeshStandardMaterial({ color: 0x0f1a36, roughness: 0.35, metalness: 0.35 })
      );
      const brassMat = track(
        new THREE.MeshStandardMaterial({ color: 0xe8c17b, roughness: 0.18, metalness: 0.92 })
      );
      const ivoryFaceMat = track(
        new THREE.MeshStandardMaterial({ color: 0xfdf9f6, roughness: 0.4, metalness: 0.1 })
      );

      // Architectural clock arch pedestal
      const towerBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.78, 0.94, 0.55, 24)), midnightMat);
      towerBase.position.y = 0.275;
      towerBase.castShadow = true;
      clockGroup.add(towerBase);

      const bezel = new THREE.Mesh(track(new THREE.TorusGeometry(0.82, 0.09, 20, 48)), brassMat);
      bezel.position.set(0, 1.38, 0);
      bezel.castShadow = true;
      clockGroup.add(bezel);

      const dial = new THREE.Mesh(track(new THREE.CylinderGeometry(0.76, 0.76, 0.16, 40)), ivoryFaceMat);
      dial.rotation.x = Math.PI / 2;
      dial.position.set(0, 1.38, 0);
      clockGroup.add(dial);

      // 12 Hour Markers
      for (let h = 0; h < 12; h++) {
        const a = (h / 12) * Math.PI * 2;
        const tick = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, 0.1, 0.03)), brassMat);
        tick.position.set(Math.sin(a) * 0.62, 1.38 + Math.cos(a) * 0.62, 0.09);
        tick.rotation.z = -a;
        clockGroup.add(tick);
      }

      // Hands (Minute & Second)
      const minutePivot = new THREE.Group();
      minutePivot.position.set(0, 1.38, 0.11);
      const minHand = new THREE.Mesh(track(new THREE.BoxGeometry(0.045, 0.48, 0.02)), midnightMat);
      minHand.position.y = 0.2;
      minutePivot.add(minHand);
      clockGroup.add(minutePivot);
      clockMinuteHand = minutePivot;

      const secPivot = new THREE.Group();
      secPivot.position.set(0, 1.38, 0.13);
      const secHand = new THREE.Mesh(track(new THREE.BoxGeometry(0.022, 0.58, 0.02)), brassMat);
      secHand.position.y = 0.25;
      secPivot.add(secHand);
      clockGroup.add(secPivot);
      clockSecondHand = secPivot;

      // Make clock clickable to launch fireworks
      dial.userData = { action: 'fireworks' };
      bezel.userData = { action: 'fireworks' };
      clickableTargets.push(dial, bezel);

      scene.add(clockGroup);

      // Champagne Flutes
      const glassMat = track(
        new THREE.MeshPhysicalMaterial({
          color: 0xffeed7,
          roughness: 0.08,
          metalness: 0.1,
          transparent: true,
          opacity: 0.72,
          clearcoat: 1,
        })
      );
      [-1.18, 1.18].forEach((fx) => {
        const flute = new THREE.Group();
        flute.position.set(fx, stageTopY, 0.55);
        const foot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 20)), brassMat);
        foot.position.y = 0.015;
        flute.add(foot);
        const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 12)), brassMat);
        stem.position.y = 0.2;
        flute.add(stem);
        const cup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.06, 0.4, 20)), glassMat);
        cup.position.y = 0.56;
        flute.add(cup);
        scene.add(flute);
      });

      const { glowGem } = buildInteractiveGiftBox(0.62, 0, 1.05, stageTopY);
      glowCoreMesh = glowGem;
    } else if (gift.occasion === 'friendship') {
      // Cozy Café Mug + Warm Glowing Lantern + Friendship Gift Box
      const { glowGem } = buildInteractiveGiftBox(0.86, -0.35, 0.15, stageTopY);
      glowCoreMesh = glowGem;

      // Glowing Brass Café Lantern
      const lantern = new THREE.Group();
      lantern.position.set(1.02, stageTopY, 0.45);
      const brassMat = track(
        new THREE.MeshStandardMaterial({ color: 0xd97736, roughness: 0.28, metalness: 0.85 })
      );
      const lBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.28, 0.32, 0.1, 16)), brassMat);
      lBase.position.y = 0.05;
      lantern.add(lBase);
      const lGlow = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.2, 0.2, 0.46, 16)),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xfef3c7,
            emissive: 0xf59e0b,
            emissiveIntensity: 1.2,
            roughness: 0.2,
          })
        )
      );
      lGlow.position.y = 0.32;
      lantern.add(lGlow);
      const lCap = new THREE.Mesh(track(new THREE.ConeGeometry(0.32, 0.24, 16)), brassMat);
      lCap.position.y = 0.66;
      lantern.add(lCap);
      scene.add(lantern);

      // Cozy Ceramic Coffee Mug
      const mug = new THREE.Group();
      mug.position.set(0.95, stageTopY, -0.65);
      const ceramicMat = track(
        new THREE.MeshStandardMaterial({ color: 0xfdf9f6, roughness: 0.22, metalness: 0.05 })
      );
      const cup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.22, 0.19, 0.38, 24)), ceramicMat);
      cup.position.y = 0.19;
      cup.castShadow = true;
      mug.add(cup);
      const handle = new THREE.Mesh(track(new THREE.TorusGeometry(0.11, 0.025, 10, 20)), ceramicMat);
      handle.position.set(0.22, 0.2, 0);
      mug.add(handle);
      scene.add(mug);
    } else if (gift.occasion === 'graduation') {
      // 3D Mortarboard Cap + Swinging Gold Tassel + Rolled Diploma + Side Box
      const gradGroup = new THREE.Group();
      gradGroup.position.set(-0.2, stageTopY, 0);

      const navyVelvet = track(
        new THREE.MeshStandardMaterial({ color: 0x16294d, roughness: 0.55, metalness: 0.12 })
      );
      const goldMat = track(
        new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.2, metalness: 0.9 })
      );
      const parchmentMat = track(
        new THREE.MeshStandardMaterial({ color: 0xf8f4ec, roughness: 0.5, metalness: 0.04 })
      );
      const rubyMat = track(
        new THREE.MeshStandardMaterial({ color: 0x9e1b32, roughness: 0.45, metalness: 0.1 })
      );

      // Pedestal Cushion
      const cushion = new THREE.Mesh(track(new THREE.BoxGeometry(1.4, 0.22, 1.4)), navyVelvet);
      cushion.position.y = 0.11;
      cushion.receiveShadow = true;
      gradGroup.add(cushion);

      // Skullcap
      const skull = new THREE.Mesh(track(new THREE.CylinderGeometry(0.46, 0.52, 0.42, 28)), navyVelvet);
      skull.position.y = 0.43;
      skull.castShadow = true;
      gradGroup.add(skull);

      // Square Mortarboard
      const board = new THREE.Mesh(track(new THREE.BoxGeometry(1.38, 0.08, 1.38)), navyVelvet);
      board.position.y = 0.68;
      board.rotation.y = Math.PI / 4;
      board.rotation.z = -0.06;
      board.castShadow = true;
      board.userData = { action: 'toggleBox' };
      clickableTargets.push(board);
      gradGroup.add(board);

      // Gold Center Button & Swinging Tassel
      const btn = new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16)), goldMat);
      btn.position.y = 0.74;
      gradGroup.add(btn);

      const tPivot = new THREE.Group();
      tPivot.position.set(0.55, 0.68, 0.55);
      const cord = new THREE.Mesh(track(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 8)), goldMat);
      cord.position.y = -0.22;
      tPivot.add(cord);
      const fringe = new THREE.Mesh(track(new THREE.ConeGeometry(0.075, 0.22, 12)), goldMat);
      fringe.position.y = -0.5;
      tPivot.add(fringe);
      gradGroup.add(tPivot);
      tasselPivot = tPivot;

      // Rolled Diploma Scroll
      const scroll = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 1.05, 20)), parchmentMat);
      scroll.rotation.z = Math.PI / 2;
      scroll.rotation.y = 0.28;
      scroll.position.set(0.1, 0.34, 0.86);
      scroll.castShadow = true;
      gradGroup.add(scroll);

      const scrollBand = new THREE.Mesh(track(new THREE.CylinderGeometry(0.118, 0.118, 0.14, 20)), rubyMat);
      scrollBand.rotation.z = Math.PI / 2;
      scrollBand.rotation.y = 0.28;
      scrollBand.position.set(0.1, 0.34, 0.86);
      gradGroup.add(scrollBand);

      scene.add(gradGroup);
      const { glowGem } = buildInteractiveGiftBox(0.62, 1.15, 0.45, stageTopY);
      glowCoreMesh = glowGem;
    } else if (gift.occasion === 'thankyou') {
      // Botanical Gratitude Chest + Sculpted Botanical Blooms
      const { glowGem } = buildInteractiveGiftBox(0.92, 0, 0, stageTopY);
      glowCoreMesh = glowGem;

      const petalMat = track(
        new THREE.MeshStandardMaterial({ color: 0xd9f99d, roughness: 0.4, metalness: 0.08 })
      );
      const sageMat = track(
        new THREE.MeshStandardMaterial({ color: 0x2e5a44, roughness: 0.52, metalness: 0.06 })
      );
      const goldMat = track(
        new THREE.MeshStandardMaterial({ color: 0xc9a461, roughness: 0.25, metalness: 0.85 })
      );

      [-1.1, 1.1].forEach((bx) => {
        const bloom = new THREE.Group();
        bloom.position.set(bx, stageTopY, 0.35);
        const stem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.035, 0.045, 0.55, 12)), sageMat);
        stem.position.y = 0.275;
        bloom.add(stem);
        for (let p = 0; p < 6; p++) {
          const a = (p / 6) * Math.PI * 2;
          const petal = new THREE.Mesh(track(new THREE.SphereGeometry(0.16, 12, 12)), petalMat);
          petal.scale.set(1.2, 0.4, 0.7);
          petal.position.set(Math.cos(a) * 0.14, 0.58, Math.sin(a) * 0.14);
          petal.rotation.y = -a;
          bloom.add(petal);
        }
        const center = new THREE.Mesh(track(new THREE.SphereGeometry(0.1, 12, 12)), goldMat);
        center.position.y = 0.6;
        bloom.add(center);
        scene.add(bloom);
      });
    } else {
      // justbecause: Illuminated Sky Lanterns + Glass Terrarium Bell Dome + Surprise Box
      const { glowGem } = buildInteractiveGiftBox(0.76, -0.45, 0.35, stageTopY);
      glowCoreMesh = glowGem;

      const domeGroup = new THREE.Group();
      domeGroup.position.set(0.85, stageTopY, -0.15);
      const brassMat = track(
        new THREE.MeshStandardMaterial({ color: 0xc9a461, roughness: 0.25, metalness: 0.88 })
      );
      const domeBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.55, 0.6, 0.14, 28)), brassMat);
      domeBase.position.y = 0.07;
      domeGroup.add(domeBase);

      const crystal = new THREE.Mesh(
        track(new THREE.OctahedronGeometry(0.22, 0)),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xc4b5fd,
            emissive: 0x8b5cf6,
            emissiveIntensity: 0.85,
            roughness: 0.15,
            metalness: 0.3,
          })
        )
      );
      crystal.position.y = 0.42;
      domeGroup.add(crystal);
      rotatingHero = crystal;

      const glassDome = new THREE.Mesh(
        track(new THREE.SphereGeometry(0.52, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.65)),
        track(
          new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            roughness: 0.08,
            metalness: 0.05,
            transparent: true,
            opacity: 0.28,
            depthWrite: false,
            clearcoat: 1,
          })
        )
      );
      glassDome.position.y = 0.35;
      glassDome.renderOrder = 3;
      domeGroup.add(glassDome);
      scene.add(domeGroup);

      // 3 Floating Sky Lanterns
      const lanternPaperMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xffeed7,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.78,
          roughness: 0.45,
        })
      );
      [
        [-1.35, 2.15, -0.6],
        [0.05, 2.55, -1.1],
        [1.3, 2.05, 0.5],
      ].forEach(([lx, ly, lz]) => {
        const lan = new THREE.Group();
        lan.position.set(lx, ly, lz);
        const body = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.16, 0.46, 16)), lanternPaperMat);
        lan.add(body);
        scene.add(lan);
        floatingOrnaments.push(lan);
      });
    }

    // ==================== 3D FRAMED PHOTOGRAPH MEMORIES (User's Real Photos) ====================
    const photoCardsGroup = new THREE.Group();
    const activeMemories = gift.memories.length > 0 ? gift.memories.slice(0, 4) : [];
    const photoFrameMat = track(
      new THREE.MeshStandardMaterial({ color: palette.plinthTrimHex, roughness: 0.24, metalness: 0.85 })
    );

    activeMemories.forEach((mem, idx) => {
      const count = activeMemories.length;
      const angle = (idx / Math.max(count, 1)) * Math.PI * 1.4 - Math.PI * 0.7;
      const radius = 2.05;

      const cardGroup = new THREE.Group();
      cardGroup.position.set(
        Math.sin(angle) * radius,
        1.15 + (idx % 2) * 0.35,
        Math.cos(angle) * radius - 0.55
      );
      cardGroup.lookAt(0, 1.2, 0);

      const frame = new THREE.Mesh(track(new THREE.BoxGeometry(0.86, 1.02, 0.05)), photoFrameMat);
      frame.castShadow = true;
      frame.userData = { action: 'selectMemory', index: idx };
      cardGroup.add(frame);
      clickableTargets.push(frame);

      const photoTex = track(createPhotoCardTexture(mem.caption, mem.src));
      photoTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      const photoFace = new THREE.Mesh(
        track(new THREE.PlaneGeometry(0.76, 0.92)),
        track(new THREE.MeshStandardMaterial({ map: photoTex, roughness: 0.35, metalness: 0.05 }))
      );
      photoFace.position.z = 0.028;
      photoFace.userData = { action: 'selectMemory', index: idx };
      cardGroup.add(photoFace);
      clickableTargets.push(photoFace);

      photoCardsGroup.add(cardGroup);
      floatingOrnaments.push(cardGroup);
    });
    scene.add(photoCardsGroup);

    // ==================== INSTANCED PARTICLES (Snow / Confetti / Fireflies / Fireworks) ====================
    const particleCount = isMobile || isSoftwareGl ? 75 : 145;
    const pGeo = track(
      gift.occasion === 'christmas'
        ? new THREE.OctahedronGeometry(0.032, 0)
        : new THREE.BoxGeometry(0.045, 0.045, 0.015)
    );
    const pMat = track(
      new THREE.MeshBasicMaterial({
        color: palette.particleHex,
        transparent: true,
        opacity: 0.85,
      })
    );
    const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
    particles.frustumCulled = false;

    const pData = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 7.2,
      y: Math.random() * 4.5 + 0.3,
      z: (Math.random() - 0.5) * 7.2,
      speed: 0.25 + Math.random() * 0.45,
      phase: i * 0.7,
    }));

    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting on pointer tap/click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownX = 0;
    let pointerDownY = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (moved > 8) return; // ignore orbit drags

      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableTargets, false);
      if (hits.length > 0) {
        const hitAction = hits[0].object.userData;
        if (hitAction?.action === 'toggleBox') {
          setBoxUnwrapped((v) => !v);
        } else if (hitAction?.action === 'toggleCandle') {
          const idx = hitAction.index as number;
          setCandlesLit((prev) => {
            const copy = [...prev];
            copy[idx] = !copy[idx];
            return copy;
          });
        } else if (hitAction?.action === 'fireworks') {
          setFireworkTrigger((c) => c + 1);
        } else if (hitAction?.action === 'selectMemory') {
          setActiveMemoryIdx(hitAction.index as number);
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for mobile / tablet / desktop responsiveness
    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // Animation Loop with Software-WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || !gl.fenceSync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const s = stateRef.current;

      // Smooth Lid Opening with Exponential Damping
      if (giftBoxLidPivot) {
        const targetRotX = s.boxUnwrapped ? -Math.PI * 0.62 : 0;
        giftBoxLidPivot.rotation.x = THREE.MathUtils.damp(
          giftBoxLidPivot.rotation.x,
          targetRotX,
          6,
          delta
        );
      }

      if (glowCoreMesh) {
        glowCoreMesh.rotation.y += delta * 1.4;
        const targetScale = s.boxUnwrapped ? 1.25 : 0.7;
        const nextScale = THREE.MathUtils.damp(glowCoreMesh.scale.x, targetScale, 5, delta);
        glowCoreMesh.scale.setScalar(nextScale);
      }

      // Candle Flame Animation
      flameMeshes.forEach((flame, idx) => {
        const lit = s.candlesLit[idx];
        const target = lit ? 1 + Math.sin(elapsed * 12 + idx) * 0.14 : 0.001;
        const sc = THREE.MathUtils.damp(flame.scale.y, target, 10, delta);
        flame.scale.set(sc, sc, sc);
        flame.visible = sc > 0.02;
      });

      if (rotatingHero) {
        rotatingHero.rotation.y += delta * 0.65;
        rotatingHero.position.y += Math.sin(elapsed * 2) * 0.0012;
      }

      if (tasselPivot) {
        tasselPivot.rotation.z = Math.sin(elapsed * 2.2) * 0.18;
      }

      if (clockSecondHand && clockMinuteHand) {
        clockSecondHand.rotation.z = -elapsed * 0.85;
        clockMinuteHand.rotation.z = -elapsed * 0.07;
      }

      floatingOrnaments.forEach((orn, idx) => {
        orn.position.y += Math.sin(elapsed * 1.5 + idx * 1.3) * 0.0009;
      });

      // Firework pulse decay
      if (s.fireworkPulse > 0.01) {
        s.fireworkPulse = Math.max(0, s.fireworkPulse - delta * 0.45);
      }

      // Update Instanced Particles (Zero GC)
      for (let i = 0; i < particleCount; i++) {
        const p = pData[i];
        if (gift.occasion === 'christmas') {
          p.y -= p.speed * delta * 0.9;
          if (p.y < 0.2) p.y = 4.5;
        } else if (s.fireworkPulse > 0.05) {
          const burstScale = 1 + s.fireworkPulse * 1.2;
          _vec3.set(p.x * burstScale, p.y + Math.sin(elapsed * 3 + p.phase) * 0.25, p.z * burstScale);
        } else {
          p.y += Math.sin(elapsed + p.phase) * 0.12 * delta;
        }

        if (gift.occasion === 'christmas' || s.fireworkPulse <= 0.05) {
          _vec3.set(
            p.x + Math.sin(elapsed * 0.8 + p.phase) * 0.15,
            p.y,
            p.z + Math.cos(elapsed * 0.7 + p.phase) * 0.15
          );
        }

        _dummy.position.copy(_vec3);
        _dummy.rotation.set(elapsed + p.phase, elapsed * 0.8 + p.phase, 0);
        const pScale = s.boxUnwrapped || s.fireworkPulse > 0.05 ? 1.35 : 1;
        _dummy.scale.setScalar(pScale);
        _dummy.updateMatrix();
        particles.setMatrixAt(i, _dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      // Smooth Camera Preset Glides
      if (s.cameraAnimating) {
        if (s.cameraPreset === 'overview') {
          _targetPos.set(0, 3.2, isMobile ? 7.6 : 6.4);
          _targetLook.set(0, 1.05, 0);
        } else if (s.cameraPreset === 'closeup') {
          _targetPos.set(0.6, 2.0, 3.5);
          _targetLook.set(0, 0.95, 0);
        } else {
          _targetPos.set(-2.4, 2.2, 4.4);
          _targetLook.set(0, 1.25, -0.4);
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 5, delta);

        if (camera.position.distanceTo(_targetPos) < 0.05) {
          s.cameraAnimating = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      disposables.forEach((d) => {
        try {
          d.dispose();
        } catch {
          // ignore
        }
      });
      renderer.dispose();
    };
  }, [gift.occasion, memoriesKey, palette]);

  const recipientFirst = (gift.recipientName || 'Friend').split(' ')[0] || 'Friend';
  const memories = gift.memories.length > 0 ? gift.memories : [];
  const selectedMemory = memories[Math.min(activeMemoryIdx, Math.max(0, memories.length - 1))];

  const litCount = candlesLit.filter(Boolean).length;
  const primaryActionLabel =
    gift.occasion === 'birthday'
      ? litCount === 0
        ? 'Relight Candles'
        : 'Blow Out Candles'
      : gift.occasion === 'newyear'
        ? 'Launch 3D Fireworks'
        : boxUnwrapped
          ? 'Close 3D Gift Box'
          : 'Unwrap 3D Gift Box';

  const handlePrimarySceneAction = () => {
    if (gift.occasion === 'birthday') {
      if (litCount === 0) {
        setCandlesLit([true, true, true, true, true]);
      } else {
        setCandlesLit([false, false, false, false, false]);
        setBoxUnwrapped(true);
      }
    } else if (gift.occasion === 'newyear') {
      setFireworkTrigger((c) => c + 1);
      setBoxUnwrapped(true);
    } else {
      setBoxUnwrapped((v) => !v);
    }
  };

  return (
    <div className="flex flex-col gap-12">
      {/* FULL-WIDTH INTERACTIVE 3D WEBGL STAGE */}
      <section
        aria-label={`Interactive 3D ${meta.title} Experience`}
        className="relative w-full h-[500px] sm:h-[580px] lg:h-[640px] rounded-2xl overflow-hidden shadow-2xl border border-champagne-gold/40 bg-[#141312]"
      >
        {/* Dedicated isolated mount ref for WebGL canvas */}
        <div ref={mountRef} className="w-full h-full touch-none cursor-grab active:cursor-grabbing" />

        {/* Fallback if WebGL disabled/lost */}
        {webglError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-deep-plum to-midnight-blue text-warm-ivory gap-4">
            <MaterialIcon name="view_in_ar" className="text-display-md text-champagne-gold" />
            <h2 className="font-display text-headline-md">{gift.greetingHeadline}</h2>
            <p className="font-body text-body-md text-champagne-tint max-w-md">
              Hardware 3D preview is paused in this browser view—explore your personalised letter and photo keepsakes below.
            </p>
          </div>
        )}

        {/* Top-Left Minimal Spec Header (Unobstructed Center Viewport) */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4 z-10">
          <div
            className="pointer-events-auto rounded-2xl px-4 py-3 border border-white/15 shadow-lg max-w-md"
            style={{ backgroundColor: 'rgba(18, 16, 22, 0.78)' }}
          >
            <div className="flex items-center gap-2 text-xs text-champagne-tint font-label">
              <span>{meta.title}</span>
              <span aria-hidden="true">·</span>
              <span>Interactive 3D</span>
              {isPreviewBanner && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Preview</span>
                </>
              )}
            </div>
            <h1 className="font-display text-headline-sm sm:text-headline-md text-warm-ivory leading-tight mt-0.5">
              {gift.greetingHeadline || meta.defaultGreeting(recipientFirst)}
            </h1>
            <p className="font-body text-body-sm text-warm-ivory/80 mt-0.5">
              Drag to orbit · Scroll or pinch to zoom · Tap 3D objects to interact
            </p>
          </div>

          {selectedMemory && (
            <div
              className="hidden md:flex pointer-events-auto rounded-2xl p-2.5 border border-white/15 shadow-lg items-center gap-3 max-w-xs"
              style={{ backgroundColor: 'rgba(18, 16, 22, 0.82)' }}
            >
              <SafeImage
                src={selectedMemory.src}
                alt={selectedMemory.caption}
                className="w-12 h-12 rounded-lg object-cover shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-champagne-gold">
                  3D Memory Frame {activeMemoryIdx + 1}
                </span>
                <span className="font-body text-body-sm text-warm-ivory truncate">
                  {selectedMemory.caption}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Bottom Control Dock (Zero Backdrop-Blur Over WebGL) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 w-[94%] max-w-3xl pointer-events-none">
          <button
            type="button"
            onClick={() => setControlsCollapsed((v) => !v)}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 text-warm-ivory font-label text-label-sm shadow-md"
            style={{ backgroundColor: 'rgba(18, 16, 22, 0.85)' }}
          >
            <MaterialIcon
              name={controlsCollapsed ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
              className="text-body-sm"
            />
            <span>{controlsCollapsed ? 'Show 3D Controls' : 'Hide Controls'}</span>
          </button>

          {!controlsCollapsed && (
            <div
              className="pointer-events-auto w-full rounded-2xl border border-white/20 p-2.5 sm:p-3 shadow-2xl flex flex-wrap items-center justify-between gap-2.5"
              style={{ backgroundColor: 'rgba(18, 16, 22, 0.88)' }}
            >
              {/* Primary 3D Interaction Button */}
              <button
                type="button"
                onClick={handlePrimarySceneAction}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-champagne-gold text-light-on-background font-label text-label-sm hover:bg-champagne-tint transition-colors whitespace-nowrap shrink-0"
              >
                <MaterialIcon
                  name={
                    gift.occasion === 'birthday'
                      ? 'cake'
                      : gift.occasion === 'newyear'
                        ? 'flare'
                        : 'redeem'
                  }
                  filled
                  className="text-body-md"
                />
                <span>{primaryActionLabel}</span>
              </button>

              {/* Camera Presets */}
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'closeup', label: 'Close-Up' },
                    { id: 'memories', label: '3D Frames' },
                  ] as { id: CameraPreset; label: string }[]
                ).map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => handleSelectCamera(cam.id)}
                    className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors whitespace-nowrap ${
                      cameraPreset === cam.id
                        ? 'bg-warm-ivory text-light-primary'
                        : 'text-warm-ivory/80 hover:text-warm-ivory'
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>

              {/* Music Control */}
              <button
                type="button"
                onClick={() => onToggleMusic(gift.song)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/20 text-warm-ivory font-label text-label-sm hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <MaterialIcon
                  name={musicPlaying ? 'pause_circle' : 'play_circle'}
                  filled
                  className="text-champagne-gold text-body-md"
                />
                <span>{musicPlaying ? 'Pause' : 'Play'} · {gift.song.split(' ')[0]}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CHAPTER 2: PERSONALISED LETTER & GREETING DETAILS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <article className="lg:col-span-7 rounded-2xl bg-warm-ivory/95 border border-champagne-gold/45 p-7 sm:p-9 shadow-xl flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/40 pb-4">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
                For {gift.recipientName} · {gift.specialDate}
              </span>
              <h2 className="font-display text-headline-md text-light-primary">
                A Personal Note From {gift.senderName}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setLetterOpen((v) => !v)}
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              {letterOpen ? 'Seal Letter' : 'Unseal Letter'}
            </button>
          </div>

          {letterOpen ? (
            <div className="flex flex-col gap-4">
              <p className="font-display italic text-headline-sm text-light-primary">
                Dearest {recipientFirst},
              </p>
              <p className="font-body text-body-lg text-light-on-surface leading-relaxed">
                {gift.letterBody}
              </p>
              {gift.extraMessage && (
                <p className="font-body text-body-md text-light-on-surface-variant italic">
                  “{gift.extraMessage}”
                </p>
              )}
              <div className="pt-4 border-t border-light-outline-variant/40 flex items-center justify-between">
                <span className="font-display italic text-headline-sm text-light-secondary">
                  {gift.closingMessage}
                </span>
                <MaterialIcon name="verified" filled className="text-champagne-gold text-title-lg" />
              </div>
            </div>
          ) : (
            <div className="py-10 text-center flex flex-col items-center gap-3">
              <MaterialIcon name="mark_email_unread" filled className="text-display-md text-champagne-gold" />
              <p className="font-display text-headline-sm text-light-primary">
                Wax-sealed keepsake letter waiting for {recipientFirst}
              </p>
            </div>
          )}
        </article>

        {/* CHAPTER 3: FINAL SURPRISE REVEAL & TIMELINE */}
        <article className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-soft-lavender via-blush-pink/60 to-champagne-tint/60 border border-champagne-gold/45 p-7 sm:p-9 shadow-xl flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Inside the 3D Gift Box
            </span>
            <h2 className="font-display text-headline-md text-light-primary">
              {surpriseOpen ? 'Surprise Unlocked!' : 'Tap to Unwrap Your Surprise'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {meta.threeDHighlights}
            </p>
          </div>

          {!surpriseOpen ? (
            <button
              type="button"
              onClick={() => {
                setSurpriseOpen(true);
                setBoxUnwrapped(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-lg hover:bg-light-primary-container transition-colors"
            >
              <MaterialIcon name="redeem" filled className="text-body-md text-champagne-gold" />
              <span>Open Final Surprise</span>
            </button>
          ) : (
            <div className="rounded-xl bg-light-surface-container-lowest/95 border border-champagne-gold/60 p-5 shadow-md flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-secondary">Gift Unlocked</span>
              <h3 className="font-headline text-headline-sm text-light-primary">
                {gift.surpriseTitle || meta.defaultSurpriseTitle}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {gift.surpriseSubtitle || meta.defaultSurpriseSubtitle}
              </p>
            </div>
          )}

          {memories.length > 0 && (
            <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-primary">
                3D Gallery Photos ({memories.length})
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {memories.slice(0, 6).map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setActiveMemoryIdx(idx);
                      handleSelectCamera('memories');
                    }}
                    className={`rounded-lg overflow-hidden border-2 transition-transform hover:-translate-y-0.5 ${
                      activeMemoryIdx === idx ? 'border-light-primary' : 'border-transparent'
                    }`}
                  >
                    <SafeImage src={m.src} alt={m.caption} className="w-full h-16 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>
    </div>
  );
};
