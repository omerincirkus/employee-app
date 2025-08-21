import {LitElement, html} from 'lit';
import {store, selectors, remove} from '../states/store.js';
import {search, paginate} from '../states/repo.js';
import {t, onLocaleChange} from '../i18n/translation.js';
import '../components/confirm-dialog.js';

const IconList = () => html`
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
  </svg>`;
const IconGrid = () => html`
  <svg width="20" height="20" viewBox="0 0 24 24">
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" stroke="currentColor" fill="none" stroke-width="2" />
  </svg>`;
const IconEdit = () => html`
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor" />
  </svg>`;
const IconTrash = () => html`
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M6 7h12M9 7V5h6v2m-7 0v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V7" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" />
  </svg>`;

class StaffDirectory extends LitElement {
  createRenderRoot() {
    return this;
  }

  static properties = {
    q: {type: String},
    view: {type: String},
    page: {type: Number},
    perPage: {type: Number},
    data: {state: true},
    selected: {state: true},
  };

  constructor() {
    super();
    this.q = '';
    this.view = 'table';
    this.page = 1;
    this.perPage = 10;
    this.data = selectors.all();
    this.selected = new Set();
  }

  connectedCallback() {
    super.connectedCallback();
    this._unsubStore = store.subscribe(() => {
      this.data = selectors.all();
      this.requestUpdate();
    });
    this._unsubLocale = onLocaleChange(() => this.requestUpdate());
    const usp = new URLSearchParams(location.search);
    this.q = usp.get('q') ?? this.q;
    this.view = usp.get('view') ?? this.view;
    this.page = Number(usp.get('page') ?? this.page);
  }

  disconnectedCallback() {
    this._unsubStore?.();
    this._unsubLocale?.();
    super.disconnectedCallback();
  }

  updateQS() {
    const u = new URL(location.href);
    u.searchParams.set('q', this.q);
    u.searchParams.set('view', this.view);
    u.searchParams.set('page', String(this.page));
    history.replaceState(null, '', u.toString());
  }

  askDelete(emp){
    let dlg = this.querySelector('confirm-dialog');
    if(!dlg){
      dlg = document.createElement('confirm-dialog');
      this.appendChild(dlg);
    }
    const name = `${emp.firstName} ${emp.lastName}`;
    dlg.title = t('areYouSure');
    dlg.message = t('confirmDelete', name) || `Selected Employee record of ${name} will be deleted`;
    dlg.okText = t('proceed');
    dlg.cancelText = t('cancel');

    dlg.addEventListener('result', (e)=>{
      if(e.detail?.ok){
        store.dispatch(remove(emp.id));
        this.selected.delete(emp.id);
        this.requestUpdate();
      }
    }, { once:true });

    dlg.open = true;
  }


  header() {
    return html`
      <div class="page-head">
        <h2 class="page-title">${t('employeeList')}</h2>
        <div class="page-actions">
          <button class="icon-btn ${this.view === 'list' ? 'active' : ''}" @click=${() => {
            this.view = 'list';
            this.updateQS();
          }} title=${t('listView')}> ${IconList()}
          </button>
          <button class="icon-btn ${this.view === 'table' ? 'active' : ''}" @click=${() => {
            this.view = 'table';
            this.updateQS();
          }} title=${t('tableView')}>${IconGrid()}
          </button>
        </div>
      </div>
    `;
  }

  toolbar() {
    return html`
      <div class="toolbar">
        <span class="badge">${t('perPage')}</span>
        <select @change=${e => {
          this.perPage = Number(e.target.value);
          this.page = 1;
          this.updateQS();
        }}>
          ${[10, 20, 50].map(n => html`
            <option ?selected=${this.perPage === n}>${n}</option>`)}
        </select>
        <input class="input" type="search" .value=${this.q} placeholder=${t('search')}
               @input=${e => {
                 this.q = e.target.value;
                 this.page = 1;
                 this.updateQS();
               }} />
      </div>
    `;
  }

  table(items){
    const allChecked = items.every(i => this.selected.has(i.id));
    const toggleAll = (e) => {
      if(e.target.checked){ items.forEach(i=>this.selected.add(i.id)); }
      else{ items.forEach(i=>this.selected.delete(i.id)); }
      this.requestUpdate();
    };
    return html`
      <div class="table-wrap">
        <table class="table" role="table">
          <thead>
          <tr>
            <th><input type="checkbox" .checked=${allChecked} @change=${toggleAll}></th>
            <th>${t('firstName')}</th>
            <th>${t('lastName')}</th>
            <th>${t('dateOfEmployment')}</th>
            <th>${t('dateOfBirth')}</th>
            <th>${t('phone')}</th>
            <th>${t('email')}</th>
            <th>${t('department')}</th>
            <th>${t('position')}</th>
            <th>${t('actions')}</th>
          </tr>
          </thead>
          <tbody>
          ${items.map(e => html`
            <tr>
              <td><input type="checkbox" .checked=${this.selected.has(e.id)}
                         @change=${ev=>{ ev.target.checked ? this.selected.add(e.id) : this.selected.delete(e.id); }}></td>
              <td>${e.firstName}</td>
              <td>${e.lastName}</td>
              <td>${e.doe}</td>
              <td>${e.dob}</td>
              <td>${e.phone}</td>
              <td>${e.email}</td>
              <td>${e.department}</td>
              <td>${e.position}</td>
              <td style="display:flex;gap:6px">
                <a class="btn icon" href="/employees/${e.id}/edit" title=${t('edit')}>${IconEdit()}</a>
                <button class="btn icon" @click=${()=>this.askDelete(e)} title=${t('del')}>${IconTrash()}</button>
              </td>
            </tr>
          `)}
          </tbody>
        </table>
      </div>
    `;
  }


  list(items){
    const kv = (k,v) => html`
      <div class="kv">
        <div class="k">${k}</div>
        <div class="v">${v ?? '-'}</div>
      </div>
    `;
    return html`
      <div class="cards-grid">
        ${items.map(e => html`
          <article class="profile-card">
            <div class="kv-grid">
              ${kv(t('firstName'),        e.firstName)}
              ${kv(t('lastName'),         e.lastName)}
              ${kv(t('dateOfEmployment'), e.doe)}
              ${kv(t('dateOfBirth'),      e.dob)}
              ${kv(t('phone'),            e.phone)}
              ${kv(t('email'),            e.email)}
              ${kv(t('department'),       e.department)}
              ${kv(t('position'),         e.position)}
            </div>
            <div class="actions">
              <a class="btn secondary" href="/employees/${e.id}/edit">
                ${IconEdit()}&nbsp;${t('edit')}
              </a>
              <button class="btn primary" @click=${()=>this.askDelete(e)}>
                ${IconTrash()}&nbsp;${t('del')}
              </button>
            </div>
          </article>
        `)}
      </div>
    `;
  }


  pager(total) {
    const max = Math.max(1, Math.ceil(total / this.perPage));

    const goto = (n) => {
      this.page = Math.min(Math.max(1, n), max);
      this.updateQS();
      this.requestUpdate();
    };

    const firstBlock = Math.min(5, max);
    const nums = Array.from({length: firstBlock}, (_, i) => i + 1);

    return html`
      <div class="pager">
        <button class="left" @click=${() => goto(this.page - 1)} ?disabled=${this.page <= 1} aria-label="Prev">‹
        </button>

        ${nums.map(n => html`
          <button class="page ${this.page === n ? 'active' : ''}" @click=${() => goto(n)}>${n}</button>
        `)}

        ${max > 5 ? html`<span class="dots">…</span>
        <button class="page" @click=${() => goto(max)}>${max}</button>` : ''}

        <button class="right" @click=${() => goto(this.page + 1)} ?disabled=${this.page >= max} aria-label="Next">›
        </button>
      </div>
    `;
  }


  render() {
    const filtered = search(this.data, this.q);
    const {total, items} = paginate(filtered, this.page, this.perPage);
    return html`
      <div class="container">
        ${this.header()}
        <div class="card">
          ${this.toolbar()}
          ${total === 0 ? html`<p>${t('noData')}</p>` : (this.view === 'table' ? this.table(items) : this.list(items))}
          ${this.pager(total)}
        </div>
      </div>
      <confirm-dialog></confirm-dialog>
    `;
  }
}

customElements.define('staff-directory', StaffDirectory);
