import {expect} from '@open-wc/testing';
import {t, toggleLocale, getLocale, onLocaleChange} from '../src/i18n/translation.js';

describe('i18n', () => {
  it('toggleLocale switches TR/EN and notifies listeners', () => {
    const seen = [];
    const off = onLocaleChange((loc) => seen.push(loc));
    const first = getLocale();
    toggleLocale();
    const second = getLocale();
    off();

    expect(first).to.not.equal(second);
    expect(seen.pop()).to.equal(second);
    const key = 'employeeList';
    const tr = first === 'tr' ? t(key) : (toggleLocale(), t(key));
    toggleLocale();
    expect(typeof tr).to.equal('string');
  });
});
