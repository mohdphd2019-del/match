# Care Match — Database Setup Guide
## منصة كير ماتش — دليل إعداد قاعدة البيانات

---

## 🗄️ Option 1: Supabase (Recommended for Production)

Supabase is a **free**, open-source Firebase alternative with:
- PostgreSQL database (powerful)
- Real-time subscriptions
- Built-in authentication
- File storage
- Row-level security

### Step 1: Create Free Supabase Account

1. Go to **https://supabase.com**
2. Click **"Start your project"**
3. Sign up with GitHub or email
4. Create a new organization (e.g., "Care Match")
5. Create a new project:
   - **Name:** carematch
   - **Database password:** (save this!)
   - **Region:** Your closest region (e.g., us-east-1)
   - Click **"Create new project"** (wait ~2 min)

### Step 2: Copy Your Credentials

Once your project is created:

1. Go to **Settings → API** (left sidebar)
2. Copy:
   - **Project URL** (e.g., `https://yourproject.supabase.co`)
   - **anon public key** (starts with `eyJ...`)
3. Open `/assets/supabase-config.js`
4. Replace:
   ```javascript
   const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
   ```

### Step 3: Create Database Tables

1. Go to **SQL Editor** (left sidebar in Supabase dashboard)
2. Click **"New query"**
3. Copy and paste the SQL schema below
4. Click **"Run"**

---

## 📊 SQL Schema

```sql
-- ═══════════════════════════════════════════════════════════
-- USERS TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT DEFAULT 'professional', -- 'professional' or 'employer'
  specialty TEXT,
  hospital TEXT,
  phone TEXT,
  city TEXT,
  schs TEXT, -- SCHS license number
  bio TEXT,
  years_experience INT,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT role_check CHECK (role IN ('professional', 'employer'))
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view all profiles (public)
CREATE POLICY "Users are viewable by everyone" ON users
  FOR SELECT USING (true);

-- Policy: Users can update own profile
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create index on email
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ═══════════════════════════════════════════════════════════
-- JOBS TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  specialty TEXT NOT NULL,
  description TEXT,
  salary_min INT,
  salary_max INT,
  currency TEXT DEFAULT 'SAR',
  city TEXT NOT NULL,
  contract_type TEXT DEFAULT 'Full-time', -- Full-time, Part-time, Contract
  requirements TEXT, -- JSON or plain text
  status TEXT DEFAULT 'open', -- open, closed, filled
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can view open jobs
CREATE POLICY "Open jobs are viewable by everyone" ON jobs
  FOR SELECT USING (status = 'open');

-- Policy: Employers can view their own closed jobs
CREATE POLICY "Employers can view own jobs" ON jobs
  FOR SELECT USING (auth.uid() = employer_id);

-- Policy: Employers can insert jobs
CREATE POLICY "Employers can create jobs" ON jobs
  FOR INSERT WITH CHECK (auth.uid() = employer_id);

-- Policy: Employers can update own jobs
CREATE POLICY "Employers can update own jobs" ON jobs
  FOR UPDATE USING (auth.uid() = employer_id);

CREATE INDEX idx_jobs_employer ON jobs(employer_id);
CREATE INDEX idx_jobs_specialty ON jobs(specialty);
CREATE INDEX idx_jobs_city ON jobs(city);
CREATE INDEX idx_jobs_status ON jobs(status);

-- ═══════════════════════════════════════════════════════════
-- MATCHES TABLE (AI-powered matching)
-- ═══════════════════════════════════════════════════════════

CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  match_score FLOAT DEFAULT 0, -- 0-100, calculated by AI
  match_reasons TEXT[], -- Array of match reason strings
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(professional_id, job_id)
);

ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

-- Policy: Professionals can view their own matches
CREATE POLICY "Professionals can view own matches" ON matches
  FOR SELECT USING (auth.uid() = professional_id);

CREATE INDEX idx_matches_professional ON matches(professional_id);
CREATE INDEX idx_matches_job ON matches(job_id);

-- ═══════════════════════════════════════════════════════════
-- INTERVIEW REQUESTS TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE interview_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  professional_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'pending', -- pending, accepted, declined, completed
  wajd_interview_link TEXT, -- Link to AI voice interview
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE interview_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Professionals can view requests sent to them
CREATE POLICY "Professionals can view own requests" ON interview_requests
  FOR SELECT USING (auth.uid() = professional_id);

-- Policy: Employers can view requests they sent
CREATE POLICY "Employers can view sent requests" ON interview_requests
  FOR SELECT USING (auth.uid() = employer_id);

-- Policy: Professionals can update requests (accept/decline)
CREATE POLICY "Professionals can update own requests" ON interview_requests
  FOR UPDATE USING (auth.uid() = professional_id);

-- Policy: Employers can create requests
CREATE POLICY "Employers can create requests" ON interview_requests
  FOR INSERT WITH CHECK (auth.uid() = employer_id);

CREATE INDEX idx_interview_professional ON interview_requests(professional_id);
CREATE INDEX idx_interview_employer ON interview_requests(employer_id);
CREATE INDEX idx_interview_status ON interview_requests(status);

-- ═══════════════════════════════════════════════════════════
-- SKILLS TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  proficiency TEXT DEFAULT 'intermediate', -- beginner, intermediate, expert
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

-- Policy: Professionals can view own skills
CREATE POLICY "Professionals can view own skills" ON skills
  FOR SELECT USING (auth.uid() = professional_id);

-- Policy: Everyone can view all skills (for matching)
CREATE POLICY "Skills are viewable for matching" ON skills
  FOR SELECT USING (true);

CREATE INDEX idx_skills_professional ON skills(professional_id);

-- ═══════════════════════════════════════════════════════════
-- EXPERIENCE TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  hospital TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE experience ENABLE ROW LEVEL SECURITY;

-- Policy: Professionals can view own experience
CREATE POLICY "Professionals can view own experience" ON experience
  FOR SELECT USING (auth.uid() = professional_id);

CREATE INDEX idx_experience_professional ON experience(professional_id);

-- ═══════════════════════════════════════════════════════════
-- DOCUMENTS/CERTIFICATIONS TABLE
-- ═══════════════════════════════════════════════════════════

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL, -- 'certificate', 'license', 'diploma', 'other'
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Policy: Professionals can view own documents
CREATE POLICY "Professionals can view own docs" ON documents
  FOR SELECT USING (auth.uid() = professional_id);

CREATE INDEX idx_documents_professional ON documents(professional_id);

-- ═══════════════════════════════════════════════════════════
-- STORAGE BUCKETS
-- ═══════════════════════════════════════════════════════════

-- You'll need to create these in Storage → New Bucket:
-- 1. "avatars" (public)
-- 2. "documents" (private - professionals only)
-- 3. "certificates" (private)

```

### Step 4: Create Storage Buckets

1. Go to **Storage** (left sidebar)
2. Click **"New bucket"** for each:

**Bucket 1: avatars**
- Name: `avatars`
- Public bucket: ✅ YES
- Click **"Create bucket"**

**Bucket 2: documents**
- Name: `documents`
- Public bucket: ❌ NO
- Click **"Create bucket"**

**Bucket 3: certificates**
- Name: `certificates`
- Public bucket: ❌ NO
- Click **"Create bucket"**

---

## 🔗 Update Login/Register Pages

### In `pages/login.html`:

Replace the login script with:

```javascript
document.getElementById('login-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;

  CM.UI.setLoading('submit-btn', true);
  setTimeout(async () => {
    // Use Supabase
    const result = await window.SupabaseDB.login(email, pass);
    CM.UI.setLoading('submit-btn', false);
    
    if (result.ok) {
      // Fetch user profile from database
      const userResult = await window.SupabaseDB.getUserProfile(result.user.id);
      if (userResult.ok) {
        // Store in session
        sessionStorage.setItem('cm_user', JSON.stringify(userResult.user));
        window.location.href = '/pages/dashboard.html';
      }
    } else {
      const alert = document.getElementById('alert');
      alert.textContent = result.error;
      alert.style.display = 'block';
    }
  }, 600);
});
```

### In `pages/register.html`:

```javascript
document.getElementById('reg-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value;
  const phone = document.getElementById('phone').value;
  const city = document.getElementById('city').value;
  const role = selectedRole;
  const specialty = document.getElementById('specialty')?.value || '';
  const hospital = document.getElementById('hospital')?.value || '';
  const schs = document.getElementById('schs')?.value || '';

  CM.UI.setLoading('submit-btn', true);
  setTimeout(async () => {
    // Sign up with Supabase Auth
    const authResult = await window.SupabaseDB.signup(email, pass, { name, role });
    
    if (authResult.ok) {
      // Create user profile in database
      const profileResult = await window.SupabaseDB.createUserProfile(authResult.user.id, {
        email, name, role, phone, city, specialty, hospital, schs
      });
      
      if (profileResult.ok) {
        sessionStorage.setItem('cm_user', JSON.stringify(profileResult.data[0]));
        window.location.href = '/pages/dashboard.html';
      }
    } else {
      const alert = document.getElementById('alert');
      alert.textContent = authResult.error;
      alert.style.display = 'block';
    }
    CM.UI.setLoading('submit-btn', false);
  }, 700);
});
```

---

## 🚀 Deploy to Netlify

1. Update `/assets/supabase-config.js` with your credentials
2. Push code to GitHub
3. Go to **netlify.com → Sites → New site from Git**
4. Connect your GitHub repo
5. Deploy! 🎉

---

## 🔐 Environment Variables (Optional)

For extra security, use Netlify environment variables:

1. Go to **Netlify dashboard → Site settings → Build & deploy → Environment**
2. Add:
   ```
   SUPABASE_URL = https://yourproject.supabase.co
   SUPABASE_ANON_KEY = eyJ...
   ```

---

## 📚 Demo Data

To populate your database with demo data:

1. Go to **SQL Editor** in Supabase
2. Run this query:

```sql
-- Demo professional user
INSERT INTO users (email, name, role, specialty, city, schs, bio)
VALUES (
  'nora@demo.com',
  'د. نورة الراشدي',
  'professional',
  'ICU / Critical Care',
  'Riyadh',
  'SCH-12345',
  'Experienced ICU nurse with 8 years in critical care at top hospitals.'
);

-- Demo employer user
INSERT INTO users (email, name, role, hospital, city)
VALUES (
  'ahmed@demo.com',
  'Ahmed Al-Zahrani',
  'employer',
  'King Faisal Specialist Hospital',
  'Riyadh'
);

-- Demo job posting
INSERT INTO jobs (employer_id, title, specialty, city, salary_min, salary_max, description)
VALUES (
  (SELECT id FROM users WHERE email = 'ahmed@demo.com'),
  'Senior ICU Nurse',
  'ICU / Critical Care',
  'Riyadh',
  18000,
  22000,
  'Looking for an experienced ICU nurse to join our critical care team.'
);
```

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| **"Invalid API key"** | Copy the correct `anon public key` from API settings |
| **404 on tables** | Run the SQL schema in SQL Editor |
| **Avatar upload fails** | Ensure "avatars" bucket exists and is public |
| **Auth error "weak password"** | Supabase requires 6+ character passwords |
| **CORS error** | Supabase allows all origins by default — should work |

---

## 📖 Useful Resources

- **Supabase Docs:** https://supabase.com/docs
- **PostgreSQL Reference:** https://www.postgresql.org/docs/
- **Row-Level Security:** https://supabase.com/docs/guides/auth/row-level-security
- **File Upload:** https://supabase.com/docs/guides/storage

---

**© 2025 Care Match Health Technologies · Riyadh, Saudi Arabia**
