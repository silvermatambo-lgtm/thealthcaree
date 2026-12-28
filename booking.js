(() => {
'use strict';
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('ultramax:service',{detail:{service:b.dataset.book}}))));
const f=document.getElementById('bookingForm'); if(!f)return;
const {date,time}=f.elements, status=document.getElementById('bookingStatus');
const now=new Date(); date.min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
// South African public holidays 2027; update yearly.
const closed=['2027-01-01','2027-03-22','2027-03-26','2027-03-29','2027-04-27','2027-05-01','2027-06-16','2027-08-09','2027-09-24','2027-12-16','2027-12-25','2027-12-27'];
const fill=()=>{const d=date.value&&new Date(date.value+'T12:00'); const shut=d&&(d.getDay()===0||closed.includes(date.value));
 date.setCustomValidity(shut?'We are closed on Sundays and public holidays.':''); status.textContent=date.validationMessage&&shut?date.validationMessage:'';
 const end=d&&d.getDay()===6?14:17; time.replaceChildren(new Option('Choose a time',''));
 for(let m=8*60;m<end*60;m+=30)time.add(new Option(String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')));};
date.addEventListener('change',fill); fill();
f.addEventListener('submit',ev=>{ev.preventDefault(); const v=Object.fromEntries(new FormData(f));
 const msg=['Hello T-Healthcare, I would like to request an appointment.','Name: '+v.name,'Phone: '+v.phone,'Service: '+v.service,'Date: '+v.date,'Time: '+v.time,'Note: '+(v.note||'None')].join('\n');
 location.href='https://wa.me/27799354841?text='+encodeURIComponent(msg);});
})();
