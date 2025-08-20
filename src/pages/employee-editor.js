import {LitElement, html} from 'lit';
import {store, selectors, add, update} from '../states/store.js';
import {validateEmployee} from '../states/validators.js';
import {t, onLocaleChange} from '../i18n/translation.js';
import '../components/confirm-dialog.js';

const DEPARTMENTS = ['Analytics', 'Tech'];
const POSITIONS = ['Junior', 'Medior', 'Senior'];

class EmployeeEditor extends LitElement {
  createRenderRoot() {
    return this;
  }

  static properties = {id: {type: String}, model: {state: true}, errors: {state: true}, editing: {state: true}};

  constructor() {
    super();
    this.model = {firstName: '', lastName: '', dob: '', doe: '', phone: '', email: '', department: '', position: ''};
    this.errors = {};
    this.editing = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._unsubLocale = onLocaleChange(() => this.requestUpdate());
    const id = location.pathname.match(/\/employees\/(.+)\/edit/)?.[1];
    if (id) {
      this.editing = true;
      const rec = selectors.byId(id);
      if (rec) this.model = {...rec};
    }
  }

  disconnectedCallback() {
    this._unsubLocale?.();
    super.disconnectedCallback();
  }

  bind(k, e) {
    this.model = {...this.model, [k]: e.target.value};
  }

  confirmAndSave() {
    const all = selectors.all();
    this.errors = validateEmployee(this.model, all, {editingId: this.model.id});
    if (Object.keys(this.errors).length) return;
    const dlg = this.renderRoot.querySelector('confirm-dialog');
    dlg.title = t('areYouSure');
    dlg.message = this.editing ? 'Proceed to update?' : 'Proceed to create?';
    dlg.open = true;
    const once = (e) => {
      dlg.removeEventListener('result', once);
      if (!e.detail.ok) return;
      if (this.editing) {
        store.dispatch(update({id: this.model.id, patch: this.model}));
      } else {
        store.dispatch(add({id: crypto.randomUUID(), ...this.model}));
      }
      window.location.assign('/employees');
    };
    dlg.addEventListener('result', once);
  }

  field(label, key, type = 'text', opts = {}) {
    return html`
      <label class="label">${label}</label>
      ${opts.select ? html`
          <select .value=${this.model[key] || ''} @change=${e => this.bind(key, e)}>
            <option value=""></option>
            ${opts.options.map(o => html`
              <option value=${o} ?selected=${this.model[key] === o}>${o}</option>`)}
          </select>` :
        html`<input class="input" type=${type} .value=${this.model[key] || ''} @input=${e => this.bind(key, e)}>`}
      ${this.errors[key] ? html`
        <div class="badge" role="alert">${this.errors[key]}</div>` : ''}
    `;
  }

  render() {
    const title = this.editing ? t('editEmployee') : t('addEmployee');
    const name = `${this.model.firstName || ''} ${this.model.lastName || ''}`.trim();
    return html`
      <div class="container">
        <h2 class="page-title" style="margin-bottom:12px">${title}</h2>
        <div class="card">
          ${this.editing ? html`
            <div class="badge" style="margin-bottom:12px">${t('youAreEditing', name)}</div>` : ''}
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
            ${this.field(t('firstName'), 'firstName')}
            ${this.field(t('lastName'), 'lastName')}
            ${this.field(t('dateOfEmployment'), 'doe', 'date')}
            ${this.field(t('dateOfBirth'), 'dob', 'date')}
            ${this.field(t('phone'), 'phone', 'tel')}
            ${this.field(t('email'), 'email', 'email')}
            ${this.field(t('department'), 'department', 'text', {select: true, options: DEPARTMENTS})}
            ${this.field(t('position'), 'position', 'text', {select: true, options: POSITIONS})}
          </div>
          <div style="display:flex;gap:8px;margin-top:14px">
            <button class="btn primary" @click=${() => this.confirmAndSave()}>${t('save')}</button>
            <a class="btn ghost" href="/employees">← ${t('employees')}</a>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('employee-editor', EmployeeEditor);
