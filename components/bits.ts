// Typed entry point for the React Bits components (they ship as untyped JSX).
// Light components are imported directly; WebGL/canvas-heavy ones load on the client only.
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import _AnimatedContent from './AnimatedContent';
import _BlurText from './BlurText';
import _CardNav from './CardNav';
import _CircularText from './CircularText';
import _ClickSpark from './ClickSpark';
import _GradualBlur from './GradualBlur';
import _LogoLoop from './LogoLoop';
import _Magnet from './Magnet';
import _MagicBento from './MagicBento';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = ComponentType<any>;
const client = (load: () => Promise<{ default: unknown }>) => dynamic(() => load().then((m) => m.default as Any), { ssr: false }) as Any;

export const AnimatedContent = _AnimatedContent as unknown as Any;
export const BlurText = _BlurText as unknown as Any;
export const CardNav = _CardNav as unknown as Any;
export const CircularText = _CircularText as unknown as Any;
export const ClickSpark = _ClickSpark as unknown as Any;
export const GradualBlur = _GradualBlur as unknown as Any;
export const LogoLoop = _LogoLoop as unknown as Any;
export const Magnet = _Magnet as unknown as Any;
export const MagicBento = _MagicBento as unknown as Any;

export const Antigravity = client(() => import('./Antigravity'));
export const TechText = client(() => import('./TechText'));
export const ScrollExpand = client(() => import('./ScrollExpand'));
export const CodeSlots = client(() => import('./CodeSlots'));
export const FlexCarousel = client(() => import('./FlexCarousel'));
export const Folder = client(() => import('./Folder'));
export const ParticleText = client(() => import('./ParticleText'));
