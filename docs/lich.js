'use strict';
// Ngày đầu mỗi tháng âm ở Việt Nam, gồm cả hai tháng cuối năm Bính Ngọ.
const monthStarts = ['2026-12-09','2027-01-08','2027-02-06','2027-03-08',
  '2027-04-07','2027-05-06','2027-06-05','2027-07-04','2027-08-02',
  '2027-09-01','2027-09-30','2027-10-29','2027-11-28','2027-12-28'].map(s=>Date.parse(s+'T00:00:00Z'));
const names=['','Giêng','Hai','Ba','Tư','Năm','Sáu','Bảy','Tám','Chín','Mười','Mười một','Chạp'];
const week=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const pad=n=>String(n).padStart(2,'0');
function vietnam(m,d){
  const stamp=Date.UTC(2027,m-1,d);
  let i=monthStarts.length-1;
  while(i>0 && stamp<monthStarts[i]) i--;
  const lunarMonth=i<2?11+i:i-1;
  const lunarDay=(stamp-monthStarts[i])/86400000+1;
  const year=i<2?'Bính Ngọ':'Đinh Mùi';
  const what=lunarDay===15?'Rằm':lunarDay<=10?'Mùng '+lunarDay:'Ngày '+lunarDay;
  return {d:lunarDay,m:lunarMonth,year,day:week[new Date(stamp).getUTCDay()],
    lunar:what+' tháng '+names[lunarMonth]+' năm '+year, solar:pad(d)+'/'+pad(m)+'/2027'};
}
function icsText(s){return s.replaceAll('\\','\\\\').replace(/[\r\n]+/g,'\\n').replace(/[,;]/g,'\\$&')}
function fold(s){
  const enc=new TextEncoder(),parts=[];
  let line='';
  for(const ch of s){
    if(enc.encode(line+ch).length>75){parts.push(line);line=' '}
    line+=ch;
  }
  return parts.concat(line).join('\r\n');
}
function createEvent(m,d,time,task,lunar){
  const [hh,mm]=time.split(':').map(Number);
  const start=Date.UTC(2027,m-1,d,hh-7,mm);
  const format=t=>new Date(t).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const uid=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'@ngayamlich.net';
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ngay Am Lich//Hen 2027//VI',
    'CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+format(Date.now()),
    'DTSTART:'+format(start),'DTEND:'+format(start+3600000),'SUMMARY:'+icsText(task),
    'DESCRIPTION:'+icsText(lunar+'. Giờ Việt Nam (UTC+7).'),'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
}
function init(){
  const $=id=>document.getElementById(id);
  let month=1,day=21;
  const daysIn=m=>new Date(Date.UTC(2027,m,0)).getUTCDate();
  for(let m=1;m<=12;m++)$('month').add(new Option('Tháng '+m+' năm 2027',m));
  const task=()=>$('task').value.trim()||'Cuộc hẹn';
  function message(){
    const r=vietnam(month,day),hour=$('hour').value;
    $('msg').textContent=hour?task()+' lúc '+hour+' '+r.day.toLowerCase()+', '+r.solar+' ('+r.lunar[0].toLowerCase()+r.lunar.slice(1)+').':'Chọn giờ hẹn để soạn lời nhắn.';
    $('response').textContent='';
    $('save').disabled=$('copy').disabled=!hour;
  }
  function select(d,focus=false){
    day=d;
    const r=vietnam(month,day);
    $('weekday').textContent=r.day;
    $('current').textContent=r.solar;
    $('lunar').textContent=r.lunar;
    for(const b of $('days').children){
      const active=Number(b.dataset.day)===day;
      b.setAttribute('aria-pressed',String(active));
      if(focus&&active)b.focus({preventScroll:true});
    }
    message();
  }
  function show(m){
    month=m;
    $('month').value=String(m);
    $('prev').disabled=m===1;
    $('next').disabled=m===12;
    $('days').replaceChildren();$('special').replaceChildren();
    for(let d=1;d<=daysIn(m);d++){
      const r=vietnam(m,d),b=document.createElement('button'),sub=document.createElement('small');
      b.type='button';b.dataset.day=d;b.textContent=d;
      sub.textContent=r.d+'/'+r.m;b.append(sub);
      if(d===1)b.style.gridColumnStart=1+(new Date(Date.UTC(2027,m-1,1)).getUTCDay()+6)%7;
      b.setAttribute('aria-label',r.day+', '+r.solar+', '+r.lunar);
      b.onclick=()=>select(d);
      if(r.d===1||r.d===15){
        const special=document.createElement('button');special.type='button';
        special.textContent=(r.d===1?'Mùng 1 ngày ':'Rằm ngày ')+pad(d)+'/'+pad(m);
        special.className=b.className=r.d===1?'first':'full';
        special.onclick=()=>select(d,true);
        $('special').append(special);
      }
      $('days').append(b);
    }
    select(Math.min(day,daysIn(month)));
  }
  $('month').onchange=e=>show(Number(e.target.value));
  $('prev').onclick=()=>show(month-1);$('next').onclick=()=>show(month+1);
  $('task').oninput=message;$('hour').oninput=message;
  $('copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText($('msg').textContent);
      $('response').textContent='Đã sao chép lời hẹn.';
    }catch{
      const range=document.createRange();range.selectNodeContents($('msg'));
      const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      $('response').textContent='Hãy chọn Sao chép hoặc nhấn Ctrl+C.';
    }
  };
  $('save').onclick=()=>{
    const event=createEvent(month,day,$('hour').value,task(),vietnam(month,day).lunar);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([event],{type:'text/calendar;charset=utf-8'}));
    a.download='lich-hen-2027-'+pad(month)+'-'+pad(day)+'.ics';
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    $('response').textContent='Mở tệp .ics để thêm cuộc hẹn vào lịch.';
  };
  show(month);$('work').hidden=false;
}
if(typeof document!=='undefined')init();
