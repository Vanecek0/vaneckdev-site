import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GsapController, { gsap } from './gsap.js';

gsap.registerPlugin(ScrollTrigger);

/* stimulusFetch: 'lazy' */
export default class extends GsapController {
    static targets = ['item'];
    static values = { distance: { type: Number, default: 32 }, stagger: Number };

    animate() {
        gsap.from(this.itemTargets, {
            y: this.distanceValue,
            duration: 0.6,
            ease: 'power2.out',
            stagger: this.staggerValue,
            clearProps: 'transform',
            scrollTrigger: { trigger: this.element, start: 'top 88%', once: true },
        });
    }
}
