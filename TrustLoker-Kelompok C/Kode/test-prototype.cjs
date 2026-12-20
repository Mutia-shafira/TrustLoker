const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'prototype-trustloker.html'), 'utf8');
const script = html.slice(html.indexOf('<script>') + 8, html.indexOf('</script>'));
const elements = {};
class TestFormData {
  constructor(data) { this.data = data; }
  get(key) { return this.data[key] ?? null; }
}
const context = {
  document: {querySelector: key => elements[key] ??= {innerHTML:'', textContent:''}, addEventListener() {}},
  localStorage: {getItem: () => null, setItem() {}},
  structuredClone, window: {scrollTo() {}}, FormData: TestFormData,
  setTimeout: () => 0, clearTimeout() {}, Date
};
vm.createContext(context);
vm.runInContext(script, context);
const run = code => vm.runInContext(code, context);
const results = [];
function check(id, scenario, data, expected, observe) {
  let actual;
  try { actual = String(observe()); } catch (e) { actual = 'ERROR: ' + e.message; }
  results.push({id, scenario, data, expected, actual, pass: actual === expected});
}
function send(id, file) {
  context.form = {cv:file, message:'Pesan uji'};
  context.jobId = id;
  run("submitApply({preventDefault(){},target:form},jobId)");
}
check('TC-01','Lamaran valid','Lowongan 1; CV PDF 1 KB','Terkirim',()=>{
  send(1,{name:'cv.pdf',size:1024}); return run('state.apps[0].status');
});
check('TC-02','Lamaran ganda','Lowongan 1; CV PDF 1 KB','Anda sudah melamar lowongan ini.',()=>{
  send(1,{name:'cv.pdf',size:1024}); return elements['#apply-error'].textContent;
});
check('TC-03','Format tidak sesuai','Lowongan 2; CV DOCX 1 KB','CV harus berformat PDF.',()=>{
  send(2,{name:'cv.docx',size:1024}); return elements['#apply-error'].textContent;
});
check('TC-04','Ukuran berlebih','Lowongan 2; CV PDF 6 MB','Ukuran CV maksimal 5 MB.',()=>{
  send(2,{name:'cv.pdf',size:6*1024*1024}); return elements['#apply-error'].textContent;
});
check('TC-05','Lowongan ditutup','Lowongan 2 ditutup; CV PDF 1 KB','Lowongan sudah ditutup atau tidak tersedia.',()=>{
  run("state.jobs[1].status='Ditutup'"); send(2,{name:'cv.pdf',size:1024}); return elements['#apply-error'].textContent;
});
check('TC-06','Tidak ada lamaran tambahan','Setelah TC-02 sampai TC-05','1',()=>run('state.apps.length'));
check('TC-07','Batas waktu lewat','Lowongan dengan tanggal tutup 01 Jan 2000','Batas waktu lowongan sudah lewat.',()=>
  run("validateApplication({id:99,status:'Aktif',close:'01 Jan 2000'},{name:'cv.pdf',size:1024})"));
check('TC-08','Peran admin','Pilih Admin','true',()=>{
  run("roleChange('Admin')"); return elements['#app'].innerHTML.includes('Dashboard admin');
});
const output = {method:'Node.js VM dengan DOM dan penyimpanan simulasi; bukan uji browser penuh',results};
fs.writeFileSync(path.join(__dirname,'../Dokumen/Hasil-Pemeriksaan.json'),JSON.stringify(output,null,2),'utf8');
for(const r of results) console.log(r.id, r.pass?'LULUS':'GAGAL',r.actual);
if(results.some(r=>!r.pass)) process.exitCode=1;
