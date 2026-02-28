"use client"
import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Preload } from "@react-three/drei"
import * as THREE from "three"
import { useTheme } from "next-themes"

function Particles({ count = 80 }) {
    const mesh = useRef<THREE.InstancedMesh>(null)
    const dummy = useMemo(() => new THREE.Object3D(), [])

    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100
            const factor = 15 + Math.random() * 100
            const speed = 0.01 + Math.random() / 200
            const xFactor = -40 + Math.random() * 80
            const yFactor = -40 + Math.random() * 80
            const zFactor = -40 + Math.random() * 80
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
        }
        return temp
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return
        particles.forEach((particle, i) => {
            let { t, factor, speed, xFactor, yFactor, zFactor } = particle

            t = particle.t += speed / 2
            const a = Math.cos(t) + Math.sin(t * 1) / 10
            const b = Math.sin(t) + Math.cos(t * 2) / 10
            const s = Math.cos(t)

            dummy.position.set(
                (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
                (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
                (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
            )

            dummy.scale.set(s, s, s)
            dummy.rotation.set(s * 5, s * 5, s * 5)
            dummy.updateMatrix()

            mesh.current!.setMatrixAt(i, dummy.matrix)
        })
        mesh.current!.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <dodecahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#D4AF87" roughness={0.4} metalness={0.9} />
        </instancedMesh>
    )
}

export function HeroParticles() {
    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-screen dark:mix-blend-lighten">
            <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
                <ambientLight intensity={isDark ? 0.5 : 1.5} />
                <pointLight position={[10, 10, 10]} intensity={isDark ? 5 : 8} color="#E8B4BC" />
                <pointLight position={[-10, -10, -10]} intensity={isDark ? 4 : 6} color="#D4AF87" />
                <Float speed={2} rotationIntensity={2} floatIntensity={2.5}>
                    <Particles count={70} />
                </Float>
                <Preload all />
            </Canvas>
        </div>
    )
}
