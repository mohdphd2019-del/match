# Care Match — Migration to Supabase
## خطوات الربط بقاعدة البيانات السحابية

---

## ✅ Quick Start (5 minutes)

### 1️⃣ Create Supabase Account (2 min)

```
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub or email
4. Create project: "carematch"
5. Wait for initialization (~2 min)
```

### 2️⃣ Copy Your Credentials (1 min)

Go to **Settings → API**:

```javascript
// Copy these values
const SUPABASE_URL = 'https://xxxxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI...';
```

### 3️⃣ Update `assets/supabase-config.js`

Open the file and replace the placeholder values:

```javascript
// Line 10-11 in supabase-config.js
const SUPABASE_URL = 'https://your-actual-url.supabase.co';
const SUPABASE_ANON_KEY = 'your-actual-key-here';
```

### 4️⃣ Setup Database (1 min)

Go to Supabase **SQL Editor → New Query** and run:

**👉 Copy the entire SQL schema from `DATABASE_SETUP.md`**

Just copy & paste, then click "Run".

### 5️⃣ Create Storage Buckets (1 min)

Go to **Storage → New Bucket**:
- Create: `avatars` (PUBLIC)
- Create: `documents` (PRIVATE)
- Create: `certificates` (PRIVATE)

---

## 🔄 Update Login Page

**File:** `pages/login.html`

**Find this code block** (around line 150):
```javascript
// Login form
document.getElementById('login-form').addEventListener('submit',function(e){
  e.preventDefault();
  const email=document.getElementById('email').value.trim();
  const pass=document.getElementById('password').value;
  const alert=document.getElementById('alert');
  alert.className='alert';
  alert.style.display='none';

  if(!email||!pass){
    alert.textContent='يرجى ملء جميع الحقول · Please fill all fields';
    alert.style.display='block';
    return;
  }

  CM.UI.setLoading('submit-btn',true);
  setTimeout(()=>{
    const result=CM.DB.loginUser(email,pass);
    CM.UI.setLoading('submit-btn',false);
    if(result.ok){
      CM.DB.startSession(result.user);
      window.location.href='/pages/dashboard.html';
    } else {
      alert.textContent=result.error;
      alert.style.display='block';
      document.getElementById('email').classList.add('error');
      document.getElementById('password').classList.add('error');
    }
  },600);
});
```

**Replace with this:**
```javascript
// Login form — Supabase version
document.getElementById('login-form').addEventListener('submit', async function(e){
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;
  const alert = document.getElementById('alert');
  alert.className = 'alert';
  alert.style.display = 'none';

  if(!email || !pass){
    alert.textContent = 'يرجى ملء جميع الحقول · Please fill all fields';
    alert.style.display = 'block';
    return;
  }

  CM.UI.setLoading('submit-btn', true);
  
  try {
    // Step 1: Login with Supabase Auth
    const authResult = await window.SupabaseDB.login(email, pass);
    
    if(!authResult.ok){
      alert.textContent = authResult.error;
      alert.style.display = 'block';
      document.getElementById('email').classList.add('error');
      document.getElementById('password').classList.add('error');
      CM.UI.setLoading('submit-btn', false);
      return;
    }

    // Step 2: Fetch user profile from database
    const profileResult = await window.SupabaseDB.getUserProfile(authResult.user.id);
    
    if(!profileResult.ok){
      alert.textContent = 'Could not load profile · لم يتم تحميل الملف الشخصي';
      alert.style.display = 'block';
      CM.UI.setLoading('submit-btn', false);
      return;
    }

    // Step 3: Store in session and redirect
    sessionStorage.setItem('cm_user', JSON.stringify(profileResult.user));
    CM.UI.setLoading('submit-btn', false);
    window.location.href = '/pages/dashboard.html';
    
  } catch(error){
    console.error('Login error:', error);
    alert.textContent = error.message || 'خطأ في الاتصال · Connection error';
    alert.style.display = 'block';
    CM.UI.setLoading('submit-btn', false);
  }
});
```

---

## 🔄 Update Register Page

**File:** `pages/register.html`

**Find this code block** (around line 220):
```javascript
// Form submit
document.getElementById('reg-form').addEventListener('submit',function(e){
  e.preventDefault();
  const alert=document.getElementById('alert');
  alert.className='alert'; alert.style.display='none';

  const name=document.getElementById('name').value.trim();
  const email=document.getElementById('email').value.trim();
  const pass=document.getElementById('password').value;
  const city=document.getElementById('city').value;

  if(!name||!email||!pass){
    alert.textContent='يرجى ملء جميع الحقول المطلوبة · Please fill required fields';
    alert.style.display='block'; return;
  }
  if(pass.length<8){
    alert.textContent='كلمة المرور يجب أن تكون 8 أحرف على الأقل · Password must be at least 8 characters';
    alert.style.display='block'; return;
  }

  CM.UI.setLoading('submit-btn',true);
  setTimeout(()=>{
    const result=CM.DB.createUser({
      name,email,password:pass,
      role:selectedRole,
      phone:document.getElementById('phone').value,
      city,
      specialty:document.getElementById('specialty')?.value||'',
      schs:document.getElementById('schs')?.value||'',
      hospital:document.getElementById('hospital')?.value||'',
    });
    CM.UI.setLoading('submit-btn',false);
    if(result.ok){
      CM.DB.startSession(result.user);
      window.location.href='/pages/dashboard.html';
    } else {
      alert.textContent=result.error;
      alert.style.display='block';
    }
  },700);
});
```

**Replace with this:**
```javascript
// Form submit — Supabase version
document.getElementById('reg-form').addEventListener('submit', async function(e){
  e.preventDefault();
  const alert = document.getElementById('alert');
  alert.className = 'alert';
  alert.style.display = 'none';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;
  const city = document.getElementById('city').value;

  if(!name || !email || !pass){
    alert.textContent = 'يرجى ملء جميع الحقول المطلوبة · Please fill required fields';
    alert.style.display = 'block';
    return;
  }

  if(pass.length < 8){
    alert.textContent = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل · Password must be at least 8 characters';
    alert.style.display = 'block';
    return;
  }

  if(!selectedRole){
    alert.textContent = 'يرجى اختيار دور · Please select a role';
    alert.style.display = 'block';
    return;
  }

  CM.UI.setLoading('submit-btn', true);

  try {
    // Step 1: Create auth account with Supabase
    const authResult = await window.SupabaseDB.signup(email, pass, { 
      name, 
      role: selectedRole 
    });

    if(!authResult.ok){
      alert.textContent = authResult.error;
      alert.style.display = 'block';
      CM.UI.setLoading('submit-btn', false);
      return;
    }

    // Step 2: Create user profile in database
    const profileResult = await window.SupabaseDB.createUserProfile(
      authResult.user.id,
      {
        email,
        name,
        role: selectedRole,
        phone: document.getElementById('phone').value || '',
        city,
        specialty: document.getElementById('specialty')?.value || '',
        schs: document.getElementById('schs')?.value || '',
        hospital: document.getElementById('hospital')?.value || '',
      }
    );

    if(!profileResult.ok){
      alert.textContent = profileResult.error || 'خطأ في إنشاء الملف الشخصي · Error creating profile';
      alert.style.display = 'block';
      CM.UI.setLoading('submit-btn', false);
      return;
    }

    // Step 3: Store in session and redirect
    const userProfile = profileResult.data?.[0] || { id: authResult.user.id, name, email };
    sessionStorage.setItem('cm_user', JSON.stringify(userProfile));
    CM.UI.setLoading('submit-btn', false);
    window.location.href = '/pages/dashboard.html';

  } catch(error){
    console.error('Registration error:', error);
    alert.textContent = error.message || 'خطأ في الاتصال · Connection error';
    alert.style.display = 'block';
    CM.UI.setLoading('submit-btn', false);
  }
});
```

---

## 🔄 Update Avatar Upload in Profile

**File:** `pages/profile.html`

**Find the avatar upload handler** (around line 350) and add this before the existing functions:

```javascript
// Enhanced avatar upload with Supabase storage
async function uploadAvatarToSupabase(file) {
  const uploadResult = await window.SupabaseDB.uploadAvatar(user.id, file);
  
  if(!uploadResult.ok) {
    showToast('❌ Upload failed · فشل الرفع: ' + uploadResult.error);
    return false;
  }

  // Update user profile with avatar URL
  const updateResult = await window.SupabaseDB.updateUserProfile(user.id, {
    avatar_url: uploadResult.url
  });

  if(updateResult.ok) {
    showToast('✅ Avatar updated in database · تم تحديث الصورة');
    return true;
  }
  return false;
}
```

**Then update the image load handler:**

```javascript
// Replace the existing loadAvatarFile function with:
async function loadAvatarFile(file) {
  if(file.size > 5 * 1024 * 1024) {
    showToast('⚠️ File too large · الملف كبير جداً (max 5MB)');
    return;
  }

  const reader = new FileReader();
  reader.onload = async function(ev) {
    // Show preview immediately
    avatarPreview.src = ev.target.result;
    avatarPreview.onload = async () => {
      avatarPreview.classList.add('loaded');
      avatarCircle.classList.add('has-image');
      btnRemove.classList.add('visible');
      hasAvatar = true;

      // Update nav avatar
      document.getElementById('nav-av').style.padding = '0';
      document.getElementById('nav-av').innerHTML = '<img src="'+ev.target.result+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
      
      // Upload to Supabase in background
      showToast('📤 Uploading to cloud · جاري الرفع إلى السحابة');
      const uploaded = await uploadAvatarToSupabase(file);
      if(uploaded) {
        updateChecks();
      } else {
        showToast('⚠️ Preview saved, but cloud upload failed · تم حفظ المعاينة فقط');
      }
    };
  };
  reader.readAsDataURL(file);
}
```

---

## 📝 Update Profile Save

**File:** `pages/profile.html`

**Update the `saveProfile()` function:**

```javascript
// Enhanced save function with Supabase
async function saveProfile() {
  const btn = document.getElementById('btn-save');
  btn.disabled = true;
  btn.innerHTML = '<span>⏳</span><span>Saving...</span>';

  try {
    const fname = document.getElementById('fname').value.trim();
    const lname = document.getElementById('lname').value.trim();
    const fullName = [fname, lname].filter(Boolean).join(' ');
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const city = document.getElementById('city').value;
    const schs = document.getElementById('schs').value.trim();
    const specialty = selectedSpecs[0] || '';

    // Update in Supabase
    const result = await window.SupabaseDB.updateUserProfile(user.id, {
      name: fullName,
      email,
      phone,
      city,
      schs,
      specialty,
      bio: document.getElementById('bio').value.trim(),
      years_experience: parseInt(document.getElementById('years-exp').value) || 0,
    });

    if(result.ok) {
      btn.disabled = false;
      btn.innerHTML = '<span>✅</span><span>Profile Saved!</span>';
      showToast('✅ Profile saved to cloud · تم حفظ الملف الشخصي في السحابة');
      
      // Update local session
      sessionStorage.setItem('cm_user', JSON.stringify(result.user));
      
      setTimeout(() => {
        btn.innerHTML = '<span>💾</span><span id="btn-save-lbl">Save Profile</span>';
      }, 3000);
    } else {
      throw new Error(result.error || 'Save failed');
    }
  } catch(error) {
    console.error('Save error:', error);
    btn.disabled = false;
    btn.innerHTML = '<span>❌</span><span>Save Failed</span>';
    showToast('❌ ' + error.message);
    setTimeout(() => {
      btn.innerHTML = '<span>💾</span><span>Save Profile</span>';
    }, 3000);
  }
}
```

---

## 🧪 Test the Integration

### Test 1: Register New Account
```
1. Go to /pages/register.html
2. Fill: Name, Email, Password (8+ chars)
3. Select role: Healthcare Professional
4. Fill: City, Specialty
5. Click "Create Account"
6. ✅ Should redirect to /pages/dashboard.html
7. Check Supabase: SQL Editor → SELECT * FROM users
```

### Test 2: Login
```
1. Go to /pages/login.html
2. Use the email & password from Test 1
3. Click "Sign In"
4. ✅ Should show dashboard
```

### Test 3: Avatar Upload
```
1. Go to /pages/profile.html (from dashboard)
2. Click avatar circle
3. Upload a JPG/PNG image
4. ✅ Should show instantly
5. Check Supabase Storage: avatars bucket
```

### Test 4: Profile Update
```
1. Fill name, email, city
2. Add specialty, skills, experience
3. Click "Save Profile"
4. ✅ Toast shows "Profile saved to cloud"
5. Refresh page — data persists
```

---

## 🐛 Debugging

If something doesn't work, open **Browser DevTools (F12)**:

### Check Supabase Configuration
```javascript
// In DevTools Console:
console.log(window.SupabaseDB);
// Should print object with methods
```

### Test Login
```javascript
// In DevTools Console:
const result = await window.SupabaseDB.login('test@example.com', 'password');
console.log(result);
```

### Check Current User
```javascript
const user = await window.SupabaseDB.getCurrentUser();
console.log(user);
```

### View Network Errors
- DevTools → **Network** tab
- Look for red requests to `supabase.co`
- Check response for error details

---

## 🚀 Deploy to Production

### Option A: Netlify + Supabase (Recommended)

```bash
# 1. Commit all changes
git add -A
git commit -m "Integrate Supabase database"

# 2. Push to GitHub
git push origin main

# 3. Go to Netlify → New site from Git
# 4. Select your repo
# 5. Deploy!
```

Your site will be live at: `https://your-site.netlify.app`

### Option B: Vercel

```bash
vercel --prod
```

---

## 📊 What Gets Stored

### In Supabase PostgreSQL Database:
- ✅ User profiles (name, email, specialty, etc.)
- ✅ Job postings (title, salary, requirements)
- ✅ Interview requests (status, notes)
- ✅ Matches (AI match scores)
- ✅ Skills and experience

### In Supabase Storage:
- ✅ Avatar images (public)
- ✅ Certificates/documents (private)
- ✅ Diplomas and licenses (private)

---

## 🎯 Next Steps

After deployment:

1. **Verify data persistence:**
   - Register a user
   - Close browser
   - Reopen and login
   - ✅ Data should be there

2. **Setup custom domain:**
   - Register domain (Namecheap, etc.)
   - Point to Netlify DNS
   - Enable HTTPS (automatic)

3. **Add more features:**
   - Job search with filters
   - AI matching algorithm
   - Email notifications
   - Interview scheduling

---

**© 2025 Care Match Health Technologies**

For help: Check DATABASE_SETUP.md or https://supabase.com/docs
