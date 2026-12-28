import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GsapController, { gsap } from './gsap.js';
import { sway } from './smoke.js';

gsap.registerPlugin(ScrollTrigger);

/* stimulusFetch: 'lazy' */
export default class extends GsapController {
    animate() {
        const smoke = sway('[data-part="smoke"]').pause();

        if (matchMedia('(hover: none)').matches) {
            ScrollTrigger.create({ trigger: this.element, start: 'center bottom', once: true, onEnter: () => smoke.play() });

            return;
        }

        const listeners = new AbortController();
        const { signal } = listeners;
        const play = () => smoke.isActive() || smoke.restart();

        this.element.addEventListener('pointerenter', play, { signal });
        this.element.addEventListener('focusin', ({ target }) => target.matches(':focus-visible') && play(), { signal });

        return () => listeners.abort();
    }
}
