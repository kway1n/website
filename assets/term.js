/* kway1n: simulated terminal on the home page. Output is illustrative and nothing runs on the visitor's machine.
   Without JS the section shows a static "help" example. ~ opens full screen, Esc closes and returns focus. */
(function(){
var d=document,it=d.getElementById('it'),out=d.getElementById('it-out'),form=d.getElementById('it-in');
if(!it||!out||!form)return;
var inp=d.getElementById('it-cmd'),fsb=it.querySelector('.it-fs'),hist=[],hi=0,back=null;

var C={
help:['Available commands (simulated, output is illustrative):',
'  help                     show this list',
'  kway1n-clean --dry-run   preview a cleanup run',
'  kway1n-files dupes       find duplicate files',
'  kway1n-monitor --top 5   disk, memory and top processes',
'  ls tools/                list the tools',
'  cat ROADMAP              show the roadmap',
'  about                    about kway1n',
'  clear                    clear the screen'],
'kway1n-clean --dry-run':['Scanning locations (6)...',
'  C:\\Users\\user\\AppData\\Local\\Temp        1,284 files',
'  C:\\Users\\user\\AppData\\Local\\Cache        3,902 files',
'  C:\\Windows\\Temp (readable part)              212 files',
'  Downloads\\installers (older than 90 days)     17 files','',
'Category            Files      Size',
'Temporary files     1,496    1.9 GiB',
'Application caches  3,902    3.4 GiB',
'Old installers         17    1.1 GiB','',
'Would free: 6.4 GiB in 5,415 files',
'Plan written to: plan-2026-12-01.json',
'+No files were changed (dry run).'],
'kway1n-files dupes':['Example folder: D:\\Pictures (dry run)',
'Stage 1  size buckets   48,210 files -> 2,164 candidates',
'Stage 2  partial hash    2,164 files -> 611 candidates',
'Stage 3  full hash         611 files -> 287 groups',
'Confirm  byte compare      287 groups verified','',
'Duplicate groups: 287   Extra copies: 342',
'Space held by extra copies: 5.2 GiB',
'At least one file is kept unmarked in every group.',
'Plan written to: dupes-plan-2026-12-01.json',
'+No files were changed (dry run).'],
'kway1n-monitor --top 5':['Volume C:  412 GiB used of 953 GiB',
'Memory:    11.2 GiB used of 31.8 GiB','',
'Process              Memory     CPU',
'browser.exe        1,840 MiB    4.1%',
'editor.exe           920 MiB    1.3%',
'build-agent.exe      610 MiB   12.8%',
'chat-client.exe      488 MiB    0.6%',
'indexer.exe          301 MiB    2.2%',
'+Read-only: nothing was changed.'],
'ls tools/':['cleanup     safe system cleanup with preview      (in development)',
'files       duplicates, search, bulk operations   (in development)',
'monitor     disk, memory and process insight      (in development)'],
'cat ROADMAP':['[done]         Oct 2026  Core scanner, plan format and read-only scan report',
'[done]         Nov 2026  Duplicate detection prototype: size buckets, partial hash, full hash',
'[in progress]  Dec 2026  Cleanup v0.3: review step and move to trash, in internal testing',
'[in progress]  Q1 2027   Windows installer and release pipeline with code signing',
'[planned]      Q1 2027   First public release of the desktop application (target: March 1, 2027)',
'[planned]      2027      Linux and macOS builds after the first release',
'Dates are targets and may move.'],
about:['kway1n: small, fast system and developer tools written in Rust.',
'Founded October 2026 in Edirne, Turkey.',
'Preview builds are in internal testing. No public download yet.',
'Contact: founder@kway1n.top']
};
var AL={'kway1n-clean':'kway1n-clean --dry-run','kway1n-monitor':'kway1n-monitor --top 5','kway1n-files':'kway1n-files dupes','ls':'ls tools/','ls tools':'ls tools/','cat roadmap':'cat ROADMAP','roadmap':'cat ROADMAP'};
var TOOL=/^kway1n-/;

var add=function(cls,text){var e=d.createElement(cls=='c'?'div':'pre');if(cls=='c')e.className='it-c';else if(cls)e.className=cls;e.textContent=text;out.appendChild(e);return e};
var run=function(raw){
 var v=raw.replace(/\s+/g,' ').trim();if(!v)return;
 add('c',v);
 var k=v,lo=v.toLowerCase();
 if(lo=='clear'){out.textContent='';return}
 if(!C[k]){if(C[lo])k=lo;else if(AL[lo])k=AL[lo];else if(/^kway1n-files dupes\b/i.test(v))k='kway1n-files dupes';else if(/^kway1n-clean\b/i.test(v))k='kway1n-clean --dry-run';else if(/^kway1n-monitor\b/i.test(v))k='kway1n-monitor --top 5'}
 if(!C[k]){add('er','command not found: '+v.split(' ')[0]+'. Type help for the list.');return}
 if(k!=v)add('','(showing: '+k+')');
 var L=C[k],body=[],last='';
 for(var i=0;i<L.length;i++){if(L[i].charAt(0)=='+')last=L[i].slice(1);else body.push(L[i])}
 add('',body.join('\n'));
 if(last)add('ok',last);
 if(TOOL.test(k))add('','Example output, illustrative. Nothing ran on your machine.');
 while(out.childNodes.length>200)out.removeChild(out.firstChild);
};

form.hidden=false;if(fsb)fsb.hidden=false;
out.textContent='';add('','Simulated terminal. Output is illustrative. Type help and press Enter.');
form.addEventListener('submit',function(e){e.preventDefault();var v=inp.value;inp.value='';if(v.trim()){hist.push(v);hi=hist.length}run(v);out.scrollTop=out.scrollHeight});
inp.addEventListener('keydown',function(e){
 if(e.key=='ArrowUp'&&hist.length){hi=Math.max(0,hi-1);inp.value=hist[hi];e.preventDefault()}
 else if(e.key=='ArrowDown'&&hist.length){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||'';e.preventDefault()}
});
out.addEventListener('click',function(){var s=window.getSelection&&getSelection();if(!s||s.isCollapsed)inp.focus()});

var isFs=function(){return it.classList.contains('fs')};
var open=function(){if(isFs())return;back=d.activeElement;it.classList.add('fs');it.setAttribute('role','dialog');it.setAttribute('aria-modal','true');
 d.documentElement.classList.add('it-lock');if(fsb){fsb.textContent='Close (Esc)';fsb.setAttribute('aria-expanded','true')}inp.focus();out.scrollTop=out.scrollHeight};
var close=function(){if(!isFs())return;it.classList.remove('fs');it.removeAttribute('role');it.removeAttribute('aria-modal');
 d.documentElement.classList.remove('it-lock');if(fsb){fsb.textContent='Full screen';fsb.setAttribute('aria-expanded','false')}
 if(back&&back.focus&&d.contains(back)&&back!==d.body)back.focus();else inp.focus();back=null};
if(fsb){fsb.setAttribute('aria-expanded','false');fsb.addEventListener('click',function(){isFs()?close():open()})}
d.addEventListener('keydown',function(e){
 if(e.key=='Escape'&&isFs()){e.preventDefault();close();return}
 if(isFs()&&e.key=='Tab'){var f=[fsb,inp].filter(function(x){return x&&!x.hidden});var i=f.indexOf(d.activeElement);
  e.preventDefault();f[(i+(e.shiftKey?f.length-1:1))%f.length].focus();return}
 if(e.key=='~'&&(!(e.ctrlKey||e.metaKey||e.altKey)||(e.getModifierState&&e.getModifierState('AltGraph')))){var t=e.target,tag=t&&t.tagName;
  if(tag=='INPUT'||tag=='TEXTAREA'||tag=='SELECT'||(t&&t.isContentEditable))return;
  e.preventDefault();isFs()?close():open()}
});
})();
