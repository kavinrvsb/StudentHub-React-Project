import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  GraduationCap, LayoutDashboard, Users, BookOpen, Search, Plus, Download,
  MoreHorizontal, Pencil, Trash2, ArrowUpRight, ChevronDown, Menu, X,
  Activity, Sparkles, SlidersHorizontal, RefreshCw, AlertTriangle, Database,
  CalendarDays, Mail, Phone, MapPin, Check, Server
} from 'lucide-react';
import { studentApi } from './api';
import StudentModal from './components/StudentModal';
import Toast from './components/Toast';

const initials = name => (name || '?').split(' ').filter(Boolean).slice(0,2).map(part => part[0]).join('').toUpperCase();
const palettes = ['lavender', 'mint', 'peach', 'blue', 'rose'];
const colorFor = id => palettes[Number(id || 0) % palettes.length];
const formatDate = value => value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All departments');
  const [course, setCourse] = useState('All courses');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeNav, setActiveNav] = useState('Overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [menuFor, setMenuFor] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const result = await studentApi.list();
      setStudents(result.data || []);
      setApiError('');
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadStudents(); }, [loadStudents]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const departments = useMemo(() => ['All departments', ...new Set(students.map(s => s.department).filter(Boolean))], [students]);
  const courses = useMemo(() => ['All courses', ...new Set(students.map(s => s.course).filter(Boolean))], [students]);
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students.filter(s => {
      const matchesSearch = !term || [s.full_name, s.email, s.phone, s.course].some(v => String(v || '').toLowerCase().includes(term));
      return matchesSearch && (department === 'All departments' || s.department === department) && (course === 'All courses' || s.course === course);
    });
  }, [students, search, department, course]);

  const stats = useMemo(() => {
    const courseCount = new Set(students.map(s => s.course)).size;
    const thirdYear = students.filter(s => Number(s.year_of_study) === 3).length;
    return [
      { label: 'Total students', value: students.length, note: 'Registered records', icon: Users, tone: 'violet' },
      { label: 'Active courses', value: courseCount, note: 'Across all departments', icon: BookOpen, tone: 'mint' },
      { label: 'Third-year students', value: thirdYear, note: 'Currently in year 3', icon: GraduationCap, tone: 'peach' }
    ];
  }, [students]);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const saveStudent = async data => {
    setSaving(true);
    try {
      if (editing) {
        await studentApi.update(editing.id, data);
        showToast('Student details updated successfully.');
      } else {
        await studentApi.create(data);
        showToast('New student registered successfully.');
      }
      setModalOpen(false);
      setEditing(null);
      await loadStudents();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const deleteStudent = async () => {
    if (!confirmDelete) return;
    try {
      await studentApi.remove(confirmDelete.id);
      showToast(`${confirmDelete.full_name} was removed.`);
      setConfirmDelete(null);
      setMenuFor(null);
      await loadStudents();
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const exportCsv = () => {
    const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Course', 'Year', 'Department', 'Address'];
    const rows = filtered.map(s => [s.id, s.full_name, s.email, s.phone, s.course, s.year_of_study, s.department, s.address || '']);
    const csv = [headers, ...rows].map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'studenthub-students.csv'; link.click();
    URL.revokeObjectURL(url);
    showToast('CSV export is ready.');
  };

  const openCreate = () => { setEditing(null); setModalOpen(true); };
  const openEdit = student => { setEditing(student); setModalOpen(true); setMenuFor(null); };

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Students', icon: Users, count: students.length },
    { label: 'Courses', icon: BookOpen }
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22}/></div>
          <span>student<span>hub</span><i>.</i></span>
          <button className="mobile-close icon-btn" onClick={() => setMobileNav(false)} aria-label="Close menu"><X/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {navItems.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => { setActiveNav(label); setMobileNav(false); }}>
              <Icon size={18}/><span>{label}</span>{count !== undefined && <small>{count}</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><Sparkles size={17}/></div>
            <strong>Keep everything<br/>in one place.</strong>
            <p>A clearer view of every student journey.</p>
          </div>
          <div className="profile-row">
            <div className="profile-avatar">SH</div>
            <div className="profile-meta"><strong>StudentHub Admin</strong><span>Workspace owner</span></div>
            <MoreHorizontal size={18} className="muted-icon"/>
          </div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-btn" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu/></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{activeNav}</strong></div>
          </div>
          <div className="topbar-right">
            <span className="date-chip"><CalendarDays size={15}/> Academic workspace</span>
            <div className="top-avatar">SH</div>
          </div>
        </header>

        <div className="content-wrap">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot"/> STUDENT MANAGEMENT</div>
              <h1>{activeNav === 'Overview' ? 'Good to see you.' : activeNav === 'Students' ? 'Your students.' : 'Courses & learning.'}</h1>
              <p className="page-subtitle">{activeNav === 'Overview' ? 'Here’s what’s happening across your student community.' : activeNav === 'Students' ? 'Manage student records, details and enrolments.' : 'A snapshot of the courses in your workspace.'}</p>
            </div>
            <button className="btn btn-primary add-btn" onClick={openCreate}><Plus size={17}/> Add student</button>
          </section>

          {apiError && (
            <div className="connection-banner">
              <div className="connection-icon"><AlertTriangle size={18}/></div>
              <div><strong>We couldn’t connect to your student database.</strong><p>{apiError} Start the backend and check your MySQL settings, then retry.</p></div>
              <button className="btn btn-quiet retry-btn" onClick={loadStudents}><RefreshCw size={15}/> Retry</button>
            </div>
          )}

          {activeNav === 'Courses' ? (
            <section className="course-page">
              <div className="section-heading"><div><h2>Course catalogue</h2><p>Courses currently represented in student records.</p></div></div>
              {courses.length <= 1 ? <EmptyState title="No courses yet" detail="Add a student to see their course here."/> :
                <div className="course-grid">{courses.slice(1).map((item, index) => {
                  const count = students.filter(s => s.course === item).length;
                  return <article className="course-card" key={item}><div className={`course-icon ${palettes[index % palettes.length]}`}><BookOpen size={20}/></div><span className="course-kicker">COURSE {String(index + 1).padStart(2,'0')}</span><h3>{item}</h3><p>{students.filter(s => s.course === item).map(s => s.department).filter((v,i,a) => a.indexOf(v) === i).join(' · ')}</p><div className="course-card-foot"><strong>{count} students</strong><span><ArrowUpRight size={16}/></span></div></article>;
                })}</div>}
            </section>
          ) : (
            <>
              <section className="stats-grid">
                {stats.map(({ label, value, note, icon: Icon, tone }) => (
                  <article className="stat-card" key={label}>
                    <div className="stat-top"><span>{label}</span><div className={`stat-icon ${tone}`}><Icon size={19}/></div></div>
                    <div className="stat-value">{loading ? '—' : value}</div>
                    <div className="stat-note"><span className="note-dot"/> {note}</div>
                  </article>
                ))}
              </section>

              <section className="table-panel">
                <div className="panel-heading">
                  <div><div className="panel-title-row"><h2>{activeNav === 'Overview' ? 'Student directory' : 'All students'}</h2><span className="count-pill">{filtered.length}</span></div><p>Keep track of your students and their details.</p></div>
                  <div className="panel-actions">
                    <button className="btn btn-outline" onClick={exportCsv} disabled={!filtered.length}><Download size={16}/> <span>Export</span></button>
                    <button className="btn btn-primary compact-add" onClick={openCreate}><Plus size={16}/> Add student</button>
                  </div>
                </div>
                <div className="toolbar">
                  <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, email or phone…"/>{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={15}/></button>}</div>
                  <div className="filter-group">
                    <label><SlidersHorizontal size={15}/><span>Filter</span></label>
                    <select value={department} onChange={e => setDepartment(e.target.value)}>{departments.map(item => <option key={item}>{item}</option>)}</select>
                    <select value={course} onChange={e => setCourse(e.target.value)}>{courses.map(item => <option key={item}>{item}</option>)}</select>
                  </div>
                </div>

                <div className="table-scroll">
                  <table className="student-table">
                    <thead><tr><th>STUDENT</th><th>COURSE & YEAR</th><th>DEPARTMENT</th><th>CONTACT</th><th>JOINED</th><th><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody>
                      {loading ? <tr><td colSpan="6"><div className="table-state"><span className="spinner"/> Loading student records…</div></td></tr> :
                        filtered.length === 0 ? <tr><td colSpan="6"><EmptyState title={students.length ? 'No matching students' : 'Your directory is ready'} detail={students.length ? 'Try changing your search or filters.' : 'Add your first student to get started.'}/></td></tr> :
                        filtered.map(student => (
                          <tr key={student.id}>
                            <td><div className="student-cell"><div className={`student-avatar ${colorFor(student.id)}`}>{initials(student.full_name)}</div><div><strong>{student.full_name}</strong><span>STU-{String(student.id).padStart(4,'0')}</span></div></div></td>
                            <td><div className="course-cell"><strong>{student.course}</strong><span>Year {student.year_of_study}</span></div></td>
                            <td><span className="department-tag">{student.department}</span></td>
                            <td><div className="contact-cell"><span><Mail size={13}/>{student.email}</span><span><Phone size={13}/>{student.phone}</span></div></td>
                            <td className="date-cell">{formatDate(student.created_at)}</td>
                            <td className="actions-cell"><div className="action-wrap">
                              <button className="icon-btn row-more" onClick={() => setMenuFor(menuFor === student.id ? null : student.id)} aria-label={`Actions for ${student.full_name}`}><MoreHorizontal size={19}/></button>
                              {menuFor === student.id && <div className="row-menu"><button onClick={() => openEdit(student)}><Pencil size={14}/> Edit details</button><button className="danger-text" onClick={() => { setConfirmDelete(student); setMenuFor(null); }}><Trash2 size={14}/> Delete student</button></div>}
                            </div></td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students</span><span className="live-status"><span/> Live database</span></div>
              </section>
              <div className="bottom-note"><div><Activity size={15}/> StudentHub keeps your records connected to your MySQL database.</div><span>Built for better student experiences.</span></div>
            </>
          )}
        </div>
      </main>

      {modalOpen && <StudentModal student={editing} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={saveStudent} saving={saving}/>}
      {confirmDelete && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setConfirmDelete(null)}><section className="confirm-card"><div className="confirm-icon"><Trash2 size={21}/></div><h2>Delete this student?</h2><p><strong>{confirmDelete.full_name}</strong> will be permanently removed from your student directory.</p><div className="modal-actions"><button className="btn btn-quiet" onClick={() => setConfirmDelete(null)}>Keep student</button><button className="btn btn-danger" onClick={deleteStudent}>Delete record</button></div></section></div>}
      <Toast toast={toast} onClose={() => setToast(null)}/>
    </div>
  );
}

function EmptyState({ title, detail }) {
  return <div className="empty-state"><div className="empty-icon"><Users size={21}/></div><strong>{title}</strong><p>{detail}</p></div>;
}

export default App;