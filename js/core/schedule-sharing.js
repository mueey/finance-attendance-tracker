import {validDate} from './utils.js';

const MAX_COURSES=100;
const MAX_LINK_LENGTH=7000;
const cleanText=(value,max=250)=>String(value??'').replace(/[<>]/g,'').trim().slice(0,max);

export function buildScheduleShare(courses,{includeVenue=false,includeProfessor=false}={}){
 const selected=(Array.isArray(courses)?courses:[]).filter(c=>c&&!c.archived&&['class','event'].includes(c.type)).slice(0,MAX_COURSES);
 const payload={app:'Trackerist',type:'schedule-share',version:1,exportedAt:new Date().toISOString(),courses:selected.map(c=>({
  name:cleanText(c.name),code:cleanText(c.code,60),type:c.type,schedule:cleanText(c.schedule,100),
  weekdays:Array.isArray(c.weekdays)?[...new Set(c.weekdays.filter(d=>Number.isInteger(d)&&d>=0&&d<=6))].sort((a,b)=>a-b):[],
  startDate:validDate(c.startDate)?c.startDate:'',endDate:validDate(c.endDate)?c.endDate:'',eventDate:validDate(c.eventDate)?c.eventDate:'',
  time:cleanText(c.time,60),venue:includeVenue?cleanText(c.venue,250):'',roomNumber:includeVenue?cleanText(c.roomNumber,80):'',
  professorName:includeProfessor?cleanText(c.professorName,120):''
 }))};
 if(!payload.courses.length)throw Error('There are no active courses or events to share.');
 return payload;
}

export function validateScheduleShare(input){
 if(!input||typeof input!=='object'||input.app!=='Trackerist'||input.type!=='schedule-share'||input.version!==1||!Array.isArray(input.courses)||!input.courses.length||input.courses.length>MAX_COURSES)throw Error('This is not a valid Trackerist schedule share.');
 const courses=input.courses.map(c=>{
  if(!c||typeof c!=='object'||!cleanText(c.name)||!['class','event'].includes(c.type))throw Error('The shared schedule contains an invalid course.');
  const weekdays=Array.isArray(c.weekdays)?[...new Set(c.weekdays.filter(d=>Number.isInteger(d)&&d>=0&&d<=6))].sort((a,b)=>a-b):[];
  if(c.type==='class'&&!weekdays.length)throw Error(`The shared class "${cleanText(c.name)}" has no valid meeting days.`);
  if(c.type==='event'&&!weekdays.length&&!validDate(c.eventDate))throw Error(`The shared event "${cleanText(c.name)}" has no valid date or repeat days.`);
  if(c.startDate&&!validDate(c.startDate)||c.endDate&&!validDate(c.endDate)||c.eventDate&&!validDate(c.eventDate))throw Error('The shared schedule contains an invalid date.');
  if(c.startDate&&c.endDate&&c.endDate<c.startDate)throw Error('A shared schedule end date is earlier than its start date.');
  return {name:cleanText(c.name),code:cleanText(c.code,60),type:c.type,schedule:cleanText(c.schedule,100),weekdays,startDate:validDate(c.startDate)?c.startDate:'',endDate:validDate(c.endDate)?c.endDate:'',eventDate:validDate(c.eventDate)?c.eventDate:'',time:cleanText(c.time,60),venue:cleanText(c.venue,250),roomNumber:cleanText(c.roomNumber,80),professorName:cleanText(c.professorName,120),fineRate:0,archived:false};
 });
 return {app:'Trackerist',type:'schedule-share',version:1,courses};
}

export function encodeScheduleShare(payload){
 const json=JSON.stringify(validateScheduleShare(payload));
 const bytes=new TextEncoder().encode(json);let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export function decodeScheduleShare(token){
 if(typeof token!=='string'||!token||token.length>MAX_LINK_LENGTH)throw Error('The shared schedule link is too long or invalid. Ask the sender to share the schedule file instead.');
 try{const base=token.replace(/-/g,'+').replace(/_/g,'/');const binary=atob(base+'='.repeat((4-base.length%4)%4));const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));return validateScheduleShare(JSON.parse(new TextDecoder().decode(bytes)));}
 catch(err){if(err instanceof Error&&/shared schedule|shared class|date|valid course|link is too long/i.test(err.message))throw err;throw Error('Unable to read this schedule link. It may be incomplete or corrupted.');}
}
export function scheduleShareFileName(){return `trackerist-schedule-${new Date().toISOString().slice(0,10)}.json`;}
export function scheduleDuplicateKey(c){return [c.type,c.name,c.code,c.time,(c.weekdays||[]).join(','),c.startDate||'',c.endDate||'',c.eventDate||''].map(v=>String(v||'').trim().toLowerCase()).join('|');}
export function mergeSharedSchedule(state,payload,makeId){
 const clean=validateScheduleShare(payload),existing=new Set(state.courses.map(scheduleDuplicateKey));let added=0,skipped=0;
 for(const course of clean.courses){const key=scheduleDuplicateKey(course);if(existing.has(key)){skipped++;continue;}state.courses.push({id:makeId(),...course,fineRate:course.type==='event'?Number(state.settings?.defaultFineRate)||0:0,createdAt:course.startDate||new Date().toISOString().slice(0,10)});existing.add(key);added++;}
 return {added,skipped};
}
export const MAX_SCHEDULE_LINK_LENGTH=MAX_LINK_LENGTH;
