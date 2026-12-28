import { Controller } from '@hotwired/stimulus';
import { gsap } from 'gsap';

export { gsap };

export default class extends Controller {
    connect() {
        this.mm = gsap.matchMedia(this.element);
        this.mm.add({ motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, ({ conditions }) =>
            conditions.motion ? this.animate() : this.still(),
        );
        this.element.setAttribute('data-gsap-ready', '');
    }

    disconnect() {
        this.mm.revert();
        this.element.removeAttribute('data-gsap-ready');
    }

    animate() {}

    still() {}
}
