// Reproduce a fictional VM fixture. This is not a UI download acceptance test.
const fs=require('node:fs'),vm=require('node:vm');
let harness=fs.readFileSync('tests/vy-result.test.cjs','utf8');
harness=harness.slice(0,harness.indexOf('const clone='));
harness+=`
const sample=load();sample.do('risk');sample.do('proceed');sample.view('recover');sample.do('stop');sample.view('proofs');sample.do('keep','receiptSaved');sample.view('result');
sample.input('Tớ dừng vì đã chuyển thêm mà vẫn chưa được thanh toán.\\nChưa hỏi Studio. <b>Chữ thử</b> & tiếng Việt.');sample.do('save-reason');
sample.state.reasonSaved.savedAt='2026-12-05T12:59:19.594Z';
sample.state.runMeta.id='VY-AUTOMATED-SAMPLE-V4';
const html=sample.exportResultHTML().replace('</h1>','</h1><p class="note">Mẫu kiểm tự động · Dữ liệu hư cấu. Sinh bằng VM từ renderer; không phải tệp đã tải từ giao diện.</p>');
fs.writeFileSync('docs/qa/vy-report-v4/sample-automated.html',html);
`;
vm.runInNewContext(harness,{require,console});
