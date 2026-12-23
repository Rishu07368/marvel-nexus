"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Bloom, EffectComposer, Noise } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import gsap from "gsap";
import ExperienceNav from "./ExperienceNav";
import styles from "./CosmicWorldExperience.module.css";

const zones = [
  { id:"earth", name:"Earth-616", short:"Ordinary world, immense consequence.", position:[0,0,0] as [number,number,number], color:"#79bfff" },
  { id:"deep", name:"Deep Space", short:"Cosmic scale and environmental beings.", position:[0,0,-28] as [number,number,number], color:"#9d7bff" },
  { id:"dimensions", name:"Other Dimensions", short:"Reality governed by incompatible physics.", position:[0,0,-58] as [number,number,number], color:"#42ffd0" },
  { id:"multiverse", name:"Multiverse", short:"Living membranes and branching universes.", position:[0,0,-88] as [number,number,number], color:"#ff6f91" },
  { id:"beyond", name:"Beyond", short:"Scale becomes absence.", position:[0,0,-125] as [number,number,number], color:"#d8ddff" }
] as const;

function Planet() {
  const ref=useRef<THREE.Mesh>(null);
  useFrame((_,delta)=>{if(ref.current)ref.current.rotation.y+=delta*.035});
  return (
    <group position={[0,0,-1.5]}>
      <mesh ref={ref} rotation={[.1,.4,.08]}>
        <sphereGeometry args={[2.2,64,64]} />
        <meshStandardMaterial color="#173e72" roughness={0.68} metalness={0.08} emissive="#09172d" emissiveIntensity={0.5} />
      </mesh>
      <mesh scale={2.28}><sphereGeometry args={[1,48,48]} /><meshBasicMaterial color="#68baff" transparent opacity={0.16} blending={THREE.AdditiveBlending} side={THREE.BackSide} /></mesh>
      <mesh scale={2.16} rotation={[.1,.4,.08]}><sphereGeometry args={[1,32,32]} /><meshBasicMaterial color="#dceeff" wireframe transparent opacity={0.025} /></mesh>
      <pointLight position={[-5,3,5]} intensity={42} color="#cfecff" distance={30} />
    </group>
  );
}

function CosmicBeing() {
  const ref=useRef<THREE.Group>(null);
  useFrame((state)=>{if(ref.current){ref.current.rotation.y=state.clock.elapsedTime*.025;ref.current.rotation.z=Math.sin(state.clock.elapsedTime*.08)*.08}});
  return (
    <group ref={ref} position={[0,0,-28]} scale={1.8}>
      <mesh><torusKnotGeometry args={[2.4,.035,180,12,3,5]} /><meshBasicMaterial color="#796cff" transparent opacity={0.28} /></mesh>
      <mesh rotation={[Math.PI/2,0,.3]}><torusGeometry args={[4.2,.018,8,180]} /><meshBasicMaterial color="#d0aaff" transparent opacity={0.22} /></mesh>
    </group>
  );
}

function Dimensions() {
  const ref=useRef<THREE.Group>(null);
  useFrame((state)=>{if(ref.current){ref.current.rotation.x=state.clock.elapsedTime*.06;ref.current.rotation.z=-state.clock.elapsedTime*.025}});
  return (
    <group ref={ref} position={[0,0,-58]}>
      {[-1,0,1].map((n)=><mesh key={n} position={[n*2.2,0,0]} rotation={[n*.45,n*.25,n]}><torusKnotGeometry args={[1.1,.08,160,12]} /><meshBasicMaterial color={n===0?"#42ffd0":"#238dff"} wireframe transparent opacity={0.55} /></mesh>)}
    </group>
  );
}

function Membranes() {
  const ref=useRef<THREE.Group>(null);
  useFrame((state,delta)=>{if(ref.current){ref.current.rotation.y+=delta*.012;ref.current.scale.setScalar(1+Math.sin(state.clock.elapsedTime*.32)*.025)}});
  return (
    <group ref={ref} position={[0,0,-88]}>
      {[0,1,2,3].map((n)=><mesh key={n} position={[0,(n-1.5)*.75,0]} rotation={[Math.PI/2+n*.08,n*.19,0]} scale={[2.2+n*.35,.55+n*.08,1]}><torusGeometry args={[2.2,.018+n*.004,8,160]} /><meshBasicMaterial color={n%2?"#ff6f91":"#bd86ff"} transparent opacity={0.5} /></mesh>)}
      {[-2,-.7,.7,2].map((x)=><mesh key={x} position={[x,0,0]}><sphereGeometry args={[.18,16,16]} /><meshBasicMaterial color="#ffd8e3" /></mesh>)}
    </group>
  );
}

function Beyond() {
  const ref=useRef<THREE.Points>(null);
  const positions=useMemo(()=>{const p=new Float32Array(90*3);for(let i=0;i<90;i++){p[i*3]=(Math.random()-.5)*.7;p[i*3+1]=(Math.random()-.5)*.7;p[i*3+2]=(Math.random()-.5)*.7}return p},[]);
  useFrame((state)=>{if(ref.current){ref.current.rotation.y=state.clock.elapsedTime*.008}});
  return (
    <group position={[0,0,-125]}>
      <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]} /></bufferGeometry><pointsMaterial color="#bfcfff" size={0.018} transparent opacity={0.28} /></points>
      <mesh scale={0.8}><icosahedronGeometry args={[1,2]} /><meshBasicMaterial color="#aab7e8" transparent opacity={0.035} wireframe /></mesh>
    </group>
  );
}

function CameraTravel({active,reduced}:{active:number;reduced:boolean}) {
  const {camera}=useThree();
  const target=useRef(new THREE.Vector3());
  useEffect(()=>{
    const z=zones[active].position[2];
    target.current.set(0,0,z);
    if(reduced){camera.position.set(0,.2,z+9);camera.lookAt(0,0,z);return}
    gsap.killTweensOf(camera.position);
    gsap.to(camera.position,{z:z+9,duration:2.8,ease:"power2.inOut",onUpdate:()=>camera.lookAt(0,0,z)});
  },[active,camera,reduced]);
  useFrame((_,delta)=>{
    if(!reduced){
      camera.lookAt(0,0,zones[active].position[2]);
      camera.position.x=THREE.MathUtils.damp(camera.position.x,Math.sin(active*.7)*.15,2,delta);
    }
  });
  return null;
}

function Scene({active,reduced}:{active:number;reduced:boolean}) {
  return (
    <>
      <color attach="background" args={[active===4?"#02020a":active===3?"#070313":active===2?"#020916":active===1?"#02040d":"#020611"]}/>
      <fog attach="fog" args={[active===4?"#02020a":"#02030a",8,65]} />
      <ambientLight intensity={.12} />
      <Stars radius={70} depth={45} count={active===4?260:1100} factor={active===4?1.2:2.2} saturation={0.25} fade speed={0.12} />
      <Planet />
      <CosmicBeing />
      <Dimensions />
      <Membranes />
      <Beyond />
      <CameraTravel active={active} reduced={reduced}/>
      <EffectComposer><Bloom intensity={active===4?.18:.58} luminanceThreshold={.22} luminanceSmoothing={.8} mipmapBlur/><Noise opacity={.018}/></EffectComposer>
    </>
  );
}

export default function CosmicWorldExperience() {
  const [active,setActive]=useState(0);
  const [reduced,setReduced]=useState(false);
  const [quality,setQuality]=useState<"high"|"balanced"|"low">("balanced");
  const [ambientEnabled,setAmbientEnabled]=useState(false);
  const ambient=useRef<{context:AudioContext;gain:GainNode;oscillators:OscillatorNode[]}|null>(null);
  useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");setReduced(media.matches)},[]);
  useEffect(()=>{
    const memory=(navigator as Navigator & {deviceMemory?:number}).deviceMemory ?? 8;
    const cores=navigator.hardwareConcurrency ?? 8;
    setQuality(memory<=4||cores<=4?"low":memory>=8&&cores>=8?"high":"balanced");
  },[]);
  const toggleAmbient=()=>{
    if(ambientEnabled){ambient.current?.gain.gain.setTargetAtTime(.0001,ambient.current.context.currentTime,.12);ambient.current?.context.suspend();setAmbientEnabled(false);return}
    if(!ambient.current){
      const context=new AudioContext();
      const gain=context.createGain();gain.gain.value=.018;gain.connect(context.destination);
      const oscillators=[55,82.4].map((frequency,index)=>{
        const osc=context.createOscillator();osc.type=index?"triangle":"sine";osc.frequency.value=frequency;osc.detune.value=index?7:-5;osc.connect(gain);osc.start();return osc;
      });
      ambient.current={context,gain,oscillators};
    }else void ambient.current.context.resume();
    ambient.current.gain.gain.setTargetAtTime(.018,ambient.current.context.currentTime,.12);
    setAmbientEnabled(true);
  };
  const zone=zones[active];
  return (
    <div className={styles.experience}>
      <ExperienceNav current="World" />
      <div className={styles.canvas}>
        <Canvas dpr={quality==="low"?[.75,.75]:quality==="high"?[1,1.5]:[1,1.25]} camera={{position:[0,.2,9],fov:48}} fallback={<div className={styles.fallback}>WebGL is unavailable. Cosmic zone navigation remains available: Earth-616, Deep Space, Other Dimensions, Multiverse, Beyond.</div>}>
          <Scene active={active} reduced={reduced}/>
        </Canvas>
      </div>
      <div className={styles.vignette}/>
      <div className={styles.top}><a href="/">← Atlas</a><div className={styles.identity}><h1>{zone.name}</h1><p>{zone.short}</p></div></div>
      <nav className={styles.zones} aria-label="Cosmic zones">{zones.map((item,index)=><button key={item.id} className={active===index?styles.active:""} onClick={()=>setActive(index)}>{item.name}</button>)}</nav>
      <div className={styles.controls}><button onClick={()=>setActive((active+zones.length-1)%zones.length)} aria-label="Previous zone">←</button><button onClick={()=>setActive((active+1)%zones.length)} aria-label="Next zone">→</button><button onClick={toggleAmbient} aria-pressed={ambientEnabled}>{ambientEnabled?"Mute ambience":"Enable ambience"}</button><button onClick={()=>setQuality(quality==="high"?"balanced":quality==="balanced"?"low":"high")} title="Cycle quality tier">{quality}</button></div>
    </div>
  );
}
