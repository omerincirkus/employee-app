import {LitElement, html, css} from 'lit';
import {t} from '../i18n/translation.js';

export class ConfirmDialog extends LitElement {
  createRenderRoot() {
    return this;
  }

  static properties = {
    open: {type: Boolean, reflect: true},
    title: {type: String},
    message: {type: String},
    okText: {type: String},
    cancelText: {type: String},
  };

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
    this.okText = '';
    this.cancelText = '';
  }

  connectedCallback() {
    super.connectedCallback();
    this._onKey = (e) => {
      if (!this.open) return;
      if (e.key === 'Escape') this._close(false);
      if (e.key === 'Enter') this._close(true);
    };
    window.addEventListener('keydown', this._onKey);
  }

  disconnectedCallback() {
    window.removeEventListener('keydown', this._onKey);
    super.disconnectedCallback();
  }

  _close(ok) {
    this.open = false;
    this.dispatchEvent(new CustomEvent('result', {
      detail: {ok},
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    if (!this.open) return html``;
    return html`
      <div class="modal-backdrop" @click=${e => {
        if (e.target === e.currentTarget) this._close(false);
      }}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${this.title || t('areYouSure')} tabindex="-1">
          <h3>${this.title || t('areYouSure')}</h3>
          <p style="margin:6px 0 12px">${this.message}</p>
          <div class="actions">
            <button class="btn ghost" @click=${() => this._close(false)}>${this.cancelText || t('cancel')}</button>
            <button class="btn primary" @click=${() => this._close(true)}>${this.okText || t('proceed')}</button>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('confirm-dialog', ConfirmDialog);
