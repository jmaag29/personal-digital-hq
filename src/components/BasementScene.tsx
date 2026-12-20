import { ContactShadows } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { cn } from '../lib/cn'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

const SCREEN_LINES = ['JM BASEMENT', '> node online', '> link stable', '> _']

const ROOM = { width: 7.6, depth: 6.6, height: 2.34 }

interface BasementSceneProps {
  className?: string
}

export function BasementScene({ className }: BasementSceneProps) {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <div
      className={cn(
        'relative h-full min-h-[28rem] w-full overflow-hidden bg-[#070b09]',
        className,
      )}
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 1.6]}
        camera={{ position: [0.55, 1.48, 2.15], fov: 50, near: 0.08, far: 24 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={['#0b100e']} />
        <fog attach="fog" args={['#141a17', 7.2, 14]} />
        <Basement reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  )
}

function Basement({ reduceMotion }: { reduceMotion: boolean }) {
  const textures = useBasementTextures()

  return (
    <>
      <CameraRig reduceMotion={reduceMotion} />
      <ambientLight intensity={0.2} color="#e2e8e2" />
      <hemisphereLight args={['#e4ece6', '#314038', 0.42]} />
      <RoomLights />
      <Room textures={textures} />
      <Stairs textures={textures} />
      <Highboy textures={textures} />
      <DeskArea textures={textures} reduceMotion={reduceMotion} />
      <BackWall textures={textures} />
      <UtilityDoor textures={textures} />
      <Dust reduceMotion={reduceMotion} />
      <ContactShadows
        position={[0, 0.012, -0.4]}
        opacity={0.55}
        scale={9}
        blur={2.8}
        far={2.4}
        resolution={256}
        frames={1}
        color="#050806"
      />
    </>
  )
}

function CameraRig({ reduceMotion }: { reduceMotion: boolean }) {
  useFrame(({ camera, clock }) => {
    const t = clock.elapsedTime
    if (reduceMotion) {
      camera.position.set(0.55, 1.48, 2.15)
    } else {
      camera.position.x = 0.55 + Math.sin(t * 0.07) * 0.025
      camera.position.y = 1.48 + Math.sin(t * 0.05) * 0.01
      camera.position.z = 2.15 + Math.cos(t * 0.06) * 0.015
    }
    camera.lookAt(-0.55, 1.1, -1.6)
  })
  return null
}

function RoomLights() {
  return (
    <group>
      <CanLight position={[-1.55, ROOM.height - 0.01, -1.65]} intensity={2.4} castShadow />
      <CanLight position={[1.15, ROOM.height - 0.01, -0.2]} intensity={1.7} />
      <CanLight position={[-0.15, ROOM.height - 0.01, 1.35]} intensity={1.15} />
      <CanLight position={[1.05, ROOM.height - 0.01, -2.35]} intensity={1.35} />
      <pointLight position={[-1.2, 1.42, -1.55]} color="#ffd2a0" intensity={0.95} distance={2.8} decay={2} />
    </group>
  )
}

function CanLight({
  position,
  intensity,
  castShadow = false,
}: {
  position: [number, number, number]
  intensity: number
  castShadow?: boolean
}) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.075, 18]} />
        <meshStandardMaterial color="#f7f1df" emissive="#ffe7b8" emissiveIntensity={2.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.075, 0.105, 18]} />
        <meshStandardMaterial color="#cfcabe" roughness={0.4} metalness={0.25} />
      </mesh>
      <spotLight
        position={[0, -0.02, 0]}
        angle={0.62}
        penumbra={0.55}
        intensity={intensity}
        color="#ffe6c4"
        distance={5.5}
        decay={2}
        castShadow={castShadow}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0006}
      >
        <object3D attach="target" position={[0, -1.4, 0]} />
      </spotLight>
    </group>
  )
}

function Room({ textures }: { textures: BasementTextures }) {
  const hw = ROOM.width / 2
  const hd = ROOM.depth / 2

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
        <meshStandardMaterial map={textures.carpet} roughness={0.98} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM.height, 0]} receiveShadow>
        <planeGeometry args={[ROOM.width, ROOM.depth]} />
        <meshStandardMaterial map={textures.ceiling} roughness={0.88} />
      </mesh>
      <mesh position={[0.1, ROOM.height - 0.14, -0.55]} castShadow receiveShadow>
        <boxGeometry args={[ROOM.width - 0.3, 0.2, 0.58]} />
        <meshStandardMaterial map={textures.paint} color="#cfd8d3" roughness={0.9} />
      </mesh>
      <mesh position={[-1.7, ROOM.height - 0.015, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.58, 0.58]} />
        <meshStandardMaterial color="#121614" roughness={1} />
      </mesh>
      <Wall textures={textures} position={[0, 0, -hd]} width={ROOM.width} beadboard />
      <Wall textures={textures} position={[0, 0, hd]} width={ROOM.width} rotationY={Math.PI} />
      <Wall textures={textures} position={[-hw, 0, 0]} width={ROOM.depth} rotationY={Math.PI / 2} />
      <Wall textures={textures} position={[hw, 0, 0]} width={ROOM.depth} rotationY={-Math.PI / 2} />
    </group>
  )
}

function Wall({
  textures,
  position,
  width,
  rotationY = 0,
  beadboard = false,
}: {
  textures: BasementTextures
  position: [number, number, number]
  width: number
  rotationY?: number
  beadboard?: boolean
}) {
  const boards = beadboard ? Math.max(8, Math.round(width / 0.09)) : 0

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 1.6, 0]} receiveShadow>
        <planeGeometry args={[width, 1.48]} />
        <meshStandardMaterial map={textures.paint} color="#c5d5cf" roughness={0.93} />
      </mesh>
      {beadboard ? (
        <group position={[0, 0.43, 0.02]}>
          {Array.from({ length: boards }, (_, index) => {
            const x = -width / 2 + 0.045 + index * (width / boards)
            return (
              <mesh key={index} position={[x, 0, 0]} receiveShadow>
                <boxGeometry args={[width / boards - 0.008, 0.86, 0.018]} />
                <meshStandardMaterial map={textures.beadboard} roughness={0.72} />
              </mesh>
            )
          })}
        </group>
      ) : (
        <mesh position={[0, 0.43, 0.012]} receiveShadow>
          <planeGeometry args={[width, 0.86]} />
          <meshStandardMaterial map={textures.beadboard} roughness={0.78} />
        </mesh>
      )}
      <mesh position={[0, 0.88, 0.03]}>
        <boxGeometry args={[width, 0.06, 0.04]} />
        <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.46} />
      </mesh>
      <mesh position={[0, 0.05, 0.03]}>
        <boxGeometry args={[width, 0.1, 0.045]} />
        <meshStandardMaterial map={textures.wood} color="#5c3622" roughness={0.5} />
      </mesh>
    </group>
  )
}

function Stairs({ textures }: { textures: BasementTextures }) {
  return (
    <group position={[-2.85, 0, 1.55]} rotation={[0, 1.05, 0]}>
      <mesh position={[0.1, 0.006, 0.85]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.45, 1.2]} />
        <meshStandardMaterial map={textures.subfloor} roughness={0.92} />
      </mesh>
      {Array.from({ length: 7 }, (_, index) => (
        <group key={index} position={[0, index * 0.175, 0.35 - index * 0.25]}>
          <mesh position={[0, 0.085, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.18, 0.17, 0.26]} />
            <meshStandardMaterial map={textures.carpet} roughness={0.97} />
          </mesh>
          <mesh position={[0.58, 0.04, 0.12]}>
            <boxGeometry args={[0.04, 0.08, 0.26]} />
            <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.66, 0.7, -0.4]} rotation={[0.55, 0, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 2.05, 8]} />
        <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.4} />
      </mesh>
    </group>
  )
}

function Highboy({ textures }: { textures: BasementTextures }) {
  return (
    <group position={[-2.35, 0, -0.15]} rotation={[0, 0.18, 0]}>
      <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.86, 1.18, 0.44]} />
        <meshStandardMaterial map={textures.wood} color="#7a4a2c" roughness={0.48} />
      </mesh>
      <mesh position={[0, 1.39, 0]} castShadow>
        <boxGeometry args={[0.92, 0.035, 0.48]} />
        <meshStandardMaterial map={textures.wood} color="#6e4228" roughness={0.4} />
      </mesh>
      {[0.4, 0.64, 0.88, 1.12].map((y) => (
        <group key={y} position={[0, y, 0.225]}>
          <mesh castShadow>
            <boxGeometry args={[0.74, 0.18, 0.02]} />
            <meshStandardMaterial map={textures.wood} color="#734628" roughness={0.44} />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <boxGeometry args={[0.1, 0.018, 0.016]} />
            <meshStandardMaterial color="#2c2118" roughness={0.35} metalness={0.45} />
          </mesh>
        </group>
      ))}
      {[
        [-0.32, 0.14],
        [0.32, 0.14],
        [-0.32, -0.14],
        [0.32, -0.14],
      ].map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.1, z]} castShadow>
          <cylinderGeometry args={[0.022, 0.038, 0.2, 8]} />
          <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.46} />
        </mesh>
      ))}
    </group>
  )
}

function DeskArea({
  textures,
  reduceMotion,
}: {
  textures: BasementTextures
  reduceMotion: boolean
}) {
  return (
    <group position={[-1.15, 0, -1.85]} rotation={[0, 0.08, 0]}>
      <mesh position={[-0.62, 0.4, -0.18]} castShadow>
        <boxGeometry args={[0.04, 0.78, 0.4]} />
        <meshStandardMaterial map={textures.wood} color="#8a5736" roughness={0.46} />
      </mesh>
      <mesh position={[0.62, 0.4, -0.18]} castShadow>
        <boxGeometry args={[0.04, 0.78, 0.4]} />
        <meshStandardMaterial map={textures.wood} color="#8a5736" roughness={0.46} />
      </mesh>
      <mesh position={[0, 0.28, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[1.28, 0.025, 0.38]} />
        <meshStandardMaterial map={textures.wood} color="#9a6844" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.54, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[1.28, 0.025, 0.38]} />
        <meshStandardMaterial map={textures.wood} color="#9a6844" roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 0.04, 0.68]} />
        <meshStandardMaterial map={textures.wood} color="#7a4e32" roughness={0.36} />
      </mesh>
      <Lamp />
      <Terminal reduceMotion={reduceMotion} />
      <mesh position={[0.18, 0.832, 0.2]} castShadow>
        <boxGeometry args={[0.42, 0.016, 0.15]} />
        <meshStandardMaterial color="#171918" roughness={0.5} />
      </mesh>
      <Chair textures={textures} />
    </group>
  )
}

function Lamp() {
  return (
    <group position={[-0.48, 0.82, -0.12]}>
      <mesh position={[0, 0.015, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.065, 0.03, 14]} />
        <meshStandardMaterial color="#2a241c" roughness={0.38} metalness={0.28} />
      </mesh>
      <mesh position={[0.03, 0.28, 0]} rotation={[0, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.01, 0.012, 0.5, 8]} />
        <meshStandardMaterial color="#3a3128" roughness={0.36} metalness={0.32} />
      </mesh>
      <mesh position={[0.08, 0.56, 0]}>
        <cylinderGeometry args={[0.13, 0.19, 0.2, 18, 1, true]} />
        <meshStandardMaterial
          color="#f0e2c4"
          emissive="#f0d2a0"
          emissiveIntensity={0.35}
          side={THREE.DoubleSide}
          roughness={0.86}
        />
      </mesh>
    </group>
  )
}

function Terminal({ reduceMotion }: { reduceMotion: boolean }) {
  const texture = useTerminalTexture()
  const glow = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    if (!glow.current) return
    const pulse = reduceMotion ? 1 : 0.97 + Math.sin(clock.elapsedTime * 1.5) * 0.03
    glow.current.intensity = 1.15 * pulse
  })

  return (
    <group position={[0.16, 1.14, -0.04]}>
      <mesh position={[0, -0.28, -0.02]} castShadow>
        <cylinderGeometry args={[0.09, 0.11, 0.02, 16]} />
        <meshStandardMaterial color="#1a1c1b" roughness={0.32} metalness={0.5} />
      </mesh>
      <mesh position={[0, -0.18, -0.03]} castShadow>
        <boxGeometry args={[0.03, 0.18, 0.025]} />
        <meshStandardMaterial color="#222523" roughness={0.3} metalness={0.55} />
      </mesh>
      <mesh castShadow>
        <boxGeometry args={[0.7, 0.42, 0.022]} />
        <meshStandardMaterial color="#101211" roughness={0.28} metalness={0.42} />
      </mesh>
      <mesh position={[0, 0.004, 0.013]}>
        <planeGeometry args={[0.64, 0.36]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <pointLight
        ref={glow}
        position={[0, 0, 0.18]}
        color="#46ff8d"
        intensity={0.7}
        distance={2.1}
        decay={2}
      />
    </group>
  )
}

function Chair({ textures }: { textures: BasementTextures }) {
  return (
    <group position={[0.12, 0, 0.62]} rotation={[0, 0.15, 0]}>
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[0.42, 0.05, 0.4]} />
        <meshStandardMaterial color="#1c1a18" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.72, -0.16]} rotation={[-0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.4, 0.42, 0.05]} />
        <meshStandardMaterial color="#1a1816" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.4, 8]} />
        <meshStandardMaterial color="#2a2c2b" roughness={0.35} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 12]} />
        <meshStandardMaterial map={textures.wood} color="#3a3c3a" roughness={0.4} metalness={0.4} />
      </mesh>
    </group>
  )
}

function BackWall({ textures }: { textures: BasementTextures }) {
  return (
    <group>
      <SixPanelDoor textures={textures} position={[0.95, 0, -3.22]} />
      <group position={[-1.35, 0, -3.2]}>
        <mesh position={[0, 1.16, 0.04]}>
          <boxGeometry args={[1.05, 0.68, 0.1]} />
          <meshStandardMaterial map={textures.paint} color="#a9beb7" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.84, 0.1]} castShadow>
          <boxGeometry args={[1.14, 0.045, 0.2]} />
          <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.46} />
        </mesh>
      </group>
    </group>
  )
}

function SixPanelDoor({
  textures,
  position,
}: {
  textures: BasementTextures
  position: [number, number, number]
}) {
  const panels: Array<[number, number, number, number]> = [
    [-0.16, 1.58, 0.28, 0.32],
    [0.16, 1.58, 0.28, 0.32],
    [-0.16, 1.08, 0.28, 0.46],
    [0.16, 1.08, 0.28, 0.46],
    [-0.16, 0.5, 0.28, 0.4],
    [0.16, 0.5, 0.28, 0.4],
  ]

  return (
    <group position={position}>
      <mesh position={[0, 1.04, 0]}>
        <boxGeometry args={[0.98, 2.08, 0.08]} />
        <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.44} />
      </mesh>
      <mesh position={[0, 1.02, 0.028]} castShadow receiveShadow>
        <boxGeometry args={[0.84, 1.98, 0.035]} />
        <meshStandardMaterial color="#f3f0e8" roughness={0.5} />
      </mesh>
      {panels.map(([x, y, w, h]) => (
        <group key={`${x}:${y}`} position={[x, y, 0.052]}>
          <mesh>
            <boxGeometry args={[w + 0.035, h + 0.035, 0.01]} />
            <meshStandardMaterial color="#cfc8ba" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0, 0.01]}>
            <boxGeometry args={[w - 0.02, h - 0.02, 0.012]} />
            <meshStandardMaterial color="#f7f4ee" roughness={0.48} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.3, 0.98, 0.07]} castShadow>
        <sphereGeometry args={[0.026, 12, 12]} />
        <meshStandardMaterial color="#c6b27a" roughness={0.26} metalness={0.75} />
      </mesh>
    </group>
  )
}

function UtilityDoor({ textures }: { textures: BasementTextures }) {
  return (
    <group position={[2.45, 0, -3.18]}>
      <mesh position={[0, 1.04, 0]}>
        <boxGeometry args={[1.02, 2.08, 0.08]} />
        <meshStandardMaterial map={textures.wood} color="#6a3f28" roughness={0.44} />
      </mesh>
      <mesh position={[0.38, 1.02, 0.32]} rotation={[0, -1.2, 0]} castShadow>
        <boxGeometry args={[0.8, 1.98, 0.035]} />
        <meshStandardMaterial color="#efece4" roughness={0.52} />
      </mesh>
      <mesh position={[0, 1.02, -0.2]}>
        <boxGeometry args={[0.88, 1.9, 0.03]} />
        <meshStandardMaterial color="#1a1714" roughness={0.95} />
      </mesh>
      <mesh position={[0.02, 0.68, -0.12]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 1.32, 16]} />
        <meshStandardMaterial color="#d5d8d3" roughness={0.36} metalness={0.2} />
      </mesh>
      <mesh position={[0.02, 1.7, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.42, 8]} />
        <meshStandardMaterial color="#b4bab5" roughness={0.3} metalness={0.6} />
      </mesh>
    </group>
  )
}

function Dust({ reduceMotion }: { reduceMotion: boolean }) {
  const points = useRef<THREE.Points>(null)
  const texture = useMemo(() => makeDustSprite(), [])
  const positions = useMemo(() => {
    const data = new Float32Array(70 * 3)
    for (let i = 0; i < 70; i += 1) {
      data[i * 3] = (hash(i * 3) - 0.5) * 5.4
      data[i * 3 + 1] = 0.35 + hash(i * 3 + 1) * 1.7
      data[i * 3 + 2] = (hash(i * 3 + 2) - 0.5) * 4.6 - 0.3
    }
    return data
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock }) => {
    if (!points.current || reduceMotion) return
    points.current.rotation.y = Math.sin(clock.elapsedTime * 0.05) * 0.04
    points.current.position.y = Math.sin(clock.elapsedTime * 0.22) * 0.03
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        color="#d7e4dc"
        size={0.028}
        transparent
        opacity={0.22}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

interface BasementTextures {
  carpet: THREE.CanvasTexture
  ceiling: THREE.CanvasTexture
  beadboard: THREE.CanvasTexture
  wood: THREE.CanvasTexture
  paint: THREE.CanvasTexture
  subfloor: THREE.CanvasTexture
}

function useBasementTextures() {
  const textures = useMemo<BasementTextures>(
    () => ({
      carpet: makeTexture(512, 512, drawCarpet, 6, 5),
      ceiling: makeTexture(512, 512, drawCeiling, 4, 3.5),
      beadboard: makeTexture(256, 256, drawBeadboard, 1, 1),
      wood: makeTexture(512, 512, drawWood, 1.5, 1.5),
      paint: makeTexture(256, 256, drawPaint, 2, 2),
      subfloor: makeTexture(256, 256, drawSubfloor, 2, 2),
    }),
    [],
  )

  useEffect(
    () => () => {
      Object.values(textures).forEach((texture) => texture.dispose())
    },
    [textures],
  )

  return textures
}

function useTerminalTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 360
    drawTerminal(canvas)
    const next = new THREE.CanvasTexture(canvas)
    next.colorSpace = THREE.SRGBColorSpace
    next.minFilter = THREE.LinearFilter
    next.magFilter = THREE.LinearFilter
    return next
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  return texture
}

function makeTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void,
  repeatX: number,
  repeatY: number,
) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (ctx) draw(ctx, width, height)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeatX, repeatY)
  texture.anisotropy = 8
  return texture
}

function makeDustSprite() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30)
    gradient.addColorStop(0, 'rgba(255,255,255,0.9)')
    gradient.addColorStop(0.45, 'rgba(255,255,255,0.25)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function drawCarpet(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#3a624e'
  ctx.fillRect(0, 0, width, height)
  for (let i = 0; i < 7000; i += 1) {
    const x = (i * 53) % width
    const y = (i * 97) % height
    const tone = 58 + ((i * 11) % 40)
    ctx.strokeStyle = `rgba(${tone - 16}, ${tone + 34}, ${tone + 6}, 0.35)`
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + ((i % 5) - 2), y + 5)
    ctx.stroke()
  }
  ctx.fillStyle = 'rgba(28, 42, 34, 0.18)'
  ctx.beginPath()
  ctx.ellipse(180, 220, 90, 50, 0.4, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(70, 90, 72, 0.16)'
  ctx.beginPath()
  ctx.ellipse(360, 140, 70, 40, -0.3, 0, Math.PI * 2)
  ctx.fill()
}

function drawCeiling(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const tile = 128
  for (let y = 0; y < height; y += tile) {
    for (let x = 0; x < width; x += tile) {
      const shade = 198 + ((x + y) % 17)
      ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade - 8})`
      ctx.fillRect(x + 4, y + 4, tile - 8, tile - 8)
      ctx.fillStyle = 'rgba(80, 74, 62, 0.08)'
      for (let i = 0; i < 18; i += 1) {
        ctx.fillRect(x + 10 + ((i * 19) % 100), y + 12 + ((i * 13) % 100), 2, 2)
      }
    }
  }
  ctx.fillStyle = '#eceae4'
  for (let x = 0; x <= width; x += tile) ctx.fillRect(x, 0, 5, height)
  for (let y = 0; y <= height; y += tile) ctx.fillRect(0, y, width, 5)
}

function drawBeadboard(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#c4b394'
  ctx.fillRect(0, 0, width, height)
  for (let y = 0; y < height; y += 2) {
    ctx.fillStyle = `rgba(255,255,255,${0.03 + (y % 7) * 0.004})`
    ctx.fillRect(0, y, width, 1)
  }
}

function drawWood(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#8d5a38'
  ctx.fillRect(0, 0, width, height)
  for (let y = 0; y < height; y += 2) {
    const wobble = Math.sin(y * 0.07) * 10
    ctx.strokeStyle = `rgba(${70 + (y % 30)}, ${38 + (y % 14)}, ${18}, 0.35)`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.bezierCurveTo(width * 0.28, y + wobble, width * 0.7, y - wobble, width, y)
    ctx.stroke()
  }
}

function drawPaint(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#c5d4ce'
  ctx.fillRect(0, 0, width, height)
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = `rgba(255,255,255,${0.02 + (i % 4) * 0.006})`
    ctx.fillRect((i * 31) % width, (i * 19) % height, 2, 2)
  }
}

function drawSubfloor(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = '#a67d4e'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = 'rgba(78, 54, 30, 0.4)'
  for (let y = 8; y < height; y += 36) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y + 3)
    ctx.stroke()
  }
}

function drawTerminal(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.fillStyle = '#02140b'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  const glow = ctx.createRadialGradient(320, 180, 16, 320, 180, 260)
  glow.addColorStop(0, 'rgba(70, 255, 140, 0.18)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.font = '32px ui-monospace, SFMono-Regular, Menlo, monospace'
  ctx.fillStyle = '#c9ffda'
  SCREEN_LINES.forEach((line, index) => {
    ctx.fillText(line, 40, 78 + index * 64)
  })

  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)'
  for (let y = 0; y < canvas.height; y += 3) ctx.fillRect(0, y, canvas.width, 1)
}
