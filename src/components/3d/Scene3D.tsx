import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Color,
  DirectionalLight,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Object3D,
  Shape,
  Vector2,
  Vector3,
} from "three";

// Objetos preasignados a nivel de módulo (cero GC por frame)
const _targetScale = new Vector3(1, 1, 1);
const _edgeColorTarget = new Color("#00F0FF");
const _lightColorTarget = new Color("#00F0FF");
const _dummyObj = new Object3D();
const _nodeColor = new Color();

const CHAPTER_EDGE_COLORS = [
  new Color("#00F0FF"), // 01 Hero
  new Color("#8B5CF6"), // 02 Proyectos
  new Color("#38BDF8"), // 03 Stack
  new Color("#00F0FF"), // 04 Contacto
];

const CHAPTER_LIGHTS = [
  new Color("#00F0FF"),
  new Color("#8B5CF6"),
  new Color("#38BDF8"),
  new Color("#00F0FF"),
];

const NODE_COUNT = 62;
const MAX_CONNECT_DIST = 2.65;
const _livePositions = new Float32Array(NODE_COUNT * 3);

interface ChapterAnchors {
  projects: number;
  stack: number;
  contact: number;
}

interface SceneRefs {
  scrollProgress: React.MutableRefObject<number>;
  anchors: React.MutableRefObject<ChapterAnchors>;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
  lastClickTimeRef: React.MutableRefObject<number>;
  reducedMotion: React.MutableRefObject<boolean>;
}

/**
 * Construye una geometría de ala facetada con orientación de normales consistente
 */
function createWingGeometry(side: 1 | -1): ExtrudeGeometry {
  const pts: Array<[number, number]> = [
    [0.0, 0.04],
    [0.24 * side, 0.14],
    [0.44 * side, -0.18],
    [0.5 * side, -0.62],
    [0.39 * side, -0.98],
    [0.29 * side, -0.76],
    [0.21 * side, -0.86],
    [0.12 * side, -0.64],
    [0.02 * side, -0.46],
  ];
  const ordered = side === 1 ? [...pts].reverse() : pts;
  const shape = new Shape();
  shape.moveTo(ordered[0][0], ordered[0][1]);
  for (let i = 1; i < ordered.length; i++) {
    shape.lineTo(ordered[i][0], ordered[i][1]);
  }
  shape.closePath();

  const geo = new ExtrudeGeometry(shape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.022,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.translate(0, 0, -0.035);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Construye los penachos/orejas angulares característicos del búho
 */
function createCrestGeometry(side: 1 | -1): ExtrudeGeometry {
  const pts: Array<[number, number]> = [
    [0.09 * side, 0.08],
    [0.46 * side, 0.44],
    [0.31 * side, 0.14],
    [0.24 * side, -0.02],
  ];
  const ordered = side === -1 ? [...pts].reverse() : pts;
  const shape = new Shape();
  shape.moveTo(ordered[0][0], ordered[0][1]);
  for (let i = 1; i < ordered.length; i++) {
    shape.lineTo(ordered[i][0], ordered[i][1]);
  }
  shape.closePath();

  const geo = new ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.translate(0, 0, -0.03);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Búho Cibernético 3D Low-Poly / FUI con facetas de obsidiana, aristas iluminadas y mirada interactiva
 */
function CyberOwlCore({
  scrollProgress,
  anchors,
  mouse,
  lastClickTimeRef,
  reducedMotion,
}: SceneRefs) {
  const rootRef = useRef<Group>(null!);
  const bodyRef = useRef<Group>(null!);
  const headRef = useRef<Group>(null!);
  const tailRef = useRef<Group>(null!);
  const crestGroupRef = useRef<Group>(null!);
  const leftWingRef = useRef<Group>(null!);
  const rightWingRef = useRef<Group>(null!);
  const leftEyeRef = useRef<Group>(null!);
  const rightEyeRef = useRef<Group>(null!);
  const leftPupilRef = useRef<Object3D>(null!);
  const rightPupilRef = useRef<Object3D>(null!);
  const perchRingRef = useRef<Group>(null!);
  const edgeMatRef = useRef<LineBasicMaterial>(null!);
  const prevScrollRef = useRef(0);
  const scrollVelRef = useRef(0);

  const geometries = useMemo(() => {
    // 1. Torso octogonal facetado (perfil tipo torneado elegante)
    const torsoPts = [
      new Vector2(0.0, -0.82),
      new Vector2(0.22, -0.68),
      new Vector2(0.45, -0.35),
      new Vector2(0.58, 0.02),
      new Vector2(0.52, 0.34),
      new Vector2(0.34, 0.48),
      new Vector2(0.0, 0.48),
    ];
    const torso = new LatheGeometry(torsoPts, 8);
    torso.scale(1, 1, 0.8);
    torso.computeVertexNormals();

    // 2. Cráneo facetado ancho
    const headPts = [
      new Vector2(0.0, -0.18),
      new Vector2(0.32, -0.15),
      new Vector2(0.46, 0.02),
      new Vector2(0.43, 0.2),
      new Vector2(0.24, 0.29),
      new Vector2(0.0, 0.3),
    ];
    const head = new LatheGeometry(headPts, 10);
    head.scale(1.06, 0.94, 0.9);
    head.computeVertexNormals();

    // 3. Máscara facial en forma de corazón/escudo (rasgo inconfundible del búho)
    const maskShape = new Shape();
    maskShape.moveTo(0, -0.19);
    maskShape.lineTo(0.29, -0.11);
    maskShape.lineTo(0.41, 0.05);
    maskShape.lineTo(0.33, 0.21);
    maskShape.lineTo(0.11, 0.14);
    maskShape.lineTo(0, 0.04);
    maskShape.lineTo(-0.11, 0.14);
    maskShape.lineTo(-0.33, 0.21);
    maskShape.lineTo(-0.41, 0.05);
    maskShape.lineTo(-0.29, -0.11);
    maskShape.closePath();

    const mask = new ExtrudeGeometry(maskShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 1,
      curveSegments: 1,
    });
    mask.translate(0, 0, -0.025);
    mask.computeVertexNormals();

    // 4. Escudo pectoral en V (plumaje geométrico)
    const chestShape = new Shape();
    chestShape.moveTo(0, -0.58);
    chestShape.lineTo(0.32, -0.18);
    chestShape.lineTo(0.36, 0.2);
    chestShape.lineTo(0, 0.34);
    chestShape.lineTo(-0.36, 0.2);
    chestShape.lineTo(-0.32, -0.18);
    chestShape.closePath();

    const chest = new ExtrudeGeometry(chestShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 1,
      curveSegments: 1,
    });
    chest.translate(0, 0, -0.025);
    chest.computeVertexNormals();

    // 5. Alas y penachos simétricos
    const wingRight = createWingGeometry(1);
    const wingLeft = createWingGeometry(-1);
    const crestRight = createCrestGeometry(1);
    const crestLeft = createCrestGeometry(-1);

    // 6. Pluma caudal facetada
    const tailShape = new Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(0.11, -0.22);
    tailShape.lineTo(0, -0.54);
    tailShape.lineTo(-0.11, -0.22);
    tailShape.closePath();
    const tailFeather = new ExtrudeGeometry(tailShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 1,
      curveSegments: 1,
    });
    tailFeather.translate(0, 0, -0.015);
    tailFeather.computeVertexNormals();

    // Contornos limpios (EdgesGeometry) para estética Linear / J.A.R.V.I.S.
    return {
      torso,
      torsoEdges: new EdgesGeometry(torso, 18),
      head,
      headEdges: new EdgesGeometry(head, 18),
      mask,
      maskEdges: new EdgesGeometry(mask, 22),
      chest,
      chestEdges: new EdgesGeometry(chest, 22),
      wingRight,
      wingRightEdges: new EdgesGeometry(wingRight, 20),
      wingLeft,
      wingLeftEdges: new EdgesGeometry(wingLeft, 20),
      crestRight,
      crestRightEdges: new EdgesGeometry(crestRight, 20),
      crestLeft,
      crestLeftEdges: new EdgesGeometry(crestLeft, 20),
      tailFeather,
      tailEdges: new EdgesGeometry(tailFeather, 22),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  useFrame(({ clock, camera, size }, delta) => {
    if (!rootRef.current) return;

    const p = scrollProgress.current;
    const { projects: pProjects, stack: pStack, contact: pContact } = anchors.current;
    const mx = mouse.current.x;
    const my = mouse.current.y;
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const isDesktop = size.width >= 1024;

    // Velocidad de scroll suavizada e impulso al clic (sin mutar refs externos)
    const rawScrollDelta = p - prevScrollRef.current;
    prevScrollRef.current = p;
    const instantVel = dt > 0 ? Math.min(Math.abs(rawScrollDelta) / dt, 2.2) : 0;
    scrollVelRef.current = MathUtils.damp(scrollVelRef.current, instantVel, 6, dt);
    const scrollActivity = Math.min(scrollVelRef.current * 0.75, 1);

    const clickAgeSec = (performance.now() - lastClickTimeRef.current) / 1000;
    const impulse =
      reducedMotion.current || clickAgeSec < 0 || clickAgeSec > 1.4
        ? 0
        : Math.exp(-3.4 * clickAgeSec);

    const idleFloat = reducedMotion.current
      ? 0
      : Math.sin(t * 1.15) * 0.048 + Math.sin(t * 2.3) * 0.01 + impulse * 0.09;

    let targetX = 0;
    let targetY = 0.85;
    let targetZ = -1.8;
    let targetScaleVal = 0.56;
    let targetEdgeOpacity = 0.3;
    let baseFacing = 0;

    if (isDesktop) {
      if (p <= pProjects) {
        const u = MathUtils.smoothstep(p / Math.max(pProjects, 0.01), 0, 1);
        targetX = MathUtils.lerp(1.58, 2.28, u);
        targetY = MathUtils.lerp(0.76, 1.12, u);
        targetZ = MathUtils.lerp(0.15, -2.35, u);
        targetScaleVal = MathUtils.lerp(0.74, 0.52, u);
        targetEdgeOpacity = MathUtils.lerp(0.62, 0.24, u);
        baseFacing = MathUtils.lerp(-0.34, -0.45, u);
      } else if (p <= pStack) {
        const u = MathUtils.smoothstep(
          (p - pProjects) / Math.max(pStack - pProjects, 0.01),
          0,
          1
        );
        targetX = MathUtils.lerp(2.28, -2.2, u);
        targetY = MathUtils.lerp(1.12, 1.08, u);
        targetZ = MathUtils.lerp(-2.35, -2.25, u);
        targetScaleVal = MathUtils.lerp(0.52, 0.54, u);
        targetEdgeOpacity = MathUtils.lerp(0.24, 0.28, u);
        baseFacing = MathUtils.lerp(-0.45, 0.4, u);
      } else {
        const u = MathUtils.smoothstep(
          (p - pStack) / Math.max(pContact - pStack, 0.01),
          0,
          1
        );
        targetX = MathUtils.lerp(-2.2, 1.88, u);
        targetY = MathUtils.lerp(1.08, 1.08, u);
        targetZ = MathUtils.lerp(-2.25, -0.65, u);
        targetScaleVal = MathUtils.lerp(0.54, 0.64, u);
        targetEdgeOpacity = MathUtils.lerp(0.28, 0.54, u);
        baseFacing = MathUtils.lerp(0.4, -0.34, u);
      }
    } else {
      // En móvil/tablet se posiciona centrado y más profundo detrás para no invadir texto
      targetX = 0;
      targetY = p < pProjects ? 0.92 : 1.05;
      targetZ = p < pProjects ? -1.7 : -2.5;
      targetScaleVal = p < pProjects ? 0.58 : 0.46;
      targetEdgeOpacity = p < pProjects ? 0.34 : 0.2;
      baseFacing = 0;
    }

    rootRef.current.position.x = MathUtils.damp(
      rootRef.current.position.x,
      targetX + mx * 0.12,
      4,
      dt
    );
    rootRef.current.position.y = MathUtils.damp(
      rootRef.current.position.y,
      targetY + idleFloat + my * 0.08,
      4,
      dt
    );
    rootRef.current.position.z = MathUtils.damp(
      rootRef.current.position.z,
      targetZ,
      4,
      dt
    );

    _targetScale.set(targetScaleVal, targetScaleVal, targetScaleVal);
    rootRef.current.scale.lerp(_targetScale, 1 - Math.exp(-4 * dt));

    // Inclinación aerodinámica del cuerpo al desplazarse + balanceo orgánico
    if (bodyRef.current) {
      const idleRoll = reducedMotion.current ? 0 : Math.sin(t * 0.85) * 0.028;
      const pitchForward = reducedMotion.current
        ? 0
        : scrollActivity * 0.16 + Math.cos(t * 1.15) * 0.025;
      bodyRef.current.rotation.y = MathUtils.damp(
        bodyRef.current.rotation.y,
        baseFacing + mx * 0.18,
        3.5,
        dt
      );
      bodyRef.current.rotation.x = MathUtils.damp(
        bodyRef.current.rotation.x,
        pitchForward,
        4.5,
        dt
      );
      bodyRef.current.rotation.z = MathUtils.damp(
        bodyRef.current.rotation.z,
        -mx * 0.04 + idleRoll,
        3.5,
        dt
      );
    }

    // Cabeceo curioso característico de búho + seguimiento ágil del cursor
    if (headRef.current) {
      let curiousTilt = 0;
      let curiousTurn = 0;
      let curiousNod = 0;

      if (!reducedMotion.current) {
        const scanCycle = t % 6.8;
        if (scanCycle > 4.2 && scanCycle < 5.7) {
          const s = Math.sin(((scanCycle - 4.2) / 1.5) * Math.PI);
          curiousTilt = s * 0.17;
          curiousTurn = s * 0.14;
          curiousNod = -s * 0.06;
        }
      }

      headRef.current.rotation.y = MathUtils.damp(
        headRef.current.rotation.y,
        mx * 0.4 + curiousTurn,
        6,
        dt
      );
      headRef.current.rotation.x = MathUtils.damp(
        headRef.current.rotation.x,
        -my * 0.24 + curiousNod - impulse * 0.14,
        6,
        dt
      );
      headRef.current.rotation.z = MathUtils.damp(
        headRef.current.rotation.z,
        -mx * 0.09 + curiousTilt,
        5,
        dt
      );
    }

    // Penachos de las cejas reaccionan sutilmente a la curiosidad y al clic
    if (crestGroupRef.current && !reducedMotion.current) {
      const scanCycle = t % 6.8;
      const perk =
        scanCycle > 4.2 && scanCycle < 5.7
          ? Math.sin(((scanCycle - 4.2) / 1.5) * Math.PI) * 0.09
          : 0;
      crestGroupRef.current.rotation.x = MathUtils.damp(
        crestGroupRef.current.rotation.x,
        -0.18 - perk - impulse * 0.16,
        7,
        dt
      );
    }

    // Alas: respiración viva + despliegue fluido durante el scroll y saludo al clic
    if (!reducedMotion.current) {
      const wingBreath = Math.sin(t * 1.55) * 0.042 + Math.sin(t * 3.1) * 0.012;
      const flapBurst = Math.sin(impulse * Math.PI) * 0.34;
      const targetWingSpread = 0.06 + wingBreath + scrollActivity * 0.32 + flapBurst;
      const targetWingSweep = 0.34 + scrollActivity * 0.18 + flapBurst * 0.35;

      if (leftWingRef.current) {
        leftWingRef.current.rotation.z = MathUtils.damp(
          leftWingRef.current.rotation.z,
          -targetWingSpread,
          7,
          dt
        );
        leftWingRef.current.rotation.y = MathUtils.damp(
          leftWingRef.current.rotation.y,
          targetWingSweep,
          6,
          dt
        );
      }
      if (rightWingRef.current) {
        rightWingRef.current.rotation.z = MathUtils.damp(
          rightWingRef.current.rotation.z,
          targetWingSpread,
          7,
          dt
        );
        rightWingRef.current.rotation.y = MathUtils.damp(
          rightWingRef.current.rotation.y,
          -targetWingSweep,
          6,
          dt
        );
      }

      // Contrapeso vivo de la cola desfasado de la respiración
      if (tailRef.current) {
        const tailWave = Math.sin(t * 1.15 - 0.8) * 0.055;
        tailRef.current.rotation.x = MathUtils.damp(
          tailRef.current.rotation.x,
          0.35 + tailWave - scrollActivity * 0.22,
          5,
          dt
        );
      }

      // Anillo holográfico inferior con precesión suave y aceleración en vuelo
      if (perchRingRef.current) {
        perchRingRef.current.rotation.z += dt * (0.28 + scrollActivity * 0.95 + impulse * 1.4);
        perchRingRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 0.95) * 0.045;
        perchRingRef.current.rotation.y = Math.cos(t * 0.75) * 0.04;
      }

      // Parpadeo natural (simple y ocasional doble parpadeo)
      const blinkCycle = t % 5.4;
      const singleBlink =
        blinkCycle > 2.8 && blinkCycle < 2.98
          ? Math.max(0.08, Math.abs(Math.cos(((blinkCycle - 2.8) / 0.18) * Math.PI)))
          : 1;
      const doubleBlinkA =
        blinkCycle > 4.92 && blinkCycle < 5.06
          ? Math.max(0.08, Math.abs(Math.cos(((blinkCycle - 4.92) / 0.14) * Math.PI)))
          : 1;
      const doubleBlinkB =
        blinkCycle > 5.14 && blinkCycle < 5.28
          ? Math.max(0.08, Math.abs(Math.cos(((blinkCycle - 5.14) / 0.14) * Math.PI)))
          : 1;
      const eyeScaleY = Math.min(singleBlink, doubleBlinkA, doubleBlinkB);

      if (leftEyeRef.current && rightEyeRef.current) {
        leftEyeRef.current.scale.y = MathUtils.damp(
          leftEyeRef.current.scale.y,
          eyeScaleY,
          26,
          dt
        );
        rightEyeRef.current.scale.y = leftEyeRef.current.scale.y;
      }

      // Seguimiento sutil de pupilas dentro de los ojos hacia el cursor
      const pupilTargetX = mx * 0.017;
      const pupilTargetY = my * 0.013;
      if (leftPupilRef.current && rightPupilRef.current) {
        leftPupilRef.current.position.x = MathUtils.damp(
          leftPupilRef.current.position.x,
          pupilTargetX,
          12,
          dt
        );
        leftPupilRef.current.position.y = MathUtils.damp(
          leftPupilRef.current.position.y,
          pupilTargetY,
          12,
          dt
        );
        rightPupilRef.current.position.x = leftPupilRef.current.position.x;
        rightPupilRef.current.position.y = leftPupilRef.current.position.y;
      }
    }

    // Parallax suave de cámara
    camera.position.x = MathUtils.damp(camera.position.x, mx * 0.24, 3, dt);
    camera.position.y = MathUtils.damp(camera.position.y, my * 0.14, 3, dt);
    camera.lookAt(0, 0, 0);

    // Transición cromática y opacidad armónica de aristas FUI por capítulo
    if (edgeMatRef.current) {
      const scaled = p * (CHAPTER_EDGE_COLORS.length - 1);
      const idx = Math.min(Math.floor(scaled), CHAPTER_EDGE_COLORS.length - 2);
      const frac = scaled - idx;
      _edgeColorTarget
        .copy(CHAPTER_EDGE_COLORS[idx])
        .lerp(CHAPTER_EDGE_COLORS[idx + 1], frac);
      edgeMatRef.current.color.lerp(_edgeColorTarget, 1 - Math.exp(-3.5 * dt));
      edgeMatRef.current.opacity = MathUtils.damp(
        edgeMatRef.current.opacity,
        targetEdgeOpacity,
        4,
        dt
      );
    }
  });

  // Material compartido para aristas del búho (sincronizado con capítulos)
  const edgeLineMaterial = useMemo(
    () =>
      new LineBasicMaterial({
        color: "#00F0FF",
        transparent: true,
        opacity: 0.62,
      }),
    []
  );

  useEffect(() => {
    edgeMatRef.current = edgeLineMaterial;
    return () => {
      edgeLineMaterial.dispose();
    };
  }, [edgeLineMaterial]);

  return (
    <group ref={rootRef} position={[1.58, 0.76, 0.15]} scale={[0.74, 0.74, 0.74]}>
      <group ref={bodyRef}>
        {/* TORSO OCTOGONAL DE OBSIDIANA */}
        <mesh geometry={geometries.torso}>
          <meshStandardMaterial
            color="#0b0f1d"
            roughness={0.28}
            metalness={0.86}
            flatShading
          />
        </mesh>
        <lineSegments geometry={geometries.torsoEdges} material={edgeLineMaterial} />

        {/* ESCUDO PECTORAL EN V */}
        <group position={[0, -0.02, 0.44]} rotation={[-0.14, 0, 0]}>
          <mesh geometry={geometries.chest}>
            <meshStandardMaterial
              color="#12182d"
              emissive="#1e1b4b"
              emissiveIntensity={0.3}
              roughness={0.25}
              metalness={0.82}
              flatShading
            />
          </mesh>
          <lineSegments geometry={geometries.chestEdges} material={edgeLineMaterial} />
        </group>

        {/* PLUMAS CAUDALES (COLA) */}
        <group ref={tailRef} position={[0, -0.68, -0.22]} rotation={[0.35, 0, 0]}>
          {[
            { x: -0.11, rz: -0.2, z: -0.02 },
            { x: 0, rz: 0, z: 0.01 },
            { x: 0.11, rz: 0.2, z: -0.02 },
          ].map((f, i) => (
            <group key={i} position={[f.x, 0, f.z]} rotation={[0, 0, f.rz]}>
              <mesh geometry={geometries.tailFeather}>
                <meshStandardMaterial
                  color="#0a0d1a"
                  roughness={0.32}
                  metalness={0.85}
                  flatShading
                />
              </mesh>
              <lineSegments geometry={geometries.tailEdges} material={edgeLineMaterial} />
            </group>
          ))}
        </group>

        {/* ALA DERECHA */}
        <group ref={rightWingRef} position={[0.5, 0.28, -0.02]} rotation={[0.06, -0.34, 0.06]}>
          <mesh geometry={geometries.wingRight}>
            <meshStandardMaterial
              color="#0f1528"
              roughness={0.26}
              metalness={0.86}
              flatShading
            />
          </mesh>
          <lineSegments geometry={geometries.wingRightEdges} material={edgeLineMaterial} />
        </group>

        {/* ALA IZQUIERDA */}
        <group ref={leftWingRef} position={[-0.5, 0.28, -0.02]} rotation={[0.06, 0.34, -0.06]}>
          <mesh geometry={geometries.wingLeft}>
            <meshStandardMaterial
              color="#0f1528"
              roughness={0.26}
              metalness={0.86}
              flatShading
            />
          </mesh>
          <lineSegments geometry={geometries.wingLeftEdges} material={edgeLineMaterial} />
        </group>

        {/* CABEZA ARTICULADA CON SEGUIMIENTO DE MIRADA */}
        <group ref={headRef} position={[0, 0.56, 0.04]}>
          <mesh geometry={geometries.head}>
            <meshStandardMaterial
              color="#0d1222"
              roughness={0.24}
              metalness={0.88}
              flatShading
            />
          </mesh>
          <lineSegments geometry={geometries.headEdges} material={edgeLineMaterial} />

          {/* MÁSCARA FACIAL ESCULPIDA */}
          <group position={[0, 0.01, 0.36]}>
            <mesh geometry={geometries.mask}>
              <meshStandardMaterial
                color="#070a14"
                roughness={0.35}
                metalness={0.78}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.maskEdges} material={edgeLineMaterial} />
          </group>

          {/* PENACHOS / CEJAS ANGULARES */}
          <group ref={crestGroupRef} position={[0, 0.14, 0.2]} rotation={[-0.18, 0, 0]}>
            <mesh geometry={geometries.crestRight}>
              <meshStandardMaterial
                color="#101528"
                emissive="#3b0764"
                emissiveIntensity={0.22}
                roughness={0.24}
                metalness={0.88}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.crestRightEdges} material={edgeLineMaterial} />

            <mesh geometry={geometries.crestLeft}>
              <meshStandardMaterial
                color="#101528"
                emissive="#3b0764"
                emissiveIntensity={0.22}
                roughness={0.24}
                metalness={0.88}
                flatShading
              />
            </mesh>
            <lineSegments geometry={geometries.crestLeftEdges} material={edgeLineMaterial} />
          </group>

          {/* OJOS LUMINOSOS CON PARPADEO */}
          {[
            { ref: leftEyeRef, pupilRef: leftPupilRef, x: -0.17 },
            { ref: rightEyeRef, pupilRef: rightPupilRef, x: 0.17 },
          ].map((eye, idx) => (
            <group key={idx} ref={eye.ref} position={[eye.x, 0.06, 0.41]}>
              {/* Marco octagonal oscuro */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.125, 0.125, 0.035, 8]} />
                <meshStandardMaterial color="#04060c" roughness={0.2} metalness={0.9} />
              </mesh>
              {/* Anillo iris cian */}
              <mesh position={[0, 0, 0.02]}>
                <torusGeometry args={[0.095, 0.014, 8, 16]} />
                <meshStandardMaterial
                  color="#00F0FF"
                  emissive="#00F0FF"
                  emissiveIntensity={1.35}
                  toneMapped={false}
                />
              </mesh>
              {/* Pupila luminosa con seguimiento sutil */}
              <mesh
                ref={eye.pupilRef}
                position={[0, 0, 0.024]}
                scale={[0.046, 0.046, 0.02]}
              >
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color="#E0F2FE"
                  emissive="#38BDF8"
                  emissiveIntensity={1.6}
                  toneMapped={false}
                />
              </mesh>
            </group>
          ))}

          {/* PICO FACETADO */}
          <mesh position={[0, -0.055, 0.445]} rotation={[Math.PI * 0.88, Math.PI / 4, 0]}>
            <coneGeometry args={[0.072, 0.17, 4]} />
            <meshStandardMaterial
              color="#94A3B8"
              emissive="#7C3AED"
              emissiveIntensity={0.35}
              roughness={0.2}
              metalness={0.92}
              flatShading
            />
          </mesh>
        </group>
      </group>

      {/* ANILLO HOLOGRÁFICO DE PERCHA FUI */}
      <group ref={perchRingRef} position={[0, -1.06, 0]} rotation={[Math.PI / 2.25, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.74, 0.008, 8, 72]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={0.65}
            transparent
            opacity={0.45}
          />
        </mesh>
        <mesh position={[0.74, 0, 0]}>
          <octahedronGeometry args={[0.036, 0]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={1.3}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Constelación Neuronal 3D: reemplaza las partículas de polvo por nodos instanciados + enlaces sinápticos vivos
 */
function NeuralConstellation({
  scrollProgress,
  mouse,
  reducedMotion,
}: Pick<SceneRefs, "scrollProgress" | "mouse" | "reducedMotion">) {
  const groupRef = useRef<Group>(null!);
  const instancedRef = useRef<InstancedMesh>(null!);
  const linesRef = useRef<LineSegments>(null!);

  // Generación determinista de nodos base, fases y velocidades
  const constellationData = useMemo(() => {
    const basePositions = new Float32Array(NODE_COUNT * 3);
    const phases = new Float32Array(NODE_COUNT);

    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < NODE_COUNT; i++) {
      const x = (rand() - 0.5) * 14.5;
      const y = (rand() - 0.5) * 9.5;
      const z = -1.6 - rand() * 5.4;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      phases[i] = rand() * Math.PI * 2;
    }

    const pairIndices: Array<[number, number]> = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = basePositions[i * 3] - basePositions[j * 3];
        const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
        const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < MAX_CONNECT_DIST) {
          pairIndices.push([i, j]);
        }
      }
    }

    const linePositions = new Float32Array(pairIndices.length * 6);
    for (let k = 0; k < pairIndices.length; k++) {
      const [a, b] = pairIndices[k];
      linePositions[k * 6] = basePositions[a * 3];
      linePositions[k * 6 + 1] = basePositions[a * 3 + 1];
      linePositions[k * 6 + 2] = basePositions[a * 3 + 2];
      linePositions[k * 6 + 3] = basePositions[b * 3];
      linePositions[k * 6 + 4] = basePositions[b * 3 + 1];
      linePositions[k * 6 + 5] = basePositions[b * 3 + 2];
    }

    return { basePositions, phases, pairIndices, linePositions };
  }, []);

  useEffect(() => {
    if (!instancedRef.current) return;
    const palette = ["#00F0FF", "#38BDF8", "#8B5CF6"];
    for (let i = 0; i < NODE_COUNT; i++) {
      _dummyObj.position.set(
        constellationData.basePositions[i * 3],
        constellationData.basePositions[i * 3 + 1],
        constellationData.basePositions[i * 3 + 2]
      );
      _dummyObj.scale.setScalar(1);
      _dummyObj.updateMatrix();
      instancedRef.current.setMatrixAt(i, _dummyObj.matrix);
      _nodeColor.set(palette[i % palette.length]);
      instancedRef.current.setColorAt(i, _nodeColor);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
    if (instancedRef.current.instanceColor) {
      instancedRef.current.instanceColor.needsUpdate = true;
    }
  }, [constellationData]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const p = scrollProgress.current;

    if (groupRef.current) {
      groupRef.current.position.y = MathUtils.damp(
        groupRef.current.position.y,
        p * 0.9,
        3,
        dt
      );
      groupRef.current.position.x = MathUtils.damp(
        groupRef.current.position.x,
        -mouse.current.x * 0.28,
        3,
        dt
      );
      groupRef.current.rotation.y = MathUtils.damp(
        groupRef.current.rotation.y,
        mouse.current.x * 0.06 + p * 0.14,
        2.5,
        dt
      );
    }

    if (reducedMotion.current || !instancedRef.current || !linesRef.current) return;

    const { basePositions, phases, pairIndices } = constellationData;

    for (let i = 0; i < NODE_COUNT; i++) {
      const ph = phases[i];
      const lx = basePositions[i * 3] + Math.sin(t * 0.38 + ph) * 0.15;
      const ly = basePositions[i * 3 + 1] + Math.cos(t * 0.32 + ph * 1.3) * 0.15;
      const lz = basePositions[i * 3 + 2] + Math.sin(t * 0.25 + ph * 0.7) * 0.12;

      _livePositions[i * 3] = lx;
      _livePositions[i * 3 + 1] = ly;
      _livePositions[i * 3 + 2] = lz;

      const pulse = 0.85 + 0.28 * Math.sin(t * 1.4 + ph);
      _dummyObj.position.set(lx, ly, lz);
      _dummyObj.scale.setScalar(pulse);
      _dummyObj.updateMatrix();
      instancedRef.current.setMatrixAt(i, _dummyObj.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;

    const lineAttr = linesRef.current.geometry.attributes.position;
    const arr = lineAttr.array as Float32Array;
    for (let k = 0; k < pairIndices.length; k++) {
      const [a, b] = pairIndices[k];
      arr[k * 6] = _livePositions[a * 3];
      arr[k * 6 + 1] = _livePositions[a * 3 + 1];
      arr[k * 6 + 2] = _livePositions[a * 3 + 2];
      arr[k * 6 + 3] = _livePositions[b * 3];
      arr[k * 6 + 4] = _livePositions[b * 3 + 1];
      arr[k * 6 + 5] = _livePositions[b * 3 + 2];
    }
    lineAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, NODE_COUNT]}
        frustumCulled={false}
      >
        <icosahedronGeometry args={[0.032, 0]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.7} />
      </instancedMesh>

      <lineSegments ref={linesRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[constellationData.linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.11}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

function DynamicRig({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const lightRef = useRef<DirectionalLight>(null!);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    const dt = Math.min(delta, 0.05);
    const scaled = scrollProgress.current * (CHAPTER_LIGHTS.length - 1);
    const idx = Math.min(Math.floor(scaled), CHAPTER_LIGHTS.length - 2);
    const frac = scaled - idx;
    _lightColorTarget.copy(CHAPTER_LIGHTS[idx]).lerp(CHAPTER_LIGHTS[idx + 1], frac);
    lightRef.current.color.lerp(_lightColorTarget, 1 - Math.exp(-3.5 * dt));
  });

  return (
    <>
      <directionalLight
        ref={lightRef}
        position={[3.5, 4.5, 4]}
        intensity={1.75}
        color="#00F0FF"
      />
      <directionalLight position={[-4, 2, -2]} intensity={1.05} color="#8B5CF6" />
      <ambientLight intensity={0.35} />
    </>
  );
}

export default function Scene3D() {
  const scrollProgressRef = useRef(0);
  const anchorsRef = useRef<ChapterAnchors>({
    projects: 0.24,
    stack: 0.62,
    contact: 0.9,
  });
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastClickTimeRef = useRef(-10000);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };

    const computeAnchors = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const getAnchor = (id: string, fallback: number, offsetRatio: number) => {
        const el = document.getElementById(id);
        if (!el) return fallback;
        return Math.min(
          Math.max((el.offsetTop - window.innerHeight * offsetRatio) / maxScroll, 0.08),
          0.98
        );
      };

      const projects = getAnchor("projects", 0.24, 0.15);
      const stack = Math.max(getAnchor("stack", 0.62, 0.15), projects + 0.14);
      const contact = Math.max(getAnchor("contact", 0.9, 0.2), stack + 0.1);
      anchorsRef.current = { projects, stack, contact };
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current) return;
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handlePointerDown = () => {
      if (reducedMotionRef.current) return;
      lastClickTimeRef.current = performance.now();
    };

    computeAnchors();
    handleScroll();

    const resizeObserver = new ResizeObserver(() => {
      computeAnchors();
      handleScroll();
    });
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", computeAnchors, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", computeAnchors);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-black pointer-events-none">
      <Canvas camera={{ position: [0, 0, 4.7], fov: 56 }} gl={{ antialias: true }}>
        <DynamicRig scrollProgress={scrollProgressRef} />
        <CyberOwlCore
          scrollProgress={scrollProgressRef}
          anchors={anchorsRef}
          mouse={mouseRef}
          lastClickTimeRef={lastClickTimeRef}
          reducedMotion={reducedMotionRef}
        />
        <NeuralConstellation
          scrollProgress={scrollProgressRef}
          mouse={mouseRef}
          reducedMotion={reducedMotionRef}
        />
      </Canvas>
    </div>
  );
}
