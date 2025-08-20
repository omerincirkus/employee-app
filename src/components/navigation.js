import {LitElement, html, css} from 'lit';
import {t, toggleLocale, getLocale} from '../i18n/translation.js';

class MainNav extends LitElement {
  createRenderRoot() {
    return this;
  }

  static styles = css`
      .brand .logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          background: #ff7a59;
          color: #fff
      }

      a {
          color: #4a505c;
          text-decoration: none
      }
  `;

  render() {
    const path = location.pathname;
    const lang = getLocale();
    const flag = lang === 'tr' ? '🇹🇷' : '🇬🇧';
    return html`
      <div class="topbar">
        <div class="inner">
          <div class="brand"><span class="logo">IG</span>${t('brand')}</div>
          <div class="right">
            <a class=${path.startsWith('/employees') ? 'active' : ''} href="/employees">👤 ${t('employees')}</a>
            <a href="/employees/new">＋ ${t('addNew')}</a>
            <span class="flag" title="Switch language" @click=${() => {
              toggleLocale();
              this.requestUpdate();
            }}>${flag}</span>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('main-nav', MainNav);
