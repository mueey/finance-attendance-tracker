import {getState,update} from '../core/store.js';
import {getFinance,getAttendanceStats,billBalance,sessionsToTarget} from '../core/finance.js';
import {html,money,chip,friendlyDate,today} from '../core/utils.js';
import {captureClick,changeRoute,toast} from '../core/ui.js';
import {entriesOnDate} from '../core/schedule.js';
import {markAttendance} from './calendar.js';
import {openAttendanceEditor} from './attendance.js';
import {countEventSlots} from '../core/event-slots.js';
import {getSemesterFinance} from '../core/semesters.js';
import {getSemesterAttendance} from '../core/semester-attendance.js';
import {attendanceRing} from '../core/progress-ring.js';
import {semesterOptions,openSemesterEditor,deleteSemester} from './semesters.js';
import {getProductivitySummary,formatStudyTime} from '../core/productivity.js';
import {getAcademicRewards} from '../core/achievements.js';
// Keep the expanded state if changing a record causes the dashboard to rerender.
let subjectListExpanded = false;
export function render(){const s=getState(),f=getFinance(s),stats=getAttendanceStats(s,{type:'class'});const needed=sessionsToTarget(stats.present,stats.absent,s.settings.minimumAttendance);const recent=[...s.attendance].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);const courses=new Map(s.courses.map(c=>[c.id,c.name]));const currentSemester=s.settings.selectedSemesterId||'all';const term=s.semesters.some(x=>x.id===currentSemester)?currentSemester:'all';const semesterSummary=getSemesterFinance(s,term);const semesterAttendance=getSemesterAttendance(s,term);const termDetails=s.semesters.find(x=>x.id===term);const todaysClasses=entriesOnDate(s,today()).filter(e=>e.scheduled);const bills=s.bills.filter(b=>billBalance(b,s)>0).sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999')).slice(0,5);const widgets={attendanceHealth:true,financialSnapshot:true,todaySchedule:true,semesterSummaries:true,recentAttendance:true,outstandingBills:true,academicProductivity:true,...s.settings.dashboardWidgets};const productivity=getProductivitySummary(s);const rewards=getAcademicRewards(s);const profileName=s.settings.studentName||'';const nextTask=productivity.nextTask;
return `<header class="dashboard-header mb-3">
 <div class="dashboard-greeting"><span class="page-kicker">YOUR WORKSPACE</span><h1>${profileName?`Welcome back, ${html(profileName)}`:'Welcome back'}</h1><p class="mini-muted mb-0">${friendlyDate(today())} · Stay on top of your classes</p></div>
 <div class="dashboard-header-actions"><label class="visually-hidden" for="dashboard-semester-select">Current semester</label><select class="form-select dashboard-semester-select" id="dashboard-semester-select">${semesterOptions(s).map(([value,label])=>`<option value="${html(value)}" ${value===term?'selected':''}>${html(label)}</option>`).join('')}</select><a class="dashboard-notification" href="#/notifications" aria-label="Notifications"><span class="bi-icon bi-bell" aria-hidden="true"></span></a></div>
</header>
<nav class="summary-pills-row" role="tablist" aria-label="Dashboard summaries">
 <button type="button" class="summary-pill is-active" role="tab" id="dashboard-tab-semester" aria-selected="true" aria-controls="dashboard-panel-semester" data-dashboard-tab="semester"><span class="summary-pill-icon bi-icon bi-journal-check" aria-hidden="true"></span><span class="summary-pill-copy"><span class="summary-pill-label">Semester</span><strong class="summary-pill-value">${semesterAttendance.rate===null?'—':semesterAttendance.rate+'%'} Att.</strong></span></button>
 <button type="button" class="summary-pill" role="tab" id="dashboard-tab-todo" aria-selected="false" aria-controls="dashboard-panel-todo" data-dashboard-tab="todo"><span class="summary-pill-icon bi-icon bi-clipboard-check" aria-hidden="true"></span><span class="summary-pill-copy"><span class="summary-pill-label">To-Do</span><strong class="summary-pill-value">${productivity.pending} Pending</strong></span></button>
 <button type="button" class="summary-pill" role="tab" id="dashboard-tab-balance" aria-selected="false" aria-controls="dashboard-panel-balance" data-dashboard-tab="balance"><span class="summary-pill-icon bi-icon bi-cash-coin" aria-hidden="true"></span><span class="summary-pill-copy"><span class="summary-pill-label">Balance</span><strong class="summary-pill-value">${money(f.due)}</strong></span></button>
</nav>
<div class="dashboard-tabs-wrap">
 <section class="dashboard-panel is-active" role="tabpanel" id="dashboard-panel-semester" aria-labelledby="dashboard-tab-semester" data-dashboard-panel="semester">
<section class="dashboard-hero card mb-3" aria-label="Today's overview"><div class="dashboard-hero-copy"><span class="dashboard-eyebrow">${todaysClasses.length?'UP NEXT TODAY':'TODAY AT A GLANCE'}</span><h2>${todaysClasses.length?html(todaysClasses.slice().sort((a,b)=>(a.course.time||'99:99').localeCompare(b.course.time||'99:99'))[0].course.name):'No classes scheduled today'}</h2><p>${todaysClasses.length?`${html(todaysClasses.slice().sort((a,b)=>(a.course.time||'99:99').localeCompare(b.course.time||'99:99'))[0].course.time||'Time not set')} · ${todaysClasses.length} scheduled ${todaysClasses.length===1?'class':'classes'} today`:'Enjoy the open time or check your upcoming schedule.'}</p><div class="dashboard-hero-pills"><span class="dashboard-pill"><span class="dashboard-status-dot"></span>${stats.present} present</span><span class="dashboard-pill">${stats.absent} absent</span></div></div><div class="dashboard-hero-progress">${attendanceRing(stats.rate,{label:'Overall academic attendance',target:s.settings.minimumAttendance,size:'overall'})}<span>Attendance</span></div></section>
<nav class="dashboard-quick-actions mb-4" aria-label="Quick actions"><a class="dashboard-action" href="#/scan"><span class="dashboard-action-icon"><span class="bi-icon bi-calendar3" aria-hidden="true"></span></span><span>Scan schedule</span></a><button class="dashboard-action" id="dashboard-add" type="button"><span class="dashboard-action-icon"><span class="bi-icon bi-clipboard-check" aria-hidden="true"></span></span><span>Log attendance</span></button><a class="dashboard-action" href="#/productivity"><span class="dashboard-action-icon"><span class="bi-icon bi-plus-circle" aria-hidden="true"></span></span><span>Add task</span></a><a class="dashboard-action" href="#/calendar"><span class="dashboard-action-icon"><span class="bi-icon bi-calendar3" aria-hidden="true"></span></span><span>Calendar</span></a></nav>

<section class="row g-3 mb-4" aria-label="Financial snapshot and overall attendance health" ${!widgets.financialSnapshot&&!widgets.attendanceHealth?'hidden':''}>
 <div class="col-12" hidden><div class="card quick-card h-100"><div class="card-body d-flex flex-column"><div class="page-kicker" style="color:#90e2d1">FINANCIAL SNAPSHOT</div><h2 class="fs-3 fw-bold mt-3">${money(f.charged)}</h2><p class="text-white-50">Total recorded charges · all time</p><div class="mt-3 small d-flex justify-content-between gap-2"><span>Event slot fines + adjustments</span><strong>${money(f.fineTotal)}</strong></div><hr style="opacity:.15"><div class="small d-flex justify-content-between gap-2"><span>Other bills</span><strong>${money(f.billsTotal)}</strong></div><div class="mt-auto pt-4"><button class="btn btn-light w-100" id="dashboard-payment-legacy">Record a payment</button></div></div></div></div>
 <div class="col-12" ${widgets.attendanceHealth?'':'hidden'}><div class="card h-100 attendance-health-card"><div class="card-header d-flex flex-wrap justify-content-between gap-2"><span>Attendance health · academic classes</span><span class="text-secondary small">Academic attendance target: ${html(s.settings.minimumAttendance)}%</span></div><div class="card-body">
  <div class="attendance-health-layout">
   <div class="d-flex flex-column align-items-center gap-2">
    ${attendanceRing(stats.rate,{label:'Academic class attendance',target:s.settings.minimumAttendance,size:'overall'})}
    <span class="chip ${stats.rate===null?'chip-holiday':stats.rate<s.settings.minimumAttendance?'chip-absent':'chip-present'}">${stats.rate===null?'Not started':stats.rate<s.settings.minimumAttendance?'Below target':'On track'}</span>
    <div class="mini-muted text-center">Minimum target: <strong>${html(s.settings.minimumAttendance)}%</strong></div>
   </div>
   <div class="attendance-health-details">
    <h3 class="h6 fw-bold mb-1">Academic class attendance only</h3>
    <p class="mini-muted mb-3">${stats.present} present · ${stats.absent} absent · Events and Excused are excluded</p>
    ${needed>0?`<div class="insight mb-3">${Number.isFinite(needed)?`Attend your next <strong>${needed}</strong> session${needed===1?'':'s'} to reach the ${s.settings.minimumAttendance}% minimum (assuming no new absences).`:'A 100% target cannot be restored after an absence.'}</div>`:''}
    <div class="row g-3">${stats.byCourse.filter(c=>!c.archived).slice(0,4).map(c=>`<div class="col-sm-6"><div class="d-flex justify-content-between small gap-2 mb-1"><strong>${html(c.name)}</strong><span>${c.rate===null?'—':c.rate+'%'}</span></div><div class="progress"><div class="progress-bar" style="width:${c.rate??0}%"></div></div></div>`).join('')||'<div class="text-secondary">Add an academic class to see attendance health here.</div>'}</div>
   </div>
  </div>
 </div></div></div>
</section>
<section class="card mb-3" aria-label="Today's scheduled classes and events" ${widgets.todaySchedule?'':'hidden'}><div class="card-header d-flex justify-content-between align-items-center"><span>Today's schedule</span><a href="#/calendar" class="link-button small">Calendar</a></div><div class="card-body pt-2">${todaysClasses.length?`<div class="dashboard-today-list">${todaysClasses.map(({course,record})=>`<div class="dashboard-today d-flex flex-wrap justify-content-between align-items-center gap-2"><div><strong>${html(course.name)}</strong><div class="mini-muted">${html(course.time||'Time not set')} · ${record?chip(record.status):'<span class="chip chip-pending">Pending</span>'}${course.roomNumber||course.professorName?`<div class="schedule-meta">${html([course.roomNumber?`Room ${course.roomNumber}`:'',course.professorName?`Prof. ${course.professorName}`:''].filter(Boolean).join(' · '))}</div>`:''}</div></div>${course.type==='event'?`<button class="btn btn-sm btn-outline-primary" data-today-event="${html(course.id)}">Set AM/PM slots</button>`:`<div class="attendance-quick-actions"><button class="btn btn-sm btn-outline-success" data-today-mark="present" data-course="${html(course.id)}">Present</button><button class="btn btn-sm btn-outline-danger" data-today-mark="absent" data-course="${html(course.id)}">Absent</button><button class="btn btn-sm btn-outline-warning" data-today-mark="excused" data-course="${html(course.id)}">Excused</button></div>`}</div>`).join('')}</div>`:'<div class="dashboard-empty-line"><span class="bi-icon bi-calendar3" aria-hidden="true"></span>No classes scheduled today</div>'}</div></section>
<section class="card productivity-dashboard-card mb-3" ${widgets.academicProductivity?'':'hidden'}><div class="card-body"><div class="d-flex flex-wrap align-items-center justify-content-between gap-2"><div><div class="page-kicker mb-1">ACADEMIC PRODUCTIVITY</div><h2 class="section-title mb-1">Your study progress</h2><p class="mini-muted mb-0">${productivity.pending} pending · ${productivity.completed} completed · ${formatStudyTime(productivity.studyMinutesThisWeek)} studied this week</p></div><a href="#/productivity" class="btn btn-outline-primary btn-sm">Open productivity</a></div>${nextTask?`<div class="productivity-next-task mt-3"><span class="mini-muted">Next deadline</span><strong>${html(nextTask.title)}</strong><span class="mini-muted">${friendlyDate(nextTask.dueDate)}</span></div>`:'<div class="dashboard-empty-line mt-3">No upcoming deadlines</div>'}</div></section>
<section class="card semester-hub mb-4" aria-label="Semester summaries" ${widgets.semesterSummaries?'':'hidden'}>
 <div class="card-body">
  <div class="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-3">
   <div><div class="page-kicker mb-1">SEMESTER SUMMARIES</div><h2 class="section-title mb-1">Your semester overview</h2><p class="mini-muted mb-0">Choose a semester. Tap either card to view the complete details.</p></div>
   <div class="semester-controls d-flex flex-wrap gap-2"><button type="button" class="btn btn-outline-primary btn-sm" id="semester-add">+ Add semester</button><button type="button" class="btn btn-light btn-sm" id="semester-edit" ${term==='all'?'disabled':''}>Edit</button><button type="button" class="btn btn-outline-danger btn-sm" id="semester-delete" ${term==='all'?'disabled':''}>Delete</button></div>
  </div>
  <div class="row g-3">
   <div class="col-md-6"><button type="button" class="semester-summary-launch" data-summary-open="financial" aria-haspopup="dialog" aria-controls="summary-modal">
    <span class="semester-launch-heading"><span class="bi-icon bi-cash-coin" aria-hidden="true"></span><strong>Semester Financial Summary</strong></span>
    <span class="semester-launch-primary"><span><span class="mini-muted">Total paid</span><strong>${money(semesterSummary.paid)}</strong></span><span><span class="mini-muted">Remaining</span><strong class="text-due">${money(semesterSummary.due)}</strong></span></span>
    <span class="semester-launch-action">View financial details <span class="bi-icon bi-chevron-down" aria-hidden="true"></span></span>
   </button></div>
   <div class="col-md-6"><button type="button" class="semester-summary-launch" data-summary-open="attendance" aria-haspopup="dialog" aria-controls="summary-modal">
    <span class="semester-launch-heading"><span class="bi-icon bi-journal-check" aria-hidden="true"></span><strong>Semester Attendance Summary</strong></span>
    <span class="semester-launch-attendance">${attendanceRing(semesterAttendance.rate,{label:'Semester attendance rate',size:'semester'})}<span class="semester-launch-counts"><span class="mini-muted">${semesterAttendance.present} Present · ${semesterAttendance.absent} Absent</span><span class="mini-muted">${semesterAttendance.excused} Excused · ${semesterAttendance.pendingDates} Pending</span></span></span>
    <span class="semester-launch-action">View attendance details <span class="bi-icon bi-chevron-down" aria-hidden="true"></span></span>
   </button></div>
  </div>
 </div>
</section>
<div class="dashboard-secondary-links mb-3"><a href="#/productivity" class="link-button small">Study progress <span class="bi-icon bi-arrow-up-right" aria-hidden="true"></span></a><button type="button" class="link-button small" data-dashboard-tab="achievements" aria-controls="dashboard-panel-achievements">Achievements <span class="bi-icon bi-arrow-right" aria-hidden="true"></span></button></div>
<div class="row g-3" ${!widgets.recentAttendance?'hidden':''}><div class="col-12" ${widgets.recentAttendance?'':'hidden'}><div class="card h-100"><div class="card-header d-flex justify-content-between"><span>Recent attendance</span><button class="link-button small" id="dashboard-log">View all</button></div><div class="card-body pt-2">${recent.length?`<div class="table-wrap"><table class="table"><tbody>${recent.map(a=>`<tr><td class="mono small">${friendlyDate(a.date)}</td><td>${html(courses.get(a.courseId)||'Unknown')}</td><td>${chip(a.status)}</td><td class="text-end"><button type="button" class="btn btn-sm btn-outline-primary" data-correct-attendance="${html(a.id)}" aria-label="Correct attendance for ${html(courses.get(a.courseId)||'unknown subject')} on ${html(a.date)}">Correct</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="dashboard-empty-line">No attendance records yet</div>'}</div></div></div></div>
 </section>
 <section class="dashboard-panel" role="tabpanel" id="dashboard-panel-todo" aria-labelledby="dashboard-tab-todo" data-dashboard-panel="todo" hidden>
  <div class="card clean-card h-100"><div class="card-header d-flex justify-content-between align-items-center"><div><span class="page-kicker">STAY ORGANIZED</span><h2 class="section-title mb-0">Your To-Do List</h2></div><a href="#/productivity" class="btn btn-primary btn-sm rounded-pill">+ New task</a></div><div class="card-body pt-2">
   ${s.tasks.filter(task=>task.status!=='completed').length?`<div class="dashboard-todo-list">${[...s.tasks].filter(task=>task.status!=='completed').sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999')).slice(0,8).map(task=>`<div class="dashboard-todo-item"><button type="button" class="dashboard-todo-check" data-dashboard-task-toggle="${html(task.id)}" aria-label="Mark ${html(task.title)} complete"><span class="bi-icon bi-check2" aria-hidden="true"></span></button><div class="dashboard-todo-copy"><strong>${html(task.title)}</strong><small>${html(task.type||'Task')} · ${task.dueDate?`Due ${friendlyDate(task.dueDate)}`:'No due date'}</small></div><span class="dashboard-todo-priority priority-${html(task.priority||'medium')}">${html(task.priority||'medium')}</span></div>`).join('')}</div>`:'<div class="dashboard-empty-line"><span class="bi-icon bi-check2-circle" aria-hidden="true"></span>No pending tasks. Add a task when you are ready.</div>'}
   <div class="dashboard-todo-footer"><span class="mini-muted">${productivity.completed} completed · ${productivity.pending} pending</span><a href="#/productivity" class="link-button small">View all tasks</a></div>
  </div></div>
 </section>
 <section class="dashboard-panel" role="tabpanel" id="dashboard-panel-balance" aria-labelledby="dashboard-tab-balance" data-dashboard-panel="balance" hidden>
  <div class="card clean-card" ${widgets.outstandingBills?'':'hidden'}><div class="card-body"><div class="d-flex justify-content-between align-items-start gap-2"><div><span class="page-kicker">FINANCIAL OVERVIEW</span><h2 class="section-title mb-1">Outstanding Balance</h2><p class="mini-muted mb-0">Unpaid bills and fees from your records</p></div><span class="badge-soft-warning">${bills.length+(f.fineDue>0?1:0)} unpaid</span></div><div class="dashboard-balance-total">${money(f.due)}</div><div class="dashboard-bill-list">
   ${f.fineDue>0?`<div class="dashboard-bill-item"><div class="dashboard-bill-copy"><strong>Unpaid fines</strong><small>Event fines and manual adjustments</small></div><strong class="mono">${money(f.fineDue)}</strong></div>`:''}
   ${bills.length?bills.map(b=>`<div class="dashboard-bill-item"><div class="dashboard-bill-copy"><strong>${html(b.title)}</strong><small>${b.dueDate?`Due ${friendlyDate(b.dueDate)}`:'No due date'} ${b.dueDate&&b.dueDate<today()?'· OVERDUE':''}</small></div><strong class="mono">${money(Math.max(0,billBalance(b,s)))}</strong></div>`).join(''):(f.fineDue>0?'':'<div class="dashboard-empty-line"><span class="bi-icon bi-check-circle" aria-hidden="true"></span>No pending bills. You are all caught up.</div>')}
  </div><div class="d-flex flex-wrap gap-2 mt-3"><a href="#/bills" class="btn btn-outline-primary flex-fill">View bills</a><button class="btn btn-primary flex-fill" id="dashboard-payment">Record payment</button></div></div></div>
  <div class="card mt-3" ${widgets.financialSnapshot?'':'hidden'}><div class="card-body"><div class="page-kicker">ALL-TIME CHARGES</div><div class="dashboard-balance-secondary">${money(f.charged)}</div><div class="dashboard-balance-breakdown"><span>Event slot fines + adjustments <strong>${money(f.fineTotal)}</strong></span><span>Other bills <strong>${money(f.billsTotal)}</strong></span></div></div></div>
 </section>
 <section class="dashboard-panel" role="tabpanel" id="dashboard-panel-achievements" aria-labelledby="dashboard-tab-achievements" data-dashboard-panel="achievements" hidden>
<section class="card academic-rewards-card mb-4" ${widgets.academicRewards?'':'hidden'} aria-label="Academic progress and XP"><div class="card-body"><div class="d-flex flex-wrap align-items-start justify-content-between gap-3"><div><div class="page-kicker mb-1">ACADEMIC PROGRESS</div><h2 class="section-title mb-1">Your momentum</h2><p class="mini-muted mb-0">Earn XP from completed academic tasks and logged study time. No badges included.</p></div></div><div class="d-flex justify-content-end mt-3 mb-3"><a href="#/productivity" class="btn btn-outline-primary btn-sm">Open productivity</a></div><div class="row g-3"><div class="col-6 col-lg-3"><div class="rewards-stat"><span class="rewards-stat-icon">⚡</span><strong>${rewards.totalXp.toLocaleString()}</strong><span>Total XP</span></div></div><div class="col-6 col-lg-3"><div class="rewards-stat"><span class="rewards-stat-icon">🔥</span><strong>${rewards.studyStreak} ${rewards.studyStreak===1?'day':'days'}</strong><span>Study streak</span></div></div><div class="col-6 col-lg-3"><div class="rewards-stat"><span class="rewards-stat-icon">✓</span><strong>${rewards.completedTasks}</strong><span>Tasks completed</span></div></div><div class="col-6 col-lg-3"><div class="rewards-stat"><span class="rewards-stat-icon">◷</span><strong>${formatStudyTime(productivity.studyMinutesThisWeek)}</strong><span>Study this week</span></div></div></div><div class="rewards-level mt-3"><div class="d-flex flex-wrap justify-content-between align-items-center gap-2"><div><span class="mini-muted">CURRENT LEVEL</span><div class="fw-bold">Level ${rewards.level} · ${rewards.levelTitle}</div></div><div class="text-end"><strong>${rewards.totalXp.toLocaleString()} XP</strong>${rewards.nextLevel?`<div class="mini-muted">${rewards.xpToNext.toLocaleString()} XP to Level ${rewards.nextLevel}</div>`:'<div class="mini-muted">Maximum level reached</div>'}</div></div><div class="progress mt-2" role="progressbar" aria-label="Level progress" aria-valuenow="${Math.round(rewards.levelProgress)}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:${rewards.levelProgress.toFixed(1)}%"></div></div><div class="mini-muted mt-2">XP is calculated from current completed tasks and study logs. Reopening a task or correcting a log updates the total automatically.</div></div></div></section>

 </section>
</div>
<template id="semester-financial-detail-template"><section class="card semester-summary mb-0" aria-label="Semester financial summary">
 <div class="card-body pb-2"><div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
  <div><div class="page-kicker mb-2">SEMESTER FINANCIAL SUMMARY</div><h2 class="section-title mb-1">Charges &amp; payments by semester</h2><p class="mini-muted mb-0">${termDetails?`${html(termDetails.startDate)} to ${html(termDetails.endDate)} · ${html(termDetails.name)}`:'All recorded attendance fines, bills, and payments'}</p></div>
 </div></div>
 <div class="card-body pt-2"><div class="row g-3">
  <div class="col-6 col-xl-3"><div class="semester-metric"><div class="metric-label">Total charges</div><div class="semester-amount">${money(semesterSummary.charged)}</div><div class="metric-note">Fines + other fees</div></div></div>
  <div class="col-6 col-xl-3"><div class="semester-metric"><div class="metric-label">Total paid</div><div class="semester-amount text-success">${money(semesterSummary.paid)}</div><div class="metric-note">Payments credited to this term</div></div></div>
  <div class="col-6 col-xl-3"><div class="semester-metric"><div class="metric-label">Remaining balance</div><div class="semester-amount text-due">${money(semesterSummary.due)}</div><div class="metric-note">${semesterSummary.credit>0?`Overpayment credit ${money(semesterSummary.credit)}`:'After credited payments'}</div></div></div>
  <div class="col-6 col-xl-3"><div class="semester-metric"><div class="metric-label">Total fines</div><div class="semester-amount">${money(semesterSummary.fineTotal)}</div><div class="metric-note">Including manual adjustments</div></div></div>
 </div><div class="semester-breakdown d-flex flex-wrap gap-3 justify-content-between mt-3"><span>Other fees: <strong>${money(semesterSummary.billsTotal)}</strong></span><span>Fine payments: <strong>${money(semesterSummary.finePaid)}</strong></span><span>Bill payments: <strong>${money(semesterSummary.billPaid)}</strong></span>${term!=='all'?`<span>Payments received during these dates: <strong>${money(semesterSummary.receivedInPeriod)}</strong></span>`:''}</div>
 <p class="mini-muted mt-3 mb-0">${term==='all'?'Showing overall totals. Add a semester to filter by your school term.':'Attendance and manual fine dates determine semester fines. Bills use their assigned semester or due/creation date. Bill payments follow the bill even if paid later; fine payments use the selected semester or payment date. “Payments received” uses transaction dates.'}</p>
 ${!s.semesters.length?'<div class="insight mt-3">No semesters configured yet. Click <strong>+ Add</strong> and enter your school semester name, start date, and end date.</div>':''}
 </div>
</section>
</template>
<template id="semester-attendance-detail-template"><section class="card semester-summary semester-attendance mb-0" aria-label="Semester attendance summary">
 <div class="card-body">
  <div class="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3">
   <div><div class="page-kicker mb-2">SEMESTER ATTENDANCE SUMMARY</div><h2 class="section-title mb-1">Attendance for ${termDetails?html(termDetails.name):'all dates'}</h2><p class="mini-muted mb-0">Based on attendance logs; unlogged scheduled dates stay Pending, never automatically Absent.</p></div>
   <span class="badge text-bg-light border">${semesterAttendance.recordedDates} logged dates</span>
  </div>
  <div class="row g-3 align-items-stretch">
   <div class="col-sm-6 col-xl-4"><div class="semester-metric semester-rate d-flex flex-column align-items-center text-center"><div class="metric-label">Academic attendance rate</div>${attendanceRing(semesterAttendance.rate,{label:'Semester attendance rate',size:'semester'})}<div class="metric-note mt-2">Present ÷ (Present + Absent)</div></div></div>
   <div class="col-6 col-sm-3 col-xl-2"><div class="semester-metric"><div class="metric-label">Present</div><div class="semester-amount text-success">${semesterAttendance.present}</div><div class="metric-note">Attendance units</div></div></div>
   <div class="col-6 col-sm-3 col-xl-2"><div class="semester-metric"><div class="metric-label">Absent</div><div class="semester-amount text-danger">${semesterAttendance.absent}</div><div class="metric-note">Attendance units</div></div></div>
   <div class="col-6 col-sm-3 col-xl-2"><div class="semester-metric"><div class="metric-label">Excused</div><div class="semester-amount">${semesterAttendance.excused}</div><div class="metric-note">Excluded from rate</div></div></div>
   <div class="col-6 col-sm-3 col-xl-2"><div class="semester-metric"><div class="metric-label">Pending</div><div class="semester-amount">${semesterAttendance.pendingDates}</div><div class="metric-note">Scheduled dates through today</div></div></div>
  </div>
  <div class="semester-breakdown d-flex flex-wrap gap-3 mt-3"><span>Logged dates: <strong>${semesterAttendance.recordedDates}</strong></span><span>Present dates: <strong>${semesterAttendance.presentDates}</strong></span><span>Absent dates: <strong>${semesterAttendance.absentDates}</strong></span><span>Excused dates: <strong>${semesterAttendance.excusedDates}</strong></span><span>Holidays: <strong>${semesterAttendance.holidayDates}</strong></span></div>
  <div class="semester-breakdown d-flex flex-wrap gap-3 mt-2"><span><strong>Event AM/PM slots:</strong></span><span>Present: <strong>${semesterAttendance.eventSlots.present}</strong></span><span>Absent: <strong>${semesterAttendance.eventSlots.absent}</strong></span><span>Excused: <strong>${semesterAttendance.eventSlots.excused}</strong></span>${semesterAttendance.legacyEventDays?`<span>Legacy event days without slot detail: <strong>${semesterAttendance.legacyEventDays}</strong></span>`:''}</div>
  <p class="mini-muted mt-3 mb-3">Each class log counts as one attendance unit; each recorded event AM/PM In/Out slot counts as one unit. Older event logs without slot details count as one unit. Excused, Holiday, and Pending are excluded from the rate. Mixed-status event days can appear as an Absent date while retaining Present slots.</p>
  <div class="semester-subject-section mt-3">
   <button id="semester-subject-toggle" type="button" class="semester-subject-toggle w-100" data-bs-toggle="collapse" data-bs-target="#semester-subject-collapse" aria-expanded="${subjectListExpanded?'true':'false'}" aria-controls="semester-subject-collapse">
    <span class="d-flex flex-wrap align-items-center gap-2"><span class="bi-icon bi-journal-text" aria-hidden="true"></span><strong>Subjects &amp; Events</strong><span class="badge rounded-pill text-bg-light border">${semesterAttendance.byCourse.length}</span></span>
    <span class="d-flex align-items-center gap-2"><span class="small fw-semibold semester-expand-label"><span class="semester-expand-closed">View details</span><span class="semester-expand-open">Hide details</span></span><span class="bi-icon bi-chevron-down semester-chevron" aria-hidden="true"></span></span>
   </button>
   <div id="semester-subject-collapse" class="collapse ${subjectListExpanded?'show':''}" aria-labelledby="semester-subject-toggle">
    <div class="semester-subject-panel">
     <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2"><span class="mini-muted">Scroll to browse subjects and events. Swipe sideways on smaller screens.</span><button type="button" class="link-button small" id="semester-attendance-logs">Open attendance logs</button></div>
     ${semesterAttendance.byCourse.length?`<div class="semester-course-table" role="region" aria-label="Scrollable subject and event attendance details" tabindex="0"><table class="table table-sm mb-0"><thead><tr><th>Subject / Event</th><th>Present</th><th>Absent</th><th>Excused</th><th>Pending days</th><th>Rate</th></tr></thead><tbody>${semesterAttendance.byCourse.map(c=>`<tr><td><strong>${html(c.name)}</strong><div class="mini-muted">${c.type==='event'?'Event':'Class'}</div></td><td>${c.present}</td><td>${c.absent}</td><td>${c.excused}</td><td>${c.pendingDates}</td><td class="fw-bold">${c.rate===null?'—':c.rate+'%'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="insight">No attendance records or scheduled dates for this selection. Add a subject schedule or log an attendance status to get started.</div>'}
    </div>
   </div>
  </div>
 </div>
</section>
</template>
`;}
export function bind(){
 document.querySelectorAll('[data-dashboard-tab]').forEach(tab=>tab.addEventListener('click',()=>{
  const selected=tab.dataset.dashboardTab;
  document.querySelectorAll('[data-dashboard-tab]').forEach(button=>{const active=button===tab;button.classList.toggle('is-active',active);button.setAttribute('aria-selected',String(active));});
  document.querySelectorAll('[data-dashboard-panel]').forEach(panel=>{const active=panel.dataset.dashboardPanel===selected;panel.hidden=!active;panel.classList.toggle('is-active',active);});
 }));
 const picker=document.querySelector('#dashboard-semester-select');
 if(picker)picker.onchange=()=>update(s=>{s.settings.selectedSemesterId=picker.value;});
 const summaryModal=document.querySelector('#summary-modal');
 const summaryBody=document.querySelector('#summary-modal-body');
 const summaryTitle=document.querySelector('#summary-modal-title');
 document.querySelectorAll('[data-summary-open]').forEach(button=>button.addEventListener('click',()=>{
  const type=button.dataset.summaryOpen;
  const template=document.querySelector(`#semester-${type==='financial'?'financial':'attendance'}-detail-template`);
  if(!template)return;
  summaryTitle.textContent=type==='financial'?'Semester Financial Summary':'Semester Attendance Summary';
  summaryBody.innerHTML=template.innerHTML;
  summaryBody.scrollTop=0;
  const subjectPanel=summaryBody.querySelector('#semester-subject-collapse');
  if(subjectPanel){
   subjectPanel.addEventListener('show.bs.collapse',()=>{subjectListExpanded=true;});
   subjectPanel.addEventListener('hide.bs.collapse',()=>{subjectListExpanded=false;});
  }
  const logs=summaryBody.querySelector('#semester-attendance-logs');
  if(logs)logs.onclick=()=>{
   summaryModal.addEventListener('hidden.bs.modal',()=>changeRoute('attendance'),{once:true});
   bootstrap.Modal.getOrCreateInstance(summaryModal).hide();
  };
  bootstrap.Modal.getOrCreateInstance(summaryModal).show();
 }));
 captureClick('semester-add',()=>openSemesterEditor());
 captureClick('semester-edit',()=>{const id=getState().settings.selectedSemesterId,sem=getState().semesters.find(x=>x.id===id);if(sem)openSemesterEditor(sem);});
 captureClick('semester-delete',()=>{const id=getState().settings.selectedSemesterId,sem=getState().semesters.find(x=>x.id===id);if(sem)deleteSemester(sem);});
 captureClick('dashboard-add',()=>openAttendanceEditor());
 document.querySelectorAll('[data-dashboard-task-toggle]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.dashboardTaskToggle;update(state=>{const task=state.tasks.find(item=>item.id===id);if(task)task.status='completed';});toast('Task completed');}));
 document.querySelector('#dashboard-payment')?.addEventListener('click',()=>changeRoute('payments'));
 captureClick('dashboard-calendar',()=>changeRoute('calendar'));
 document.querySelectorAll('[data-today-mark]').forEach(button=>button.onclick=()=>{try{markAttendance(button.dataset.course,today(),button.dataset.todayMark);toast('Attendance saved');}catch(err){toast(err.message,true);}});
 document.querySelectorAll('[data-today-event]').forEach(button=>button.onclick=()=>{const date=today(),record=getState().attendance.find(a=>a.courseId===button.dataset.todayEvent&&a.date===date);openAttendanceEditor(record||null,{courseId:button.dataset.todayEvent,date});});
 document.querySelectorAll('[data-correct-attendance]').forEach(button=>button.addEventListener('click',()=>{const record=getState().attendance.find(a=>a.id===button.dataset.correctAttendance);if(record)openAttendanceEditor(record);}));
 captureClick('dashboard-log',()=>changeRoute('attendance'));
 captureClick('dashboard-bills',()=>changeRoute('bills'));
}
