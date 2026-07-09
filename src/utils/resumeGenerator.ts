import { employees } from '../constants/employeeData';

const emp = employees;

const fmt = (ds: string) =>
  new Date(ds).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });

const fmtFull = (ds: string) =>
  new Date(ds).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

const tenure = (start: string, end?: string | null): string => {
  const s = new Date(start);
  const e = end ? new Date(end) : new Date();
  const months =
    (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth());
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y > 0 && m > 0) return `${y}y ${m}m`;
  if (y > 0) return `${y}yr`;
  return `${m}mo`;
};

const statusLabel = (s: string) =>
  ({ active: 'Active', resigned: 'Resigned', terminated: 'Terminated', completed: 'Completed', contract_completed: 'Completed', absconded: 'Absconded' }[s] ?? s);

const badgeCls = (s: string) =>
  ({ active: 'bdg-active', resigned: 'bdg-resigned', terminated: 'bdg-terminated', completed: 'bdg-completed', contract_completed: 'bdg-completed', absconded: 'bdg-absconded' }[s] ?? 'bdg-active');

const yearOf = (ds: string): string => {
  const d = new Date(ds);
  if (!isNaN(d.getTime())) return String(d.getFullYear());
  return ds.slice(-4);
};

function buildHTML(): string {
  const { organizations, achievements, education, skills } = emp;

  const currentOrg = organizations.find(org => org.status === "active" || org.workStatus === "active") || {
    role: "N/A",
    companyName: "N/A",
    department: "N/A",
    manager: "N/A",
    joinDate: new Date().toISOString(),
    status: "inactive"
  };

  const previousOrgs = organizations.filter(org => org.status !== "active" && org.workStatus !== "active");

  const skillChips = skills
    .map(s => `<span class="skill">${s}</span>`)
    .join('');

  const workHistory = previousOrgs
    .map(
      (org: any, i: number) => `
      <div class="tl-item">
        <div class="tl-spine">
          <div class="tl-dot"></div>
          ${i < previousOrgs.length - 1 ? '<div class="tl-line"></div>' : ''}
        </div>
        <div class="tl-body">
          <div class="tl-header">
            <span class="tl-role">${org.role}</span>
            <span class="bdg ${badgeCls(org.status)}">${statusLabel(org.status)}</span>
          </div>
          <div class="tl-company">${org.companyName}</div>
          <div class="tl-meta">
            ${fmt(org.joinDate)} – ${org.exitDate ? fmt(org.exitDate) : 'Present'}
            &nbsp;·&nbsp; ${tenure(org.joinDate, org.exitDate)}
          </div>
          ${org.reasonForLeaving ? `<div class="tl-reason">Exit reason: ${org.reasonForLeaving}</div>` : ''}
        </div>
      </div>`
    )
    .join('');

  const educationBlock = education
    .map(
      edu => `
      <div class="edu-card">
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-inst">${edu.institution}</div>
        <div class="edu-meta">
          ${yearOf(edu.startYear)} – ${yearOf(edu.endYear)}
          &nbsp;·&nbsp;
          <span class="edu-cgpa">CGPA ${edu.cgpa}</span>
        </div>
      </div>`
    )
    .join('');

  const achievementsBlock = achievements
    .map(
      a => `
      <div class="ach-card">
        <div class="ach-top">
          <span class="ach-title">&#127942; ${a.title}</span>
          <span class="ach-cat">${a.category}</span>
        </div>
        <div class="ach-org">${a.company} &nbsp;·&nbsp; ${fmt(a.date)}</div>
        <div class="ach-desc">${a.description}</div>
      </div>`
    )
    .join('');

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${emp.fullName} — Resume / Biodata</title>
  <style>
    @page { size: A4 portrait; margin: 10mm 14mm; }
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
      color: #1f2937;
      background: #fff;
      font-size: 11px;
      line-height: 1.55;
    }

    /* ── HEADER ─────────────────────────────────────────────── */
    .header {
      background: linear-gradient(135deg, #0d9488 0%, #0891b2 100%);
      color: #fff;
      padding: 22px 28px 18px;
    }
    .header-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .name { font-size: 23px; font-weight: 800; letter-spacing: -0.3px; }
    .designation { font-size: 12.5px; margin-top: 3px; opacity: 0.92; font-weight: 500; }
    .company-name { font-size: 11px; margin-top: 2px; opacity: 0.72; }
    .emp-id-badge {
      font-size: 10px; font-weight: 700; opacity: 0.85;
      background: rgba(255,255,255,0.2); border-radius: 12px;
      padding: 2px 9px; display: inline-block; margin-bottom: 4px;
    }
    .personal-mini { font-size: 10px; opacity: 0.78; line-height: 1.7; text-align: right; }
    .contact-bar { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 11px; font-size: 10.5px; opacity: 0.9; }
    .contact-bar span { display: flex; align-items: center; gap: 3px; }

    /* ── BODY ───────────────────────────────────────────────── */
    .body { padding: 16px 28px 12px; }

    /* ── SECTION ────────────────────────────────────────────── */
    .section { margin-bottom: 15px; }
    .sec-title {
      font-size: 9.5px; font-weight: 800; color: #0d9488;
      text-transform: uppercase; letter-spacing: 1.5px;
      border-bottom: 1.5px solid #0d9488; padding-bottom: 4px; margin-bottom: 10px;
    }

    /* ── SKILLS ─────────────────────────────────────────────── */
    .skill-wrap { display: flex; flex-wrap: wrap; gap: 5px; }
    .skill {
      padding: 2.5px 9px; background: #e6f4f1; color: #0f766e;
      border-radius: 4px; font-size: 10px; font-weight: 600;
      border: 1px solid #99d6ce;
    }

    /* ── INFO GRID ──────────────────────────────────────────── */
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 20px; }
    .info-item .lbl { font-size: 9px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; }
    .info-item .val { font-size: 11px; font-weight: 500; color: #111827; }

    /* ── TIMELINE ───────────────────────────────────────────── */
    .tl-item { display: flex; gap: 10px; padding-bottom: 10px; }
    .tl-item:last-child { padding-bottom: 0; }
    .tl-spine { display: flex; flex-direction: column; align-items: center; }
    .tl-dot { width: 8px; height: 8px; border-radius: 50%; background: #0d9488; flex-shrink: 0; margin-top: 3px; }
    .tl-line { flex: 1; width: 1px; background: #99d6ce; margin-top: 3px; min-height: 10px; }
    .tl-body { flex: 1; min-width: 0; }
    .tl-header { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .tl-role { font-size: 11.5px; font-weight: 700; color: #111827; }
    .tl-company { font-size: 10.5px; color: #4b5563; margin-top: 1px; }
    .tl-meta { font-size: 10px; color: #9ca3af; margin-top: 2px; }
    .tl-reason {
      display: inline-block; margin-top: 4px; font-size: 9.5px;
      color: #92400e; background: #fffbeb; border: 1px solid #fde68a;
      padding: 2px 7px; border-radius: 4px;
    }

    /* ── STATUS BADGES ──────────────────────────────────────── */
    .bdg { font-size: 9px; font-weight: 700; padding: 1.5px 6px; border-radius: 10px; display: inline-block; }
    .bdg-active    { background: #ecfdf5; color: #059669; }
    .bdg-resigned  { background: #eff6ff; color: #2563eb; }
    .bdg-terminated{ background: #fef2f2; color: #dc2626; }
    .bdg-completed { background: #f5f3ff; color: #7c3aed; }
    .bdg-absconded { background: #fff7ed; color: #d97706; }

    /* ── EDUCATION ──────────────────────────────────────────── */
    .edu-card { padding: 8px 12px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; margin-bottom: 7px; }
    .edu-card:last-child { margin-bottom: 0; }
    .edu-degree { font-size: 11.5px; font-weight: 700; color: #111827; }
    .edu-inst { font-size: 10.5px; color: #4b5563; margin-top: 1px; }
    .edu-meta { font-size: 10px; color: #9ca3af; margin-top: 3px; }
    .edu-cgpa { font-weight: 700; color: #0d9488; }

    /* ── ACHIEVEMENTS ───────────────────────────────────────── */
    .ach-card { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 6px; margin-bottom: 7px; }
    .ach-card:last-child { margin-bottom: 0; }
    .ach-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    .ach-title { font-size: 11px; font-weight: 700; color: #111827; }
    .ach-cat { font-size: 9px; font-weight: 600; padding: 1.5px 7px; border-radius: 10px; background: #fef3c7; color: #92400e; white-space: nowrap; }
    .ach-org { font-size: 10px; color: #6b7280; margin-top: 2px; }
    .ach-desc { font-size: 10.5px; color: #4b5563; margin-top: 4px; line-height: 1.4; }

    /* ── FOOTER ─────────────────────────────────────────────── */
    .footer {
      margin-top: 18px; padding-top: 9px;
      border-top: 1px solid #e5e7eb;
      text-align: center; font-size: 9px; color: #9ca3af;
    }

    @media print {
      body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header">
    <div class="header-row">
      <div>
        <div class="name">${emp.fullName}</div>
        <div class="designation">${currentOrg.role}</div>
        <div class="company-name">${currentOrg.companyName}</div>
      </div>
      <div style="text-align:right;">
        <div class="emp-id-badge">${emp.employeeId}</div>
        <div class="personal-mini">
          ${emp.gender} &nbsp;·&nbsp; ${emp.maritalStatus}<br>
          DOB: ${fmtFull(emp.dob)}<br>
          Blood: ${emp.bloodGroup}
        </div>
      </div>
    </div>
    <div class="contact-bar">
      <span>&#9993; ${emp.email}</span>
      <span>&#128222; ${emp.phone}</span>
      <span>&#128205; ${emp.address.current.city}, ${emp.address.current.state}, ${emp.address.current.country}</span>
      <span>&#128172; ${emp.languagesKnown.join(' · ')}</span>
    </div>
  </div>

  <div class="body">

    <!-- SKILLS -->
    <div class="section">
      <div class="sec-title">Technical Skills</div>
      <div class="skill-wrap">${skillChips}</div>
    </div>

    <!-- CURRENT EMPLOYMENT -->
    <div class="section">
      <div class="sec-title">Current Employment</div>
      <div class="info-grid">
        <div class="info-item"><div class="lbl">Designation</div><div class="val">${currentOrg.role}</div></div>
        <div class="info-item"><div class="lbl">Company</div><div class="val">${currentOrg.companyName}</div></div>
        <div class="info-item"><div class="lbl">Department</div><div class="val">${currentOrg.department}</div></div>
        <div class="info-item"><div class="lbl">Manager</div><div class="val">${currentOrg.manager}</div></div>
        <div class="info-item"><div class="lbl">Joining Date</div><div class="val">${fmtFull(currentOrg.joinDate)}</div></div>
        <div class="info-item"><div class="lbl">Employment Type</div><div class="val">${emp.employmentType}</div></div>
        <div class="info-item"><div class="lbl">Work Mode</div><div class="val">${emp.workMode}</div></div>
        <div class="info-item"><div class="lbl">Notice Period</div><div class="val">${emp.noticePeriod}</div></div>
      </div>
    </div>

    <!-- WORK HISTORY -->
    <div class="section">
      <div class="sec-title">Work History</div>
      <div>${workHistory}</div>
    </div>

    <!-- EDUCATION -->
    <div class="section">
      <div class="sec-title">Education</div>
      ${educationBlock}
    </div>

    <!-- ACHIEVEMENTS -->
    <div class="section">
      <div class="sec-title">Achievements</div>
      ${achievementsBlock}
    </div>

    <div class="footer">
      Generated on ${today} &nbsp;·&nbsp; ${emp.fullName} &nbsp;·&nbsp; ${emp.email}
    </div>

  </div>
</body>
</html>`;
}

export function openResumePDF(): void {
  const html = buildHTML();
  const win = window.open('', '_blank', 'width=960,height=1100,scrollbars=yes');
  if (!win) {
    alert('Please allow pop-ups for this site to download your resume as PDF.');
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => {
    win.print();
  }, 600);
}
