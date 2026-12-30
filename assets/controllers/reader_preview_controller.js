import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['page', 'size'];
    static values = { size: Number };

    choose({ target }) {
        this.pageTarget.dataset[target.name] = target.value;
    }

    resize({ params }) {
        this.sizeValue = Math.min(32, Math.max(12, this.sizeValue + params.step));
    }

    sizeValueChanged(size) {
        this.pageTarget.style.fontSize = `${size}px`;
        this.sizeTarget.textContent = size;
    }
}
