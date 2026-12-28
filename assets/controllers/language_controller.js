import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = { redirect: Object };

    connect() {
        if (!this.hasRedirectValue) {
            return;
        }

        const locales = ['cs', ...Object.keys(this.redirectValue)];
        const preferred = navigator.languages.map((language) => language.split('-')[0]);
        const locale = localStorage.getItem('language') ?? preferred.find((language) => locales.includes(language)) ?? 'en';

        if (locale in this.redirectValue) {
            location.replace(this.redirectValue[locale] + location.hash);
        }
    }

    remember({ params }) {
        localStorage.setItem('language', params.locale);
    }

    close({ target }) {
        if (!this.element.contains(target)) {
            this.element.open = false;
        }
    }

    escape() {
        if (this.element.open) {
            this.element.open = false;
            this.element.querySelector('summary').focus();
        }
    }
}
