# Remove Mock Data from Frontend - Progress Tracker

## Plan Status: ✅ APPROVED

**Files to Edit (6 total):**
✅ frontend/src/pages/Dashboard.jsx (Charts, activity, tasks, depts)
✅ frontend/src/pages/Courses.jsx (Courses, cohorts, TAs) 

- [ ] frontend/src/pages/Analytics.jsx (Charts, facultyList)
- [ ] frontend/src/pages/DepartmentManagement.jsx (Depts, staff generator)
- [ ] frontend/src/pages/Settings.jsx (Templates)
- [ ] frontend/src/pages/Profile.jsx (MOCK_* arrays)

**Pattern Applied:**
```
REMOVE: const mockData = [...]
REPLACE: useState([]) + useEffect(fetch()) + loading skeleton
```

**Current Step: 1/7** - Dashboard.jsx (largest file)
**Next: Courses.jsx → Analytics → etc.**

**Post-completion:**
- Test no crashes
- Loading states visible
- Empty states shown
- attempt_completion

