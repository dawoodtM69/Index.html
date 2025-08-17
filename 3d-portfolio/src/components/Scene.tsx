import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls, PresentationControls, Stage } from '@react-three/drei'
import { Suspense } from 'react'
import { Color } from 'three'

function BrandTorus() {
  return (
    <Float speed={1.2} rotationIntensity={1.2} floatIntensity={1.2}>
      <mesh castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.24, 220, 32, 2, 3]} />
        <meshStandardMaterial color={new Color('#6366f1')} metalness={0.8} roughness={0.25} />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <div className="h-[70vh] md:h-[80vh] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-white/0">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [3.2, 1.4, 4.2], fov: 45 }}>
        <Suspense fallback={null}>
          <color attach="background" args={[new Color('#0a0a0a')]} />
          <hemisphereLight intensity={0.6} groundColor={new Color('#111')} />
          <directionalLight position={[5, 5, 5]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} />

          <PresentationControls global polar={[-0.2, 0.2]} azimuth={[-0.4, 0.4]} speed={1.5}>
            <Stage intensity={0.8} environment={null} shadows="contact">
              <BrandTorus />
            </Stage>
          </PresentationControls>

          <Environment preset="city" />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  )
}