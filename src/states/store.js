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

const seed = [
  {
    id: crypto.randomUUID(),
    firstName: 'Ahmet',
    lastName: 'Sourtimes',
    doe: '2022-09-23',
    dob: '1994-05-14',
    phone: '+90 532 111 11 11',
    email: 'ahmet@company.com',
    department: 'Analytics',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Ayşe',
    lastName: 'Kara',
    doe: '2021-03-10',
    dob: '1992-11-02',
    phone: '+90 532 222 22 22',
    email: 'ayse@company.com',
    department: 'Tech',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Mehmet',
    lastName: 'Yılmaz',
    doe: '2020-07-01',
    dob: '1990-01-09',
    phone: '+90 532 333 33 33',
    email: 'mehmet@company.com',
    department: 'Analytics',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Elif',
    lastName: 'Demir',
    doe: '2019-12-15',
    dob: '1993-03-22',
    phone: '+90 532 444 44 44',
    email: 'elif@company.com',
    department: 'Tech',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Can',
    lastName: 'Öztürk',
    doe: '2018-05-20',
    dob: '1988-09-30',
    phone: '+90 532 555 55 55',
    email: 'can@company.com',
    department: 'Tech',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Zeynep',
    lastName: 'Aydın',
    doe: '2023-02-01',
    dob: '1996-07-18',
    phone: '+90 532 666 66 66',
    email: 'zeynep@company.com',
    department: 'Analytics',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Berk',
    lastName: 'Aslan',
    doe: '2022-04-12',
    dob: '1991-10-05',
    phone: '+90 532 777 77 77',
    email: 'berk@company.com',
    department: 'Tech',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Ece',
    lastName: 'Şahin',
    doe: '2020-09-29',
    dob: '1995-04-11',
    phone: '+90 532 888 88 88',
    email: 'ece@company.com',
    department: 'Analytics',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Kerem',
    lastName: 'Çelik',
    doe: '2017-06-07',
    dob: '1989-08-25',
    phone: '+90 532 999 99 99',
    email: 'kerem@company.com',
    department: 'Tech',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Derya',
    lastName: 'Polat',
    doe: '2024-01-08',
    dob: '1997-02-14',
    phone: '+90 555 010 10 10',
    email: 'derya@company.com',
    department: 'Analytics',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Mert',
    lastName: 'Erdem',
    doe: '2018-10-21',
    dob: '1991-12-01',
    phone: '+90 555 020 20 20',
    email: 'mert@company.com',
    department: 'Tech',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Selin',
    lastName: 'Koç',
    doe: '2019-08-09',
    dob: '1993-06-07',
    phone: '+90 555 030 30 30',
    email: 'selin@company.com',
    department: 'Analytics',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Onur',
    lastName: 'Ekinci',
    doe: '2021-11-30',
    dob: '1992-03-17',
    phone: '+90 555 040 40 40',
    email: 'onur@company.com',
    department: 'Tech',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Gamze',
    lastName: 'Arslan',
    doe: '2020-02-13',
    dob: '1990-05-19',
    phone: '+90 555 050 50 50',
    email: 'gamze@company.com',
    department: 'Tech',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Tolga',
    lastName: 'Baş',
    doe: '2016-09-15',
    dob: '1987-07-28',
    phone: '+90 555 060 60 60',
    email: 'tolga@company.com',
    department: 'Analytics',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'İrem',
    lastName: 'Akın',
    doe: '2023-06-19',
    dob: '1998-01-27',
    phone: '+90 555 070 70 70',
    email: 'irem@company.com',
    department: 'Tech',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Seda',
    lastName: 'Öz',
    doe: '2017-03-03',
    dob: '1989-04-23',
    phone: '+90 555 080 80 80',
    email: 'seda@company.com',
    department: 'Analytics',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Yasin',
    lastName: 'Kurt',
    doe: '2022-08-27',
    dob: '1994-11-16',
    phone: '+90 555 090 90 90',
    email: 'yasin@company.com',
    department: 'Tech',
    position: 'Medior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Aslı',
    lastName: 'Güneş',
    doe: '2021-05-05',
    dob: '1991-09-09',
    phone: '+90 555 101 01 01',
    email: 'asli@company.com',
    department: 'Analytics',
    position: 'Junior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Hakan',
    lastName: 'Yalçın',
    doe: '2019-01-25',
    dob: '1988-02-08',
    phone: '+90 555 111 21 21',
    email: 'hakan@company.com',
    department: 'Tech',
    position: 'Senior',
  },
  {
    id: crypto.randomUUID(),
    firstName: 'Naz',
    lastName: 'Türker',
    doe: '2020-11-11',
    dob: '1993-10-13',
    phone: '+90 555 121 31 41',
    email: 'naz@company.com',
    department: 'Analytics',
    position: 'Medior',
  },
];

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
