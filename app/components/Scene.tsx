"use client"

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";

export default function Scene() {
    return (
        <Canvas style={{ width: '100vw', height: '100vh', background: '#010330' }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} />
            <mesh position={[-14, -0.5, 0]}>
                <boxGeometry args={[2, 2, 2]} />
                <meshStandardMaterial color="royalblue" />
            </mesh>
            <Stars radius={50} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={1} makeDefault />
            <Text
                position={[0, 0, 0]}
                font="/fonts/D3Digitalism-BWwG.ttf"
                fontSize={1}
                color="purple"
                anchorX="center"
                anchorY="top"
                
            >
                Hello, World...from FrancescDev!!!!
            </Text>
        </Canvas>
            

        
    )
}