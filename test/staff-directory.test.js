import { expect, fixture, html } from '@open-wc/testing';
import '../src/pages/staff-directory.js';
import { store, selectors, add, remove } from '../src/states/store.js';
import { t } from '../src/i18n/translation.js';

function seedOne() {
  const cur = selectors.all();
  cur.forEach(e => store.dispatch(remove(e.id)));
  store.dispatch(
    add({
      id: 'emp-1',
      firstName: 'Ahmet',
      lastName: 'Sourtimes',
      doe: '2022-09-23',
      dob: '2022-09-23',
      phone: '+(90) 532 123 45 67',
      email: 'ahmet@sourtimes.org',
      department: 'Analytics',
      position: 'Junior',
    }),
  );
}

describe('<staff-directory>', () => {
  beforeEach(seedOne);

  it('renders table with orange headers and data row', async () => {
    const el = await fixture(html`<staff-directory></staff-directory>`);
    await el.updateComplete;

    const title = el.querySelector('.page-title');
    expect(title).to.exist;
    expect(title.textContent.trim()).to.equal(t('employeeList'));

    const ths = [...el.querySelectorAll('thead th')].map(th => th.textContent.trim());
    expect(ths.slice(1, 6)).to.deep.equal([
      t('firstName'),
      t('lastName'),
      t('dateOfEmployment'),
      t('dateOfBirth'),
      t('phone')
    ]);

    const rows = el.querySelectorAll('tbody tr');
    expect(rows.length).to.be.greaterThan(0);
  });

  it('switches to list view when icon clicked', async () => {
    const el = await fixture(html`<staff-directory></staff-directory>`);
    await el.updateComplete;

    const listBtn = el.querySelector('.page-actions .icon-btn');
    listBtn.click();
    await el.updateComplete;

    expect(el.querySelectorAll('table').length).to.equal(0);
    expect(el.querySelectorAll('.listitem').length).to.be.greaterThan(0);
  });

  it('deletes row after confirm', async () => {
    const el = await fixture(html`<staff-directory></staff-directory>`);
    await el.updateComplete;

    const emp = selectors.all()[0];
    el.askDelete(emp);
    const dlg = el.querySelector('confirm-dialog');
    dlg.dispatchEvent(new CustomEvent('result', { detail: { ok: true }, bubbles: true, composed: true }));
    await el.updateComplete;

    expect(selectors.byId(emp.id)).to.equal(null);
  });
});
