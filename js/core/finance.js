import {getState} from './store.js';
import {round2,today} from './utils.js';
import {missedEventSlots} from './event-slots.js';
import {getSemesterAttendance} from './semester-attendance.js';
export function getFinance(state=getState()){
  const byCourse=new Map(state.courses.map(c=>[c.id,c]));
  // No stored auto-fine records: recalculated deterministically from attendance.
  // Academic class absences never generate automatic fines. Only absent event slots are charged.
  const automatic=state.attendance.filter(a=>a.status==='absent').flatMap(a=>{
    const c=byCourse.get(a.courseId);if(!c||c.type!=='event')return [];
    const rate=round2(c.fineRate||0);if(rate<=0)return [];
    return missedEventSlots(a).map(slot=>({
      id:`auto_${a.id}_${slot.key}`,courseId:a.courseId,date:a.date,
      description:`${c.name} — ${slot.label} (Absent)`,amount:rate,unitRate:rate,
      slot:slot.key,automatic:true,attendanceId:a.id
    }));
  });
  const manual=state.adjustments.map(a=>({...a,automatic:false}));
  const fineTotal=round2([...automatic,...manual].reduce((s,x)=>s+x.amount,0));
  const billsTotal=round2(state.bills.reduce((s,b)=>s+b.amount,0));
  const finePaid=round2(state.payments.filter(p=>p.targetType==='fine').reduce((s,p)=>s+p.amount,0));
  const billPaid=round2(state.payments.filter(p=>p.targetType==='bill').reduce((s,p)=>s+p.amount,0));
  const paid=round2(finePaid+billPaid),charged=round2(fineTotal+billsTotal);
  const balance=round2(charged-paid);
  return {automatic,manual,fineTotal,billsTotal,finePaid,billPaid,paid,charged,balance,due:Math.max(0,balance),credit:Math.max(0,-balance),fineDue:Math.max(0,round2(fineTotal-finePaid)),fineCredit:Math.max(0,round2(finePaid-fineTotal))};
}
export const billPaidAmount=(id,state=getState())=>round2(state.payments.filter(p=>p.targetType==='bill'&&p.targetId===id).reduce((s,p)=>s+p.amount,0));
export const billBalance=(bill,state=getState())=>round2(bill.amount-billPaidAmount(bill.id,state));
export function getAttendanceStats(state=getState(),{type=null,semesterId='all',asOf=today()}={}){
 const summary=getSemesterAttendance(state,semesterId,asOf,{type,eventUnits:'record'});
 return {present:summary.present,absent:summary.absent,rate:summary.rate,records:summary.recordedDates,byCourse:summary.byCourse.map(course=>({...course,sessions:course.present+course.absent,recordedSessions:course.recordedDates}))};
}
export const overdueBills=(state=getState())=>state.bills.filter(b=>b.dueDate&&b.dueDate<today()&&billBalance(b,state)>0);
export function sessionsToTarget(present,absent,threshold){
 const total=present+absent,rate=Number(threshold)/100;
 if(total===0||present/total>=rate)return 0;
 if(rate>=1)return Infinity;
 return Math.ceil((rate*total-present)/(1-rate)-1e-9);
}
