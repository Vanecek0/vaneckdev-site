import GsapController, { gsap } from './gsap.js';

/* stimulusFetch: 'lazy' */
export default class extends GsapController {
    animate() {
        gsap.timeline({ defaults: { ease: 'power2.out' } })
            .from('[data-part="sun"]', { y: 62, duration: 1.2 })
            .from('[data-part="bird"]', { x: -46, y: 22, rotation: 10, opacity: 0, transformOrigin: '50% 50%', duration: 1, stagger: 0.2 }, 0)
            .to('[data-part="bird"]', { scaleY: 0.75, duration: 0.17, yoyo: true, repeat: 3, ease: 'sine.inOut', stagger: 0.2 }, 0);
    }
}
