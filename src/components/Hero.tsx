import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Componente para manejar los controles y reseteo con animación suave
function SceneContent() {
  const controlsRef = useRef<any>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  const [cameraPos, setCameraPos] = useState<[number, number, number]>([0, 1, 100]);
  const [fov, setFov] = useState(30);

  // Ajustar cámara según tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        // Móvil
        setCameraPos([0, 1, 70]);
        setFov(35);
      } else if (window.innerWidth < 1024) {
        // Tablet
        setCameraPos([0, 1, 85]);
        setFov(32);
      } else {
        // Desktop
        setCameraPos([0, 1, 100]);
        setFov(30);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handlePointerUp = () => {
      // Cancelar animación anterior si existe
      if (animationRef.current) clearTimeout(animationRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      // Esperar 5 segundos antes de animar
      timeoutRef.current = setTimeout(() => {
        if (controlsRef.current) {
          const controls = controlsRef.current;
          
          // Guardar posición inicial
          const startTheta = controls.getAzimuthalAngle();
          const startPhi = controls.getPolarAngle();

          // Posiciones objetivo
          const endTheta = 0;
          const endPhi = Math.PI / 2; // Ángulo polar inicial

          const duration = 1500; // 1.5 segundos de animación
          const startTime = Date.now();

          const animateReset = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing suave (ease-out cubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            // Interpolar ángulos suavemente
            const currentTheta = startTheta + (endTheta - startTheta) * easeProgress;
            const currentPhi = startPhi + (endPhi - startPhi) * easeProgress;

            controls.setAzimuthalAngle(currentTheta);
            controls.setPolarAngle(currentPhi);

            if (progress < 1) {
              animationRef.current = setTimeout(animateReset, 16); // ~60fps
            }
          };

          animateReset();
        }
      }, 5000); // 5 segundos
    };

    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointerup", handlePointerUp);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (animationRef.current) clearTimeout(animationRef.current);
    };
  }, []);

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} />
      <Model />
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.8}
      />
      <Environment preset="dawn" />
    </>
  );
}

// Componente del modelo 3D con rotación automática
function Model() {
  const { scene } = useGLTF("/modelo.glb");
  const modelRef = useRef<THREE.Group>(null);
  const [scale, setScale] = useState(1.5);

  // Ajustar escala según tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setScale(0.8); // Móvil
      } else if (window.innerWidth < 1024) {
        setScale(1.2); // Tablet
      } else {
        setScale(1.5); // Desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Rotación automática lenta e infinita
  useFrame(() => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.003;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={scale} position={[0, -5, -20]} />;
}

export default function Hero() {
  const [cameraPos, setCameraPos] = useState<[number, number, number]>([0, 1, 100]);
  const [fov, setFov] = useState(30);

  // Ajustar cámara según tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCameraPos([0, 1, 70]);
        setFov(35);
      } else if (window.innerWidth < 1024) {
        setCameraPos([0, 1, 85]);
        setFov(32);
      } else {
        setCameraPos([0, 1, 100]);
        setFov(30);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative min-h-screen">
      {/* Canvas 3D como fondo completo */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas camera={{ position: cameraPos, fov: fov }}>
          <SceneContent />
        </Canvas>
      </div>

      {/* Contenido de texto en la parte superior */}
      <div className="relative w-full flex flex-col items-center px-3 sm:px-4 md:px-6 z-10 pt-4 sm:pt-6 md:pt-8 pb-3 sm:pb-4">
        <div className="text-center max-w-2xl sm:max-w-3xl">
          <Badge variant="secondary" className="mb-2 sm:mb-3 text-xs sm:text-sm">
            Mérida, Extremadura
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-2 sm:mb-3 drop-shadow-lg">
            IES Albarregas
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-stone-700 mb-4 sm:mb-6 drop-shadow-md font-medium leading-relaxed">
            Descubre el centro educativo donde la historia de Mérida cobra vida. Formación
            de calidad junto al Acueducto de los Milagros.
          </p>
          
          {/* Botones de acción */}
          <div className="flex gap-2 sm:gap-3 justify-center flex-wrap">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm px-4 sm:px-6">
              Solicitar Información
            </Button>
            <Button variant="outline" className="text-xs sm:text-sm px-4 sm:px-6">
              Ver Oferta Educativa
            </Button>
          </div>
        </div>
      </div>

      {/* Indicador en la parte inferior */}
      <div className="absolute bottom-3 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <p className="text-xs sm:text-sm text-stone-600 italic font-medium">
          Haz clic y arrastra para rotar el modelo
        </p>
      </div>
    </section>
  );
}

// Precarga del modelo
useGLTF.preload("/modelo.glb");