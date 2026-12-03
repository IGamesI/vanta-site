import React from "react";
import {
  AbsoluteFill, Composition, Img, Sequence, interpolate, registerRoot, spring,
  useCurrentFrame, useVideoConfig,
} from "remotion";
import chat from "./chat.jpg";
import work from "./work.jpg";
import review from "./review.jpg";

const ink = "#0e1e17";
const light = "#e0f3db";
const scenes = [
  { title: "Start with a question.", detail: "Chat with the models you run.", image: chat },
  { title: "Give it a workspace.", detail: "Choose the files that belong to the job.", image: work },
  { title: "Review what changed.", detail: "See the work and inspect the proposed edits.", image: review },
];
const shotLength = 156;
const fontFamily = "Arial, sans-serif";

function Shot({ title, detail, image }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { damping: 26, stiffness: 105 } });
  const fade = interpolate(frame, [0, 12, 144, 156], [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <div style={{ position: "absolute", left: 87, top: 53, fontWeight: 700, fontSize: 24 }}>VANTA</div>
      <div style={{ position: "absolute", left: 87, top: 120, transform: `translateY(${(1 - rise) * 20}px)` }}>
        <div style={{ fontSize: 58, fontWeight: 700, letterSpacing: -2 }}>{title}</div>
        <div style={{ marginTop: 9, fontSize: 26, color: "#b8d5c2" }}>{detail}</div>
      </div>
      <div style={{ position: "absolute", top: 265, left: 90, right: 90, height: 515,
        transform: `translateY(${(1 - rise) * 34}px) scale(${1 + frame * .00015})`,
        border: "1px solid #6c8c79", borderRadius: 19, overflow: "hidden", boxShadow: "0 25px 65px #080f0e" }}>
        <Img src={image} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
      </div>
    </AbsoluteFill>
  );
}

function EndCard() {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity }}>
    <div style={{ color: light, fontSize: 115, fontWeight: 750, letterSpacing: -7 }}>VANTA</div>
    <div style={{ color: "#b8d5c2", fontSize: 30, marginTop: 10 }}>Download for Windows</div>
  </AbsoluteFill>;
}

function Showcase() {
  return <AbsoluteFill style={{ color: light, fontFamily, background: `radial-gradient(ellipse at 70% 80%, #284d3e, ${ink} 70%)` }}>
    {scenes.map((scene, index) => <Sequence key={scene.title} from={index * shotLength} durationInFrames={shotLength}><Shot {...scene} /></Sequence>)}
    <Sequence from={scenes.length * shotLength}><EndCard /></Sequence>
  </AbsoluteFill>;
}

function Root() {
  return <Composition id="VantaShowcase" component={Showcase} durationInFrames={570} fps={30} width={1280} height={720} />;
}

registerRoot(Root);
