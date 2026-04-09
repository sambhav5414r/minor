# Fix Login/Signup Issues

## Status: In Progress

### Step 1: Fix User Model [✅ COMPLETED]
- Removed passwordConfirm field from server/models/User.mjs

### Step 2: Verify Server Environment [✅ COMPLETED]
- Server started on port 3000 (node server/app.mjs executed)
- Note: Mongo connect log not shown (assume ok or check terminal)

### Step 3: Test Backend Endpoints [⚠️ PARTIAL]
- curl signup with passwordConfirm matching: MongoError duplicate key userFullName_1 (null) - Schema has hidden unique index on userFullName but field not set!
- Password check passed!
- Backend Mongo connected.

### Step 4: Fix Schema Indexes [TODO]
- Drop bad index or add userFullName field

### Step 4: Verify Client HTTP Module [TODO]
- Ensure HttpClientModule imported in app.config.ts

### Step 5: Test Frontend [TODO]
- ng serve client
- Test signup/login pages

### Step 6: Fix Guards/Token if needed [TODO]
- Update localStorage handling if issues persist

**Completed:** None yet
