'use client';


import { Canvas } from '@react-three/fiber';
// import { OrbitControls } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

import { useGLTF, OrbitControls, Environment } from '@react-three/drei';

// import "./Hero.css";


export default function Stork(){
    const static_url = process.env.NEXT_PUBLIC_STATIC_URL;
    

    const gltf = useLoader(
        GLTFLoader,
        // `https://portfolio.assets.us-southeast-1.linodeobjects.com/stork.glb` 
        `/stork.glb` 
    );

    // const { scene } = useGLTF(`https://portfolio.assets.us-southeast-1.linodeobjects.com/stork.glb`)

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