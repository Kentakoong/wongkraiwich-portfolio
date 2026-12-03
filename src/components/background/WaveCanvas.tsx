"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const waveVertexShader = `
uniform float uTime;
uniform float uScroll;
uniform float uPointScale;
varying float vElevation;

void main() {
  vec3 pos = position;
  
  // Wave equation with scroll acceleration influence
  float frequency = 0.2;
  // Base amplitude + scroll boost
  float amplitude = 0.3 + uScroll * 15.0;
  
  float elevation = 
    sin(pos.x * frequency + uTime) * (1.0 * amplitude) + 
    sin(pos.z * 0.15 + uTime * 0.5) * (1.0 * amplitude) +
    sin((pos.x + pos.z) * 0.1 + uTime) * (0.5 * amplitude);
    
  pos.y = elevation;
  vElevation = elevation;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  
  // Size attenuation
  gl_PointSize = 8.0 * (30.0 / -mvPosition.z) * uPointScale;
}
`;

const waveFragmentShader = `
uniform vec3 uColor;
varying float vElevation;

void main() {
  // Circular particle
  float r = distance(gl_PointCoord, vec2(0.5));
  if (r > 0.5) discard;
  
  // Dynamic opacity based on elevation
  float alpha = 0.4 + (vElevation + 2.0) * 0.05;
  
  gl_FragColor = vec4(uColor, alpha);
}
`;

function WaveParticles({ color, count }: { color: string; count: number }) {
  const ref = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const sep = 360 / count; // constant world coverage regardless of density

  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll percentage (0 to 1)
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      scrollRef.current = docHeight > 0 ? scrollTop / docHeight : 0;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * count * 3);
    for (let xi = 0; xi < count; xi++) {
      for (let zi = 0; zi < count; zi++) {
        const x = sep * (xi - count / 2);
        const z = sep * (zi - count / 2);
        const y = 0;
        const i = (xi * count + zi) * 3;
        positions[i] = x;
        positions[i + 1] = y;
        positions[i + 2] = z;
      }
    }
    return positions;
  }, [count, sep]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointScale: { value: 360 / count / 3 },
      uColor: { value: new THREE.Color(color) },
    }),
    [count, color]
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.uniforms.uColor.value.set(color);
    }
  }, [color]);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (ref.current) {
      ref.current.uniforms.uTime.value = time * 2; // Speed up animation
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.05; // Gentle rotation
    }
  });

  return (
    <points ref={pointsRef} rotation={[-Math.PI / 6, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          args={[positions, 3]}
          array={positions}
          attach="attributes-position"
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        depthWrite={false}
        fragmentShader={waveFragmentShader}
        ref={ref}
        transparent
        uniforms={uniforms}
        vertexShader={waveVertexShader}
      />
    </points>
  );
}

export function WaveCanvas({
  color,
  opacity,
  compact,
}: {
  color: string;
  opacity: number;
  compact: boolean;
}) {
  const [visible, setVisible] = useState(true);

  // Stop rendering entirely while the tab is hidden
  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-dvh w-full"
      style={{ opacity }}
    >
      <Canvas
        camera={{ position: [0, 0, 45], fov: 60 }}
        dpr={compact ? 1 : [1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: false, powerPreference: "low-power" }}
      >
        <group dispose={null}>
          <WaveParticles color={color} count={compact ? 56 : 90} />
        </group>
      </Canvas>
    </div>
  );
}
