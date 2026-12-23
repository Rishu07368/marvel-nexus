"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import ExperienceNav from "./ExperienceNav";
import styles from "./TvaExperience.module.css";

type ThreadMode="monitor"|"prune";

function FoldedMultiverse({entered}:{entered:boolean}) {
  const ref=useRef<THREE.Group>(null);
  useFrame((state)=>{
    if(ref.current&&!entered)ref.current.rotation.y=state.clock.elapsedTime*.12;
  });
  return (
    <group ref={ref} position={[-3.8,1.2,-7]} scale={entered?.32:.32}>
      {[0,1,2,3,4].map((n)=><mesh key={n} rotation={[n*.18,n*.31,n*.12]}><torusGeometry args={[1.1+n*.08,.012,6,96]} /><meshBasicMaterial color={n%2?"#9fc7b8":"#d8a878"} transparent opacity={entered?.22:.48} /></mesh>)}
      <mesh><sphereGeometry args={[.15,16,16]} /><meshBasicMaterial color="#e5c58f" /></mesh>
    </group>
  );
}

function Bureaucracy({entered}:{entered:boolean}) {
  const group=useRef<THREE.Group>(null);
  useFrame((state)=>{
    if(group.current&&!entered)group.current.position.y=Math.sin(state.clock.elapsedTime*.08)*.08;
  });
  return (
    <group ref={group} position={[0,-1,-12]}>
      {[-7,-5,-3,-1,1,3,5,7].map((x)=>
        <group key={x} position={[x,0,0]}>
          {[-2,-1,0,1,2].map((y)=><mesh key={y} position={[0,y*1.15,0]}><boxGeometry args={[1.18,0.64,0.8]} /><meshStandardMaterial color={y%2?"#8d8069":"#4d514d"} emissive="#9d8060" emissiveIntensity={0.08} roughness={0.82} /></mesh>)}
          <mesh position={[0,1.2,-.43]}><boxGeometry args={[.08,7,.08]} /><meshBasicMaterial color="#8d8069" /></mesh>
        </group>
      )}
      <mesh position={[0,-5,-2]} rotation={[Math.PI/2,0,0]}><planeGeometry args={[34,18]} /><meshStandardMaterial color="#5e594d" roughness={0.95} /></mesh>
      {[-8,-4,0,4,8].map((x)=><mesh key={x} position={[x,-2.7,-5]}><boxGeometry args={[.14,7,.14]} /><meshBasicMaterial color="#a39a82" /></mesh>)}
    </group>
  );
}

function TimelineThreads({mode}:{mode:ThreadMode}) {
  const ref=useRef<THREE.Group>(null);
  const threads=useMemo(()=>Array.from({length:18},(_,i)=>i),[]);
  useFrame(()=>{});
  return (
    <group ref={ref} position={[0,0,-5]}>
      {threads.map((n)=>{
        const y=(n-8.5)*.32;
        const points=[new THREE.Vector3(-7,y,-1),new THREE.Vector3(-2,y+(n%4)*.18,-.2),new THREE.Vector3(2,y+(n%3)*.28,.2),new THREE.Vector3(7,y+(n%5)*.18,-.5)];
        if(mode==="prune"&&n%5===0)points.splice(2,1,new THREE.Vector3(0,y-1.2,-1));
        const curve=new THREE.CatmullRomCurve3(points);
        return (
          <group key={n}>
            <mesh><tubeGeometry args={[curve,32,.008,5,false]} /><meshBasicMaterial color={n%5===0?(mode==="prune"?"#b95e55":"#d8c58e"):"#79a9a0"} transparent opacity={n%5===0?.9:.48} /></mesh>
            {n%5===0&&<mesh position={[n%2?1:-1,y+.15,.2]}><boxGeometry args={[.24,.24,.08]} /><meshBasicMaterial color={mode==="prune"?"#c74b43":"#d7be73"} /></mesh>}
          </group>
        );
      })}
    </group>
  );
}

function EntryCamera({entered,reduced}:{entered:boolean;reduced:boolean}) {
  const {camera}=useThree();
  useEffect(()=>{
    gsap.killTweensOf(camera.position);
    if(reduced){camera.position.set(entered?0:4,entered?.2:2,entered?7:13);camera.lookAt(0,0,-8);return}
    gsap.to(camera.position,{x:entered?0:4,y:entered?.2:2,z:entered?7:13,duration:entered?2.8:1.5,ease:"power2.inOut",onUpdate:()=>camera.lookAt(0,0,-8)});
  },[entered,camera,reduced]);
  return null;
}

function Scene({entered,mode,reduced}:{entered:boolean;mode:ThreadMode;reduced:boolean}) {
  return (
    <>
      <color attach="background" args={[entered?"#090a0c":"#02040a"]}/>
      <fog attach="fog" args={[entered?"#090a0c":"#02040a",18,42]} />
      <ambientLight intensity={entered?.38:.08}/>
      <directionalLight position={[2,6,4]} intensity={entered?1.2:.3} color="#d7c69d"/>
      {entered&&<><Bureaucracy entered={entered}/><TimelineThreads mode={mode}/></>}
      <FoldedMultiverse entered={entered}/>
      <EntryCamera entered={entered} reduced={reduced}/>
      <EffectComposer><Bloom intensity={entered?.42:.18} luminanceThreshold={.32} luminanceSmoothing={.8} mipmapBlur/><Noise opacity={.026}/></EffectComposer>
    </>
  );
}

export default function TvaExperience() {
  const [entered,setEntered]=useState(false);
  const [mode,setMode]=useState<ThreadMode>("monitor");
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
      const gain=context.createGain();gain.gain.value=.012;gain.connect(context.destination);
      const oscillators=[46,69].map((frequency,index)=>{
        const osc=context.createOscillator();osc.type=index?"square":"sine";osc.frequency.value=frequency;osc.connect(gain);osc.start();return osc;
      });
      ambient.current={context,gain,oscillators};
    }else void ambient.current.context.resume();
    ambient.current.gain.gain.setTargetAtTime(.012,ambient.current.context.currentTime,.12);
    setAmbientEnabled(true);
  };
  const enter=()=>{ if(ambient.current&&ambientEnabled) void ambient.current.context.suspend(); setEntered(true); };
  const exit=()=>{ setEntered(false); if(ambient.current&&ambientEnabled) void ambient.current.context.resume(); };
  return (
    <div className={styles.experience}>
      <ExperienceNav current="TVA" />
      <div className={styles.canvas}>
        <Canvas dpr={quality==="low"?[.75,.75]:quality==="high"?[1,1.5]:[1,1.25]} camera={{position:[4,2,13],fov:50}} fallback={<div className={styles.fallback}>WebGL is unavailable. TVA view remains represented by conventional timeline controls: the multiverse is folded, timelines are monitored, and pruning is available.</div>}>
          <Scene entered={entered} mode={mode} reduced={reduced}/>
        </Canvas>
      </div>
      <div className={styles.top}><a href="/">← Atlas</a><div className={styles.title}><h1>Outside Time</h1><p>Temporal bureaucracy / original visual identity</p></div></div>
      <div className={styles.controls}>
        {!entered?<button onClick={enter}>Enter TVA</button>:<><button className={mode==="monitor"?styles.active:""} onClick={()=>setMode("monitor")}>Monitor timelines</button><button className={mode==="prune"?styles.active:""} onClick={()=>setMode("prune")}>Flag / prune</button><button onClick={exit}>Exit</button></>}
        <button onClick={toggleAmbient} aria-pressed={ambientEnabled}>{ambientEnabled?"Mute ambience":"Enable ambience"}</button>
        <button onClick={()=>setQuality(quality==="high"?"balanced":quality==="balanced"?"low":"high")}>{quality}</button>
        <span className={styles.status}>{entered?"Ambient motion suspended":"Approaching threshold"}</span>
      </div>
    </div>
  );
}
