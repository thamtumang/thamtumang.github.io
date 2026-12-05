const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const raw=fs.readFileSync('ca-truc/ban-thu/app.js','utf8');
const source=raw.replace('  render();\n})();','  globalThis.test={act,render,state,caseContext,reasonStale,canSaveReason,updateReasonDraft,exportResultHTML,summary};\n  render();\n})();');
function load(saved){
 let persisted,clicks=0,blob=null,link=null;const location={hash:''},events={};
 const host={innerHTML:'',addEventListener:(id,fn)=>events[id]=fn,querySelector:()=>null};
 const context={document:{getElementById:()=>host,createElement:()=>link={click(){clicks++},remove(){}},body:{appendChild(){}}},window:{scrollY:0,scrollTo(){},frameElement:{caTrucStorage:{load:()=>saved,save:s=>persisted=JSON.parse(JSON.stringify(s))}}},location,history:{replaceState(a,b,h){location.hash=h}},addEventListener(){},Blob:class{constructor(parts,options){blob={parts,options}}},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},setTimeout:fn=>fn()};
 vm.runInNewContext(source,context);const t=context.test;
 t.view=v=>{location.hash='#'+v;t.render()};t.do=(a,id)=>{t.act(a,id);t.render()};t.saved=()=>persisted;t.clicks=()=>clicks;t.blob=()=>blob;t.link=()=>link;t.input=text=>events.input({target:{closest:()=>({value:text})}});return t;
}
const clone=o=>JSON.parse(JSON.stringify(o));
// Optional, post-feedback, blank by default. No chat, timeline or money effects.
let t=load();assert.equal(t.state.reasonDraft,'');assert.equal(t.state.reasonSaved,null);assert.equal(t.clicks(),0);
t.do('scene','stop');t.view('result');assert.match(t.summary(),/Ghi lí do quyết định · Tùy chọn/);assert.match(t.summary(),/maxlength="500"/);
let before=clone(t.caseContext()),id=t.state.runMeta.id;
t.input('Bản nháp bí mật');assert.equal(t.state.reasonSaved,null);assert.equal(JSON.stringify(t.caseContext()),JSON.stringify(before));assert.doesNotMatch(t.exportResultHTML(),/Bản nháp bí mật/);assert.match(t.exportResultHTML(),/Có lí do đang soạn/);
t=load(t.saved());t.view('result');assert.equal(t.state.reasonDraft,'Bản nháp bí mật');assert.equal(t.state.runMeta.id,id);
t.input('x'.repeat(520));assert.equal(t.state.reasonDraft.length,500);
const text='Vì Studio phủ nhận.\n<script>alert("x")</script><img src=x onerror=alert(1)> & tiếng Việt';t.input(text);t.do('save-reason');
assert.equal(t.state.reasonSaved.text,text);assert.equal(JSON.stringify(t.caseContext()),JSON.stringify(before));assert.equal(t.canSaveReason(),false);
const record=clone(t.state.reasonSaved);t.do('save-reason');assert.equal(JSON.stringify(t.state.reasonSaved),JSON.stringify(record));
t.input('Sửa nhưng chưa lưu');assert.equal(t.state.reasonSaved.text,text);let html=t.exportResultHTML();assert.doesNotMatch(html,/<script|<img|Sửa nhưng chưa lưu/);assert.match(html,/&lt;script&gt;/);assert.match(html,/Content-Security-Policy/);assert.match(html,/45.000đ/);assert.match(html,/500.000đ/);assert.doesNotMatch(html,/<(?:script|link|iframe|form)\b/);
// Actual context changes retain immutable previous reason, explicit resave only.
t.view('club');t.do('ask','process');assert.equal(t.reasonStale(),true);assert.equal(JSON.stringify(t.state.reasonSaved),JSON.stringify(record));t.do('share-process');t.view('result');assert.match(t.summary(),/được ghi trước những thay đổi/);html=t.exportResultHTML();assert.match(html,/Ngữ cảnh tại thời điểm lưu lí do/);assert.match(html,/không gắn tự động/);assert.equal(t.state.reasonSaved.context.outcome.verifiedShared,false);t.do('save-reason');assert.equal(t.reasonStale(),false);assert.equal(t.state.reasonSaved.context.outcome.verifiedShared,true);
// Export is explicit and does not send chat, contact servers or alter timeline.
before=clone(t.caseContext());assert.equal(t.clicks(),0);t.do('download-result');assert.equal(t.clicks(),1);assert.match(t.link().href,/^data:text\/html;charset=utf-8,/);assert.match(decodeURIComponent(t.link().href.split(',').slice(1).join(',')),/<!doctype html>/);assert.equal(JSON.stringify(t.caseContext()),JSON.stringify(before));
// Verified first, weak evidence later: real order, duplicate protection and no payment.
t.view('receipt');t.do('send-evidence','receipt-0');t.do('send-evidence','receipt-0');html=t.exportResultHTML();assert.equal(t.state.extraPaid,false);assert.ok(t.state.timeline.findIndex(x=>x.includes('chuyển phản hồi'))<t.state.timeline.findIndex(x=>x.includes('Đã gửi biên lai')));assert.equal(t.caseContext().interpretations.length,1);
// 1.5m once; partial and full support remain separate, received45 never recovery.
t=load();t.do('risk');t.do('proceed');t.do('proceed');t.view('recover');t.do('stop');t.view('proofs');t.do('keep','receiptSaved');let data=t.caseContext();assert.equal(data.outcome.amount,'1.500.000đ');assert.equal(data.support.chatSaved,false);assert.equal(data.support.receiptSaved,true);assert.equal(data.support.reported,false);assert.equal(data.support.dossierSaved,false);t.do('keep','chatSaved');t.view('result');html=t.exportResultHTML();assert.match(html,/1.500.000đ/);assert.match(html,/Chưa xác nhận thu hồi/);assert.match(html,/45.000đ tiền công đã nhận trước ghi riêng/);
// Legacy saves receive defaults, no invented sequence/run metadata or modified payloads.
const old={view:'result',finished:true,paused:true,sent:['receipt-0'],asked:['post'],messages:[{name:'Bạn',sent:true,text:'Tin cũ',attachment:{source:'Nguồn cũ',quote:'Trích cũ'}}],draft:{id:'post',choice:1},dossierSnapshot:{amount:'500.000đ',summary:'Bản cũ',attachments:[]},dossier:true};
t=load(old);assert.equal(t.state.reasonSaved,null);assert.equal(t.state.runMeta,null);for(const key of ['messages','draft','dossierSnapshot'])assert.equal(JSON.stringify(t.state[key]),JSON.stringify(old[key]));assert.equal(t.state.timeline.length,0);html=t.exportResultHTML();assert.match(html,/thiếu lịch sử thứ tự đầy đủ/);assert.match(html,/không có metadata/);t.do('download-result');assert.equal(t.state.runMeta.origin,'export');assert.equal(t.state.runMeta.contentVersion,null);assert.equal(t.state.timeline.length,0);assert.equal(t.state.reasonSaved,null);
console.log('PASS: optional reflection, draft/save/edit/persistence, immutable context, idempotence, explicit safe standalone export, true ordering, exact money/support and legacy unknown metadata.');
