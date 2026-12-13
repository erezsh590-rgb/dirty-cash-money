import React from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, Audio, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Heebo';

const {fontFamily} = loadFont('normal', {weights: ['700', '900'], subsets: ['hebrew', 'latin']});
const FPS = 30, TOTAL = 40 * FPS, GOLD = '#F2C14E', GREEN = '#0F5C45', INK = '#07140F';

const Scene = ({text, image, frames}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  const chunks = [];
  for (let i = 0; i < words.length; i += 3) chunks.push(words.slice(i, i + 3).join(' '));
  let acc = 0;
  const current = chunks.find(c => (acc += (c.length + 1) / (text.length + 1)) * frames > f) || chunks.at(-1);
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, ${GREEN}, ${INK})`}}>
      {image && <Img src={staticFile(image)} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55,
        transform: `scale(${interpolate(f, [0, frames], [1, 1.15])})`}} />}
      <div style={{position: 'absolute', top: 1100, left: 70, right: 130, textAlign: 'center', direction: 'rtl', fontFamily,
        fontWeight: 900, fontSize: 92, color: 'white', textShadow: '0 6px 24px black',
        transform: `scale(${0.9 + 0.1 * spring({frame: f % 12, fps: FPS})})`}}>{current}</div>
    </AbsoluteFill>
  );
};

const Reel = ({title, segments}) => {
  const f = useCurrentFrame();
  let from = 0;
  const scenes = segments.map((s, i) => {
    const frames = Math.ceil(s.secs * FPS);
    const el = (
      <Sequence key={i} from={from} durationInFrames={frames}>
        <Scene {...s} frames={frames} />
        <Audio src={staticFile(s.audio)} />
      </Sequence>
    );
    from += frames;
    return el;
  });
  return (
    <AbsoluteFill style={{background: INK, fontFamily}}>
      {scenes}
      <Sequence from={from}>
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: INK}}>
          <Img src={staticFile('logo.png')} style={{width: 520}} />
          <div style={{color: GOLD, fontSize: 64, fontWeight: 900, direction: 'rtl', textAlign: 'center', marginTop: 40}}>
            תעקבו אחרי<br />DIRTY CASH MONEY</div>
        </AbsoluteFill>
      </Sequence>
      {f < from && <>
        <Img src={staticFile('logo.png')} style={{position: 'absolute', top: 120, left: 50, width: 180}} />
        <div style={{position: 'absolute', top: 340, right: 60, left: 60, direction: 'rtl', background: GOLD, color: INK,
          padding: '20px 30px', fontSize: 54, fontWeight: 900}}>{title}</div>
      </>}
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 14, background: GOLD, width: `${(f / TOTAL) * 100}%`}} />
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="reel" component={Reel} width={1080} height={1920} fps={FPS}
  durationInFrames={TOTAL} defaultProps={{title: '', segments: []}} />);
