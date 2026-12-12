import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  CAKE_DESIGNS,
  CHARACTER_OPTIONS,
  CharacterChoiceId,
  GiftDraft,
} from '../../data/everafterData';
import { MaterialIcon } from '../MaterialIcon';

// Pre-allocated math helpers at module scope (Zero GC inside render loop)
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _dummy = new THREE.Object3D();

export interface BirthdayThreeDStageProps {
  gift: GiftDraft;
  sceneIndex: number; // 0..5
  candlesLit: boolean[];
  envelopeOpen: boolean;
  celebrating: boolean;
  activePhotoIdx: number;
  fireworkSignal: number;
  onToggleCandle: (idx: number) => void;
  onOpenEnvelope: () => void;
  onSelectMemory: (idx: number) => void;
  onLaunchFirework: () => void;
  onToggleSurpriseBox?: () => void;
  surpriseOpen?: boolean;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0,0,0,0.48)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.16)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

function createPolaroidTexture(caption: string, imageSrc?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const drawFallback = () => {
    if (!ctx) return;
    ctx.fillStyle = '#FDF9F6';
    ctx.fillRect(0, 0, 512, 600);
    const g = ctx.createLinearGradient(34, 34, 478, 460);
    g.addColorStop(0, '#FBE8EE');
    g.addColorStop(1, '#E8C17B');
    ctx.fillStyle = g;
    ctx.fillRect(34, 34, 444, 435);
    ctx.fillStyle = '#31032C';
    ctx.font = 'italic 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText((caption || 'Birthday Memory').slice(0, 26), 256, 535);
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
        const pad = 32;
        const boxW = 512 - pad * 2;
        const boxH = 444;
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
        ctx.font = 'italic 600 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText((caption || 'Memory').slice(0, 28), 256, 536);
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
  const s = new THREE.Shape();
  s.moveTo(0, 0.25 * scale);
  s.bezierCurveTo(0, 0.25 * scale, -0.05 * scale, 0.55 * scale, -0.3 * scale, 0.55 * scale);
  s.bezierCurveTo(-0.65 * scale, 0.55 * scale, -0.65 * scale, 0.1 * scale, -0.65 * scale, 0.1 * scale);
  s.bezierCurveTo(-0.65 * scale, -0.25 * scale, -0.28 * scale, -0.52 * scale, 0, -0.75 * scale);
  s.bezierCurveTo(0.28 * scale, -0.52 * scale, 0.65 * scale, -0.25 * scale, 0.65 * scale, 0.1 * scale);
  s.bezierCurveTo(0.65 * scale, 0.1 * scale, 0.65 * scale, 0.55 * scale, 0.3 * scale, 0.55 * scale);
  s.bezierCurveTo(0.05 * scale, 0.55 * scale, 0, 0.25 * scale, 0, 0.25 * scale);
  return s;
}

export const BirthdayThreeDStage: React.FC<BirthdayThreeDStageProps> = ({
  gift,
  sceneIndex,
  candlesLit,
  envelopeOpen,
  celebrating,
  activePhotoIdx,
  fireworkSignal,
  onToggleCandle,
  onOpenEnvelope,
  onSelectMemory,
  onLaunchFirework,
  onToggleSurpriseBox,
  surpriseOpen = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const callbacksRef = useRef({
    onToggleCandle,
    onOpenEnvelope,
    onSelectMemory,
    onLaunchFirework,
    onToggleSurpriseBox,
  });
  callbacksRef.current = {
    onToggleCandle,
    onOpenEnvelope,
    onSelectMemory,
    onLaunchFirework,
    onToggleSurpriseBox,
  };

  const liveRef = useRef({
    sceneIndex,
    sceneChanged: false,
    candlesLit,
    envelopeOpen,
    celebrating,
    activePhotoIdx,
    surpriseOpen,
    fireworkPulse: 0,
  });

  useEffect(() => {
    if (liveRef.current.sceneIndex !== sceneIndex) {
      liveRef.current.sceneIndex = sceneIndex;
      liveRef.current.sceneChanged = true;
    }
  }, [sceneIndex]);

  useEffect(() => {
    liveRef.current.candlesLit = candlesLit;
  }, [candlesLit]);

  useEffect(() => {
    liveRef.current.envelopeOpen = envelopeOpen;
  }, [envelopeOpen]);

  useEffect(() => {
    liveRef.current.celebrating = celebrating;
  }, [celebrating]);

  useEffect(() => {
    liveRef.current.activePhotoIdx = activePhotoIdx;
  }, [activePhotoIdx]);

  useEffect(() => {
    liveRef.current.surpriseOpen = surpriseOpen;
  }, [surpriseOpen]);

  useEffect(() => {
    if (fireworkSignal > 0) {
      liveRef.current.fireworkPulse = 1.0;
    }
  }, [fireworkSignal]);

  const stageKey = useMemo(
    () =>
      [
        gift.cakeDesign || 'velvet-berry',
        gift.characterChoice || 'teddy',
        gift.decorationStyle || 'balloons-gold',
        gift.memories.map((m) => `${m.id}:${m.caption}:${m.src.slice(0, 32)}`).join('|'),
      ].join('::'),
    [gift.cakeDesign, gift.characterChoice, gift.decorationStyle, gift.memories]
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setWebglError(false);

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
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

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 340);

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

    const bgColor =
      gift.decorationStyle === 'starlight-pastel'
        ? 0x1a1433
        : gift.decorationStyle === 'garden-confetti'
          ? 0x2e1326
          : 0x241225;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(bgColor);
    scene.fog = new THREE.FogExp2(bgColor, 0.048);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    camera.position.set(0, 2.8, isMobile ? 7.2 : 6.0);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 11.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.set(0, 1.05, 0);
    controls.autoRotate = false;

    controls.addEventListener('start', () => {
      liveRef.current.sceneChanged = false;
    });

    // Studio 3-point lighting (1 key shadow caster)
    const hemi = new THREE.HemisphereLight(0xffe8f4, bgColor, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e2, 2.2);
    keyLight.position.set(4.5, 7.2, 5.2);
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

    const rimLight = new THREE.DirectionalLight(0xe8c17b, 1.25);
    rimLight.position.set(-4.5, 4.2, -5.0);
    scene.add(rimLight);

    const candleWarmLight = new THREE.PointLight(0xffcb6b, 1.8, 6);
    candleWarmLight.position.set(0, 2.4, 0.3);
    scene.add(candleWarmLight);

    const disposables: { dispose: () => void }[] = [envTarget];
    const track = <T extends { dispose: () => void }>(res: T): T => {
      disposables.push(res);
      return res;
    };

    // Grounded Contact Shadow & Plinth Stage
    const shadowTex = track(createContactShadowTexture());
    const contactPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(7.2, 7.2)),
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

    const plinthBase = new THREE.Mesh(
      track(new THREE.CylinderGeometry(2.55, 2.75, 0.24, 48)),
      track(new THREE.MeshStandardMaterial({ color: 0xfbe8ee, roughness: 0.42, metalness: 0.12 }))
    );
    plinthBase.position.y = 0.12;
    plinthBase.receiveShadow = true;
    scene.add(plinthBase);

    const plinthTrim = new THREE.Mesh(
      track(new THREE.TorusGeometry(2.54, 0.045, 16, 64)),
      track(new THREE.MeshStandardMaterial({ color: 0xc9a461, roughness: 0.2, metalness: 0.88 }))
    );
    plinthTrim.rotation.x = Math.PI / 2;
    plinthTrim.position.y = 0.245;
    scene.add(plinthTrim);

    const stageTopY = 0.24;
    const clickableTargets: THREE.Object3D[] = [];

    // Shared Helper to build a cute composite 3D character
    function buildCompositeCharacter(choice: CharacterChoiceId, holdingEnvelope = false) {
      const cfg = CHARACTER_OPTIONS.find((c) => c.id === choice) || CHARACTER_OPTIONS[0];
      const charGroup = new THREE.Group();
      const furMat = track(new THREE.MeshStandardMaterial({ color: cfg.furNum, roughness: 0.65, metalness: 0.04 }));
      const accentMat = track(new THREE.MeshStandardMaterial({ color: cfg.accentNum, roughness: 0.52, metalness: 0.06 }));
      const muzzleMat = track(
        new THREE.MeshStandardMaterial({
          color: choice === 'teddy' ? 0xf3dec9 : choice === 'puppy' ? 0xfcebd5 : 0xffffff,
          roughness: 0.58,
        })
      );
      const darkMat = track(new THREE.MeshStandardMaterial({ color: 0x261522, roughness: 0.22 }));
      const goldMat = track(new THREE.MeshStandardMaterial({ color: 0xe8c17b, roughness: 0.22, metalness: 0.85 }));
      const partyHatMat = track(new THREE.MeshStandardMaterial({ color: 0xd96b8a, roughness: 0.35 }));

      // Torso
      const torso = new THREE.Mesh(track(new THREE.SphereGeometry(0.46, 22, 22)), furMat);
      torso.scale.set(1, 1.15, 0.92);
      torso.position.y = 0.56;
      torso.castShadow = true;
      charGroup.add(torso);

      const belly = new THREE.Mesh(track(new THREE.SphereGeometry(0.32, 18, 18)), muzzleMat);
      belly.scale.set(0.95, 1.05, 0.48);
      belly.position.set(0, 0.54, 0.28);
      charGroup.add(belly);

      // Head
      const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.42, 24, 24)), furMat);
      head.position.y = 1.24;
      head.castShadow = true;
      charGroup.add(head);

      const muzzle = new THREE.Mesh(track(new THREE.SphereGeometry(0.18, 16, 16)), muzzleMat);
      muzzle.scale.set(1.1, 0.82, 0.85);
      muzzle.position.set(0, 1.16, 0.34);
      charGroup.add(muzzle);

      const nose = new THREE.Mesh(track(new THREE.SphereGeometry(0.055, 12, 12)), darkMat);
      nose.position.set(0, 1.21, 0.49);
      charGroup.add(nose);

      // Eyes
      [-0.14, 0.14].forEach((ex) => {
        const eye = new THREE.Mesh(track(new THREE.SphereGeometry(0.045, 12, 12)), darkMat);
        eye.position.set(ex, 1.31, 0.37);
        charGroup.add(eye);
      });

      // Ears
      if (choice === 'bunny') {
        [-0.18, 0.18].forEach((ex, i) => {
          const ear = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.09, 0.42, 8, 14)), furMat);
          ear.position.set(ex, 1.82, -0.02);
          ear.rotation.z = i === 0 ? 0.16 : -0.16;
          charGroup.add(ear);
        });
      } else if (choice === 'puppy') {
        [-0.36, 0.36].forEach((ex, i) => {
          const ear = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.09, 0.28, 8, 12)), accentMat);
          ear.position.set(ex, 1.2, 0.04);
          ear.rotation.z = i === 0 ? 0.38 : -0.38;
          charGroup.add(ear);
        });
      } else {
        [-0.31, 0.31].forEach((ex) => {
          const ear = new THREE.Mesh(
            track(new THREE.SphereGeometry(0.15, 14, 14)),
            choice === 'panda' ? darkMat : furMat
          );
          ear.position.set(ex, 1.58, 0);
          charGroup.add(ear);
        });
      }

      // Party Hat
      const hat = new THREE.Mesh(track(new THREE.ConeGeometry(0.18, 0.38, 18)), partyHatMat);
      hat.position.set(0, 1.8, 0);
      charGroup.add(hat);
      const pom = new THREE.Mesh(track(new THREE.SphereGeometry(0.06, 12, 12)), goldMat);
      pom.position.set(0, 2.0, 0);
      charGroup.add(pom);

      // Arms
      const leftArm = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.1, 0.28, 8, 12)), furMat);
      leftArm.position.set(-0.46, 0.72, 0.12);
      leftArm.rotation.z = 0.55;
      charGroup.add(leftArm);

      const rightArm = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.1, 0.28, 8, 12)), furMat);
      rightArm.position.set(0.46, 0.72, 0.12);
      rightArm.rotation.z = -0.55;
      charGroup.add(rightArm);

      // Feet
      [-0.2, 0.2].forEach((fx) => {
        const foot = new THREE.Mesh(track(new THREE.SphereGeometry(0.15, 14, 14)), furMat);
        foot.scale.set(1, 0.65, 1.35);
        foot.position.set(fx, 0.12, 0.14);
        charGroup.add(foot);
      });

      // Envelope for Scene 2
      let flapPivot: THREE.Group | null = null;
      if (holdingEnvelope) {
        const envGroup = new THREE.Group();
        envGroup.position.set(0, 0.68, 0.54);
        envGroup.rotation.x = -0.25;

        const paperMat = track(new THREE.MeshStandardMaterial({ color: 0xfdf9f6, roughness: 0.45 }));
        const rubySealMat = track(new THREE.MeshStandardMaterial({ color: 0x9e1b32, roughness: 0.28, metalness: 0.2 }));

        const envBody = new THREE.Mesh(track(new THREE.BoxGeometry(0.84, 0.56, 0.06)), paperMat);
        envBody.castShadow = true;
        envBody.userData = { action: 'openEnvelope' };
        envGroup.add(envBody);
        clickableTargets.push(envBody);

        const trimBorder = new THREE.Mesh(track(new THREE.BoxGeometry(0.88, 0.6, 0.04)), goldMat);
        trimBorder.position.z = -0.01;
        envGroup.add(trimBorder);

        flapPivot = new THREE.Group();
        flapPivot.position.set(0, 0.28, 0.035);
        const flapMesh = new THREE.Mesh(track(new THREE.BoxGeometry(0.82, 0.3, 0.02)), paperMat);
        flapMesh.position.set(0, -0.15, 0);
        flapMesh.userData = { action: 'openEnvelope' };
        flapPivot.add(flapMesh);
        clickableTargets.push(flapMesh);

        const seal = new THREE.Mesh(track(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 20)), rubySealMat);
        seal.rotation.x = Math.PI / 2;
        seal.position.set(0, -0.26, 0.02);
        seal.userData = { action: 'openEnvelope' };
        flapPivot.add(seal);
        clickableTargets.push(seal);

        envGroup.add(flapPivot);
        charGroup.add(envGroup);
      }

      return { charGroup, leftArm, rightArm, flapPivot };
    }

    // ==================== 6 SCENE GROUPS ====================
    const sceneGroups: THREE.Group[] = Array.from({ length: 6 }, () => new THREE.Group());
    sceneGroups.forEach((g, idx) => {
      g.visible = idx === liveRef.current.sceneIndex;
      scene.add(g);
    });

    // Helper for Interactive Gift Box
    function makeGiftBox(scale = 1, boxColor = 0xd96b8a) {
      const boxGroup = new THREE.Group();
      boxGroup.scale.setScalar(scale);

      const velvet = track(new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.5, metalness: 0.08 }));
      const ribbon = track(new THREE.MeshStandardMaterial({ color: 0xe8c17b, roughness: 0.22, metalness: 0.85 }));

      const base = new THREE.Mesh(track(new THREE.BoxGeometry(1.16, 0.8, 1.16)), velvet);
      base.position.y = 0.4;
      base.castShadow = true;
      base.userData = { action: 'toggleSurprise' };
      boxGroup.add(base);
      clickableTargets.push(base);

      const s1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.81, 1.19)), ribbon);
      s1.position.y = 0.4;
      boxGroup.add(s1);
      const s2 = new THREE.Mesh(track(new THREE.BoxGeometry(1.19, 0.81, 0.18)), ribbon);
      s2.position.y = 0.4;
      boxGroup.add(s2);

      const gem = new THREE.Mesh(
        track(new THREE.OctahedronGeometry(0.28, 1)),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xf4cf67,
            emissive: 0xe8b942,
            emissiveIntensity: 0.9,
            roughness: 0.18,
            metalness: 0.7,
          })
        )
      );
      gem.position.y = 0.6;
      boxGroup.add(gem);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.82, -0.58);
      const lid = new THREE.Mesh(track(new THREE.BoxGeometry(1.26, 0.2, 1.26)), velvet);
      lid.position.set(0, 0.1, 0.58);
      lid.userData = { action: 'toggleSurprise' };
      lidPivot.add(lid);
      clickableTargets.push(lid);

      const knot = new THREE.Mesh(track(new THREE.SphereGeometry(0.11, 14, 14)), ribbon);
      knot.position.set(0, 0.25, 0.58);
      lidPivot.add(knot);
      boxGroup.add(lidPivot);

      return { boxGroup, lidPivot, gem };
    }

    // ---------- SCENE 0: MAGICAL WELCOME ----------
    const welcomeBalloons: THREE.Object3D[] = [];
    const { boxGroup: welcomeBox } = makeGiftBox(0.95, 0xd96b8a);
    welcomeBox.position.set(0, stageTopY, 0);
    sceneGroups[0].add(welcomeBox);

    const welcomeChar = buildCompositeCharacter(gift.characterChoice || 'teddy', false);
    welcomeChar.charGroup.position.set(-1.15, stageTopY, 0.35);
    welcomeChar.charGroup.rotation.y = 0.35;
    sceneGroups[0].add(welcomeChar.charGroup);

    const balloonColors = [0xf4a6c0, 0xd8b4fe, 0xfde68a, 0xfb7185, 0x93c5fd];
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Group();
      b.position.set(-1.5 + i * 0.75, 2.25 + (i % 2) * 0.45, -0.9 + (i % 3) * 0.45);
      const bulb = new THREE.Mesh(
        track(new THREE.SphereGeometry(0.24, 20, 20)),
        track(new THREE.MeshStandardMaterial({ color: balloonColors[i], roughness: 0.18, metalness: 0.18 }))
      );
      bulb.scale.set(1, 1.22, 1);
      b.add(bulb);
      const str = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.006, 0.006, 0.95, 6)),
        track(new THREE.MeshStandardMaterial({ color: 0xe8c17b, metalness: 0.8 }))
      );
      str.position.y = -0.7;
      b.add(str);
      sceneGroups[0].add(b);
      welcomeBalloons.push(b);
    }

    // ---------- SCENE 1: INTERACTIVE BIRTHDAY CAKE ----------
    const cakeDesign = CAKE_DESIGNS.find((c) => c.id === gift.cakeDesign) || CAKE_DESIGNS[0];
    const cakeGroup = new THREE.Group();
    cakeGroup.position.set(0, stageTopY, 0);

    const baseCakeMat = track(
      new THREE.MeshStandardMaterial({ color: cakeDesign.baseNum, roughness: 0.45, metalness: 0.05 })
    );
    const frostMat = track(
      new THREE.MeshStandardMaterial({ color: cakeDesign.frostingNum, roughness: 0.38, metalness: 0.08 })
    );
    const trimMat = track(
      new THREE.MeshStandardMaterial({ color: cakeDesign.trimNum, roughness: 0.22, metalness: 0.85 })
    );

    const stand = new THREE.Mesh(track(new THREE.CylinderGeometry(1.38, 1.15, 0.14, 40)), trimMat);
    stand.position.y = 0.07;
    stand.receiveShadow = true;
    cakeGroup.add(stand);

    const tier1 = new THREE.Mesh(track(new THREE.CylinderGeometry(1.12, 1.16, 0.56, 40)), baseCakeMat);
    tier1.position.y = 0.42;
    tier1.castShadow = true;
    tier1.receiveShadow = true;
    cakeGroup.add(tier1);

    const tier2 = new THREE.Mesh(track(new THREE.CylinderGeometry(0.82, 0.85, 0.5, 36)), frostMat);
    tier2.position.y = 0.95;
    tier2.castShadow = true;
    cakeGroup.add(tier2);

    const tier3 = new THREE.Mesh(track(new THREE.CylinderGeometry(0.56, 0.58, 0.42, 32)), baseCakeMat);
    tier3.position.y = 1.41;
    tier3.castShadow = true;
    cakeGroup.add(tier3);

    const pearlGeo = track(new THREE.SphereGeometry(0.045, 10, 10));
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const p = new THREE.Mesh(pearlGeo, trimMat);
      p.position.set(Math.cos(a) * 1.11, 0.7, Math.sin(a) * 1.11);
      cakeGroup.add(p);
    }

    const flameMeshes: THREE.Mesh[] = [];
    const smokeMeshes: THREE.Mesh[] = [];
    const candleStickColors = [0xd96b8a, 0xe8c17b, 0xc4b5fd, 0xf472b6, 0xffe099];
    const flameGeo = track(new THREE.ConeGeometry(0.055, 0.17, 14));
    const flameMat = track(new THREE.MeshBasicMaterial({ color: 0xffcf56 }));
    const smokeGeo = track(new THREE.SphereGeometry(0.065, 10, 10));
    const smokeMat = track(
      new THREE.MeshBasicMaterial({ color: 0xe6e0ee, transparent: true, opacity: 0.55 })
    );

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const cx = Math.cos(a) * 0.34;
      const cz = Math.sin(a) * 0.34;

      const candle = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.038, 0.04, 0.4, 14)),
        track(new THREE.MeshStandardMaterial({ color: candleStickColors[i], roughness: 0.35 }))
      );
      candle.position.set(cx, 1.82, cz);
      candle.castShadow = true;
      candle.userData = { action: 'toggleCandle', index: i };
      cakeGroup.add(candle);
      clickableTargets.push(candle);

      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(cx, 2.1, cz);
      flame.userData = { action: 'toggleCandle', index: i };
      cakeGroup.add(flame);
      flameMeshes.push(flame);
      clickableTargets.push(flame);

      const smoke = new THREE.Mesh(smokeGeo, smokeMat);
      smoke.position.set(cx, 2.08, cz);
      smoke.visible = false;
      cakeGroup.add(smoke);
      smokeMeshes.push(smoke);
    }

    sceneGroups[1].add(cakeGroup);

    // ---------- SCENE 2: PERSONAL LETTER & CHARACTER ----------
    const letterChar = buildCompositeCharacter(gift.characterChoice || 'teddy', true);
    letterChar.charGroup.position.set(0, stageTopY, 0);
    sceneGroups[2].add(letterChar.charGroup);

    // ---------- SCENE 3: PHOTO MEMORIES GALLERY ----------
    const memoryCards: THREE.Group[] = [];
    const photos = gift.memories.slice(0, 6);
    const frameMat = track(new THREE.MeshStandardMaterial({ color: 0xc9a461, roughness: 0.22, metalness: 0.86 }));

    photos.forEach((mem, idx) => {
      const card = new THREE.Group();
      const count = Math.max(photos.length, 1);
      const angle = (idx / count) * Math.PI * 1.4 - Math.PI * 0.7;
      const radius = 1.95;
      card.position.set(Math.sin(angle) * radius, 1.28 + (idx % 2) * 0.26, Math.cos(angle) * radius - 0.35);
      card.lookAt(0, 1.25, 0.4);

      const backing = new THREE.Mesh(track(new THREE.BoxGeometry(0.95, 1.12, 0.05)), frameMat);
      backing.castShadow = true;
      backing.userData = { action: 'selectMemory', index: idx };
      card.add(backing);
      clickableTargets.push(backing);

      const tex = track(createPolaroidTexture(mem.caption, mem.src));
      tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      const face = new THREE.Mesh(
        track(new THREE.PlaneGeometry(0.84, 1.0)),
        track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.05 }))
      );
      face.position.z = 0.028;
      face.userData = { action: 'selectMemory', index: idx };
      card.add(face);
      clickableTargets.push(face);

      sceneGroups[3].add(card);
      memoryCards.push(card);
    });

    // Floating 3D Hearts in Scene 3
    const heartGeo = track(
      new THREE.ExtrudeGeometry(createHeartShape(0.28), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2,
      })
    );
    heartGeo.center();
    const heartMat = track(
      new THREE.MeshPhysicalMaterial({ color: 0xe11d48, roughness: 0.15, clearcoat: 1, emissive: 0x4c0519, emissiveIntensity: 0.35 })
    );
    const floatingHearts: THREE.Mesh[] = [];
    [
      [-0.9, 2.25, 0],
      [0, 2.45, -0.4],
      [0.95, 2.15, 0.15],
    ].forEach(([hx, hy, hz]) => {
      const h = new THREE.Mesh(heartGeo, heartMat);
      h.position.set(hx, hy, hz);
      sceneGroups[3].add(h);
      floatingHearts.push(h);
    });

    // ---------- SCENE 4: FRIENDS & CELEBRATION TROUPE ----------
    const mainChoice = gift.characterChoice || 'teddy';
    const troupeIds: CharacterChoiceId[] = [
      mainChoice === 'bunny' ? 'teddy' : 'bunny',
      mainChoice,
      mainChoice === 'puppy' ? 'panda' : 'puppy',
    ];
    const troupe = troupeIds.map((cid, idx) => {
      const built = buildCompositeCharacter(cid, false);
      built.charGroup.position.set((idx - 1) * 1.25, stageTopY, idx === 1 ? 0.2 : -0.25);
      built.charGroup.scale.setScalar(idx === 1 ? 1.02 : 0.84);
      sceneGroups[4].add(built.charGroup);
      return built;
    });

    // ---------- SCENE 5: GRAND FINALE (SURPRISE BOX + 3D FIREWORK BURSTS) ----------
    const finaleBox = makeGiftBox(1.12, 0x9e1b32);
    finaleBox.boxGroup.position.set(0, stageTopY, 0);
    sceneGroups[5].add(finaleBox.boxGroup);

    const fireworkCount = isMobile || isSoftwareGl ? 64 : 120;
    const fwMesh = new THREE.InstancedMesh(
      track(new THREE.SphereGeometry(0.042, 8, 8)),
      track(new THREE.MeshBasicMaterial({ color: 0xfde047 })),
      fireworkCount
    );
    fwMesh.frustumCulled = false;
    const fwData = Array.from({ length: fireworkCount }, (_, i) => {
      const theta = (i / fireworkCount) * Math.PI * 6;
      const phi = Math.acos(1 - ((i + 0.5) / fireworkCount) * 2);
      return {
        vx: Math.sin(phi) * Math.cos(theta),
        vy: Math.cos(phi),
        vz: Math.sin(phi) * Math.sin(theta),
        radius: 0.65 + (i % 5) * 0.36,
        phase: (i % 7) * 0.14,
      };
    });
    sceneGroups[5].add(fwMesh);

    // Ambient Starlight / Confetti Particles across all scenes
    const ambientCount = isMobile || isSoftwareGl ? 60 : 110;
    const ambientParticles = new THREE.InstancedMesh(
      track(new THREE.BoxGeometry(0.04, 0.04, 0.015)),
      track(new THREE.MeshBasicMaterial({ color: 0xffd6e6, transparent: true, opacity: 0.85 })),
      ambientCount
    );
    ambientParticles.frustumCulled = false;
    const ambData = Array.from({ length: ambientCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 7.2,
      y: Math.random() * 4.4 + 0.3,
      z: (Math.random() - 0.5) * 7.2,
      speed: 0.22 + Math.random() * 0.4,
      phase: i * 0.6,
    }));
    scene.add(ambientParticles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster pointer handlers
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;

      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const activeGroup = sceneGroups[liveRef.current.sceneIndex];
      const hits = raycaster.intersectObjects(activeGroup ? activeGroup.children : clickableTargets, true);

      if (hits.length > 0) {
        const hitObj = hits[0].object;
        const data = hitObj.userData;
        if (data?.action === 'toggleCandle') {
          callbacksRef.current.onToggleCandle(data.index as number);
          return;
        }
        if (data?.action === 'openEnvelope') {
          callbacksRef.current.onOpenEnvelope();
          return;
        }
        if (data?.action === 'selectMemory') {
          callbacksRef.current.onSelectMemory(data.index as number);
          return;
        }
        if (data?.action === 'toggleSurprise') {
          callbacksRef.current.onToggleSurpriseBox?.();
          return;
        }
      }

      if (liveRef.current.sceneIndex === 5) {
        callbacksRef.current.onLaunchFirework();
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 300);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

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
      const t = clock.getElapsedTime();
      const sIdx = liveRef.current.sceneIndex;

      // Toggle visible group cleanly
      for (let i = 0; i < sceneGroups.length; i++) {
        sceneGroups[i].visible = i === sIdx;
      }

      // Smooth camera preset framing on scene change
      if (liveRef.current.sceneChanged) {
        const zMul = isMobile ? 1.18 : 1.0;
        if (sIdx === 1) {
          _targetCamPos.set(0, 2.75, 4.6 * zMul);
          _targetLookAt.set(0, 1.35, 0);
        } else if (sIdx === 2) {
          _targetCamPos.set(0, 2.0, 4.4 * zMul);
          _targetLookAt.set(0, 1.15, 0.2);
        } else if (sIdx === 3) {
          _targetCamPos.set(0, 2.3, 5.4 * zMul);
          _targetLookAt.set(0, 1.25, 0);
        } else if (sIdx === 4) {
          _targetCamPos.set(0, 2.35, 5.5 * zMul);
          _targetLookAt.set(0, 1.05, 0);
        } else {
          _targetCamPos.set(0, 2.8, 5.6 * zMul);
          _targetLookAt.set(0, 1.1, 0);
        }
        camera.position.lerp(_targetCamPos, Math.min(1, delta * 5.2));
        controls.target.lerp(_targetLookAt, Math.min(1, delta * 5.2));
        if (camera.position.distanceTo(_targetCamPos) < 0.06) {
          liveRef.current.sceneChanged = false;
        }
      }

      // Scene 0 updates
      if (sIdx === 0) {
        welcomeBalloons.forEach((b, i) => {
          b.position.y = 2.25 + (i % 2) * 0.4 + Math.sin(t * 1.4 + i) * 0.14;
        });
        welcomeBox.rotation.y = Math.sin(t * 0.5) * 0.25;
        welcomeChar.leftArm.rotation.z = 0.55 + Math.sin(t * 4) * 0.32;
      }

      // Scene 1 updates (Cake, Candles, Smoke)
      if (sIdx === 1) {
        cakeGroup.rotation.y += delta * 0.14;
        const lit = liveRef.current.candlesLit;
        let litTotal = 0;
        flameMeshes.forEach((f, idx) => {
          const isLit = lit[idx] ?? false;
          if (isLit) litTotal += 1;
          f.visible = isLit;
          if (isLit) {
            const flicker = 0.88 + Math.sin(t * 16 + idx * 1.7) * 0.18;
            f.scale.set(1, flicker, 1);
          }
          const sm = smokeMeshes[idx];
          if (sm) {
            sm.visible = !isLit;
            if (!isLit) {
              const cycle = (t * 0.75 + idx * 0.2) % 1;
              sm.position.y = 2.08 + cycle * 0.65;
              sm.scale.setScalar(1 + cycle * 0.9);
            }
          }
        });
        candleWarmLight.intensity = 0.4 + (litTotal / 5) * 1.8;
      }

      // Scene 2 updates (Character holding envelope)
      if (sIdx === 2) {
        letterChar.charGroup.position.y = stageTopY + Math.sin(t * 1.8) * 0.04;
        if (letterChar.flapPivot) {
          const targetRot = liveRef.current.envelopeOpen ? -2.25 : 0;
          letterChar.flapPivot.rotation.x += (targetRot - letterChar.flapPivot.rotation.x) * Math.min(1, delta * 6);
        }
      }

      // Scene 3 updates (Photo gallery + hearts)
      if (sIdx === 3) {
        memoryCards.forEach((card, idx) => {
          const isSelected = idx === liveRef.current.activePhotoIdx;
          const baseScale = isSelected ? 1.18 : 0.96;
          card.scale.setScalar(baseScale);
          card.position.y = 1.28 + (idx % 2) * 0.24 + Math.sin(t * 1.3 + idx) * 0.06;
        });
        floatingHearts.forEach((h, i) => {
          h.rotation.y = t * 0.9 + i;
          h.position.y = 2.2 + Math.sin(t * 1.7 + i) * 0.14;
        });
      }

      // Scene 4 updates (Troupe dance/wave/clap)
      if (sIdx === 4) {
        const bounceBoost = liveRef.current.celebrating ? 0.24 : 0.12;
        const speed = liveRef.current.celebrating ? 6.5 : 3.8;
        troupe.forEach((member, idx) => {
          member.charGroup.position.y =
            stageTopY + Math.abs(Math.sin(t * speed + idx * 1.1)) * bounceBoost;
          member.charGroup.rotation.y = Math.sin(t * 2 + idx) * 0.22;
          member.leftArm.rotation.z = 0.65 + Math.sin(t * 6 + idx) * 0.45;
          member.rightArm.rotation.z = -0.65 - Math.cos(t * 6 + idx) * 0.45;
        });
      }

      // Scene 5 updates (Surprise lid + 3D firework bursts)
      if (sIdx === 5) {
        const targetLid = liveRef.current.surpriseOpen ? -1.45 : 0;
        finaleBox.lidPivot.rotation.x += (targetLid - finaleBox.lidPivot.rotation.x) * Math.min(1, delta * 5.5);
        finaleBox.gem.rotation.y += delta * 1.6;
        finaleBox.gem.position.y = 0.62 + (liveRef.current.surpriseOpen ? 0.55 : 0) + Math.sin(t * 2.5) * 0.08;

        const cycle = (t * 0.55) % 1;
        const burstScale = 0.25 + cycle * 2.4 + liveRef.current.fireworkPulse * 0.9;
        for (let i = 0; i < fireworkCount; i++) {
          const fw = fwData[i];
          const progress = (cycle + fw.phase) % 1;
          const r = progress * fw.radius * burstScale;
          _dummy.position.set(fw.vx * r, 2.35 + fw.vy * r - progress * progress * 0.65, fw.vz * r - 0.5);
          _dummy.scale.setScalar(Math.max(0.05, 1.1 - progress));
          _dummy.updateMatrix();
          fwMesh.setMatrixAt(i, _dummy.matrix);
        }
        fwMesh.instanceMatrix.needsUpdate = true;
        liveRef.current.fireworkPulse = Math.max(0, liveRef.current.fireworkPulse - delta * 1.2);
      }

      // Ambient particles
      for (let i = 0; i < ambientCount; i++) {
        const p = ambData[i];
        const y = ((p.y - t * p.speed * 0.38) % 4.4 + 4.4) % 4.4 + 0.25;
        _dummy.position.set(p.x + Math.sin(t * 0.8 + p.phase) * 0.16, y, p.z + Math.cos(t * 0.7 + p.phase) * 0.16);
        _dummy.rotation.set(t + p.phase, t * 0.7, p.phase);
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        ambientParticles.setMatrixAt(i, _dummy.matrix);
      }
      ambientParticles.instanceMatrix.needsUpdate = true;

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
      if (container) container.innerHTML = '';
    };
  }, [stageKey]);

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] md:h-[470px] rounded-2xl overflow-hidden bg-[#241225] border border-champagne-gold/40 shadow-2xl">
      <div ref={mountRef} className="w-full h-full" />

      {webglError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#241225] text-warm-ivory gap-3">
          <MaterialIcon name="view_in_ar" filled className="text-display-md text-champagne-gold" />
          <p className="font-display text-headline-sm">3D Canvas Unavailable on This Device</p>
          <p className="font-body text-body-sm text-champagne-tint max-w-md">
            Switch to Animation Mode above for the complete interactive 6-scene birthday journey.
          </p>
        </div>
      )}

      {/* Subtle corner drag hint (solid background, never backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1C0D1D] border border-champagne-gold/40 text-champagne-tint font-label text-label-sm flex items-center gap-1.5">
        <MaterialIcon name="3d_rotation" className="text-body-sm text-champagne-gold" />
        <span>Drag to orbit · Tap objects</span>
      </div>
    </div>
  );
};
