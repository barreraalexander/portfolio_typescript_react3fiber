'use client';


import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'


// import "./Hero.css";


export default function Stork(){



    const gltf = useLoader(
        GLTFLoader,
        './stork.glb'
    );

    return (
    <div className='stork-container'>

    <Canvas>
        <ambientLight
            intensity={0.5}
            />
        <directionalLight
            position={[0, 5, 5]}
            intensity={1}
            />
        <primitive object={gltf.scene} />
        <OrbitControls />
    </Canvas>
    </div>
    )

    
}