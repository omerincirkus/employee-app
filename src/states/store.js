import {configureStore, createSlice} from '@reduxjs/toolkit';

const STORAGE_KEY = 'employees.v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
  }
}

const seed = [{
  id: crypto.randomUUID(),
  firstName: 'Ahmet', lastName: 'Sourtimes',
  doe: '2022-09-23', dob: '2022-09-23',
  phone: '+(90) 532 123 45 67', email: 'ahmet@sourtimes.org',
  department: 'Analytics', position: 'Junior',
}];

const employeesSlice = createSlice({
  name: 'employees',
  initialState: loadState()?.employees || seed,
  reducers: {
    add: (state, action) => {
      state.unshift(action.payload);
    },
    update: (state, action) => {
      const {id, patch} = action.payload;
      const i = state.findIndex(e => e.id === id);
      if (i >= 0) state[i] = {...state[i], ...patch};
    },
    remove: (state, action) => state.filter(e => e.id !== action.payload),
  },
});

export const {add, update, remove} = employeesSlice.actions;

export const store = configureStore({
  reducer: {employees: employeesSlice.reducer},
  preloadedState: {employees: loadState()?.employees},
});

store.subscribe(() => saveState(store.getState()));

export const selectors = {
  all: () => store.getState().employees,
  byId: (id) => store.getState().employees.find(e => e.id === id) || null,
};
