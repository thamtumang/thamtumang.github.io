const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const raw=fs.readFileSync('ca-truc/ban-thu/app.js','utf8');
const source=raw.replace('  render();\n})();','  globalThis.test={act,render,state,caseContext,reasonStale,canSaveReason,updateReasonDraft,exportResultHTML,summary,contextReport,formatSavedReasonTime,reasonSaveTime};\n  render();\n})();');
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

// Report scope: advice is not an evidence interpretation; source coverage is explicit.
t=load();t.do('risk');t.do('proceed');t.view('recover');t.do('stop');t.view('proofs');t.do('keep','receiptSaved');t.view('result');
html=t.exportResultHTML();assert.match(html,/<h2>Nhận định kèm căn cứ đã gửi Vy<\/h2>/);assert.match(html,/Chưa ghi nhận nhận định kèm căn cứ được gửi cho Vy\./);assert.match(html,/Đã khuyên Vy tiếp tục/);assert.match(html,/Chưa ghi nhận mở các nguồn thuộc mục này\./);assert.doesNotMatch(html,/Không đủ dữ liệu để xác định các nguồn đã mở/);assert.match(html,/Lưu chứng cứ và mở\/gửi hướng dẫn hỗ trợ được ghi riêng/);assert.match(html,/Đã lưu chứng từ khoản chuyển hiện tại/);assert.equal(t.state.sourceTrackingVersion,1);
const full=clone(t.saved());t=load(full);assert.equal(t.state.sourceTrackingVersion,1);assert.match(t.exportResultHTML(),/Chưa ghi nhận mở các nguồn thuộc mục này/);
for(const partial of [[],['receipt','unknown-source']]){
 const legacy={...full,seen:partial};delete legacy.sourceTrackingVersion;t=load(legacy);assert.equal(t.state.sourceTrackingVersion,null);assert.equal(JSON.stringify(t.state.seen),JSON.stringify(partial));html=t.exportResultHTML();assert.doesNotMatch(html,/Chưa ghi nhận mở các nguồn thuộc mục này/);assert.doesNotMatch(html,/unknown-source/);assert.match(html,partial.length?/chỉ liệt kê các nguồn còn được ghi nhận/:/Không đủ dữ liệu để xác định các nguồn đã mở/);
}
// Known source scope does not include support instructions, evidence keeping or a Studio visit.
t=load();for(const v of ['recruiter','post','transactions','receipt','tasks','task','club','bankHelp','proofs'])t.view(v);
assert.equal(t.caseContext().opened.length,6);assert.equal(t.caseContext().support.helpRead.length,1);assert.equal(t.state.asked.length,0);assert.equal(t.state.verifiedShared,false);assert.equal(t.caseContext().interpretations.length,0);
// Exact Vietnamese time is independent of host TZ; midnight/date rollover; invalid values never use now.
assert.equal(t.formatSavedReasonTime('2026-12-05T12:59:19.594Z'),'19:59:19, ngày 05/12/2026 · Giờ Việt Nam');
assert.equal(t.formatSavedReasonTime('2026-12-05T17:00:00Z'),'00:00:00, ngày 06/12/2026 · Giờ Việt Nam');
assert.equal(t.formatSavedReasonTime('2026-12-05T19:59:19+07:00'),'19:59:19, ngày 05/12/2026 · Giờ Việt Nam');
assert.equal(t.formatSavedReasonTime('2024-02-29T00:00:00Z'),'07:00:00, ngày 29/02/2024 · Giờ Việt Nam');
for(const bad of [undefined,null,'','not-a-date',0,'2026-12-05','2026-12-05T12:59:19','2026-02-30T12:00:00Z','2026-12-05T25:00:00Z','2026-12-05T12:60:00Z','2026-12-05T12:00:00+25:00']){
 assert.equal(t.formatSavedReasonTime(bad),null);assert.match(t.reasonSaveTime({savedAt:bad}),/Thời điểm lưu lí do: không có dữ liệu/);
}
// Migrating coverage metadata must not rewrite or newly stale a pre-v4 reason snapshot.
t=load();t.do('scene','stop');t.view('result');t.input('Lí do cũ với <script>chỉ là chữ</script> & tiếng Việt.');t.do('save-reason');const previous=clone(t.saved());delete previous.sourceTrackingVersion;delete previous.reasonSaved.context.sourceTrackingVersion;previous.reasonSaved.savedAt='2026-12-05T12:59:19.594Z';const preserved=JSON.stringify(previous.reasonSaved);
t=load(previous);assert.equal(t.reasonStale(),false);assert.equal(JSON.stringify(t.state.reasonSaved),preserved);html=t.exportResultHTML();assert.equal((html.match(/19:59:19, ngày 05\/12\/2026 · Giờ Việt Nam/g)||[]).length,2);assert.equal((html.match(/2026-12-05T12:59:19\.594Z/g)||[]).length,2);assert.doesNotMatch(html,/<script>/);assert.match(html,/&lt;script&gt;/);assert.match(t.summary(),/Thời điểm lưu lí do: 19:59:19/);
t.view('club');t.do('ask','process');t.do('share-process');t.view('result');assert.equal(t.reasonStale(),true);assert.equal(JSON.stringify(t.state.reasonSaved),preserved);html=t.exportResultHTML();assert.match(html,/không gắn tự động/);assert.equal(t.state.reasonSaved.context.processForwarded,false);assert.equal(t.caseContext().processForwarded,true);
// A generated link is an immutable file snapshot; a later export is new, not a silent update.
t.do('download-result');const firstFile=t.link().href;t.view('proofs');t.do('keep','chatSaved');assert.equal(t.link().href,firstFile);t.view('result');t.do('download-result');assert.notEqual(t.link().href,firstFile);assert.equal(JSON.stringify(t.state.reasonSaved),preserved);
console.log('PASS: report section scope, new-empty vs legacy-unknown coverage, immutable old snapshots, Vietnam time validation/rollover, raw timestamp retention and frozen download snapshots.');
