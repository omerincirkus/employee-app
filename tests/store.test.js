import { expect, fixture, html } from '@open-wc/testing';
import { store, selectors, add, update, remove } from '../src/states/store.js';

function resetStore(seed = []) {
  const cur = selectors.all();
  cur.forEach(e => store.dispatch(remove(e.id)));
  seed.forEach(e => store.dispatch(add(e)));
}

describe('store (RTK)', () => {
  beforeEach(() => {
    resetStore([]);
  });

  it('add / selectors.all', () => {
    const item = { id: 'e1', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@ex.com' };
    store.dispatch(add(item));
    const all = selectors.all();
    expect(all[0].id).to.equal('e1');
  });

  it('update', () => {
    resetStore([{ id: 'e1', firstName: 'Ada', lastName: 'L', email: 'a@x' }]);
    store.dispatch(update({ id: 'e1', patch: { lastName: 'Lovelace' } }));
    expect(selectors.all()[0].lastName).to.equal('Lovelace');
  });

  it('remove / byId', () => {
    resetStore([{ id: 'e1', firstName: 'A' }]);
    store.dispatch(remove('e1'));
    expect(selectors.byId('e1')).to.equal(null);
  });
});
