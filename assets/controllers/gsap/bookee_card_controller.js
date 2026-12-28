import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GsapController, { gsap } from './gsap.js';

gsap.registerPlugin(ScrollTrigger);

/* stimulusFetch: 'lazy' */
export default class extends GsapController {
    animate() {
        const timeline = gsap
            .timeline({ paused: true, defaults: { ease: 'power2.out' } })
            .to('[data-part="sun"]', { y: -3, duration: 0.8 })
            .to('[data-part="bird"]', { x: 7, y: -6, rotation: -5, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.1 }, 0)
            .to('[data-part="bird"]', { scaleY: 0.8, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: 0.1 }, 0);

        if (matchMedia('(hover: none)').matches) {
            timeline.eventCallback('onComplete', () => timeline.reverse());
            ScrollTrigger.create({ trigger: this.element, start: 'center bottom', once: true, onEnter: () => timeline.play() });

            return;
        }

        const listeners = new AbortController();
        const { signal } = listeners;

        this.element.addEventListener('pointerenter', () => timeline.play(), { signal });
        this.element.addEventListener('pointerleave', () => timeline.reverse(), { signal });
        this.element.addEventListener('focusin', ({ target }) => target.matches(':focus-visible') && timeline.play(), { signal });
        this.element.addEventListener('focusout', () => timeline.reverse(), { signal });

        return () => listeners.abort();
    }
}
