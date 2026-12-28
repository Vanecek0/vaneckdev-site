import GsapController, { gsap } from './gsap.js';
import { sway } from './smoke.js';

/* stimulusFetch: 'lazy' */
export default class extends GsapController {
    animate() {
        gsap.timeline({ defaults: { ease: 'power2.out' } })
            .from('[data-part="phone"]', { y: 40, duration: 0.8, clearProps: 'transform' })
            .from('[data-part="smoke"]', { y: 260, scaleX: 0.7, opacity: 0, transformOrigin: '50% 100%', duration: 1.6, stagger: 0.25 }, 0)
            .add(sway('[data-part="smoke"]'), 0.6);
    }
}
