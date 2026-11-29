import {initStore,subscribe,getState} from './core/store.js';
import {installMobileTables} from './core/mobile.js';
import {setRefresh,renderSettings,toast} from './core/ui.js';
import {applyTheme,toggleTheme} from './core/theme.js';
import {accountExists,accountName,createAccount,signIn,signOut,isUnlocked,restoreSession} from './features/auth.js';
import * as dashboard from './features/dashboard.js';
import * as courses from './features/courses.js';
import * as productivity from './features/productivity.js';
import * as scheduleScan from './features/schedule-scan.js';
import * as attendance from './features/attendance.js';
import * as calendar from './features/calendar.js';
import * as ledger from './features/ledger.js';
import * as reports from './features/reports.js';
import * as settings from './features/settings.js';
import * as notifications from './features/notifications.js';
import * as search from './features/search.js';
const modules={dashboard,courses,productivity,scan:scheduleScan,attendance,calendar,ledger,reports,settings,profile:{render:settings.renderProfile,bind:settings.bind},notifications,search};
const view=document.querySelector('#app-view'),shell=document.querySelector('#app-shell'),authShell=document.querySelector('#auth-shell');
const sidebar=document.querySelector('#sidebar');
const moreButton=document.querySelector('#mobile-more');
const themeButton=document.querySelector('#theme-toggle');
let started=false;
let sidebarReturnFocus=null;
function setSidebarOpen(open){
 if(window.innerWidth>=992)return;
 const instance=bootstrap.Offcanvas.getOrCreateInstance(sidebar,{backdrop:true,scroll:false});
 if(open){sidebarReturnFocus=document.activeElement;instance.show();}
 else instance.hide();
}
function closeSidebar(){setSidebarOpen(false);}
sidebar.addEventListener('shown.bs.offcanvas',()=>{
 moreButton?.setAttribute('aria-expanded','true');
 sidebar.querySelector('.sidebar-nav .nav-link')?.focus({preventScroll:true});
});
sidebar.addEventListener('hidden.bs.offcanvas',()=>{
 moreButton?.setAttribute('aria-expanded','false');
 const target=sidebarReturnFocus?.isConnected?sidebarReturnFocus:null;
 if(window.innerWidth<992&&!shell.classList.contains('d-none')&&target&&!target.closest('.d-none'))target.focus({preventScroll:true});
 sidebarReturnFocus=null;
});
function updateSidebarProfile(){
 const s=getState()?.settings||{};const name=s.studentName||'My Profile';const initials=name.trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()||'').join('')||'S';
 const nameEl=document.querySelector('#sidebar-profile-name'),meta=document.querySelector('#sidebar-profile-meta'),avatar=document.querySelector('#sidebar-profile-avatar'),banner=document.querySelector('#sidebar-profile-banner');
 if(nameEl)nameEl.textContent=name;if(meta)meta.textContent=[s.profileProgram,s.profileYearLevel].filter(Boolean).join(' · ')||'Personal information';
 if(avatar){avatar.replaceChildren();if(s.profileImage){const img=document.createElement('img');img.src=s.profileImage;img.alt='';img.style.objectPosition=`${s.profileImagePositionX??50}% ${s.profileImagePositionY??50}%`;avatar.append(img);}else avatar.textContent=initials;}
 if(banner){const image=s.profileBanner&&!s.profileBannerVideo?s.profileBanner.replace(/[\"\\]/g,''):'';banner.style.backgroundImage=image?`url("${image}")`:'';banner.style.backgroundPosition=`${s.profileBannerPositionX??50}% ${s.profileBannerPositionY??50}%`;banner.classList.toggle('has-profile-banner',!!image);}
}
function draw(){
 if(!isUnlocked())return;
 updateSidebarProfile();
 const route=location.hash.replace(/^#\//,'').split(/[?#]/)[0];
 const aliases={bills:'ledger',fines:'ledger',payments:'ledger',planner:'courses'};
 const page=modules[route]?route:(aliases[route]||'dashboard');
 if(aliases[route])history.replaceState(null,'',location.pathname+location.search+'#/'+page);
 renderSettings();moreButton?.classList.toggle('active',['courses','productivity','scan','attendance','ledger','reports','settings','notifications'].includes(page));document.querySelectorAll('[data-route]').forEach(a=>{const active=a.dataset.route===page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 view.onclick=null;view.innerHTML=modules[page].render();view.querySelectorAll('[data-route]').forEach(a=>a.setAttribute('href',`#/${a.dataset.route}`));modules[page].bind();applyTheme();
 document.title=`${page.charAt(0).toUpperCase()+page.slice(1)} • Trackerist 4.8.1`;closeSidebar();
 const paramString=location.hash.includes('?')?location.hash.split('?')[1]:'';const params=new URLSearchParams(paramString);
 const token=params.get('notificationIntent'),action=params.get('mark');
 if(token){history.replaceState(null,'',location.pathname+location.search+'#/notifications');notifications.consumeNotificationIntent(token,action);}
}
function connection(){const x=document.querySelector('#connection-status');if(!x)return;x.textContent=navigator.onLine?'● Ready offline':'● Offline mode';x.classList.toggle('offline',!navigator.onLine);}
function fatal(err){view.innerHTML='<div class="card"><div class="card-body"><h1 class="fs-4 text-danger">Unable to load Trackerist data</h1><p id="fatal-message"></p><p>Your browser data was not intentionally reset. Check storage permissions or recover from a prior JSON backup.</p></div></div>';view.querySelector('#fatal-message').textContent=err.message||String(err);}
function showAuth(){
 shell.classList.add('d-none');authShell.classList.remove('d-none');closeSidebar();
 const create=!accountExists();
 document.querySelector('#auth-kicker').textContent=create?'FIRST-TIME SETUP':'LOCAL ACCOUNT';
 document.querySelector('#auth-title').textContent=create?'Create your local account':'Welcome back';
 document.querySelector('#auth-subtitle').textContent=create?'Set a username and password for this browser. Existing Trackerist data will be kept.':'Sign in to continue to your attendance dashboard.';
 document.querySelector('#auth-submit').textContent=create?'Create account & open dashboard':'Sign in';
 document.querySelector('#auth-confirm-wrap').classList.toggle('d-none',!create);
 document.querySelector('#auth-privacy-wrap').classList.toggle('d-none',!create);
 document.querySelector('#auth-remember').checked=false;
 document.querySelector('#auth-show-password').checked=false;
 document.querySelector('#auth-password').type='password';document.querySelector('#auth-confirm').type='password';
 const privacyAck=document.querySelector('#auth-privacy-ack');privacyAck.disabled=!create;privacyAck.required=create;privacyAck.checked=false;
 document.querySelector('#auth-password').autocomplete=create?'new-password':'current-password';
 document.querySelector('#auth-username').value=create?'':accountName();
 document.querySelector('#auth-password').value='';document.querySelector('#auth-confirm').value='';
 document.querySelector('#auth-error').classList.add('d-none');
 document.querySelector('#auth-notice').textContent=create?'This is a single-device account, not an online account. No password recovery is available. Back up your attendance data regularly.':'Login works offline. No plaintext password is stored, but local records are not encrypted. Only use Remember Me on a private device.';
 document.querySelector('#auth-username').focus();
}
function openDashboard(){
 try{if(!started){initStore();subscribe(()=>{const route=location.hash.replace(/^#\//,'').split(/[?#]/)[0];const customizationOpen=route==='calendar'&&document.querySelector('#calendar-customize-modal.show');if(customizationOpen){calendar.refresh();return;}const scheduleToolsOpen=route==='courses'&&document.querySelector('#schedule-tools-modal.show');if(scheduleToolsOpen){courses.refreshCoursesView();return;}draw();});setRefresh(draw);window.addEventListener('hashchange',draw);started=true;notifications.startReminders(isUnlocked);}authShell.classList.add('d-none');shell.classList.remove('d-none');draw();connection();}
 catch(err){authShell.classList.add('d-none');shell.classList.remove('d-none');fatal(err);}
}
function start(){
 applyTheme();
 const form=document.querySelector('#auth-form');
 form.onsubmit=async event=>{
  event.preventDefault();const create=!accountExists();const username=form.elements.username.value,password=form.elements.password.value;
  const error=document.querySelector('#auth-error'),submit=document.querySelector('#auth-submit');error.classList.add('d-none');
  if(create&&!document.querySelector('#auth-privacy-ack').checked){error.textContent='Please review and acknowledge the Privacy Policy before creating an account.';error.classList.remove('d-none');return;}
  if(create&&password!==document.querySelector('#auth-confirm').value){error.textContent='Passwords do not match.';error.classList.remove('d-none');return;}
  submit.disabled=true;try{const remember=document.querySelector('#auth-remember').checked;if(create)await createAccount(username,password,remember);else await signIn(username,password,remember);openDashboard();}
  catch(err){error.textContent=err.message||'Login failed.';error.classList.remove('d-none');}
  finally{submit.disabled=false;}
 };
 document.querySelector('#auth-show-password').onchange=e=>{document.querySelector('#auth-password').type=e.target.checked?'text':'password';document.querySelector('#auth-confirm').type=e.target.checked?'text':'password';};
 document.querySelector('#logout-button').onclick=()=>{signOut();view.innerHTML='';for(const modalId of ['editor-modal','summary-modal'])bootstrap.Modal.getInstance(document.getElementById(modalId))?.hide();showAuth();};
 themeButton.onclick=()=>{if(!isUnlocked())return;toggleTheme();};
 moreButton.onclick=()=>setSidebarOpen(!sidebar.classList.contains('show'));
 window.addEventListener('resize',()=>{if(window.innerWidth>=992){bootstrap.Offcanvas.getInstance(sidebar)?.hide();moreButton?.setAttribute('aria-expanded','false');}});
 installMobileTables(view);
 sidebar.addEventListener('click',e=>{if(e.target.closest('[data-route]'))closeSidebar();});
 window.addEventListener('online',connection);window.addEventListener('offline',connection);
 if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',event=>{
  if(event.data?.type!=='TRACKERIST_NOTIFICATION_ACTION')return;
  const token=String(event.data.token||''),action=String(event.data.action||'open');
  location.hash='#/notifications?notificationIntent='+encodeURIComponent(token)+'&mark='+encodeURIComponent(action);
  if(!isUnlocked())showAuth();else draw();
 });
 if(restoreSession())openDashboard();else showAuth();
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Offline service worker registration failed.'));
}
try{start();}catch(err){document.querySelector('#auth-error').textContent=err.message||String(err);document.querySelector('#auth-error').classList.remove('d-none');}
