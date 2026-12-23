"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Bloom, EffectComposer, Noise } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import gsap from "gsap";
import ExperienceNav from "./ExperienceNav";
import styles from "./IncursionExperience.module.css";

type CinematicState = {
  t: number;
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  earthAX: number;
  earthBX: number;
  earthBScale: number;
  red: number;
  white: number;
  fracture: number;
};

const earthVertex = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const earthFragment = `
  uniform float uTime;
  uniform float uFracture;
  uniform float uNight;
  varying vec3 vNormal;
  varying vec3 vPosition;
  float hash(vec3 p) { p=fract(p*0.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
  float noise(vec3 p) {
    vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  void main() {
    vec3 n=normalize(vNormal);
    vec3 p=normalize(vPosition);
    float terrain=noise(p*8.);
    float detail=noise(p*22.);
    float land=smoothstep(.46,.58,terrain+detail*.18);
    float coast=smoothstep(.43,.48,terrain);
    vec3 ocean=mix(vec3(.005,.018,.055),vec3(.025,.10,.16),coast);
    vec3 landC=mix(vec3(.025,.095,.055),vec3(.18,.15,.09),detail);
    vec3 base=mix(ocean,landC,land);
    float cities=step(.985,hash(floor(p*85.)+floor(uTime*.02))) * land * .8;
    float day=max(dot(n,normalize(vec3(-.45,.35,.82))),0.);
    vec3 dayC=base*(.28+day*.9);
    vec3 nightC=base*.16+vec3(1.,.72,.32)*cities*(1.-smoothstep(.05,.32,day))*uNight;
    vec3 color=mix(nightC,dayC,smoothstep(.18,.38,day));
    float rim=pow(1.-max(dot(n,normalize(vec3(0,0,1))),0.),3.);
    color+=vec3(.12,.48,1.)*rim*.7;
    float crack=smoothstep(.985-uFracture*.08,1.,sin(p.x*44.+p.y*19.+p.z*31.)*.5+.5);
    color=mix(color,vec3(.9,.95,1.),crack*uFracture*.7);
    gl_FragColor=vec4(color,1.);
  }
`;

function Earth({ position, scale, fracture, night, second=false }: { position: THREE.Vector3 | [number, number, number]; scale: number; fracture: number; night: number; second?: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  useFrame(({ clock }) => {
    if (material.current) {
      material.current.uniforms.uTime.value = clock.elapsedTime;
      material.current.uniforms.uFracture.value = fracture;
      material.current.uniforms.uNight.value = night;
    }
  });
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial ref={material} vertexShader={earthVertex} fragmentShader={earthFragment} uniforms={{ uTime: { value: 0 }, uFracture: { value: fracture }, uNight: { value: night } }} />
      {second && <mesh scale={1.012}><sphereGeometry args={[1,32,32]} /><meshBasicMaterial color="#d5e8ff" transparent opacity={0.16} blending={THREE.AdditiveBlending} /></mesh>}
    </mesh>
  );
}

function Debris({ intensity }: { intensity: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(240 * 3);
    for (let i=0;i<240;i++) {
      const r=1.5+Math.random()*2.8;
      const a=Math.random()*Math.PI*2;
      array[i*3]=Math.cos(a)*r;
      array[i*3+1]=(Math.random()-.5)*2.8;
      array[i*3+2]=Math.sin(a)*r;
    }
    return array;
  }, []);
  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * .04 * intensity;
      points.current.position.y += delta * intensity * .18;
    }
  });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]} /></bufferGeometry><pointsMaterial color="#dbeeff" size={.018} transparent opacity={intensity*.9} depthWrite={false} /></points>;
}

function GalaxyShear({ intensity }: { intensity:number }) {
  const ref=useRef<THREE.Group>(null);
  useFrame((_,delta)=>{ if(ref.current) ref.current.rotation.z += delta*(.025+intensity*.08); });
  return <group ref={ref} scale={[1+intensity*.25,1-intensity*.12,1]}><Stars radius={18} depth={13} count={1600} factor={2.2} saturation={0.2} fade speed={intensity*.35}/></group>;
}

function CinematicScene({ cinematic, reduced }: { cinematic: MutableRefObject<CinematicState>; reduced:boolean }) {
  const { camera } = useThree();
  useFrame((state, delta) => {
    const c=cinematic.current;
    if (!reduced) {
      camera.position.lerp(new THREE.Vector3(c.cameraX,c.cameraY,c.cameraZ), 1-Math.exp(-delta*7));
      camera.lookAt(c.earthAX*.15,0,0);
    }
  });
  const c=cinematic.current;
  const t=c.t;
  const earthAVisible=t<36;
  const secondVisible=t>=12;
  const redIntensity=t>=6&&t<30 ? 1 : t>=30 ? .35 : 0;
  const fracture=THREE.MathUtils.smoothstep(t,22,36);
  const secondScale=c.earthBScale;
  const earthBX=c.earthBX;
  const earthAX=c.earthAX;
  return (
    <>
      <ambientLight intensity={.09} />
      <pointLight position={[-8,4,5]} intensity={18} color="#bcdcff" distance={30} />
      <GalaxyShear intensity={THREE.MathUtils.smoothstep(t,30,36)} />
      {earthAVisible && <Earth position={[earthAX,0,0]} scale={1.12} fracture={fracture} night={1} />}
      {secondVisible && <Earth position={[earthBX,0,-1]} scale={secondScale} fracture={fracture} night={1} second />}
      {t>=22 && <Debris intensity={THREE.MathUtils.smoothstep(t,22,36)} />}
      {t>=22 && t<36 && (
        <group position={[earthAX,0,.05]}>
          {[-1.05,-.62,-.18,.24,.68,1.08].map((y,index)=>
            <mesh key={y} position={[0,y,0]} rotation={[0,0,Math.PI/2]}>
              <torusGeometry args={[1.12+index*.025,.008,5,64,Math.PI*.72]} />
              <meshBasicMaterial color={index%2?"#e8f2ff":"#78baff"} transparent opacity={.12+fracture*.32} depthWrite={false} />
            </mesh>
          )}
        </group>
      )}
      {t>=22 && t<30 && (
        <group position={[earthAX,0,.2]} scale={1.14}>
          {[-.85,-.42,.18,.62].map((x,index)=><mesh key={x} position={[x,-.02,0]}><boxGeometry args={[.055,.055,.8]} /><meshBasicMaterial color={index%2?"#ffcf73":"#fff0b0"} transparent opacity={.18+(30-t)/8*.32} /></mesh>)}
        </group>
      )}
      {t>=22 && t<36 && (
        <mesh position={[earthAX,0,0]} rotation={[Math.PI/2,0,0]} scale={1.28+(t-22)*.055}>
          <torusGeometry args={[1, .012, 8, 96]} />
          <meshBasicMaterial color="#a9d8ff" transparent opacity={THREE.MathUtils.smoothstep(t,22,28)*.32} depthWrite={false} />
        </mesh>
      )}
      {t>=36 && (
        <mesh position={[0,0,-3]} rotation={[.12,.4,0]} scale={2.2}>
          <torusGeometry args={[1,.018,8,128]} />
          <meshBasicMaterial color="#6e86ff" transparent opacity={Math.max(0,.42-(t-36)*.045)} depthWrite={false} />
        </mesh>
      )}
      {t>=6 && t<30 && <mesh position={[0,0,-7]}><planeGeometry args={[30,18]} /><meshBasicMaterial color="#761414" transparent opacity={.08+redIntensity*.06} depthWrite={false} /></mesh>}
      <mesh position={[0,0,-9]}><planeGeometry args={[30,18]} /><meshBasicMaterial color="#fff" transparent opacity={c.white} depthWrite={false} toneMapped={false} /></mesh>
      <EffectComposer>
        <Bloom intensity={.75+t/90} luminanceThreshold={.18} luminanceSmoothing={.8} mipmapBlur />
        <Noise opacity={.025} />
      </EffectComposer>
    </>
  );
}

function chapterFor(t:number) {
  if (t < 6) return "Earth-616. Ordinary night.";
  if (t < 12) return "";
  if (t < 22) return "Another Earth.";
  if (t < 30) return "The seas withdraw.";
  if (t < 36) return "";
  if (t < 45) return "";
  return "";
}

export default function IncursionExperience() {
  const cinematic = useRef<CinematicState>({ t:0,cameraX:0,cameraY:.15,cameraZ:7,earthAX:-2.6,earthBX:8,earthBScale:.18,red:0,white:0,fracture:0 });
  const timeline = useRef<gsap.core.Timeline|null>(null);
  const [elapsed,setElapsed]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [audioEnabled,setAudioEnabled]=useState(false);
  const [reduced,setReduced]=useState(false);
  const lastUi = useRef(0);
  const audio = useRef<{context:AudioContext;gain:GainNode;osc:OscillatorNode;music:HTMLAudioElement}|null>(null);
  const impactRef = useRef("");

  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const c=cinematic.current;
    const tl=gsap.timeline({paused:true,defaults:{ease:"none"},onUpdate:()=>{
      const now=performance.now();
      if(now-lastUi.current>50){ lastUi.current=now; setElapsed(c.t); }
    },onComplete:()=>setPlaying(false)});
    timeline.current=tl;
    tl.to(c,{t:45,duration:45});
    if(!media.matches){
      tl.to(c,{cameraX:-.5,cameraY:.3,cameraZ:5.8,duration:12},0);
      tl.to(c,{earthBX:2.2,earthBScale:.55,duration:10},12);
      tl.to(c,{earthBX:.95,earthBScale:1.05,duration:10},22);
      tl.to(c,{cameraX:.1,cameraY:.05,cameraZ:3.9,duration:6},30);
      tl.to(c,{earthAX:.18,earthBX:-.18,duration:6},30);
      tl.to(c,{white:.95,duration:.35},30);
      tl.to(c,{white:0,duration:3.65,delay:.35},30);
      tl.to(c,{cameraZ:7,duration:9},36);
    }
    tl.time(0).play();
    return ()=>{tl.kill();timeline.current=null};
  },[]);

  useEffect(()=>{
    if(!audioEnabled||!audio.current) return;
    const {context,gain,music}=audio.current;
    const silent=elapsed>=6&&elapsed<30;
    gain.gain.setTargetAtTime(silent?0.0001:(elapsed>=30?.08:.045),context.currentTime,.18);
    music.volume=silent?0:.32;
    if(music.readyState>=1 && Math.abs(music.currentTime-elapsed)>.75) {
      try { music.currentTime=elapsed; } catch {}
    }
    const band=(elapsed>=30&&elapsed<36)?"impact":elapsed>=36?"collapse":"";
    if(band&&impactRef.current!==band){
      impactRef.current=band;
      const osc=context.createOscillator();const g=context.createGain();osc.frequency.setValueAtTime(band==="impact"?38:22,context.currentTime);osc.frequency.exponentialRampToValueAtTime(16,context.currentTime+2);g.gain.setValueAtTime(.0001,context.currentTime);g.gain.exponentialRampToValueAtTime(.18,context.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,context.currentTime+2.2);osc.connect(g).connect(audio.current!.gain);osc.start();osc.stop(context.currentTime+2.3);
    }
  },[elapsed,audioEnabled]);

  useEffect(()=>{
    if(!audio.current?.music) return;
    if(playing&&audioEnabled) void audio.current.music.play();
    else audio.current.music.pause();
  },[playing,audioEnabled]);

  const toggleAudio=async()=>{
    if(audioEnabled){ setAudioEnabled(false); if(audio.current){audio.current.gain.gain.setTargetAtTime(.0001,audio.current.context.currentTime,.1);audio.current.music.pause();} return; }
    if(!audio.current){
      const context=new AudioContext();
      const gain=context.createGain();gain.gain.value=.045;gain.connect(context.destination);
      const osc=context.createOscillator();osc.type="sine";osc.frequency.value=42;osc.connect(gain);osc.start();
      const music=new Audio("/lofi-dystopia-45.mp3");
      music.preload="auto";
      music.loop=true;
      music.volume=.32;
      music.addEventListener("loadedmetadata",()=>{ try { music.currentTime=cinematic.current.t; } catch {} },{once:true});
      audio.current={context,gain,osc,music};
      void music.play().catch(()=>{});
    } else {
      await audio.current.context.resume();
      await audio.current.music.play();
      if(audio.current.music.readyState>=1) {
        try { audio.current.music.currentTime=cinematic.current.t; } catch {}
      }
    }
    setAudioEnabled(true);
  };

  const toggle=()=>{
    const tl=timeline.current;if(!tl)return;
    if(playing){tl.pause();setPlaying(false)}else{if(tl.totalDuration()<=tl.time())tl.restart();else tl.resume();setPlaying(true)}
  };
  const replay=()=>{const tl=timeline.current;if(!tl)return;tl.pause(0).restart();setPlaying(true)};
  const skip=()=>{const tl=timeline.current;if(!tl)return;tl.pause(tl.totalDuration());setElapsed(45);setPlaying(false)};
  const seek=(value:number)=>{const tl=timeline.current;if(!tl)return;tl.pause(value);cinematic.current.t=value;setElapsed(value)};

  return (
    <div className={styles.experience}>
      <ExperienceNav current="Incursion" />
      <div className={styles.canvas}>
        <Canvas dpr={[1,1.6]} camera={{position:[0,.15,7],fov:48}} fallback={<div className={styles.fallback}>WebGL is unavailable. The 45-second incursion description remains available: two inhabited universes collide, their galaxies shear, and both disappear.</div>}>
          <CinematicScene cinematic={cinematic} reduced={reduced} />
        </Canvas>
      </div>
      <div className={styles.vignette}/>
      <div className={styles.topBar}><a href="/">← Atlas</a><div className={styles.progress}><span style={{width:`${Math.min(100,elapsed/45*100)}%`}} /></div></div>
      <div className={styles.chapter}>{chapterFor(elapsed)}</div>
      <div className={`${styles.endTitle} ${elapsed>=45?styles.visible:""}`}>Two universes. Gone.</div>
      <div className={styles.controls}>
        <button onClick={toggle}>{playing?"Pause":"Play"}</button>
        <button onClick={replay}>Replay</button>
        <button onClick={skip}>Skip</button>
        <button onClick={toggleAudio}>{audioEnabled?"Mute":"Enable audio"}</button>
        <span className={styles.time}>{elapsed.toFixed(1)} / 45.0 s</span>
        <input aria-label="Sequence position" type="range" min={0} max={45} step={.1} value={elapsed} onChange={(event)=>seek(Number(event.target.value))}/>
        <a className={styles.attribution} href="https://commons.wikimedia.org/wiki/File:Lofi_Dystopia_(ambient_dub_techno_soundscape_set).opus" target="_blank" rel="noreferrer">Music: Dystopian Soundscapes — CC BY 3.0</a>
      </div>
    </div>
  );
}
