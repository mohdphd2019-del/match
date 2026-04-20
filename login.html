/* ═══════════════════════════════════════════════════
   Care Match — Auth & Database System
   نظام المصادقة وقاعدة البيانات
   ═══════════════════════════════════════════════════ */
'use strict';

const DB = {
  // ── Keys ──
  USERS_KEY:   'cm_users',
  SESSION_KEY: 'cm_session',
  JOBS_KEY:    'cm_jobs',

  // ── Helpers ──
  get(key)       { try { return JSON.parse(localStorage.getItem(key)) || null } catch { return null } },
  set(key, val)  { localStorage.setItem(key, JSON.stringify(val)) },
  remove(key)    { localStorage.removeItem(key) },

  // ══ USERS ══
  getUsers()     { return this.get(this.USERS_KEY) || [] },
  saveUsers(u)   { this.set(this.USERS_KEY, u) },

  getUserByEmail(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  createUser(data) {
    const users = this.getUsers();
    if (this.getUserByEmail(data.email)) return { ok: false, error: 'البريد الإلكتروني مسجّل مسبقاً · Email already registered' };
    const user = {
      id:        'u_' + Date.now(),
      name:      data.name,
      email:     data.email.toLowerCase(),
      password:  btoa(data.password),          // base64 — demo only
      role:      data.role || 'professional',  // 'professional' | 'employer'
      specialty: data.specialty || '',
      hospital:  data.hospital || '',
      phone:     data.phone || '',
      city:      data.city || '',
      schs:      data.schs || '',
      avatar:    data.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase(),
      createdAt: new Date().toISOString(),
      verified:  false,
    };
    users.push(user);
    this.saveUsers(users);
    return { ok: true, user };
  },

  loginUser(email, password) {
    const user = this.getUserByEmail(email);
    if (!user) return { ok: false, error: 'البريد الإلكتروني غير مسجّل · Email not found' };
    if (user.password !== btoa(password)) return { ok: false, error: 'كلمة المرور غير صحيحة · Wrong password' };
    return { ok: true, user };
  },

  updateUser(id, data) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    users[idx] = { ...users[idx], ...data, updatedAt: new Date().toISOString() };
    this.saveUsers(users);
    return users[idx];
  },

  // ══ SESSION ══
  getSession()     { return this.get(this.SESSION_KEY) },
  currentUser()    {
    const s = this.getSession();
    if (!s) return null;
    return this.getUsers().find(u => u.id === s.userId) || null;
  },
  startSession(user) {
    this.set(this.SESSION_KEY, { userId: user.id, loginAt: new Date().toISOString() });
  },
  endSession()     { this.remove(this.SESSION_KEY) },
  isLoggedIn()     { return !!this.getSession() },

  // ══ SEED: demo data ══
  seed() {
    if (this.getUsers().length > 0) return;
    this.createUser({ name:'د. نورة الراشدي', email:'nora@demo.com', password:'demo1234', role:'professional', specialty:'ICU / Critical Care', city:'Riyadh', schs:'SCH-12345' });
    this.createUser({ name:'Ahmed Al-Zahrani', email:'ahmed@demo.com', password:'demo1234', role:'employer', hospital:'King Faisal Specialist Hospital', city:'Riyadh' });
  }
};

// ══ AUTH GUARDS ══
const Auth = {
  requireLogin(redirectTo='/pages/login.html') {
    if (!DB.isLoggedIn()) { window.location.href = redirectTo; return false; }
    return true;
  },
  requireGuest(redirectTo='/pages/dashboard.html') {
    if (DB.isLoggedIn()) { window.location.href = redirectTo; return false; }
    return true;
  },
  logout() {
    DB.endSession();
    window.location.href = '/index.html';
  }
};

// ══ UI HELPERS ══
const UI = {
  showError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none' }, 5000);
  },
  showSuccess(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    el.style.background = '#E1F5EE';
    el.style.color = '#0F6E56';
    el.style.border = '0.5px solid #9FE1CB';
  },
  setLoading(btnId, loading) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.disabled = loading;
    btn.dataset.original = btn.dataset.original || btn.textContent;
    btn.textContent = loading ? '...' : btn.dataset.original;
  },
  updateNavAuth() {
    const user = DB.currentUser();
    const loginBtn  = document.getElementById('nav-login');
    const signupBtn = document.getElementById('nav-signup');
    const navUser   = document.getElementById('nav-user');
    if (!loginBtn) return;
    if (user) {
      if (loginBtn)  loginBtn.style.display  = 'none';
      if (signupBtn) signupBtn.style.display = 'none';
      if (navUser) {
        navUser.style.display = 'flex';
        const av = document.getElementById('nav-avatar');
        const nm = document.getElementById('nav-name');
        if (av) av.textContent = user.avatar;
        if (nm) nm.textContent = user.name;
      }
    } else {
      if (loginBtn)  loginBtn.style.display  = '';
      if (signupBtn) signupBtn.style.display = '';
      if (navUser) navUser.style.display = 'none';
    }
  }
};

// Init seed data on load
DB.seed();

// Export
window.CM = { DB, Auth, UI };
