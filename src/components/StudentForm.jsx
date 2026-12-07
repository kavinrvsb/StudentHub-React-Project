import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { courses } from '../data';

const blank = {name:'',email:'',phone:'',course:'',year:'',gender:'',status:'Active'};
export default function StudentForm({open,onClose,onSave,student,students}) {
 const [form,setForm]=useState(blank), [error,setError]=useState('');
 useEffect(()=>{setForm(student?{...student}:blank);setError('');},[student,open]);
 if(!open)return null;
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 function submit(e){
  e.preventDefault(); setError('');
  if(!form.name.trim()||!form.email.trim()||!form.phone.trim()||!form.course||!form.year||!form.gender){setError('Please complete all required fields.');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){setError('Enter a valid email address.');return;}
  if(!/^[6-9]\d{9}$/.test(form.phone)){setError('Enter a valid 10-digit Indian mobile number.');return;}
  if(students.some(s=>s.email.toLowerCase()===form.email.toLowerCase()&&s.id!==student?.id)){setError('This email is already registered.');return;}
  onSave(form);
 }
 return <div className="overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="modal">
  <div className="modal-head"><div><p className="eyebrow">STUDENT RECORD</p><h2>{student?'Edit student':'Register a student'}</h2><p className="muted">Enter the student's details below.</p></div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div>
  <form onSubmit={submit}><div className="form-grid">
   <label>Full name *<input name="name" value={form.name} onChange={change} placeholder="e.g. Kavin Raj" /></label>
   <label>Email address *<input name="email" value={form.email} onChange={change} placeholder="student@example.com" /></label>
   <label>Mobile number *<input name="phone" value={form.phone} onChange={change} placeholder="10-digit mobile number" maxLength="10" /></label>
   <label>Course *<select name="course" value={form.course} onChange={change}><option value="">Select course</option>{courses.map(c=><option key={c}>{c}</option>)}</select></label>
   <label>Academic year *<select name="year" value={form.year} onChange={change}><option value="">Select year</option>{['1st Year','2nd Year','3rd Year','4th Year'].map(y=><option key={y}>{y}</option>)}</select></label>
   <label>Gender *<select name="gender" value={form.gender} onChange={change}><option value="">Select gender</option>{['Male','Female','Other'].map(g=><option key={g}>{g}</option>)}</select></label>
   <label>Status<select name="status" value={form.status} onChange={change}><option>Active</option><option>Inactive</option></select></label>
  </div>{error&&<p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="btn btn-light" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit">{student?'Save changes':'Register student'}</button></div></form>
 </section></div>;
}
