import { expect, fixture, html } from '@open-wc/testing';
import '../src/pages/employee-editor.js';
import { store, selectors, add, remove } from '../src/states/store.js';
function reset() {
  selectors.all().forEach(e => store.dispatch(remove(e.id)));
}

describe('<employee-editor>', () => {
  beforeEach(reset);

  it('creates a new employee after confirm', async () => {
    const el = await fixture(html`<employee-editor></employee-editor>`);
    await el.updateComplete;

    el.bind('firstName', { target: { value: 'Jane' } });
    el.bind('lastName', { target: { value: 'Doe' } });
    el.bind('email', { target: { value: 'jane@example.com' } });
    el.bind('department', { target: { value: 'Tech' } });
    el.bind('position', { target: { value: 'Senior' } });
    el.bind('dob', { target: { value: '1990-01-01' } });
    el.bind('doe', { target: { value: '2020-01-01' } });

    el.confirmAndSave();
    const dlg = el.querySelector('confirm-dialog');
    dlg.dispatchEvent(new CustomEvent('result', { detail: { ok: true }, bubbles: true, composed: true }));
    await el.updateComplete;

    const all = selectors.all();
    const created = all.find(e => e.email === 'jane@example.com');
    expect(created).to.exist;
    expect(created.firstName).to.equal('Jane');
  });
});
