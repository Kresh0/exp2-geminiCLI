"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from "@react-three/postprocessing";

// GLSL Shaders for the Particle System
const vertexShader = `
  varying vec3 vColor;
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aSize;
  attribute vec3 aOffset;

  // Simple Noise Function
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute( permute( permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    // Calculate movement based on noise
    vec3 pos = position;
    float noise = snoise(vec3(aOffset.xy * 0.5, uTime * 0.2));
    pos.x += sin(uTime * 0.5 + aOffset.x) * 0.5;
    pos.y += cos(uTime * 0.5 + aOffset.y) * 0.5;
    pos.z += noise * 2.0;

    // Mouse interaction
    float dist = distance(uMouse, pos.xy);
    if (dist < 2.0) {
      vec2 dir = normalize(pos.xy - uMouse);
      pos.xy += dir * (2.0 - dist) * 0.5;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;

    // Dynamic Color Shifting
    float colorNoise = snoise(vec3(aOffset.zx * 0.3, uTime * 0.1));
    
    // Define 3 primary colors for the shift
    vec3 color1 = vec3(0.31, 0.27, 0.9);  // Deep Indigo
    vec3 color2 = vec3(0.5, 0.55, 1.0);   // Soft Blue
    vec3 color3 = vec3(0.4, 0.8, 0.95);   // Cyan/Teal

    // Blend colors based on noise and time
    vec3 baseColor = mix(color1, color2, colorNoise * 0.5 + 0.5);
    vColor = mix(baseColor, color3, sin(uTime * 0.2 + aOffset.y) * 0.5 + 0.5);
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  void main() {
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;
    float alpha = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vColor, alpha * 0.8);
  }
`;

function ParticleSystem({ count = 15000 }) {
  const meshRef = useRef<THREE.Points>(null);
  const { viewport, mouse } = useThree();

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const offsets = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Spread particles in a wide 3D space
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;

      offsets[i * 3] = Math.random() * 100;
      offsets[i * 3 + 1] = Math.random() * 100;
      offsets[i * 3 + 2] = Math.random() * 100;

      sizes[i] = Math.random() * 0.08 + 0.02;
    }

    return { positions, offsets, sizes };
  }, [count]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      const { clock, mouse } = state;
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime();
      
      // Map mouse to world coordinates roughly
      const targetMouseX = mouse.x * viewport.width / 2;
      const targetMouseY = mouse.y * viewport.height / 2;
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.set(targetMouseX, targetMouseY);
      
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          count={count}
          array={particles.offsets}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </points>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full bg-transparent overflow-hidden">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={["#000000"]} />
        <ParticleSystem count={20000} />
        
        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.2} 
            mipmapBlur 
            intensity={1.2} 
            radius={0.3} 
          />
          <ChromaticAberration offset={new THREE.Vector2(0.001, 0.001)} />
          <Noise opacity={0.03} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
      
      {/* Subtle overlay gradient */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-indigo-500/10 via-transparent to-transparent" />
    </div>
  );
}
