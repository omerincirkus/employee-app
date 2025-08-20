import {LitElement, html, css} from 'lit';
import {t} from '../i18n/translation.js';

export class ConfirmDialog extends LitElement {
  createRenderRoot() { return this; }

  static properties = {open: {type: Boolean}, title: {type: String}, message: {type: String}};
  static styles = css`
      :host {
          display: contents
      }

      h3 {
          margin: 0 0 8px;
          color: #ff7a59
      }
  `;

  constructor() {
    super();
    this.open = false;
    this.title = '';
    this.message = '';
  }

  close(ok) {
    this.open = false;
    this.dispatchEvent(new CustomEvent('result', {detail: {ok}}));
  }

  render() {
    if (!this.open) return html``;
    return html`
      <div class="modal-backdrop" @click=${e => {
        if (e.target === e.currentTarget) this.close(false);
      }}>
        <div class="modal" role="dialog" aria-modal="true" @keydown=${e => {
          if (e.key === 'Escape') this.close(false);
        }}>
          <h3>${this.title || t('areYouSure')}</h3>
          <p>${this.message}</p>
          <div class="actions">
            <button class="btn primary" @click=${() => this.close(true)}>${t('proceed')}</button>
            <button class="btn ghost" @click=${() => this.close(false)}>${t('cancel')}</button>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('confirm-dialog', ConfirmDialog);
