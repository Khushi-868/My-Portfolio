import React from "react";
import { Canvas } from "@react-three/fiber";
import { useState, Suspense } from "react";
import Loader from "../components/Loader";
import { Island } from "../models/Island";
import { Sky } from "../models/Sky";
import {Bird}from "../models/Bird";
import  Plane  from "../models/Plane";
import HomeInfo from "../components/HomeInfo";

const Home = () => {
  const adjustIslandForScreenSize = () => {
    let screenScale;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];
    if (window.innerWidth < 768) {
      screenScale = [0.5, 0.5, 0.5];
    } else {
      screenScale = [1, 1, 1];
    }
    return { screenScale, screenPosition, rotation };
  };
   const adjustPlaneForScreenSize = () => {
    let screenScale;
    let screenPosition ;
   
    if (window.innerWidth < 768) {
      screenScale = [1.5,1.5,1.5];
      screenPosition = [0,-1.5,0];
    } else {
      screenScale = [3,3,3];
      screenPosition = [0,-4,-4];
    }
    return { screenScale, screenPosition,  };
  };
  const { screenScale, screenPosition, rotation } = adjustIslandForScreenSize();
  const { screenScale: planeScreenScale, screenPosition: planeScreenPosition } = adjustPlaneForScreenSize();
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);
  return (
    <section className="w-full h-screen relative">
      <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">

         {currentStage && <HomeInfo currentStage={currentStage} />}
        </div>
      <Canvas
        className={`w-full h-screen bg-transparent ${isRotating ? "cursor-grabbing" : "cursor-grab"}`}
        camera={{ near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[1, 1, 1]} intensity={2.5} color="#ffedd5" />
          <ambientLight intensity={0.4} color="#ffedd5" />
          {/* <pointLight position={[-10, 0, -20]} intensity={0.5} /> */}

          <hemisphereLight
            skyColor="#ff7e5f"
            groundColor="#feb47b"
            intensity={0.8}
          />
          <Bird />
          <Sky  isRotating={isRotating}/>
          <Island
            scale={screenScale}
            position={screenPosition}
            rotation={rotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}

          />

          {/* <pointLight position={[0, -10, 0]} intensity={1} /> */}
          {/* <Model/> */}
          <Plane
            scale={planeScreenScale}
            position={planeScreenPosition}
             rotation={[0, 20.1, 0]}
            isRotating={isRotating}
           
          />
        </Suspense>
      </Canvas>
    </section>
  );
};

export default Home;
