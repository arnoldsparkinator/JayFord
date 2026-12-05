// Usage: node mkfeed.js index.html > ford.ics  (reads S, E, C arrays and ttl/nm from the page script)
const fs=require('fs');const L0=fs.readFileSync(process.argv[2],'utf8').split('\n');
const get=n=>L0.find(l=>l.startsWith('const '+n+'='));
const src=['S','E','C'].map(get).join('\n')+'\n'+L0.find(l=>l.startsWith('const nm='))+'\n'+L0.find(l=>l.startsWith('const ttl='))+'\n';
const MON=1;
const f=new Function(src+`
const c8=(s,p=0)=>{const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)+p));return d.toISOString().slice(0,10).replace(/-/g,'')};
const ie=s=>s.replace(/[\\\\;,]/g,m=>'\\\\'+m);
const chBy={};C.forEach(c=>chBy[c.i]=c);
const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JayFord//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Ford motorsport','REFRESH-INTERVAL;VALUE=DURATION:P1D','X-PUBLISHED-TTL:P1D'];
E.forEach(e=>{const ch=chBy[e.i];L.push('BEGIN:VEVENT','UID:jayford-'+e.i+'@arnoldsparkinator.github.io','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+c8(e.a),'DTEND;VALUE=DATE:'+c8(e.b,1),'SUMMARY:'+ie((ch?'CHANGED: ':'')+ttl(e)),'LOCATION:'+ie(e.p),'DESCRIPTION:'+(ch?'Was '+ch.was_a+' to '+ch.was_b+'. ':'')+'Dates from the series calendar. Check times with the organiser.','TRANSP:TRANSPARENT','SEQUENCE:'+(ch?(ch.seq||1):0),'END:VEVENT')});
L.push('END:VCALENDAR');return L.join('\\r\\n')+'\\r\\n';`);
process.stdout.write(f());
