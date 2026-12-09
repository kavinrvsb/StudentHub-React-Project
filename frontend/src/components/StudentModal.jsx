import { useEffect, useState } from 'react';
import { X, UserRound, Mail, Phone, BookOpen, GraduationCap, MapPin } from 'lucide-react';

const empty = {
  full_name: '', email: '', phone: '', course: 'B.Tech IT',
  year_of_study: '3', department: 'Information Technology', address: ''
};

export default function StudentModal({ student, onClose, onSave, saving }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(student ? {
      full_name: student.full_name || '',
      email: student.email || '',
      phone: student.phone || '',
      course: student.course || 'B.Tech IT',
      year_of_study: String(student.year_of_study || 1),
      department: student.department || 'Information Technology',
      address: student.address || ''
    } : empty);
    setErrors({});
  }, [student]);

  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const submit = async event => {
    event.preventDefault();
    const next = {};
    if (!form.full_name.trim()) next.full_name = 'Enter the student name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!/^[0-9+\-\s()]{7,20}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number';
    if (!form.course.trim()) next.course = 'Select a course';
    if (!form.department.trim()) next.department = 'Select a department';
    if (!form.year_of_study || Number(form.year_of_study) < 1 || Number(form.year_of_study) > 6) next.year_of_study = 'Choose a valid year';
    setErrors(next);
    if (Object.keys(next).length) return;
    await onSave({ ...form, year_of_study: Number(form.year_of_study), address: form.address.trim() || null });
  };

  const Field = ({ label, name, icon: Icon, children, error }) => (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className={`field-control ${error ? 'has-error' : ''}`}>
        {Icon && <Icon size={16} />}
        {children}
      </span>
      {error && <span className="field-error">{error}</span>}
    </label>
  );

  return (
    <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <div>
            <span className="eyebrow">{student ? 'UPDATE RECORD' : 'NEW ENROLLMENT'}</span>
            <h2 id="modal-title">{student ? 'Edit student' : 'Add a student'}</h2>
            <p>Enter the student details below. Fields marked are required.</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close dialog"><X size={19}/></button>
        </div>
        <form onSubmit={submit} className="student-form">
          <div className="form-grid">
            <Field label="Full name" name="full_name" icon={UserRound} error={errors.full_name}>
              <input autoFocus value={form.full_name} onChange={e => update('full_name', e.target.value)} placeholder="e.g. Ananya Sharma" />
            </Field>
            <Field label="Email address" name="email" icon={Mail} error={errors.email}>
              <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="name@example.com" />
            </Field>
            <Field label="Phone number" name="phone" icon={Phone} error={errors.phone}>
              <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" />
            </Field>
            <Field label="Course" name="course" icon={BookOpen} error={errors.course}>
              <select value={form.course} onChange={e => update('course', e.target.value)}>
                {['B.Tech IT', 'B.E CSE', 'B.E ECE', 'B.E EEE', 'B.E Mechanical', 'B.E Civil', 'B.Sc Computer Science', 'MCA', 'MBA'].map(item => <option key={item}>{item}</option>)}
              </select>
            </Field>
            <Field label="Department" name="department" icon={GraduationCap} error={errors.department}>
              <select value={form.department} onChange={e => update('department', e.target.value)}>
                {['Information Technology', 'Computer Science', 'Electronics', 'Electrical', 'Mechanical', 'Civil', 'Computer Applications', 'Management'].map(item => <option key={item}>{item}</option>)}
              </select>
            </Field>
            <Field label="Year of study" name="year_of_study" icon={GraduationCap} error={errors.year_of_study}>
              <select value={form.year_of_study} onChange={e => update('year_of_study', e.target.value)}>
                {[1,2,3,4,5,6].map(year => <option value={year} key={year}>Year {year}</option>)}
              </select>
            </Field>
            <div className="span-two">
              <Field label="Address (optional)" name="address" icon={MapPin}>
                <input value={form.address} onChange={e => update('address', e.target.value)} placeholder="City, state" />
              </Field>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : student ? 'Save changes' : 'Create student'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}