import { gsap } from 'gsap';

const SOURCE = 840;

export function sway(selector) {
    const layers = gsap.utils.toArray(selector).map((path) => ({ path, shape: path.getAttribute('d') }));
    const wave = { time: 0 };

    const bend = () => {
        const strength = 34 * Math.sin(Math.PI * wave.time);

        layers.forEach(({ path, shape }, layer) => {
            const moved = shape.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => {
                const height = gsap.utils.clamp(0, 1.2, (SOURCE - y) / SOURCE);
                const phase = 2 * Math.PI * (y / 620 + 1.5 * wave.time) + layer * 0.7;

                return `${(Number(x) + strength * height * (Math.sin(phase) + 0.3 * Math.sin(2.3 * phase))).toFixed(1)} ${y}`;
            });

            path.setAttribute('d', moved);
        });
    };

    return gsap.to(wave, { time: 1, duration: 4, ease: 'sine.out', onUpdate: bend });
}
