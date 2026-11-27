import { useState } from 'react';
import {
  addProspect,
  COMPANY_SIZE_OPTIONS,
  FUNCTION_OPTIONS,
  INDUSTRY_OPTIONS,
  SENIORITY_OPTIONS,
} from '../../services/prospectService';

const INITIAL_FORM = {
  jobTitle: '',
  seniority: '',
  department: '',
  industry: '',
  companySize: '',
};

const DROPDOWN_FIELDS = [
  {
    name: 'seniority',
    label: 'Seniority',
    placeholder: 'Select seniority...',
    options: SENIORITY_OPTIONS,
  },
  {
    name: 'department',
    label: 'Function / Department',
    placeholder: 'Select department...',
    options: FUNCTION_OPTIONS,
  },
  {
    name: 'industry',
    label: 'Industry',
    placeholder: 'Select industry...',
    options: INDUSTRY_OPTIONS,
  },
  {
    name: 'companySize',
    label: 'Company Size',
    placeholder: 'Select company size...',
    options: COMPANY_SIZE_OPTIONS,
  },
];

const OPTION_STYLE = {
  backgroundColor: '#16161a',
  color: '#f9fafb',
};

function LogProspectForm({ uid }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (successMessage) setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = form.jobTitle.trim();
    const hasMissingDropdown = DROPDOWN_FIELDS.some(({ name }) => !form[name]);

    if (!trimmedTitle || hasMissingDropdown) {
      setError('Please complete all prospect fields before submitting.');
      return;
    }

    setError('');
    setSuccessMessage('');
    setSubmitting(true);

    try {
      await addProspect(uid, { ...form, jobTitle: trimmedTitle });
      setForm(INITIAL_FORM);
      setSuccessMessage('Prospect saved.');
    } catch (err) {
      setError(err?.message || 'Could not save prospect. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '2rem', alignSelf: 'start' }}>
      <h2 className="text-gradient" style={{ marginBottom: '0.35rem' }}>
        Log Prospect
      </h2>
      <p style={{ color: 'var(--color-text-dim)', marginTop: 0, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Record a prospect&apos;s role and company profile to track outreach outcomes.
      </p>

      {error && (
        <div
          role="alert"
          style={{
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            color: '#fca5a5',
            borderRadius: '10px',
            padding: '0.75rem 1rem',
            fontSize: '0.88rem',
            marginBottom: '1rem',
          }}
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          style={{
            background: 'rgba(6, 182, 212, 0.14)',
            border: '1px solid rgba(6, 182, 212, 0.45)',
            color: '#67e8f9',
            borderRadius: '10px',
            padding: '0.75rem 1rem',
            fontSize: '0.88rem',
            marginBottom: '1rem',
          }}
        >
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div>
          <label
            htmlFor="prospect-job-title"
            style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.88rem' }}
          >
            Job Title
          </label>
          <input
            id="prospect-job-title"
            type="text"
            className="input-field"
            value={form.jobTitle}
            onChange={(e) => handleFieldChange('jobTitle', e.target.value)}
            placeholder="e.g. VP of Revenue Operations"
            required
          />
        </div>

        {DROPDOWN_FIELDS.map(({ name, label, placeholder, options }) => (
          <div key={name}>
            <label
              htmlFor={`prospect-${name}`}
              style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.88rem' }}
            >
              {label}
            </label>
            <select
              id={`prospect-${name}`}
              className="input-field"
              value={form[name]}
              onChange={(e) => handleFieldChange(name, e.target.value)}
              required
            >
              <option value="" disabled style={OPTION_STYLE}>
                {placeholder}
              </option>
              {options.map((option) => (
                <option key={option} value={option} style={OPTION_STYLE}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}

        <button
          type="submit"
          className="glow-button"
          disabled={submitting}
          style={{
            marginTop: '0.5rem',
            opacity: submitting ? 0.7 : 1,
            cursor: submitting ? 'not-allowed' : 'pointer',
          }}
        >
          {submitting ? 'Saving Prospect...' : 'Save Prospect'}
        </button>
      </form>
    </div>
  );
}

export default LogProspectForm;

