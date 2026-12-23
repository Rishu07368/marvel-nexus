"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import styles from "./AtlasExperience.module.css";
import { entities, claims, sources } from "../data/marvel-nexus-data";
import { atlasCharacters, catalog, events, mcuFilms, realities, relationships } from "../data/atlas-data";
import { AtlasView, useAtlasStore } from "../store/atlas-store";

const views: AtlasView[] = ["cosmos", "characters", "compare", "realities", "timeline", "reading", "teams", "artefacts", "lore", "glossary", "mcu", "links"];

function CosmicNode({ name, position, selected, onSelect }: { name: string; position: [number, number, number]; selected: boolean; onSelect: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * (selected ? 0.28 : 0.12);
  });
  return (
    <group position={position}>
      <mesh ref={ref} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
        <icosahedronGeometry args={[selected ? 0.38 : 0.23, 1]} />
        <meshBasicMaterial color={selected ? "#ff5d87" : "#70d7ff"} wireframe />
      </mesh>
      <pointLight color={selected ? "#ff3d6e" : "#4fd1ff"} intensity={selected ? 3 : 1} distance={3} />
    </group>
  );
}

function CosmicScene() {
  const selectedCharacter = useAtlasStore((state) => state.selectedCharacter);
  const setSelectedCharacter = useAtlasStore((state) => state.setSelectedCharacter);
  const nodes = useMemo(() => atlasCharacters.map((character, index) => {
    const radius = index < 4 ? 1.5 : 2.8 + (index % 3) * 0.35;
    const angle = index * 2.39996;
    return { name: character.name, position: [Math.cos(angle) * radius, (index % 4 - 1.5) * 0.55, Math.sin(angle) * radius] as [number, number, number] };
  }), []);
  return (
    <>
      <ambientLight intensity={0.12} />
      <Stars radius={45} depth={25} count={1500} factor={2} saturation={0} fade speed={0.15} />
      {nodes.map((node) => <CosmicNode key={node.name} {...node} selected={selectedCharacter === node.name} onSelect={() => setSelectedCharacter(node.name)} />)}
      <OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={9} autoRotate autoRotateSpeed={0.18} />
      <EffectComposer>
        <Bloom intensity={0.7} luminanceThreshold={0.15} luminanceSmoothing={0.8} mipmapBlur />
      </EffectComposer>
    </>
  );
}

function WorldScene() {
  const view = useAtlasStore((state) => state.view);
  const selectedCharacter = useAtlasStore((state) => state.selectedCharacter);
  const setSelectedCharacter = useAtlasStore((state) => state.setSelectedCharacter);
  const setSelectedReality = useAtlasStore((state) => state.setSelectedReality);
  const items = view === "realities"
    ? realities.map((reality, index) => ({ name: reality.id, position: [Math.cos(index * 0.9) * 2.5, (index % 3 - 1) * 0.7, Math.sin(index * 0.9) * 2.5] as [number, number, number] }))
    : view === "timeline"
      ? events.map((event, index) => ({ name: `${event.year} ${event.title}`, position: [index * 0.72 - 2.5, ((index % 3) - 1) * 0.65, Math.sin(index) * 0.8] as [number, number, number] }))
      : relationships.map((relationship, index) => ({ name: index === 0 ? selectedCharacter : relationship[1], position: [Math.cos(index * 1.8) * 2.2, (index % 2) * 0.5, Math.sin(index * 1.8) * 2.2] as [number, number, number] }));
  return (
    <>
      <ambientLight intensity={0.2} />
      <Stars radius={40} depth={20} count={900} factor={2} saturation={0} fade />
      {items.map((item) => (
        <CosmicNode
          key={item.name}
          name={item.name}
          position={item.position}
          selected={false}
          onSelect={() => {
            if (view === "realities") setSelectedReality(item.name);
            if (view === "links") setSelectedCharacter(item.name);
          }}
        />
      ))}
      <OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={9} autoRotate autoRotateSpeed={0.12} />
      <EffectComposer><Bloom intensity={0.55} luminanceThreshold={0.15} mipmapBlur /></EffectComposer>
    </>
  );
}

function Scene() {
  const view = useAtlasStore((state) => state.view);
  return <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.2, 7], fov: 48 }} fallback={<div className={styles.webglFallback}>WebGL is unavailable. Conventional atlas views remain available.</div>} gl={{ antialias: true, powerPreference: "high-performance" }}>
    {(view === "cosmos") ? <CosmicScene /> : ["realities", "timeline", "links"].includes(view) ? <WorldScene /> : <Stars radius={35} depth={20} count={700} factor={2} saturation={0} fade />}
  </Canvas>;
}

function Unsourced() {
  return <p className={styles.unsourced}>Unsourced / not established in the shared atlas data.</p>;
}

function EntityCards({ single, characters }: { single?: boolean; characters?: typeof atlasCharacters }) {
  const selected = useAtlasStore((state) => state.selectedCharacter);
  const setSelected = useAtlasStore((state) => state.setSelectedCharacter);
  const spoilers = useAtlasStore((state) => state.spoilers);
  const toggleExplored = useAtlasStore((state) => state.toggleExplored);
  const explored = useAtlasStore((state) => state.explored);
  const cards = single
    ? atlasCharacters.filter((character) => character.name === selected)
    : characters ?? atlasCharacters;
  return (
    <div className={styles.entityGrid}>
      {cards.map((character) => {
        const entity = entities.find((item) => item.name === character.name);
        const ownClaims = entity ? claims.filter((claim) => claim.entityId === entity.id) : [];
        return (
          <article className={styles.card} key={character.id}>
            <button className={styles.cardTitle} onClick={() => setSelected(character.name)}>{character.name}</button>
            <p>{character.summary}</p>
            <dl><dt>Tier</dt><dd>{character.tier}</dd><dt>Abilities</dt><dd>{character.abilities}</dd><dt>Limits</dt><dd>{character.limits}</dd></dl>
            {ownClaims.filter((claim) => spoilers || !claim.spoiler).slice(0, 3).map((claim) => (
              <p className={styles.claim} key={claim.id}>{claim.text}</p>
            ))}
            {ownClaims.length > 0 && <div className={styles.sources}>{ownClaims.flatMap((claim) => claim.sourceIds).filter((id, index, ids) => ids.indexOf(id) === index).map((id) => <a key={id} href={sources[id].url} target="_blank" rel="noreferrer" title={`${sources[id].publication} · ${sources[id].kind} · ${sources[id].continuity}`}>{sources[id].title}</a>)}</div>}
            {ownClaims.length === 0 && <Unsourced />}
            <button className={styles.secondary} onClick={() => toggleExplored(character.name)}>{explored.includes(character.name) ? "Explored ✓" : "Mark explored"}</button>
          </article>
        );
      })}
    </div>
  );
}

function CatalogView({ section }: { section: "teams" | "artefacts" | "lore" | "glossary" }) {
  return <div className={styles.catalog}>{catalog[section].map(([title, description]) => <article className={styles.card} key={title}><h2>{title}</h2><p>{description}</p><Unsourced /></article>)}</div>;
}

function MainContent() {
  const view = useAtlasStore((state) => state.view);
  const query = useAtlasStore((state) => state.query);
  const selectedReality = useAtlasStore((state) => state.selectedReality);
  const setSelectedReality = useAtlasStore((state) => state.setSelectedReality);
  const selectedReadingPath = useAtlasStore((state) => state.selectedReadingPath);
  const setSelectedReadingPath = useAtlasStore((state) => state.setSelectedReadingPath);
  const [mcuOrder, setMcuOrder] = useState<"release" | "story">("release");
  const [compareA, setCompareA] = useState("Thor");
  const [compareB, setCompareB] = useState("Hulk");
  if (query) {
    const filtered = atlasCharacters.filter((character) => JSON.stringify(character).toLowerCase().includes(query.toLowerCase()));
    return <><h1>Search</h1>{filtered.length ? <EntityCards characters={filtered} /> : <p>No matches.</p>}</>;
  }
  if (view === "characters") return <><h1>Dossiers</h1><EntityCards /></>;
  if (view === "cosmos") return <><h1>Cosmology map</h1><EntityCards single /></>;
  if (view === "compare") {
    const a = atlasCharacters.find((character) => character.name === compareA)!;
    const b = atlasCharacters.find((character) => character.name === compareB)!;
    return <><h1>Power lab</h1><div className={styles.compareControls}><select value={compareA} onChange={(event) => setCompareA(event.target.value)}>{atlasCharacters.map((character) => <option key={character.name}>{character.name}</option>)}</select><span>vs</span><select value={compareB} onChange={(event) => setCompareB(event.target.value)}>{atlasCharacters.map((character) => <option key={character.name}>{character.name}</option>)}</select></div><table className={styles.table}><thead><tr><th></th><th>{a.name}</th><th>{b.name}</th></tr></thead><tbody><tr><th>Tier</th><td>{a.tier}</td><td>{b.tier}</td></tr><tr><th>Abilities</th><td>{a.abilities}</td><td>{b.abilities}</td></tr><tr><th>Limits</th><td>{a.limits}</td><td>{b.limits}</td></tr></tbody></table><p className={styles.note}>No winner declared. Outcomes depend on incarnation, writer and conditions.</p></>;
  }
  if (view === "realities") {
    const selected = realities.find((reality) => reality.id === selectedReality)!;
    return <><h1>Realities</h1><div className={styles.chips}>{realities.map((reality) => <button key={reality.id} className={selectedReality === reality.id ? styles.active : ""} onClick={() => setSelectedReality(reality.id)}>{reality.id}</button>)}</div><article className={styles.card}><h2>{selected.id}</h2><p>{selected.description}</p><Unsourced /></article></>;
  }
  if (view === "timeline") return <><h1>Publication timeline</h1><div className={styles.timeline}>{events.map((event) => <article className={styles.card} key={`${event.year}-${event.title}`}><h2>{event.year}: {event.title}</h2><p>{event.description}</p>{event.spoiler && <p className={styles.note}>Spoiler: {event.spoiler}</p>}</article>)}</div></>;
  if (view === "reading") return <><h1>Reading paths</h1><div className={styles.chips}>{["Cosmic", "Avengers", "X-Men", "Events"].map((path) => <button key={path} className={selectedReadingPath === path ? styles.active : ""} onClick={() => setSelectedReadingPath(path)}>{path}</button>)}</div><div className={styles.timeline}>{events.filter((event) => event.path === selectedReadingPath).map((event) => <article className={styles.card} key={event.title}><h2>{event.title}</h2><p>{event.description}</p><b>{event.essential ? "Essential" : "Optional"}</b></article>)}</div></>;
  if (view === "mcu") {
    const films = [...mcuFilms].sort((a, b) => mcuOrder === "release" ? a.release - b.release : a.story - b.story);
    return <><h1>MCU timeline</h1><div className={styles.chips}><button className={mcuOrder === "release" ? styles.active : ""} onClick={() => setMcuOrder("release")}>Release order</button><button className={mcuOrder === "story" ? styles.active : ""} onClick={() => setMcuOrder("story")}>Story order</button></div><div className={styles.catalog}>{films.map((film) => <article className={styles.card} key={film.title}><h2>{film.title}</h2><p>Released {film.release}; set around {film.story}</p><Unsourced /></article>)}</div></>;
  }
  if (view === "links") {
    const selected = useAtlasStore((state) => state.selectedCharacter);
    const setSelected = useAtlasStore((state) => state.setSelectedCharacter);
    const connected = relationships.filter((relationship) => relationship[0] === selected || relationship[1] === selected);
    return <><h1>Relationship graph</h1><select value={selected} onChange={(event) => setSelected(event.target.value)}>{atlasCharacters.map((character) => <option key={character.name}>{character.name}</option>)}</select>{connected.map((relationship) => <article className={styles.card} key={relationship.join("-")}><p>{relationship[0]} → {relationship[1]}: {relationship[2]}</p><Unsourced /></article>)}</>;
  }
  if (view === "teams" || view === "artefacts" || view === "lore" || view === "glossary") return <><h1>{view[0].toUpperCase() + view.slice(1)}</h1><CatalogView section={view} /></>;
  return null;
}

import { useState } from "react";

export default function AtlasExperience() {
  const view = useAtlasStore((state) => state.view);
  const setView = useAtlasStore((state) => state.setView);
  const query = useAtlasStore((state) => state.query);
  const setQuery = useAtlasStore((state) => state.setQuery);
  const spoilers = useAtlasStore((state) => state.spoilers);
  const setSpoilers = useAtlasStore((state) => state.setSpoilers);
  const explored = useAtlasStore((state) => state.explored);
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1) as AtlasView;
      if (views.includes(hash)) setView(hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [setView]);
  const navigate = (next: AtlasView) => {
    setView(next);
    window.history.replaceState(null, "", `#${next}`);
  };
  return (
    <div className={styles.shell}>
      <header className={styles.header}><h1>Marvel Nexus</h1><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search characters" aria-label="Search" /><label><input type="checkbox" checked={spoilers} onChange={(event) => setSpoilers(event.target.checked)} /> Show spoilers</label><span>{explored.length} explored</span><a className={styles.cinematicLink} href="/world">World</a><a className={styles.cinematicLink} href="/tva">TVA</a><a className={styles.cinematicLink} href="/incursion">Incursion</a></header>
      <aside className={styles.nav} aria-label="Atlas sections">{views.map((item) => <button key={item} className={view === item ? styles.active : ""} onClick={() => navigate(item)}>{item === "mcu" ? "MCU" : item[0].toUpperCase() + item.slice(1)}</button>)}</aside>
      {["cosmos", "realities", "timeline", "links"].includes(view) && <div className={styles.scene}><Scene /></div>}
      <main className={["cosmos", "realities", "timeline", "links"].includes(view) ? styles.floatingMain : styles.main}><MainContent /></main>
    </div>
  );
}
