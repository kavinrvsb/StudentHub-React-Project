import { useMemo, useState } from 'react';
import { LayoutDashboard, Users, GraduationCap, Settings, Bell, Plus, Search, TrendingUp, UserCheck, UserRoundPlus, BookOpen, Menu, X, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { starterStudents } from './data';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

const STORAGE='studenthub_students_v1';
function readStudents(){try{const v=JSON.parse(localStorage.getItem(STORAGE));return Array.isArray(v)?v:starterStudents;}catch{return starterStudents;}}
export default function App(){
 const [students,setStudents]=useState(readStudents),[search,setSearch]=useState(''),[filter,setFilter]=useState('All'),[open,setOpen]=useState(false),[editing,setEditing]=useState(null),[page,setPage]=useState('Overview'),[mobileNav,setMobileNav]=useState(false);
 function persist(next){setStudents(next);localStorage.setItem(STORAGE,JSON.stringify(next));}
 const active=students.filter(s=>s.status==='Active').length;
 const visible=useMemo(()=>students.filter(s=>{const q=search.toLowerCase();return (!q||[s.name,s.email,s.course,s.id].some(v=>v.toLowerCase().includes(q)))&&(filter==='All'||s.course===filter);}),[students,search,filter]);
 function save(data){if(editing){persist(students.map(s=>s.id===editing.id?{...s,...data}:s));}else{const id='STU-'+(Date.now().toString().slice(-6));persist([{...data,id,joined:new Date().toISOString().slice(0,10)},...students]);}setOpen(false);setEditing(null);}
 function edit(s){setEditing(s);setOpen(true);}
 function remove(s){if(window.confirm(`Delete ${s.name}'s record? This cannot be undone.`))persist(students.filter(x=>x.id!==s.id));}
 function exportCsv(){const cols=['id','name','email','phone','course','year','gender','status','joined'];const csv=[cols.join(','),...students.map(s=>cols.map(k=>`"${String(s[k]??'').replaceAll('"','""')}"`).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='studenthub-students.csv';a.click();URL.revokeObjectURL(a.href);}
 const nav=[['Overview',LayoutDashboard],['Students',Users],['Courses',BookOpen],['Settings',Settings]];
 return <div className="app-shell">
  <aside className={'sidebar '+(mobileNav?'show':'')}><div className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>student<span className="brand-blue">hub</span><small>MANAGEMENT PORTAL</small></span><button className="mobile-close" onClick={()=>setMobileNav(false)}><X/></button></div>
   <p className="nav-label">WORKSPACE</p>{nav.map(([name,Icon])=><button key={name} className={'nav-link '+(page===name?'selected':'')} onClick={()=>{setPage(name);setMobileNav(false);}}><Icon size={18}/>{name}{name==='Students'&&<span className="nav-count">{students.length}</span>}</button>)}
   <div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✦</div><b>Need a hand?</b><p>Keep your student records organised and up to date.</p></div><div className="profile"><span className="profile-avatar">AD</span><span><b>Admin User</b><small>Administrator</small></span><MoreHorizontal size={19}/></div></div>
  </aside>
  <main className="main"><header className="topbar"><button className="mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div><div className="top-actions"><button className="icon-btn notification"><Bell size={19}/><i/></button><span className="top-avatar">AD</span></div></header>
  <div className="content"><div className="welcome-row"><div><p className="eyebrow">TUESDAY, DECEMBER 8, 2026</p><h1>{page==='Overview'?'Good morning, Admin 👋':page}</h1><p className="muted">{page==='Overview'?'Here’s what’s happening with your student community today.':`Manage your ${page.toLowerCase()} workspace.`}</p></div><button className="btn btn-primary" onClick={()=>{setEditing(null);setOpen(true);}}><Plus size={17}/> Add student</button></div>
  {page==='Overview'||page==='Students'?<>
   <div className="stats-grid">
    <Stat icon={Users} label="Total students" value={students.length} note="Registered records" tone="blue"/>
    <Stat icon={UserCheck} label="Active students" value={active} note={`${students.length?Math.round(active/students.length*100):0}% of all students`} tone="green"/>
    <Stat icon={UserRoundPlus} label="New registrations" value={students.filter(s=>s.joined?.startsWith('2026-12')).length} note="This month" tone="purple"/>
    <Stat icon={BookOpen} label="Courses offered" value={new Set(students.map(s=>s.course)).size} note="Across student records" tone="orange"/>
   </div>
   <StudentTable students={visible} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} onEdit={edit} onDelete={remove} onExport={exportCsv}/>
   <div className="bottom-note"><span><TrendingUp size={16}/> Your student directory is up to date.</span><span>StudentHub <b>•</b> v1.0</span></div>
  </>:page==='Courses'?<section className="panel course-panel"><h2>Available courses</h2><p className="muted">Courses represented in the student directory.</p><div className="course-grid">{['Computer Science','Information Technology','Electronics','Mechanical','Civil','Artificial Intelligence'].map((c,i)=><div className="course-card" key={c}><span className="course-icon"><BookOpen/></span><b>{c}</b><small>{students.filter(s=>s.course===c).length} enrolled</small></div>)}</div></section>:<section className="panel settings-panel"><h2>Workspace settings</h2><p className="muted">Basic information about this demo application.</p><div className="setting-row"><span><b>Data storage</b><small>Records are saved in this browser using LocalStorage.</small></span><span className="setting-tag">Local</span></div><div className="setting-row"><span><b>Application version</b><small>StudentHub dashboard</small></span><span>1.0.0</span></div><div className="setting-row"><span><b>Export data</b><small>Download all student records as a CSV file.</small></span><button className="btn btn-outline" onClick={exportCsv}>Export CSV</button></div></section>}
  </div></main>
  <StudentForm open={open} onClose={()=>{setOpen(false);setEditing(null);}} onSave={save} student={editing} students={students}/>
 </div>;
}
function Stat({icon:Icon,label,value,note,tone}){return <section className="stat-card"><div className="stat-top"><span>{label}</span><i className={'stat-icon '+tone}><Icon size={19}/></i></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></section>}
