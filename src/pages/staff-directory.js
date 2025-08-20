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

  askDelete(emp) {
    const dlg = this.renderRoot.querySelector('confirm-dialog');
    dlg.title = t('areYouSure');
    dlg.message = t('confirmDelete', `${emp.firstName} ${emp.lastName}`);
    dlg.open = true;
    const once = (e) => {
      dlg.removeEventListener('result', once);
      if (e.detail.ok) store.dispatch(remove(emp.id));
    };
    dlg.addEventListener('result', once);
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
        <a class="btn primary" href="/employees/new">＋ ${t('addNew')}</a>
      </div>
    `;
  }

  table(items) {
    const allChecked = items.every(i => this.selected.has(i.id));
    const toggleAll = (e) => {
      if (e.target.checked) {
        items.forEach(i => this.selected.add(i.id));
      } else {
        items.forEach(i => this.selected.delete(i.id));
      }
      this.requestUpdate();
    };
    return html`
      <table class="table" role="table">
        <colgroup>
          <col style="width:48px" />
          <col style="width:12%" />
          <col style="width:12%" />
          <col style="width:12%" />
          <col style="width:12%" />
          <col style="width:14%" />
          <col style="width:16%" />
          <col style="width:10%" />
          <col style="width:8%" />
          <col style="width:96px" />
        </colgroup>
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
                       @change=${ev => {
                         ev.target.checked ? this.selected.add(e.id) : this.selected.delete(e.id);
                       }}></td>
            <td class="td-ellipsis" title=${e.firstName}>${e.firstName}</td>
            <td class="td-ellipsis" title=${e.lastName}>${e.lastName}</td>
            <td>${e.doe}</td>
            <td>${e.dob}</td>
            <td class="td-ellipsis" title=${e.phone}>${e.phone}</td>
            <td class="td-ellipsis" title=${e.email}>${e.email}</td>
            <td>${e.department}</td>
            <td>${e.position}</td>
            <td style="display: flex">
              <a class="btn icon" href="/employees/${e.id}/edit" title=${t('edit')}>${IconEdit()}</a>
              <button class="btn icon" @click=${() => this.askDelete(e)} title=${t('del')}>${IconTrash()}</button>
            </td>
          </tr>
        `)}
        </tbody>
      </table>
    `;
  }

  list(items) {
    return html`
      <div style="display:grid;gap:12px">
        ${items.map(e => html`
          <div class="listitem">
            <div>
              <strong>${e.firstName} ${e.lastName}</strong> — ${e.email}
              <div class="badge">${e.department} / ${e.position}</div>
            </div>
            <div>
              <a class="btn icon" href="/employees/${e.id}/edit" title=${t('edit')}>${IconEdit()}</a>
              <button class="btn icon" @click=${() => this.askDelete(e)} title=${t('del')}>${IconTrash()}</button>
            </div>
          </div>
        `)}
      </div>
    `;
  }

  pager(total) {
    const max = Math.max(1, Math.ceil(total / this.perPage));
    const prev = () => {
      if (this.page > 1) {
        this.page--;
        this.updateQS();
        this.requestUpdate();
      }
    };
    const next = () => {
      if (this.page < max) {
        this.page++;
        this.updateQS();
        this.requestUpdate();
      }
    };
    const nums = Array.from({length: Math.min(5, max)}, (_, i) => i + 1);
    return html`
      <div class="pager" style="display:flex;gap:.4rem;align-items:center;justify-content:center;margin-top:16px">
        <button class="btn ghost" @click=${prev} ?disabled=${this.page <= 1}>‹</button>
        ${nums.map(n => html`
          <button class="btn ${this.page === n ? 'primary' : 'ghost'}" @click=${() => {
            this.page = n;
            this.updateQS();
          }}>${n}
          </button>`)}
        ${max > 5 ? html`<span class="badge">… ${max}</span>` : ''}
        <button class="btn ghost" @click=${next} ?disabled=${this.page >= max}>›</button>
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
