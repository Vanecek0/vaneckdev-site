import { Controller } from '@hotwired/stimulus';

// The same rhythm as in the app
const INHALE = 4;
const BREATH = 10;
const TOTAL = 3 * 60;

export default class extends Controller {
    static targets = ['ring', 'seconds', 'time'];

    disconnect() {
        this.stop();
    }

    toggle() {
        if (this.element.dataset.phase !== 'idle') {
            this.stop();

            return;
        }

        this.startedAt = Date.now();
        this.show(0);
        this.timer = setInterval(() => this.tick(), 1000);
    }

    tick() {
        const elapsed = Math.round((Date.now() - this.startedAt) / 1000);

        if (elapsed >= TOTAL) {
            this.stop();
        } else {
            this.show(elapsed);
        }
    }

    stop() {
        clearInterval(this.timer);
        this.show(0);
        this.element.dataset.phase = 'idle';
    }

    show(elapsed) {
        const second = elapsed % BREATH;
        const isInhale = second < INHALE;
        const remaining = TOTAL - elapsed;

        this.element.dataset.phase = isInhale ? 'inhale' : 'exhale';
        this.secondsTarget.textContent = (isInhale ? INHALE : BREATH) - second;
        this.timeTarget.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
        this.ringTarget.style.strokeDashoffset = 1 - elapsed / TOTAL;
    }
}
