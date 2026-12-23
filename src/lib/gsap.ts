import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const menosMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, menosMovimento, ScrollTrigger };
