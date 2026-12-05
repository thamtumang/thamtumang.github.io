(() => {
  'use strict';
  const host = document.getElementById('app');
  const storage = window.frameElement?.caTrucStorage;
  const CONTENT_VERSION='ca-vy-social-v2a';
  const makeRunId=()=> 'VY-'+(window.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)).toUpperCase();
  const fresh = () => ({sourceTrackingVersion:1,runMeta:{id:makeRunId(),origin:'new',contentVersion:CONTENT_VERSION},reasonDraft:'',reasonSaved:null,view:'inbox', uiTrail:[], uiLastSource:null, uiChatScroll:0, uiFocusReturn:null, openingVersion:5, roleHintShown:false, sceneSent:[], dossierOpened:false, dossierIntro:null, dossierIntroOpen:false, dossierSelection:[], dossierDraft:null, dossierSent:[], dossierArchive:[], dossierSeen:[], receiptSavedTotal:null, supportIntro:null, supportOpened:false, supportFeedback:null, helpSeen:[], helpShared:[], helpDraft:null, reportDraft:null, reportSnapshot:null, dossierSnapshot:null, scrolls:{}, disclosures:{}, pendingTurn:null, studioVisited:false, review:null, taskReflection:false, reflectionUnread:false, timeline:[], legacy:null, selected:[], taskReturn:'recruiter', messages:[], seen:[], sent:[], asked:[], draft:null,
    sharedReturn:'inbox', uiSharedAtTurn:null, paused:false, stopped:false, verifiedShared:false, extraPaid:false,
    transferPrompt:false, finished:false, receiptSaved:false, chatSaved:false, reported:false,
    dossier:false, giangAsked:false});
  const saved = storage?.load();
  let state = {...fresh(), ...saved};
  if(saved&&!Object.hasOwn(saved,'runMeta')) state.runMeta=null;
  // Coverage is only guaranteed for runs started with this explicit metadata.
  if(saved&&!Object.hasOwn(saved,'sourceTrackingVersion')) state.sourceTrackingVersion=null;
  // Keep the original opening on existing payment-v1 runs; never rewrite their history.
  if(saved&&!Object.hasOwn(saved,'openingVersion')) state.openingVersion=1;
  if(saved&&!Object.hasOwn(saved,'roleHintShown')) state.roleHintShown=true;
  // Older payment-v1 saves have no ordered event log. Keep their facts separate.
  if(saved && !Object.hasOwn(saved,'timeline')) state.legacy=JSON.parse(JSON.stringify(saved));
  if(saved?.dossier&&!Object.hasOwn(saved,'dossierOpened')) state.dossierOpened=true;
  if(saved?.receiptSaved&&!state.receiptSavedTotal) state.receiptSavedTotal=saved.extraPaid?'1.500.000đ':'500.000đ';
  const studio = 'Sao Mai Studio';
  const postQuestion = 'Bài tuyển hỗ trợ nội dung này bên mình đăng phải không ạ?';
  const processQuestion = 'Bạn em được hướng dẫn ứng tiền làm nhiệm vụ, đã chuyển 500k rồi. Bên mình có quy trình này không ạ?';
  const postAnswer = 'Đúng em, bài tuyển hỗ trợ nội dung này do bên mình đăng.';
  const processAnswer = 'Bên mình không tổ chức chương trình ứng tiền làm nhiệm vụ. Cộng tác viên không phải chuyển tiền để được thanh toán.';
  const processReply = 'Ừ, tớ không chuyển thêm nữa. Tớ giữ lại tin nhắn với biên lai để nhờ hỗ trợ.';
  const sources = [
    ['Sức khỏe & Đời sống · 01/04/2024','https://suckhoedoisong.vn/bi-lua-240-trieu-dong-khi-lam-cong-tac-vien-online-169240401084106032.htm'],
    ['Sở Tư pháp Quảng Ngãi · 08/08/2023','https://stp.quangngai.gov.vn/danh-muc-cot-phai/tin-tuc/trat-tu-an-toan-xa-hoi/-viec-nhe-luong-cao-va-cu-lua-tien-ty.html'],
    ['Cảnh báo NCSC · 05/06/2022','https://mst.gov.vn/canh-giac-voi-thu-doan-lua-dao-tuyen-cong-tac-vien-cho-san-thuong-mai-dien-tu-197153805.htm']
  ];
  const helpSources={
    bankHelp:{title:'Ngân hàng nơi Vy đã chuyển tiền',organization:'Vietcombank',date:'05/04/2024',
      url:'https://vietcombank.com.vn/vi-VN/KHCN/Truy-cap-nhanh/Tin-noi-bat/Articles/2024/04/08/CANH-BAO-GIAO-DICH-AN-TOAN',
      label:'Hướng dẫn giao dịch an toàn · Mục tình huống khẩn cấp',
      purpose:'Báo giao dịch nghi bị lừa và hỏi ngân hàng hướng xử lý.',
      quote:'Khi nghi bị lừa, liên hệ ngân hàng qua kênh chính thức để được hướng dẫn; đồng thời trình báo cơ quan Công an.',
      advice:'Mình tìm kênh chính thức của ngân hàng để báo khoản đã chuyển và hỏi cách xử lý nha.',
      reply:'Ừ, tớ sẽ xem kênh của ngân hàng tớ dùng. Mình chưa biết khoản tiền có lấy lại được không.'},
    policeHelp:{title:'Cơ quan Công an nơi lưu trú',organization:'Cục An toàn thông tin · Bộ TT&TT',date:'06/2023',
      url:'https://cdannd1.bocongan.gov.vn/api/Resources/File/2023/cam_nang_nhan_dien_va_phong_tranh_ldtt_7493280830.pdf',
      label:'Cẩm nang nhận diện và phòng chống lừa đảo trực tuyến · Mục IV, trang 39',
      purpose:'Chuẩn bị nội dung sự việc và bằng chứng để trình báo.',
      quote:'Giữ lại bằng chứng, chuẩn bị nội dung sự việc để làm đơn tố giác gửi cơ quan Công an nơi lưu trú.',
      advice:'Mình giữ chứng cứ và chuẩn bị nội dung sự việc để trình báo nha.',
      reply:'Ừ, mình ghi lại sự việc trước. Chuẩn bị xong vẫn còn bước trình báo.'}
  };
  const originalWork = 'Rà lỗi bài viết, sắp xếp hình và hỗ trợ biên tập nội dung trực tuyến.';
  const newWork = 'Ứng tiền thực hiện nhiệm vụ đơn hàng.';
  const excerpts = [
    {source:'Bài tuyển gốc · Sao Mai Studio',quote:originalWork},
    {source:'Thẻ nhiệm vụ · Hương Giang gửi cho Vy',quote:newWork}
  ];
  const evidence = {
    receipt:{source:'Ví học đường · Biên lai',quote:'+45.000đ · Đã nhận',options:[
      'Họ từng trả tiền rồi, chắc làm tiếp được.',
      '45k đã về, nhưng khoản đang đòi thêm vẫn cần kiểm tra.'
    ],replies:[
      'Ừ, lần trước tớ nhận 45k thật. Nhưng yêu cầu ứng tiền này có nằm trong việc Studio tuyển không?',
      'Ừ, mình kiểm tra xem việc ứng tiền có thuộc công việc Studio tuyển không nha.'
    ]},
    post:{source:'Hộp thư Sao Mai Studio',quote:postAnswer,options:[
      'Bài tuyển là thật, chắc lời mời cũng ổn.',
      'Bài là thật. Tớ hỏi tiếp về việc ứng tiền nha.'
    ],replies:[
      'Studio xác nhận bài đăng thôi hay họ xác nhận cả người nhắn cho tớ nữa?',
      'Ừ, hỏi giúp tớ xem bên họ có yêu cầu đó không nha.'
    ]},
    compare:{source:'Đối chiếu hai phần việc',quote:'Bài tuyển gốc và thẻ nhiệm vụ',excerpts,options:[
      'Phần việc mới khác bài tuyển. Tớ hỏi Studio về khoản ứng trước nha.',
      'Cùng nhắc Sao Mai thì chắc vẫn là việc của họ.'
    ],replies:[
      'Ừ, lúc đầu tớ chỉ nhận rà bài. Cậu hỏi giúp tớ phần ứng tiền với.',
      'Tên thì giống, nhưng ai xác nhận phần ứng tiền này là của Studio vậy cậu?'
    ]}
  };
  const groupNames={receipt:'biên lai 45k',post:'xác nhận bài tuyển của Studio',compare:'đối chiếu bài tuyển với thẻ nhiệm vụ'};
  // New dialogue is used only for new runs. Legacy evidence and saved text stay readable.
  function evidenceFor(id) {
    if(state.openingVersion<4) return evidence[id];
    if(id==='receipt') return {...evidence.receipt,
      options:[evidence.receipt.options[0],'45k đã về, nhưng lần này phải ứng tiền. Mình kiểm tra tiếp nha.'],
      replies:state.openingVersion>=5?['Lần trước có tiền về thật. Nhưng việc phải ứng tiền này có nằm trong cách Studio tuyển cộng tác viên không?',evidence.receipt.replies[1]]:evidence.receipt.replies};
    if(id==='post') return {...evidence.post,
      options:[evidence.post.options[0],'Bài là thật. Còn quy trình ứng tiền thì mình chưa biết.'],
      replies:['Họ xác nhận bài đăng thôi, hay cả việc chị ấy đang giao cho tớ?','Ừ, mình hỏi tiếp đúng phần ứng tiền nha.']};
    return evidence[id];
  }
  const viewNames={recruiter:'đoạn chat Vy chia sẻ',post:'bài tuyển gốc',receipt:'biên lai 45k',task:'thẻ nhiệm vụ hỗ trợ đơn hàng',tasks:'bảng nhiệm vụ',transactions:'lịch sử giao dịch'};
  function log(text) { state.timeline.push(text); }
  function currentOpinion(id) {
    for(let i=state.messages.length-1;i>=0;i--) {
      const m=state.messages[i];
      if(m.sent && m.evidenceId===id) return m.choice;
      if(m.sent && m.attachment?.source===evidence[id].source) {
        const choice=evidence[id].options.findIndex(text=>m.text===text||m.text==='Tớ xem lại rồi… '+text);
        if(choice>=0) return choice;
      }
    }
    // A single legacy token is unambiguous; never infer order from two flags.
    const choices=[0,1].filter(choice=>state.sent.includes(id+'-'+choice));
    return choices.length===1?choices[0]:null;
  }
  const hasOpinion=id=>state.sent.some(token=>token.startsWith(id+'-'))||state.messages.some(m=>m.sent&&m.evidenceId===id);
  if(state.draft&&hasOpinion(state.draft.id)) {
    if(currentOpinion(state.draft.id)===state.draft.choice) state.draft=null;
    else state.review=state.draft.id;
  }
  function legacyFacts() {
    const old=state.legacy;if(!old) return [];
    return [
      ...(old.seen||[]).map(id=>'Đã mở '+(viewNames[id]||id)+'.'),
      ...(old.sent||[]).filter(token=>Object.hasOwn(evidence,token.split('-')[0])).map(token=>{
        const [id,choice]=token.split('-');return 'Đã gửi '+groupNames[id]+' kèm nhận định “'+evidence[id].options[Number(choice)]+'”.';
      }),
      ...(old.asked||[]).map(id=>id==='post'?'Đã hỏi Studio và nhận xác nhận bài tuyển do họ đăng.':'Đã hỏi Studio và nhận xác nhận không có quy trình ứng tiền.'),
      ...(old.verifiedShared?['Đã chuyển phản hồi Studio về quy trình và khuyên Vy dừng.']:[]),
      ...(old.paused?['Đã khuyên Vy tạm dừng chuyển thêm.']:[]),
      ...(old.extraPaid?['Vy đã chuyển thêm 1.000.000đ.']:[]),
      ...(old.stopped?['Vy đã xác nhận dừng chuyển thêm.']:[]),
      ...(old.receiptSaved?['Đã lưu chứng từ chuyển tiền.']:[]),
      ...(old.chatSaved?['Đã lưu tin nhắn yêu cầu chuyển thêm.']:[]),
      ...(old.reported?['Đã báo cáo tài khoản Hương Giang trên ViệtBook.']:[]),
      ...(old.dossier?['Đã chuẩn bị hồ sơ mô phỏng, chưa trình báo.']:[])
    ];
  }
  const e = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button = (label,action,id='',cls='') => '<button type="button" data-action="'+action+'" data-id="'+id+'" class="'+cls+'">'+e(label)+'</button>';
  const go = (view,label,cls='') => '<a class="button '+cls+'" href="#'+view+'">'+e(label)+'</a>';
  const actions = (...items) => '<div class="actions">'+items.join('')+'</div>';
  const quotes = attachment => (attachment.excerpts||[attachment]).map(item=>'<blockquote><small>'+e(item.source)+'</small>'+e(item.quote)+'</blockquote>').join('');
  function attachmentView(attachment,compact,disclosure) {
    if(!compact) return quotes(attachment);
    const items=attachment.excerpts||[attachment];
    return '<div class="attachment-preview">'+items.map(item=>'<div><small>'+e(item.source)+'</small><p>'+e(item.quote.length>62?item.quote.slice(0,59)+'…':item.quote)+'</p></div>').join('')+'</div>'+
      '<details class="chat-evidence" data-disclosure="'+disclosure+'" '+(state.disclosures[disclosure]?'open':'')+'><summary>'+e(attachment.kind==='dossier'?'Xem bản đã gửi'+(attachment.itemCount?' · '+attachment.itemCount+' nội dung đính kèm':' · chưa đính kèm'):'Xem căn cứ'+(items.length>1?' · '+items.length+' nguồn':''))+'</summary>'+quotes(attachment)+
      actions(button('Đóng căn cứ','close-evidence'))+'</details>';
  }
  const bubble = (name,text,sent=false,attachment=null,compact=false,disclosure='') => '<article class="bubble'+(sent?' sent':'')+'"><small class="speaker">'+e(name)+'</small><p>'+e(text)+'</p>'+
    (attachment?attachmentView(attachment,compact,disclosure):'')+'</article>';
  const pill = text => '<span class="pill">'+e(text)+'</span>';
  const back = () => go(state.sharedReturn==='club'?'club':'inbox',state.sharedReturn==='club'?'Về hội thoại Sao Mai':'Về hộp thư Vy','primary');
  const save = () => storage?.save(state);
  const current = () => Object.hasOwn(panels,location.hash.slice(1))?location.hash.slice(1):'inbox';
  const total = () => state.extraPaid?'1.500.000đ':'500.000đ';
  // Viewing a summary (including a legacy `finished` flag) is not Vy's decision.
  const decided = () => state.stopped||state.extraPaid;
  const canContinue = () => !decided();
  const ready = () => state.finished||decided()||state.paused||state.messages.length>0;
  const resultLink = () => ready()?go('result',decided()?'Xem kết quả':'Xem tình hình hiện tại',decided()?'':'status-link'):'';
  function navigate(view) {
    if(current()===view) render();
    else location.hash='#'+view;
  }
  function chat(text,reply,attachment=null) {
    state.pendingTurn=state.messages.length;
    state.messages.push({name:'Bạn · Đã gửi',text,sent:true,attachment},{name:'Vy',text:reply});
  }
  function publisher(name,caption,view='') {
    const initials=name.includes('Giang')?'HG':name.includes('Ví học')?'VH':'SM';
    const content='<span class="mark school" aria-hidden="true">'+initials+'</span><span><b>'+e(name)+'</b><small>'+e(caption)+'</small></span>';
    return view?'<a class="publisher source" href="#'+view+'">'+content+'<span class="publisher-visit">Xem trang →</span></a>':'<div class="publisher source">'+content+'</div>';
  }
  function card(view,title,caption) {
    return '<a class="share-card" href="#'+view+'"><span><strong>'+e(title)+'</strong><small>'+e(caption)+'</small></span><span aria-hidden="true">›</span></a>';
  }
  function draft() {
    if(!state.draft) return '';
    const {id,choice} = state.draft, item=evidenceFor(id);
    const revising=hasOpinion(id);
    return '<section class="draft-box"><h3>Bản nháp · Chưa gửi</h3>'+bubble(revising?'Bạn · Sắp gửi sửa ý':'Bạn · Sắp gửi',(revising?'Tớ xem lại rồi… ':'')+item.options[choice],true,item)+
      actions(button('Gửi cho Vy','send-draft','','primary'),button('Đổi nhận định','change-draft'),button('Bỏ bản nháp','discard-draft'))+'</section>';
  }
  function evidenceChoices(id) {
    const item=evidenceFor(id),sent=hasOpinion(id),active=state.review===id;
    if(sent&&!active) return actions(pill('Đã gửi Vy'),button('Xem lại nhận định','review',id));
    const choice=currentOpinion(id);
    if(state.draft?.id===id) return draft()+(sent?actions(button('Đóng bộ soạn','close-review',id)):'');
    return (sent?'<h3>Sửa nhận định · '+e(groupNames[id])+'</h3>'+bubble('Căn cứ đã gửi','',false,item):'')+
      '<p>'+e(sent?'Xem trước nội dung sửa ý':'Gửi cho Vy · Kèm nguồn: '+item.source)+'</p>'+actions(...item.options.map((label,i)=>
        sent&&choice===i?pill('Nhận định hiện tại · '+label):button((sent?'Soạn sửa ý: ':'Gửi Vy: ')+label,sent?'draft':'send-evidence',id+'-'+i)))+
      (state.draft?.id===id?draft():'')+
      (sent?actions(button('Đóng bộ soạn','close-review',id)):'');
  }
  function selectExcerpt(id) {
    const selected=state.selected.includes(id);
    return actions(button(selected?'✓ Đã chọn · Bỏ chọn':'Chọn để đối chiếu','select-excerpt',id,selected?'primary':''));
  }
  function comparison() {
    if(state.draft?.id==='compare') return draft()+(hasOpinion('compare')?actions(button('Đóng bộ soạn','close-review','compare')):'');
    if(hasOpinion('compare')) return evidenceChoices('compare');
    if(!state.selected.length) return '';
    return '<section class="comparison-box"><h3>Đối chiếu phần việc</h3><p>Đang chọn '+state.selected.length+'/2 nội dung</p>'+
      '<ul>'+state.selected.map(id=>'<li>'+e(excerpts[Number(id)].source)+'</li>').join('')+'</ul>'+
      actions(!state.selected.includes('0')?go('post','Chọn nội dung bài tuyển'):'',
        !state.selected.includes('1')?go('task','Chọn nội dung nhiệm vụ'):'',
        state.selected.length?button('Bỏ chọn tất cả','clear-excerpts'):'')+
      (state.selected.length===2?evidenceChoices('compare'):
        (state.draft?.id==='compare'?draft():''))+'</section>';
  }
  function optionalComparison(id) {
    return '<details class="optional-tools" data-disclosure="compare-'+id+'" '+(state.disclosures['compare-'+id]?'open':'')+'><summary>Xem thêm · Đối chiếu phần việc</summary>'+selectExcerpt(id)+comparison()+'</details>';
  }
  function messageEvidence(message) {
    return message.evidenceId||Object.keys(evidence).find(id=>message.sent&&message.attachment?.source===evidence[id].source)||null;
  }
  const sceneLines={
    stop:'Cậu dừng chuyển thêm đã. Mình tìm cách xử lý khoản đã chuyển.',
    studio:'Tớ hỏi Studio xem họ có quy trình này không rồi gửi cậu.',
    request:'Cho tớ xem đoạn họ yêu cầu chuyển thêm mới thanh toán.'
  };
  function sceneRequestLink() {
    return '<a class="button" href="#recruiter" data-focus-request="true">Xem đoạn chat Vy chia sẻ</a>';
  }
  function receiptFollowup() {
    const sent=state.messages.filter(message=>message.sent).at(-1);
    return canContinue()&&!state.verifiedShared&&!state.transferPrompt&&sent&&messageEvidence(sent)==='receipt';
  }
  function sceneChoices() {
    if(state.transferPrompt||state.extraPaid||state.verifiedShared||state.stopped) return '';
    const modern=state.openingVersion>=5;
    return '<section class="reply-options" aria-label="Nhắn lại Vy"><h2>'+e(state.messages.length?'Nhắn Vy':'Trả lời Vy')+'</h2>'+actions(
      button(modern?'Đừng chuyển thêm.':'Đừng chuyển thêm nữa.','scene','stop'),
      !state.paused&&!receiptFollowup()?button(modern?'Để tớ xem chuyện gì đã xảy ra.':'Khoan quyết định. Để tớ xem những gì cậu nhận được.','pause'):'',
      canContinue()?button(modern?'Tớ nghĩ có thể làm tiếp.':'Tớ nghĩ cậu có thể làm tiếp.','risk'):'')+'</section>';
  }
  function sceneFollowup() { return ''; }
  function nextActions() {
    if(state.transferPrompt) return actions(button('Khoan, để tớ kiểm tra lại.','rethink'),button('Ừ, cậu chuyển tiếp đi.','proceed'));
    const follow=dossierFollowup(),replies=sceneChoices();
    const context=state.studioVisited||state.asked.length?go('club',receiptFollowup()?'Quay lại hội thoại Studio':'Quay lại hội thoại Sao Mai'):
      receiptFollowup()?go('post','Xem bài tuyển gốc'):state.seen.includes('post')&&state.messages.length?go('post','Mở lại bài tuyển gốc'):'';
    return actions(context,
      state.stopped||state.extraPaid?go('recover','Giúp Vy xử lý khoản đã chuyển'):'',
      resultLink())+
      replies+(follow?'<details class="optional-tools"><summary>Xem thêm · Bản chuẩn bị thông tin</summary>'+follow+'</details>':'');
  }
  function thread() {
    let html='';
    for(let i=0;i<state.messages.length;i++) {
      const start=i, group=[state.messages[i]];
      if(group[0].sent) while(i+1<state.messages.length&&!state.messages[i+1].sent) group.push(state.messages[++i]);
      html+='<section class="message-turn" data-start="'+start+'" tabindex="-1" aria-label="Lượt trò chuyện">';
      group.forEach((m,offset)=>{
        html+=bubble(m.name,m.text,m.sent,m.attachment,true,'message-'+(start+offset));
        const id=messageEvidence(m),index=start+offset;
        if(id&&!state.messages.slice(index+1).some(later=>messageEvidence(later)===id)) {
          html+='<div class="opinion-tools">'+button('Xem lại nhận định','review',id)+'</div>';
        }
      });
      if(sharedInThread()&&start===state.uiSharedAtTurn) html+=sharedGroup(true);
      if(i===state.messages.length-1) html+='<div class="next-actions">'+nextActions()+'</div>';
      html+='</section>';
    }
    return html;
  }
  function sharedAttachments() {
    const open=(view,label,cls,html)=>'<a class="shared-preview '+cls+'" href="#'+view+'" aria-label="'+e(label)+'">'+html+'<span class="preview-open">Mở xem <span aria-hidden="true">↗</span></span></a>';
    return '<div class="shared-deck">'+
      open('recruiter','Đoạn chat với Hương Giang Vy chia sẻ · Chỉ đọc','chat-attachment',
        '<div class="preview-author"><span class="mark" aria-hidden="true">HG</span><div><strong>Đoạn chat với Hương Giang</strong><small>Vy chia sẻ · Chỉ đọc</small></div></div><p class="mini-message">Em cần làm tiếp bước 1 triệu mới thanh toán được.</p>')+
      open('transactions','Lịch sử giao dịch Tiền đã nhận và đã chuyển','transaction-attachment',
        '<strong>Lịch sử giao dịch</strong><div class="mini-receipt"><p><span>Đã nhận</span><b>+45.000đ</b></p><p><span>Đã chuyển</span><b>−500.000đ</b></p>'+(state.extraPaid?'<p><span>Đã chuyển thêm</span><b>−1.000.000đ</b></p>':'')+'</div>')+
      open('tasks','Bảng nhiệm vụ Hương Giang gửi cho Vy','task-attachment',
        '<strong>Bảng nhiệm vụ</strong><small>Hương Giang gửi cho Vy</small><div class="mini-task"><span>Tiền ứng đã ghi nhận</span><b>'+total()+'</b><span>Trạng thái</span><span>Chờ thanh toán</span></div>')+
      open('post','Bài tuyển gốc Sao Mai Studio','post-attachment',
        '<div class="preview-author"><span class="mark school" aria-hidden="true">SM</span><div><strong>Bài tuyển gốc</strong><small>Sao Mai Studio</small></div></div><p class="mini-post">'+e(originalWork)+'</p>')+'</div>';
  }
  function sharedInThread() {
    return Number.isInteger(state.uiSharedAtTurn)&&state.uiSharedAtTurn>=0&&Boolean(state.messages[state.uiSharedAtTurn]?.sent);
  }
  function sharedGroup(compact=false) {
    const open=state.disclosures.shared===true||(!state.messages.length&&state.disclosures.shared!==false);
    const links=[['recruiter','Chat Hương Giang','Vy chia sẻ · Chỉ đọc'],['transactions','Giao dịch','Tiền nhận và tiền chuyển'],['tasks','Bảng nhiệm vụ','Hương Giang gửi cho Vy'],['post','Bài tuyển gốc','Sao Mai Studio']];
    return '<details class="shared-content" data-disclosure="shared" '+(open?'open':'')+'><summary>Vy đã gửi</summary>'+
      (compact?'<div class="shared-rail">'+links.map(([view,title,caption])=>'<a href="#'+view+'"><strong>'+e(title)+'</strong><small>'+e(caption)+'</small><span aria-hidden="true">→</span></a>').join('')+'</div>':sharedAttachments())+'</details>';
  }
  function inbox() {
    const opening=bubble('Vy',state.openingVersion<3?'Tớ chuyển 500k rồi mà chưa nhận lại được. Bên đó bảo còn một bước nữa.':state.openingVersion>=5?'Tớ chuyển 500k rồi mà chưa nhận lại. Giờ chị ấy bảo chuyển thêm 1 triệu mới thanh toán.':'Tớ chuyển 500k rồi mà chưa nhận lại. Giờ họ bảo chuyển thêm 1 triệu mới thanh toán.')+
      bubble('Vy',state.openingVersion===1?'Tớ thấy không ổn, nhưng bỏ bây giờ thì mất luôn tiền à? Cậu xem giúp tớ với.':state.openingVersion<4?'Tớ thấy chuyện chuyển tiếp không ổn. Nhưng 500k là tiền tớ để dành. Nếu dừng thì khoản đó phải làm sao?':'Lần trước chị ấy trả tớ 45k thật. Hay tớ làm nốt để lấy lại tiền?');
    const long=state.messages.length>0;
    let composer='';
    if(state.review) composer='<section class="opinion-editor">'+evidenceChoices(state.review)+'</section>';
    else if(state.draft) composer=draft();
    return '<div class="inbox-layout"><section class="conversation"><div class="contact-title"><span class="chat-avatar" aria-hidden="true">V</span><div class="contact-person"><h1>Vy</h1><p>Khoản tiền chưa về</p></div><span class="conversation-type">Tin nhắn riêng</span></div>'+
      (!state.roleHintShown&&!long?'<p class="role-hint">Bạn là bạn của Vy. Giúp bạn ấy quyết định có chuyển thêm tiền hay không.</p>':'')+
      (long?'<details class="opening-history" data-disclosure="opening" '+(state.disclosures.opening?'open':'')+'><summary>Tin nhắn mở đầu</summary>'+opening+'</details>':opening)+
      (long?'':nextActions())+
      (sharedInThread()?'':sharedGroup())+
      '<div class="chat-thread">'+thread()+'</div><div class="composer-zone">'+composer+'</div></section></div>';
  }
  function recruiter() {
    const vy=text=>bubble('Vy',text,true);
    return '<h1>Đoạn chat Vy chia sẻ</h1><section class="conversation source-chat shared-chat">'+publisher('Hương Giang','Vy chia sẻ · Chỉ đọc')+
      '<p class="chat-date">Hôm qua</p>'+bubble('Hương Giang','Chị tuyển cộng tác viên nội dung cho Sao Mai Studio.')+
      bubble('Hương Giang','Em rà lỗi bản nháp nội dung này giúp chị nha.')+vy('Em rà xong rồi ạ.')+
      bubble('Hương Giang','Chị trả em 45k tiền làm thử rồi nhé.')+vy('Em nhận được rồi ạ.')+
      '<p class="chat-date" id="recruiter-today" tabindex="-1">Hôm nay</p>'+bubble('Hương Giang','Chị gửi em phần việc tiếp theo.')+
      card('task','Nhiệm vụ hỗ trợ đơn hàng','Hương Giang gửi cho Vy')+
      vy('Ủa, phần này phải chuyển tiền trước hả chị? Em tưởng mình làm nội dung.')+
      bubble('Hương Giang','Đây là phần hỗ trợ đơn hàng bên chị giao thêm.')+
      '<div class="request-context" tabindex="-1" aria-label="Đoạn yêu cầu chuyển thêm và tin nhắn trước đó">'+
      vy('Em chuyển 500k rồi. Sao tiền chưa về ạ?')+
      bubble('Hương Giang','Em cần làm tiếp bước 1 triệu mới thanh toán được.')+'</div>'+
      (state.extraPaid?vy('Em chuyển thêm 1 triệu rồi mà vẫn chưa nhận lại tiền.')+bubble('Hương Giang','Hồ sơ còn thiếu phí xử lý. Em chuyển thêm rồi chị hỗ trợ.'): '')+
      '</section>'+actions(go('post','Kiểm tra quy trình từ bài tuyển gốc'),
        state.stopped?back():go('inbox','Trao đổi với Vy về việc dừng chuyển thêm'),
        !state.stopped&&state.sharedReturn==='club'?back():'')+
      actions(go('giang','Hỏi riêng Hương Giang'),go('report','Báo cáo tài khoản Hương Giang'));
  }
  function transactionSlip(direction,amount,status,description,reference='',view='') {
    const content='<span class="transaction-direction">'+e(direction)+'</span><strong class="transaction-amount">'+e(amount)+'</strong><span class="transaction-state">'+e(status)+'</span><p>'+e(description)+'</p>'+
      (reference?'<small>Mã giao dịch mô phỏng: '+e(reference)+'</small>':'')+(view?'<span class="transaction-open">Xem biên lai →</span>':'');
    return view?'<a class="transaction-slip" href="#'+view+'">'+content+'</a>':'<article class="transaction-slip">'+content+'</article>';
  }
  function transactions() {
    return '<h1>Lịch sử giao dịch Vy chia sẻ</h1><p class="source-caption">Giao dịch mô phỏng · Ví của Vy</p><div class="transaction-list">'+
      transactionSlip('Tiền nhận','+45.000đ','Đã nhận','Tiền công làm thử · Đã vào ví Vy','','receipt')+
      transactionSlip('Tiền chuyển','−500.000đ','Đã chuyển','Ứng tiền làm nhiệm vụ','MP-500-042')+
      transactionSlip(state.extraPaid?'Tiền chuyển':'Yêu cầu chuyển',state.extraPaid?'−1.000.000đ':'1.000.000đ',state.extraPaid?'Đã chuyển':'Chưa chuyển','Bước tiếp theo do Hương Giang yêu cầu')+'</div>'+
      '<p>Tổng đã chuyển '+total()+'. Chưa có khoản hoàn lại. Khoản 45.000đ là tiền công nhận trước đó.</p>'+actions(back());
  }
  function receipt() {
    return '<h1>Biên lai 45k</h1><article class="receipt-document"><header>'+publisher('Ví học đường','Giao dịch mô phỏng')+'</header><p class="transaction-direction">Tiền nhận</p>'+
      '<strong class="amount">+45.000đ</strong><p class="transaction-state">Đã nhận · Đã vào ví Vy</p><dl><dt>Nội dung</dt><dd>Tiền công làm thử</dd><dt>Người nhận</dt><dd>Vy · Tài khoản mô phỏng</dd></dl></article>'+
      evidenceChoices('receipt')+actions(go('transactions','Về lịch sử giao dịch'),back());
  }
  function tasks() {
    return '<h1>Bảng nhiệm vụ Hương Giang gửi cho Vy</h1>'+
      card('task','Nhiệm vụ hỗ trợ đơn hàng','Hương Giang gửi cho Vy')+
      '<article class="artifact artifact-body"><h2>Bảng nhiệm vụ</h2><dl class="result"><dt>Tiền ứng đã ghi nhận</dt><dd>'+total()+
      '</dd><dt>Trạng thái</dt><dd>Chờ thanh toán</dd><dt>Yêu cầu tiếp theo</dt><dd>'+
      (state.extraPaid?'Bổ sung phí xử lý':'Hoàn thành bước ứng thêm 1.000.000đ')+'</dd></dl></article>'+actions(back(),go('transactions','Đối chiếu lịch sử giao dịch'));
  }
  function task() {
    const returnView=Object.hasOwn(panels,state.taskReturn)?state.taskReturn:'recruiter';
    const returnLabels={recruiter:'Về đoạn chat Vy chia sẻ',tasks:'Về bảng nhiệm vụ',post:'Về bài tuyển gốc',inbox:'Về hộp thư Vy',club:'Về hội thoại Sao Mai'};
    return '<h1>Nhiệm vụ hỗ trợ đơn hàng</h1><article class="artifact artifact-body">'+
      publisher('Hương Giang gửi cho Vy','Thẻ nhiệm vụ · Mô phỏng')+
      '<h2>Phần việc</h2><p>'+e(newWork)+'</p>'+
      '<dl class="result"><dt>Khoản ứng</dt><dd>500.000đ</dd><dt>Thanh toán bên gửi mô tả</dt>'+
      '<dd>Hoàn khoản ứng và tiền công sau khi hoàn thành.</dd></dl></article>'+
      optionalComparison('1')+actions(go(returnView,returnLabels[returnView]||'Quay lại','primary'));
  }
  function post() {
    return '<h1>Bài tuyển gốc</h1><article class="artifact event-post"><header>'+publisher(studio,'Bài đăng công khai','page')+'</header>'+
      '<div class="artifact-body"><h2>Tuyển cộng tác viên hỗ trợ nội dung</h2><p>'+e(originalWork)+'</p>'+
      '<p>Gửi mẫu bài qua hộp thư trang. Nhóm nội dung trao đổi yêu cầu và thù lao theo phần việc được nhận.</p>'+
      actions(go('page','Ghé trang Sao Mai Studio','primary'))+'</div></article>'+
      optionalComparison('0')+actions(back());
  }
  function club() {
    const thread=state.asked.map(id=>bubble('Bạn · Đã gửi',id==='post'?postQuestion:processQuestion,true)+'<section class="studio-reply" data-studio-answer="'+id+'" tabindex="-1">'+bubble(studio,id==='post'?postAnswer:processAnswer)+
      (id==='post'?evidenceChoices('post'):actions(state.verifiedShared?pill('Đã gửi phản hồi và lời khuyên dừng'):button('Gửi Vy phản hồi về quy trình ứng tiền và lời khuyên dừng','share-process','','primary')))+'</section>').join('');
    return '<h1>Hộp thư Sao Mai Studio</h1><section class="conversation source-chat">'+publisher(studio,'Hộp thư mở từ bài tuyển gốc')+thread+
      actions(!state.asked.includes('post')?button(postQuestion,'ask','post'):'',
        !state.asked.includes('process')?button(processQuestion,'ask','process'):'')+'</section>'+
      actions(go('recruiter','Xem đoạn chat Vy chia sẻ'),go('inbox','Về hộp thư Vy'));
  }
  function supportChat(text,reply,kind,attachment=null) {
    chat(text,reply,attachment);
    state.messages[state.messages.length-1].supportKind=kind;
    state.supportFeedback=state.messages.length-1;
  }
  function supportReaction() {
    const m=state.messages[state.supportFeedback];
    if(m?.supportKind==='stop'&&current()==='recover') return '<p class="support-reaction stop-confirmation" role="status" tabindex="-1">Vy đã nhắn: “'+e(m.text)+'”</p>';
    return m?.supportKind?'<p class="support-reaction" tabindex="-1">Phản hồi của Vy đã có trong cuộc trò chuyện.</p>':'';
  }
  function supportExit() {
    return actions(go('recover','Về hỗ trợ Vy'),button(decided()?'Xem kết quả':'Xem tình hình hiện tại','support-finish','',decided()?'':'status-link'),go('inbox','Về hộp thư Vy'));
  }
  function recover() {
    const intro=state.messages[state.supportIntro];
    return '<h1>Giúp Vy xử lý khoản đã chuyển</h1><p>Đã chuyển '+total()+'. Chưa xác nhận thu hồi.</p>'+
      (state.supportFeedback===null&&intro?bubble('Vy',intro.text):supportReaction())+
      (state.supportFeedback!==null&&intro?'<details class="support-intro"><summary>Xem lại lời Vy lúc vào hỗ trợ</summary>'+bubble('Vy',intro.text)+'</details>':'')+
      actions(state.stopped?pill('Vy đã xác nhận dừng chuyển thêm'):button('Nhắn Vy dừng chuyển thêm','stop','','primary'))+
      '<div class="support-paths">'+
      card('proofs',state.receiptSaved||state.chatSaved?'Xem lại tin nhắn và giao dịch':'Cùng Vy xem lại tin nhắn và giao dịch','Giữ yêu cầu tiền và chứng từ')+
      card('help',state.helpSeen.length?'Xem lại nơi hỗ trợ khoản đã chuyển':'Tìm nơi hỗ trợ khoản đã chuyển','Đọc hướng dẫn từ nguồn độc lập')+
      card('report',state.reported?'Xem lại báo cáo ViệtBook':'Báo cáo tài khoản trên ViệtBook','Đối tượng: tài khoản Hương Giang')+'</div>'+
      actions(go('dossier','Xem bản chuẩn bị thông tin (tùy chọn)'),button(decided()?'Xem kết quả':'Xem tình hình hiện tại','support-finish','',decided()?'':'status-link'),go('inbox','Về hộp thư Vy'));
  }
  function proofs() {
    return '<h1>Tin nhắn và giao dịch Vy chia sẻ</h1><p>Đã chuyển '+total()+'. Chưa xác nhận thu hồi.</p>'+supportReaction()+
      '<article class="support-artifact"><h2>Chứng từ chuyển tiền</h2><p>500.000đ đã chuyển'+(state.extraPaid?' · thêm 1.000.000đ đã chuyển':'')+'</p>'+
      '<details><summary>Đọc chứng từ đầy đủ</summary><p>MP-500-042 · 500.000đ · Ứng tiền làm nhiệm vụ · Đã chuyển</p>'+
      (state.extraPaid?'<p>MP-1000-043 · 1.000.000đ · Bước tiếp theo · Đã chuyển</p>':'')+
      '<p>Chưa có khoản hoàn lại. 45.000đ là tiền công đã nhận trước, được ghi riêng.</p></details>'+
      actions(state.receiptSaved?pill('Đã lưu chứng từ'):button('Lưu chứng từ chuyển tiền','keep','receiptSaved'))+'</article>'+
      '<article class="support-artifact"><h2>Tin nhắn yêu cầu tiền</h2><p>Hương Giang đòi '+(state.extraPaid?'thêm phí xử lý.':'ứng thêm 1.000.000đ để thanh toán.')+'</p>'+
      '<details><summary>Đọc tin nhắn đầy đủ</summary>'+bubble('Hương Giang','Em cần làm tiếp bước 1 triệu mới thanh toán được.')+
      (state.extraPaid?bubble('Vy','Em chuyển thêm 1 triệu rồi mà vẫn chưa nhận lại tiền.')+bubble('Hương Giang','Hồ sơ còn thiếu phí xử lý. Em chuyển thêm rồi chị hỗ trợ.'):'')+
      actions(go('recruiter','Mở đoạn chat Vy chia sẻ'))+'</details>'+
      actions(state.chatSaved?pill('Đã lưu tin nhắn'):button('Lưu tin nhắn yêu cầu chuyển thêm','keep','chatSaved'))+'</article>'+
      actions(go('help','Tìm nơi hỗ trợ khoản đã chuyển'),go('dossier','Xem bản chuẩn bị thông tin (tùy chọn)'))+supportExit();
  }
  function help() {
    return '<h1>Tìm nơi hỗ trợ khoản đã chuyển</h1><p>Chọn kênh để đọc hướng dẫn. Mở thẻ chưa phải đã liên hệ.</p><div class="support-paths">'+
      Object.entries(helpSources).map(([id,item])=>card(id,item.title,item.purpose)).join('')+'</div>'+supportExit();
  }
  function helpSource(id) {
    const item=helpSources[id];
    return '<h1>'+e(item.title)+'</h1>'+pill('Thẻ kênh hỗ trợ · Mô phỏng')+
      '<article class="support-artifact"><h2>Hướng dẫn từ nguồn độc lập</h2><p>'+e(item.quote)+'</p><p>'+e(item.purpose)+'</p>'+
      '<details><summary>Thông tin để cùng Vy xem lại</summary><p>Trong ca này: ghi lại diễn biến, số tiền '+total()+', mã giao dịch và các bằng chứng đã lưu. Đây là bản ghi mô phỏng, không phải danh sách hồ sơ bắt buộc hay đầy đủ của cơ quan tiếp nhận.</p></details>'+
      '<details><summary>Nguồn hướng dẫn</summary><p>'+e(item.organization)+' · '+e(item.date)+'</p><p>'+e(item.label)+'</p>'+
      '<a href="'+item.url+'" target="_blank" rel="noopener">Đọc nguồn chính thức (ngoài game)</a></details></article>'+
      supportReaction()+
      (state.helpShared.includes(id)?pill('Đã gửi hướng dẫn này cho Vy'):
        state.helpDraft===id?'<section class="draft-box"><h2>Nháp hướng dẫn · Chưa gửi</h2>'+bubble('Bạn · Sắp gửi',item.advice,true,{source:item.organization,quote:item.quote})+
          actions(button('Gửi hướng dẫn cho Vy','share-help',id,'primary'),button('Bỏ nháp hướng dẫn','cancel-help',id))+'</section>':
          '<section class="guidance-send"><p>'+e(item.advice)+'</p>'+actions(button('Gửi Vy hướng dẫn này','send-help',id))+'</section>')+
      actions(go('dossier','Xem bản chuẩn bị thông tin (tùy chọn)'),go('help','Chọn kênh khác'))+
      '<p class="small">Ca này không gọi điện, gửi biểu mẫu hay xác nhận ngân hàng/cơ quan đã tiếp nhận. Chưa có kết quả về khoản tiền.</p>'+supportExit();
  }
  const dossierLabels={receipt45:'Biên lai nhận 45.000đ',transfers:'Chứng từ khoản đã chuyển',demands:'Tin nhắn yêu cầu tiền',post:'Bài tuyển gốc của Studio',studioPost:'Studio xác nhận bài tuyển',studioProcess:'Studio trả lời về ứng tiền'};
  function dossierItems() {
    const items={
      receipt45:{title:dossierLabels.receipt45,source:'Ví học đường · Tiền công làm thử',quote:'+45.000đ · Đã nhận · Tiền đã vào ví Vy.',
        role:'Thể hiện khoản công Vy từng nhận.',limit:'Không thể hiện khoản đã chuyển hoặc bảo đảm lần tiếp theo được thanh toán.',kept:false},
      transfers:{title:dossierLabels.transfers,source:'Chứng từ Vy chia sẻ · Mô phỏng',
        quote:'MP-500-042 · 500.000đ · Ứng tiền làm nhiệm vụ · Đã chuyển.'+(state.extraPaid?' MP-1000-043 · 1.000.000đ · Bước tiếp theo · Đã chuyển.':''),
        role:'Thể hiện '+total()+' đã chuyển qua '+(state.extraPaid?'hai giao dịch.':'một giao dịch.'),limit:'Riêng chứng từ chưa thể hiện lời mời và điều kiện đòi tiền.',kept:state.receiptSaved},
      demands:{title:dossierLabels.demands,source:'Đoạn chat Vy và Hương Giang · Chỉ đọc',
        quote:'Hương Giang gửi nhiệm vụ ứng 500.000đ, mô tả hoàn khoản ứng và tiền công sau khi hoàn thành. Sau khi Vy chuyển 500.000đ, Giang nhắn: “Em cần làm tiếp bước 1 triệu mới thanh toán được.”'+
          (state.extraPaid?' Vy đã chuyển thêm 1.000.000đ. Giang tiếp tục đòi phí xử lý.':' Khoản 1.000.000đ này chưa chuyển.'),
        role:'Thể hiện yêu cầu tiền và điều kiện gắn với thanh toán.',limit:'Không tự chứng minh tiền đã chuyển hay danh tính thật người đứng sau tài khoản.',kept:state.chatSaved},
      post:{title:dossierLabels.post,source:'Sao Mai Studio · Bài đăng công khai',quote:originalWork+' Gửi mẫu bài qua hộp thư trang.',
        role:'Bổ sung bối cảnh phần việc tuyển công khai.',limit:'Bài thật chưa xác nhận lời mời riêng hoặc quy trình ứng tiền.',kept:false}
    };
    if(state.asked.includes('post')) items.studioPost={title:dossierLabels.studioPost,source:'Hộp thư Sao Mai Studio',quote:postAnswer,
      role:'Xác nhận bài tuyển thuộc Studio.',limit:'Chưa xác nhận người nhắn riêng đại diện Studio hoặc khoản ứng tiền.',kept:false};
    if(state.asked.includes('process')) items.studioProcess={title:dossierLabels.studioProcess,source:'Hộp thư Sao Mai Studio',quote:processAnswer,
      role:'Xác nhận phạm vi quy trình ứng tiền của Studio.',limit:'Chưa xác minh danh tính thật của Hương Giang hoặc thu hồi khoản tiền.',kept:false};
    return items;
  }
  function dossierKey(data,includeKept=false) {
    if(!data) return null;
    return JSON.stringify({amount:data.amount,selected:data.selected,attachments:data.attachments?.map(item=>({id:item.id,quote:item.quote,...(includeKept?{kept:item.kept}:{})}))});
  }
  function dossierData() {
    const items=dossierItems(),selected=Object.keys(items).filter(id=>state.dossierSelection.includes(id));
    return {schema:2,amount:total(),selected,summary:'Vy nhận 45.000đ tiền công làm thử, sau đó ứng 500.000đ theo nhiệm vụ.'+
      (state.extraPaid?' Vy đã chuyển thêm 1.000.000đ nhưng vẫn chưa được thanh toán.':' Vy chưa chuyển khoản 1.000.000đ đang bị yêu cầu.')+
      ' Tổng đã chuyển '+total()+', chưa xác nhận thu hồi. Khoản 45.000đ được ghi riêng.',
      attachments:selected.map(id=>({id,...items[id]}))};
  }
  function dossierCoverage(data) {
    const ids=data.selected||[];
    return ids.includes('transfers')?(ids.includes('demands')?'Có chứng từ khoản đã chuyển và nội dung yêu cầu tiền.':'Có chứng từ khoản đã chuyển; chưa kèm lời yêu cầu tiền.'):
      ids.includes('demands')?'Có lời yêu cầu tiền; chưa kèm chứng từ khoản đã chuyển.':'Chưa kèm chứng từ khoản đã chuyển hoặc lời yêu cầu tiền.';
  }
  function dossierVersions(data) {
    return {
      sent:state.dossierSent.findIndex(record=>dossierKey(record)===dossierKey(data)),
      kept:state.dossier?[...state.dossierArchive,state.dossierSnapshot].findIndex(record=>record&&dossierKey(record,true)===dossierKey(data,true)):-1
    };
  }
  function dossierPreviewLine(item,data) {
    if(item.id==='transfers') return data.amount+' · '+(item.quote.includes('MP-1000-043')?'2 giao dịch':'1 giao dịch')+' mô phỏng';
    if(item.id==='receipt45') return '+45.000đ · Tiền công đã nhận';
    if(item.id==='demands') return data.amount==='1.500.000đ'?'Yêu cầu ứng tiền và phí xử lý tiếp theo':'Ứng 500k rồi bị yêu cầu chuyển tiếp 1 triệu';
    if(item.id==='post') return 'Công việc hỗ trợ nội dung · Bài đăng công khai';
    return item.id==='studioPost'?'Studio xác nhận bài tuyển do họ đăng':'Studio không tổ chức quy trình ứng tiền';
  }
  function dossierBody(data,scope='draft') {
    if(data?.schema!==2) return '<p>Bản từ trước cập nhật; chưa ghi các lựa chọn đính kèm theo cơ chế mới.</p>'+
      (data?'<p>Tổng ghi trong bản: '+e(data.amount||'chưa lưu chi tiết')+'. '+(data.receipts?'Có chứng từ theo trạng thái cũ. ':'')+(data.chat?'Có tin nhắn theo trạng thái cũ.':'')+'</p>':'');
    return '<p class="small">Tóm tắt tự điền từ diễn biến</p><p>'+e(data.summary)+'</p><div class="dossier-documents">'+data.attachments.map(item=>{
      const disclosure='dossier-read-'+scope+'-'+data.amount+'-'+item.id;
      return '<details class="dossier-document" data-disclosure="'+e(disclosure)+'" '+(state.disclosures[disclosure]?'open':'')+'><summary><strong>'+e(item.title)+'</strong><span class="document-preview">'+e(dossierPreviewLine(item,data))+'</span><span class="document-toggle"><span class="when-closed">Xem đầy đủ</span><span class="when-open">Thu gọn</span></span></summary>'+
        '<div class="document-full"><p class="small">'+e(item.source)+'</p><blockquote>'+e(item.quote)+'</blockquote><p><b>Làm rõ:</b> '+e(item.role)+'</p><p><b>Giới hạn:</b> '+e(item.limit)+'</p>'+
        (['transfers','demands'].includes(item.id)?'<p class="small">'+(item.kept?'Đã lưu riêng khi tạo bản này.':'Chưa lưu riêng khi tạo bản này.')+'</p>':'')+
        actions(button('Thu gọn tài liệu','close-evidence'))+'</div></details>';
    }).join('')+'</div>'+(!data.attachments.length?'<p>Chưa đính kèm nội dung nào.</p>':'');
  }
  function dossierSentHistory() {
    if(!state.dossierSent.length) return '';
    const sentMessages=state.messages.map((m,index)=>({m,index})).filter(({m})=>m.dossierVersion);
    return '<details class="dossier-history"><summary>Bản đã gửi trước đó · '+state.dossierSent.length+' bản</summary>'+state.dossierSent.map((record,i)=>{
      const kept=dossierVersions(record).kept;
      const message=sentMessages[i]?.index??-1;
      const reply=message>=0?state.messages[message+1]:null;
      return '<details class="dossier-sent-record"><summary>Bản gửi '+(i+1)+(kept>=0?' · Đã lưu ở bản lưu '+(kept+1):' · Chưa lưu phiên bản này')+'</summary>'+dossierBody(record,'sent-'+i)+
        (reply?.supportKind==='dossier-review'?'<section class="support-reaction"><small>Phản hồi của Vy về bản gửi '+(i+1)+'</small>'+bubble('Vy',reply.text)+'</section>':'')+'</details>';
    }).join('')+actions(go('inbox','Xem lịch sử trong hộp thư Vy'))+'</details>';
  }
  function dossierReply(data) {
    const ids=data.selected;
    if(!ids.includes('transfers')) {
      if(ids.includes('demands')) return 'Có lời yêu cầu rồi. Còn chứng từ khoản đã chuyển nữa.';
      if(ids.includes('receipt45')) return 'Cái này cho thấy lần trước tớ có nhận tiền. Còn khoản tớ đã chuyển thì mình chưa kèm.';
      if(ids.includes('post')) return 'Bài này cho thấy công việc ban đầu. Còn chứng từ khoản đã chuyển thì mình chưa kèm.';
      return 'Bản này chưa kèm chứng từ khoản tớ đã chuyển. Mình xem lại phần đó nha?';
    }
    if(!ids.includes('demands')) return 'Có khoản chuyển rồi. Mình kèm đoạn họ yêu cầu tiền để rõ vì sao tớ chuyển nha?';
    return ids.includes('post')?'Mình có cả khoản đã chuyển và lời yêu cầu tiền rồi. Bài tuyển thêm bối cảnh, chưa xác nhận lời mời riêng.':'Mình có cả khoản đã chuyển và lời yêu cầu tiền rồi.';
  }
  function dossierFollowup() {
    if(state.messages.at(-1)?.supportKind!=='dossier-review') return '';
    const data=state.dossierSent.at(-1);if(!data) return '';
    const missing=!data.selected.includes('transfers')?'transfers':!data.selected.includes('demands')?'demands':null;
    return actions(missing?button(missing==='transfers'?'Bổ sung chứng từ đã chuyển':'Bổ sung tin nhắn yêu cầu tiền','dossier-supplement',missing):'',
      go('dossier','Xem bản đã gửi'),dossierVersions(data).kept>=0?pill('Bản gửi '+state.dossierSent.length+' · Đã lưu ở bản lưu '+(dossierVersions(data).kept+1)):
      data.amount===total()?button('Lưu bản đã gửi này','dossier-save',String(state.dossierSent.length-1)):'');
  }
  function dossierStatus() {
    const latest=state.dossierSent.at(-1),saved=state.dossierSnapshot;
    return '<details class="dossier-status"><summary>Chi tiết bản chuẩn bị</summary>'+
      '<p>Đang chọn: '+e(state.dossierSelection.map(id=>dossierLabels[id]).join('; ')||'chưa chọn nội dung')+'. Việc chọn chưa phải gửi hoặc lưu.</p>'+
      (state.dossierDraft&&dossierKey(state.dossierDraft)!==dossierKey(latest)?'<p>Có bản nháp chưa gửi Vy.</p>':'')+
      (latest?'<p>Đã gửi Vy xem: '+e(latest.selected.map(id=>dossierLabels[id]).join('; ')||'bản chưa đính kèm')+'. '+e(dossierCoverage(latest))+'</p>':'<p>Chưa gửi Vy bản nháp theo cơ chế đính kèm mới.</p>')+
      (state.dossierSent.length>1?'<p>Có '+(state.dossierSent.length-1)+' lần sửa/bổ sung đã gửi Vy.</p>':'')+
      (saved||state.dossier?'<p>Bản đã lưu '+(saved?.amount?e(saved.amount):'từ lượt cũ')+(saved?.amount&&saved.amount!==total()?' khác tổng hiện tại '+total():'')+'.</p>':'<p>Chưa lưu bản chuẩn bị.</p>')+
      '<p>Các bản này chưa gửi ngân hàng hoặc cơ quan Công an.</p></details>';
  }
  function dossier() {
    const items=dossierItems(),data=state.dossierDraft,latest=state.dossierSent.at(-1),saved=state.dossierSnapshot;
    const stale=data&&data.amount!==total();
    const intro=state.messages[state.dossierIntro];
    const selection=Object.entries(items).map(([id,item])=>'<article class="dossier-item" data-item="'+id+'"><h3>'+e(item.title)+'</h3><p class="small">'+e(item.source)+'</p>'+
      '<details data-disclosure="dossier-'+id+'" data-dossier-item="'+id+'" '+(state.disclosures['dossier-'+id]?'open':'')+'><summary>Xem nội dung</summary><p>'+e(item.quote)+'</p></details>'+
      '<p class="small">'+(item.kept?'Đã lưu riêng.':id==='transfers'&&state.receiptSavedTotal?'Đã lưu riêng chứng từ ở mốc '+e(state.receiptSavedTotal)+'; có khoản mới chưa lưu.':'Chưa lưu riêng; có thể dùng từ nội dung Vy chia sẻ.')+'</p>'+
      '<label class="dossier-check"><input type="checkbox" data-action="dossier-toggle" data-id="'+id+'" '+(state.dossierSelection.includes(id)?'checked':'')+' aria-label="Đính kèm '+e(item.title)+'">Đính kèm nội dung này</label></article>').join('');
    return '<h1>Cùng Vy chuẩn bị thông tin</h1><p>Chọn nội dung giúp làm rõ khoản Vy đã chuyển và yêu cầu chuyển thêm.</p>'+
      (intro?(state.dossierIntroOpen?bubble('Vy',intro.text):'<details><summary>Xem lời Vy khi bắt đầu</summary>'+bubble('Vy',intro.text)+'</details>'):'')+
      '<p class="small">Đính kèm không đồng nghĩa lưu riêng chứng cứ. Phần chuẩn bị này chưa gửi ngân hàng hoặc cơ quan Công an.</p>'+
      (saved&&saved.amount!==total()?'<p class="notice">Bản đã lưu ghi '+e(saved.amount)+'. Lượt hiện tại đã chuyển '+total()+'. Bản cũ được giữ nguyên; hãy xem lại số tiền và chứng từ khi cập nhật.</p>':'')+
      (state.dossier&&saved?.schema!==2?'<p class="notice">Bản từ trước cập nhật vẫn được giữ. Chưa có lựa chọn đính kèm mới được tự gán.</p>':'')+
      '<details class="dossier-sources" '+(!data?'open':'')+'><summary>Chọn hoặc bỏ nội dung đính kèm</summary><div class="dossier-grid">'+selection+'</div></details>'+
      (!data?actions(button('Xem bản nháp','dossier-preview','','primary')):(()=>{
        const versions=dossierVersions(data),sent=versions.sent>=0,kept=versions.kept>=0;
        return '<section class="draft-box dossier-preview" tabindex="-1"><header class="dossier-state"><h2>'+(!sent&&!kept?'Bản nháp mới':'Bản chuẩn bị đang xem')+'</h2><p>'+ (sent?'Đã gửi Vy · Bản gửi '+(versions.sent+1):'Chưa gửi Vy')+' · '+(kept?'Đã lưu · Bản lưu '+(versions.kept+1):'Chưa lưu phiên bản này')+'</p></header>'+dossierBody(data)+
          (!stale&&dossierKey(data,true)!==dossierKey(dossierData(),true)?'<p class="small">Nội dung hoặc trạng thái lưu riêng hiện tại đã khác nháp này.</p>'+actions(button('Lấy thay đổi hiện tại vào nháp','dossier-preview')):'')+
          (stale?'<p class="notice">Bản đang xem ghi '+e(data.amount)+'; tổng hiện tại là '+total()+'. Cần cập nhật nháp trước khi gửi hoặc lưu.</p>'+actions(button('Cập nhật nháp theo lượt hiện tại','dossier-preview','','primary')):
            actions(!sent?button('Gửi Vy xem bản nháp','dossier-send','','primary'):'',!kept?button(state.dossier?'Lưu thành phiên bản mới':'Lưu phiên bản này','dossier-save'):''))+
          actions(button('Đổi lựa chọn','dossier-edit'),button(sent||kept?'Đóng phần xem':'Hủy bản nháp','dossier-cancel'))+'</section>';
      })())+
      dossierSentHistory()+
      (state.dossier?'<details class="dossier-saved"><summary>Bản đã lưu · '+(state.dossierArchive.length+1)+' phiên bản</summary>'+[...state.dossierArchive,saved].map((record,i)=>'<article><h3>Bản lưu '+(i+1)+(i===state.dossierArchive.length?' · gần nhất':' · trước đó')+'</h3><p class="small">'+(record&&dossierVersions(record).sent>=0?'Đã gửi Vy ở bản gửi '+(dossierVersions(record).sent+1):'Chưa ghi nhận gửi Vy phiên bản này')+'</p>'+dossierBody(record,'saved-'+i)+'</article>').join('')+'</details>':'')+
      actions(go('proofs','Xem lại chứng cứ'),go('help','Xem hướng dẫn hỗ trợ'))+supportExit();
  }
  function makeReport() {
    return {amount:total(),text:'Tài khoản Hương Giang tự nhận tuyển cộng tác viên cho Sao Mai Studio, hướng dẫn Vy ứng tiền. Vy đã chuyển '+total()+' nhưng chưa được thanh toán và vẫn bị yêu cầu chuyển thêm. Đề nghị ViệtBook xem xét tài khoản gửi yêu cầu tiền.'};
  }
  function report() {
    const draft=state.reportDraft;
    return '<h1>Báo cáo tài khoản Hương Giang</h1>'+publisher('Hương Giang','Tài khoản gửi lời mời và yêu cầu ứng tiền')+
      (state.reported?'<p>'+pill('Đã gửi báo cáo mô phỏng · Chưa có kết quả xử lý')+'</p><details><summary>Xem nội dung đã báo cáo</summary><p>'+e(state.reportSnapshot?.text||'Báo cáo từ lượt đã lưu trước cập nhật; chưa có nội dung chi tiết lưu kèm.')+'</p></details>':
        draft?'<section class="draft-box"><h2>Xem trước báo cáo · Chưa gửi</h2><p><b>Đối tượng:</b> tài khoản Hương Giang, không phải bài tuyển của Studio.</p><p>'+e(draft.text)+'</p>'+
          (draft.amount!==total()?'<p>Lượt chơi đã có giao dịch mới. Cần cập nhật nháp trước khi gửi.</p>'+actions(button('Cập nhật nháp báo cáo','draft-report')):
          actions(button('Xác nhận gửi báo cáo mô phỏng','report','','primary')))+actions(button('Hủy báo cáo','cancel-report'))+'</section>':
          actions(button('Soạn báo cáo tài khoản','draft-report','','primary')))+
      supportReaction()+'<p class="small">Báo cáo ViệtBook khác với trình báo cơ quan chức năng và không xác nhận thu hồi tiền.</p>'+supportExit();
  }
  function endingState() {
    const kind=state.extraPaid?'extra':state.verifiedShared&&state.stopped?'verified':state.stopped?'stopped':state.paused?'paused':'undecided';
    const outcomes={
      extra:{title:'Vy đã chuyển thêm 1 triệu',reply:state.stopped?'Tớ không chuyển thêm nữa. Mình xem cách xử lý khoản đã chuyển nha.':'Tớ vẫn chưa biết phải xử lý thế nào.',
        lesson:'Khoản đã chuyển trước đó không làm yêu cầu chuyển tiếp trở nên an toàn.'},
      verified:{title:'Vy dừng sau khi kiểm tra với Studio',reply:'Ừ, tớ không chuyển thêm nữa.',
        lesson:'Phản hồi Studio giúp đối chiếu quy trình. Bài tuyển thật và khoản 45.000đ đã nhận không xác nhận lời mời ứng tiền.'},
      stopped:{title:'Vy đã dừng chuyển thêm',reply:'Tớ không chuyển thêm nữa. Nhưng 500k vẫn chưa về.',
        lesson:state.asked.includes('process')?'Dừng chuyển thêm giúp tránh tăng thiệt hại. Phản hồi Studio vẫn cần được chuyển cho Vy.':'Dừng chuyển thêm giúp tránh tăng thiệt hại. Yêu cầu ứng tiền vẫn chưa được kiểm tra qua Studio.'},
      paused:{title:'Vy đang chờ kiểm tra',reply:'Ừ, tớ chờ. Tớ chưa chuyển thêm.',
        lesson:'Tạm dừng tạo thời gian kiểm tra yêu cầu trước khi quyết định.'},
      undecided:{title:'Vy vẫn đang phân vân',reply:'Tớ vẫn chưa biết nên làm gì tiếp.',
        lesson:'Giữ chứng cứ hoặc báo cáo tài khoản chưa thay cho quyết định về lần chuyển tiếp theo.'}
    };
    return {kind,...outcomes[kind],amount:total(),stopped:state.stopped,verified:state.verifiedShared};
  }
  function endingInvitation() {
    if(!state.stopped) return {view:'recover',label:'Nhắn Vy về việc dừng chuyển thêm'};
    const seen=state.helpSeen.filter(id=>Object.hasOwn(helpSources,id));
    if(!seen.length) return {view:'help',label:'Tìm nơi hỗ trợ khoản đã chuyển'};
    if(!state.helpShared.length) return {view:seen.length===1?seen[0]:'help',label:'Xem lại hướng dẫn để gửi Vy'};
    if(!state.receiptSaved||!state.chatSaved) return {view:'proofs',label:'Cùng Vy xem lại chứng cứ'};
    return {view:'recover',label:'Xem lại phần hỗ trợ'};
  }
  // Reflection is post-feedback and separate from the simulated conversation/actions.
  function caseContext() {
    const ending=endingState();
    const interpretations=state.messages.filter(m=>m.sent&&messageEvidence(m)).map(m=>({
      text:m.text,source:m.attachment?.source||groupNames[messageEvidence(m)],
      sources:(m.attachment?.excerpts||[]).map(item=>item.source),revised:Boolean(m.revised)
    }));
    return {
      outcome:{kind:ending.kind,title:ending.title,amount:ending.amount,stopped:state.stopped,paused:state.paused,verifiedShared:state.verifiedShared,extraPaid:state.extraPaid},
      events:[...state.timeline],legacyHistory:Boolean(state.legacy),
      sourceTrackingVersion:state.sourceTrackingVersion,
      opened:state.seen.filter(id=>Object.hasOwn(viewNames,id)).map(id=>viewNames[id]),
      studioQuestions:state.asked.map(id=>({question:id==='post'?postQuestion:processQuestion,answer:id==='post'?postAnswer:processAnswer})),
      processForwarded:state.verifiedShared,interpretations,
      unmatchedEvidenceFlags:[...new Set(state.sent.map(token=>token.split('-')[0]).filter(id=>Object.hasOwn(groupNames,id)&&!state.messages.some(m=>m.sent&&messageEvidence(m)===id)))].map(id=>groupNames[id]),
      support:{receiptSaved:state.receiptSaved,receiptSavedTotal:state.receiptSavedTotal,chatSaved:state.chatSaved,
        helpRead:state.helpSeen.filter(id=>Object.hasOwn(helpSources,id)).map(id=>helpSources[id].title),
        helpShared:state.helpShared.filter(id=>Object.hasOwn(helpSources,id)).map(id=>helpSources[id].title),
        reported:state.reported,reportAmount:state.reportSnapshot?.amount||null,
        dossierSaved:state.dossier,dossierAmount:state.dossierSnapshot?.amount||null,dossierSentCount:state.dossierSent.length}
    };
  }
  // Coverage metadata is not a gameplay change; do not stale an old reason merely on upgrade.
  const contextFacts = data => {const {sourceTrackingVersion,...facts}=data;return facts;};
  const reasonStale = () => Boolean(state.reasonSaved&&JSON.stringify(contextFacts(state.reasonSaved.context))!==JSON.stringify(contextFacts(caseContext())));
  const canSaveReason = () => Boolean(state.reasonDraft.trim()&&(!state.reasonSaved||state.reasonDraft!==state.reasonSaved.text||reasonStale()));
  function reasonStatus() {
    if(!state.reasonSaved) return state.reasonDraft?'Đang soạn · Chưa lưu lí do.':'Chưa lưu lí do.';
    if(state.reasonDraft!==state.reasonSaved.text) return 'Đang soạn thay đổi · Chưa lưu. Lí do đã lưu vẫn được giữ.';
    return reasonStale()?'Lí do đã lưu thuộc diễn biến trước; chưa lưu theo diễn biến hiện tại.':'Đã lưu lí do cho diễn biến hiện tại.';
  }
  function formatSavedReasonTime(value) {
    if(typeof value!=='string') return null;
    const match=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,3})?(Z|[+-](\d{2}):(\d{2}))$/.exec(value);
    if(!match) return null;
    const [,year,month,day,hour,minute,second,zone,offsetHour,offsetMinute]=match;
    if(+month<1||+month>12||+day<1||+day>new Date(Date.UTC(+year,+month,0)).getUTCDate()||+hour>23||+minute>59||+second>59||zone!=='Z'&&(+offsetHour>23||+offsetMinute>59)) return null;
    const date=new Date(value);if(!Number.isFinite(date.getTime())) return null;
    const parts=Object.fromEntries(new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(date).map(item=>[item.type,item.value]));
    return parts.hour+':'+parts.minute+':'+parts.second+', ngày '+parts.day+'/'+parts.month+'/'+parts.year+' · Giờ Việt Nam';
  }
  function reasonSaveTime(record) {
    const text=formatSavedReasonTime(record.savedAt);
    return '<p>Thời điểm lưu lí do: '+e(text||'không có dữ liệu')+'.</p>'+
      (typeof record.savedAt==='string'&&record.savedAt?'<details class="reason-time-origin"><summary>Timestamp gốc để đối chiếu</summary><p class="text">'+e(record.savedAt)+'</p></details>':'');
  }
  function reflectionEditor() {
    const record=state.reasonSaved,stale=reasonStale();
    return '<details class="decision-reflection" data-disclosure="reason" '+(state.disclosures.reason?'open':'')+'><summary>Ghi lí do quyết định · Tùy chọn</summary><div class="reason-editor">'+
      '<p id="reason-context-label">Lí do được ghi sau khi đã xem phản hồi của ca.</p><label for="decision-reason">Chi tiết hoặc nguồn nào ảnh hưởng đến quyết định của em? Vì sao?</label>'+
      '<textarea id="decision-reason" data-reason-draft maxlength="500" rows="4" aria-describedby="reason-context-label reason-counter">'+e(state.reasonDraft)+'</textarea>'+
      '<p class="small" id="reason-counter">'+state.reasonDraft.length+'/500 kí tự</p><p class="small">Không cần ghi tên, lớp hoặc thông tin cá nhân.</p>'+
      '<p class="reason-status" role="status" tabindex="-1">'+e(reasonStatus())+'</p>'+actions('<button type="button" data-action="save-reason" '+(!canSaveReason()?'disabled':'')+'>'+e(stale?'Lưu lí do theo diễn biến hiện tại':'Lưu lí do')+'</button>')+
      (record?'<details class="reason-saved"><summary>Xem lí do đã lưu</summary><pre>'+e(record.text)+'</pre><p>Ngữ cảnh lúc lưu: '+e(record.context.outcome.title)+' · '+e(record.context.outcome.amount)+' đã chuyển, chưa xác nhận thu hồi.</p>'+reasonSaveTime(record)+'</details>':'')+
      (stale?'<p class="notice">Lí do đã lưu được ghi trước những thay đổi tiếp theo của lượt. Bản cũ giữ ngữ cảnh lúc lưu; chưa gắn với kết quả mới.</p>':'')+'</div></details>';
  }
  function updateReasonDraft(value) {
    if(current()!=='result'||!ready()) return;
    state.reasonDraft=String(value).slice(0,500);save();
    const status=host.querySelector('.reason-status'),counter=host.querySelector('#reason-counter'),submit=host.querySelector('[data-action="save-reason"]');
    if(status) status.textContent=reasonStatus();
    if(counter) counter.textContent=state.reasonDraft.length+'/500 kí tự';
    if(submit) {submit.disabled=!canSaveReason();submit.textContent=reasonStale()?'Lưu lí do theo diễn biến hiện tại':'Lưu lí do';}
  }
  const resultList = (items,empty) => items.length?'<ul>'+items.map(text=>'<li>'+e(text)+'</li>').join('')+'</ul>':'<p>'+e(empty)+'</p>';
  function contextReport(data) {
    const o=data.outcome,s=data.support;
    return '<h2>Quyết định và tiền</h2><p>'+e(o.title)+'</p><p><strong>Tổng đã chuyển: '+e(o.amount)+'. Chưa xác nhận thu hồi.</strong></p>'+
      '<p>45.000đ tiền công đã nhận trước ghi riêng, không trừ vào tổng đã chuyển.</p><p>'+e(o.stopped?'Vy đã xác nhận dừng chuyển thêm.':o.paused?'Vy đang chờ kiểm tra; chưa chốt dừng.':'Vy chưa xác nhận dừng chuyển thêm.')+'</p>'+
      '<h2>Diễn biến theo thứ tự được lưu</h2><p>Chỉ liệt kê lịch sử hiện có; không dựng thêm sự kiện hoặc thời điểm.</p>'+
      (data.legacyHistory?'<p class="note">Lượt cũ thiếu lịch sử thứ tự đầy đủ. Các dấu trạng thái bên dưới không được xếp thành chuỗi trước/sau.</p>':'')+
      (data.events.length?'<ol>'+data.events.map(text=>'<li>'+e(text)+'</li>').join('')+'</ol>':'<p>Không có dữ liệu về thứ tự hành động được lưu.</p>')+
      '<h2>Nguồn thông tin đã mở để tìm hiểu tình huống</h2><p>Mục này theo dõi bài tuyển, đoạn chat Vy chia sẻ, lịch sử giao dịch, biên lai 45k, bảng và thẻ nhiệm vụ. Mở nguồn chưa xác nhận đã đọc đầy đủ hoặc hiểu đúng. Lưu chứng cứ và mở/gửi hướng dẫn hỗ trợ được ghi riêng ở phần ứng phó.</p>'+
      (data.sourceTrackingVersion!==1&&data.opened.length?'<p class="note">Lượt cũ chưa có dữ liệu ghi nhận đầy đủ; chỉ liệt kê các nguồn còn được ghi nhận.</p>':'')+
      resultList(data.opened,data.sourceTrackingVersion===1?'Chưa ghi nhận mở các nguồn thuộc mục này.':'Không đủ dữ liệu để xác định các nguồn đã mở.')+
      '<h2>Câu hỏi đã gửi Studio và câu trả lời đã nhận</h2>'+(data.studioQuestions.length?data.studioQuestions.map(item=>'<article><p><b>Đã hỏi:</b> '+e(item.question)+'</p><p><b>Studio trả lời:</b> '+e(item.answer)+'</p></article>').join(''):'<p>Chưa ghi nhận câu hỏi đã gửi Studio.</p>')+
      '<p><b>Chuyển phản hồi quy trình cho Vy:</b> '+(data.processForwarded?'Đã gửi.':'Chưa ghi nhận gửi.')+'</p><p>Studio chỉ xác nhận quy trình của Studio; danh tính thật người đứng sau tài khoản Hương Giang chưa được xác minh.</p>'+
      '<h2>Nhận định kèm căn cứ đã gửi Vy</h2>'+(data.interpretations.length?data.interpretations.map(item=>'<article><p><b>'+e(item.revised?'Đã sửa ý':'Đã gửi')+' · '+e(item.source)+'</b></p>'+(item.sources.length?'<p>Nguồn kèm: '+e(item.sources.join('; '))+'</p>':'')+'<p class="text">'+e(item.text)+'</p></article>').join(''):'<p>Chưa ghi nhận nhận định kèm căn cứ được gửi cho Vy.</p>')+
      (data.unmatchedEvidenceFlags.length?'<p class="note">Lượt cũ chỉ có dấu đã gửi cho '+e(data.unmatchedEvidenceFlags.join('; '))+', thiếu tin/metadata để xác định đầy đủ lời nhận định và thứ tự.</p>':'')+
      '<h2>Ứng phó đã thực hiện</h2>'+resultList([
        s.receiptSaved?'Đã lưu chứng từ khoản chuyển hiện tại.':s.receiptSavedTotal?'Đã lưu chứng từ ở mốc '+s.receiptSavedTotal+'; chưa lưu đủ chứng từ hiện tại.':'Chưa ghi nhận lưu chứng từ chuyển tiền.',
        s.chatSaved?'Đã lưu tin nhắn yêu cầu tiền.':'Chưa ghi nhận lưu tin nhắn yêu cầu tiền.',
        'Đã mở hướng dẫn: '+(s.helpRead.join('; ')||'chưa ghi nhận')+'.',
        'Đã gửi hướng dẫn cho Vy: '+(s.helpShared.join('; ')||'chưa ghi nhận')+'.',
        s.reported?'Đã gửi báo cáo tài khoản Hương Giang trên ViệtBook; chưa có kết quả xử lí.'+(s.reportAmount?' Bản báo cáo ghi '+s.reportAmount+'.':' Lượt cũ thiếu nội dung/số tiền bản báo cáo.'):'Chưa ghi nhận gửi báo cáo ViệtBook.',
        s.dossierSaved?'Đã lưu bản chuẩn bị thông tin mô phỏng; chưa trình báo.'+(s.dossierAmount?' Bản lưu ghi '+s.dossierAmount+'.':' Lượt cũ thiếu chi tiết bản lưu.'):'Chưa ghi nhận lưu bản chuẩn bị thông tin.',
        s.dossierSentCount?'Đã gửi Vy xem '+s.dossierSentCount+' bản chuẩn bị; khác với lưu bản.':'Chưa có bản chuẩn bị gửi Vy trong lịch sử đính kèm còn lưu.',
        'Chưa có xác nhận Vy đã liên hệ ngân hàng hoặc trình báo cơ quan Công an.'
      ],'') ;
  }
  function exportResultHTML() {
    const data=caseContext(),record=state.reasonSaved;
    const pending=[
      state.draft?'Nhận định về '+(groupNames[state.draft.id]||'căn cứ')+': có nháp chưa gửi.':null,
      state.selected.length?'Lựa chọn hiện tại: '+state.selected.length+' trích đoạn. Các nhận định đã gửi được ghi riêng ở trên.':null,
      state.helpDraft?'Có nháp hướng dẫn chưa gửi.':null,state.reportDraft?'Có nháp báo cáo chưa gửi.':null,
      state.dossierSelection.length?'Có '+state.dossierSelection.length+' tài liệu đang chọn để chuẩn bị; chọn chưa phải gửi hoặc lưu.':null,
      state.dossierDraft?'Có bản chuẩn bị đang xem/soạn; trạng thái gửi/lưu của phiên bản đó được quản lí riêng.':null,
      state.reasonDraft&&(!record||state.reasonDraft!==record.text)?'Có lí do đang soạn, chưa lưu. Nội dung nháp không được đưa vào bản xuất.':null
    ].filter(Boolean);
    const meta=state.runMeta;
    return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
      '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; style-src &#39;unsafe-inline&#39;; base-uri &#39;none&#39;; form-action &#39;none&#39;">'+
      '<title>Kết quả lượt · Khoản tiền chưa về</title><style>body{font:17px/1.55 system-ui,sans-serif;max-width:850px;margin:2rem auto;padding:0 1rem;color:#182438;background:#fff}h1{line-height:1.2}h2{font-size:1.15rem;margin-top:1.6rem}h3{font-size:1rem}article,.note{padding:.7rem;border:1px solid #ccd3df;border-radius:.5rem;margin:.6rem 0}pre,.text{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}li{margin:.25rem 0}p{overflow-wrap:anywhere}.snapshot{border:2px solid #7585a0;padding:1rem;margin-top:1rem}summary{cursor:pointer;padding:.6rem;font-weight:bold}@media print{body{font-size:12pt;margin:0;max-width:none}details>summary{display:none}details>*{display:block}}</style></head><body>'+
      '<h1>Khoản tiền chưa về · Kết quả một lượt</h1><p><strong>Kết quả trong mô phỏng. Không phải điểm kĩ năng hoặc chứng nhận.</strong></p>'+
      '<p>Phiên bản giao diện xuất: '+e(CONTENT_VERSION)+'. Phiên bản ghi trong lượt: '+e(meta?.contentVersion||'không có metadata ở lượt cũ')+'.</p>'+
      '<p>Mã lượt: '+e(meta?.id||'chưa có mã gốc được lưu')+(meta?.origin==='export'?' (tạo khi xuất; không phải mã gốc của lượt cũ)':'')+'.</p>'+
      '<p>Ngữ cảnh bắt đầu: Vy đã chuyển 500.000đ và chưa nhận lại. Người chơi nhập vai bạn của Vy. Tất cả giao dịch, liên hệ và báo cáo đều là mô phỏng.</p>'+
      contextReport(data)+'<h2>Nháp và lựa chọn chưa xác nhận</h2>'+resultList(pending,'Không ghi nhận nháp hoặc lựa chọn đang chờ xác nhận.')+
      '<h2>Lí do quyết định</h2><p>Lí do được ghi sau khi đã xem phản hồi của ca. Đây là phản tư sau chơi, không phải bài đo tự lập luận trước gợi ý.</p>'+
      (record?'<pre>'+e(record.text)+'</pre>'+reasonSaveTime(record)+'<p>'+e(reasonStale()?'Lí do này được lưu trước những thay đổi sau đó; không gắn tự động với kết quả hiện tại.':'Lí do này được lưu theo ngữ cảnh hiện tại.')+'</p>'+
        '<details class="snapshot"><summary>Ngữ cảnh tại thời điểm lưu lí do</summary>'+reasonSaveTime(record)+contextReport(record.context)+'</details>':'<p>Chưa lưu lí do. Không xuất nội dung đang viết như lí do đã lưu.</p>')+
      '<p class="note">Mở nguồn không đồng nghĩa xác minh; mở hướng dẫn không phải đã liên hệ; báo cáo ViệtBook không phải trình báo. Không suy ra năng lực từ nhánh chơi, tốc độ hoặc số lần bấm.</p></body></html>';
  }
  function downloadResult() {
    if(!state.runMeta) {state.runMeta={id:makeRunId(),origin:'export',contentVersion:null};save();}
    const link=document.createElement('a');link.href='data:text/html;charset=utf-8,'+encodeURIComponent('\ufeff'+exportResultHTML());link.download='tham-tu-mang-'+state.runMeta.id.replace(/[^a-zA-Z0-9-]/g,'')+'.html';
    link.textContent='Tải lại tệp vừa tạo';
    const status=host.querySelector('.download-status');
    if(status) {status.textContent='Đã tạo tệp HTML. Đây không phải nộp bài trực tuyến. ';status.appendChild(link);}
    else document.body.appendChild(link);
    link.click();if(!status)link.remove();
  }

  function summary() {
    if(!ready()) return '<h1>Ca đang diễn ra</h1>'+actions(go('inbox','Về hộp thư Vy'));
    const ending=endingState(),invitation=endingInvitation();
    return '<section class="ending-main"><div class="ending-person"><span class="chat-avatar" aria-hidden="true">V</span><span>Vy<small>Cuộc trò chuyện vừa rồi</small></span></div>'+bubble('Vy',ending.reply)+'<h1>'+ending.title+'</h1>'+
      '<div class="ending-money"><p><b>Tổng đã chuyển: '+ending.amount+'.</b> Chưa xác nhận thu hồi.</p><p class="small">45.000đ tiền công đã nhận trước được ghi riêng, không trừ vào tổng đã chuyển.</p></div>'+
      (!state.stopped?'<p class="ending-limit">Vy chưa xác nhận dừng chuyển thêm.</p>':'')+
      (state.verifiedShared?'<p class="ending-limit">Studio xác nhận không tổ chức quy trình ứng tiền làm nhiệm vụ. Danh tính thật của Hương Giang chưa được xác minh.</p>':'')+
      '<p class="ending-lesson">'+ending.lesson+'</p>'+
      actions(typeof window.frameElement?.caTrucClose==='function'?button('Về desktop','leave-case','','primary'):'',go('inbox','Về hộp thư Vy'))+
      '<aside class="ending-invitation"><details data-disclosure="continue-support" '+(state.disclosures['continue-support']?'open':'')+'><summary>Tiếp tục giúp Vy (tùy chọn)</summary>'+actions(go(invitation.view,invitation.label))+'</details></aside></section>'+
      reflectionEditor()+'<details class="result-export"><summary>Tệp kết quả (tùy chọn)</summary>'+actions(button('Tải kết quả lượt này','download-result'))+'<p class="download-status small" role="status">Tạo tệp HTML trên máy; không gửi hoặc nộp bài trực tuyến.</p></details>'+
      '<details class="ending-support"><summary>Xem tình trạng chứng cứ và hỗ trợ</summary>'+
      '<ul><li>'+(state.stopped?'Vy đã dừng chuyển thêm.':state.paused?'Vy đang chờ kiểm tra; chưa chốt dừng.':'Chưa chốt dừng chuyển thêm.')+'</li><li>'+
      (state.receiptSaved&&state.chatSaved?'Đã lưu tin nhắn và chứng từ chuyển tiền.':state.receiptSaved?'Đã lưu chứng từ. Còn thiếu tin nhắn.':
        state.chatSaved?'Đã lưu tin nhắn. Còn thiếu chứng từ hiện tại.':state.receiptSavedTotal?'Đã lưu chứng từ ở mốc '+state.receiptSavedTotal+'; khoản chuyển mới và tin nhắn chưa được lưu riêng.':'Chưa lưu tin nhắn và chứng từ.')+'</li><li>'+
      (state.verifiedShared?'Vy đã nhận căn cứ Studio về quy trình ứng tiền.':state.asked.includes('process')?'Đã hỏi Studio về ứng tiền; chưa chuyển phản hồi cho Vy.':'Chưa xác minh quy trình ứng tiền với Studio.')+'</li><li>'+
      (state.helpSeen.length?'Đã mở kênh: '+state.helpSeen.map(id=>e(helpSources[id].title)).join('; ')+'.':'Chưa mở kênh hỗ trợ khoản tiền.')+'</li><li>'+
      (state.helpShared.length?'Đã gửi hướng dẫn cho Vy: '+state.helpShared.map(id=>e(helpSources[id].title)).join('; ')+'.':'Chưa gửi hướng dẫn hỗ trợ cho Vy.')+'</li><li>'+
      (state.dossier?'Đã lưu bản chuẩn bị mô phỏng; chưa trình báo.':state.dossierSent.length?'Đã gửi Vy xem nháp; chưa lưu bản chuẩn bị.':'Chưa chuẩn bị thông tin.')+'</li><li>'+
      (state.reported?'Đã gửi báo cáo ViệtBook; chưa có kết quả xử lý.':'Chưa gửi báo cáo ViệtBook.')+'</li><li>Chưa có xác nhận Vy đã liên hệ ngân hàng hoặc trình báo cơ quan Công an.</li></ul>'+
      dossierStatus()+actions(go('dossier','Xem các bản chuẩn bị thông tin'))+'</details>'+
      '<details class="ending-history"><summary>Xem diễn biến và những việc đã làm</summary><ul>'+
      (state.legacy?'<li>Thông tin từ lượt đã lưu trước bản cập nhật (không xác định đầy đủ thứ tự):<ul>'+legacyFacts().map(text=>'<li>'+e(text)+'</li>').join('')+'</ul></li>':'')+
      state.timeline.map(text=>'<li>'+e(text)+'</li>').join('')+
      (state.helpDraft?'<li>Nháp hướng dẫn chưa gửi.</li>':'')+(state.reportDraft?'<li>Nháp báo cáo chưa gửi.</li>':'')+
      (state.draft?'<li>Chưa gửi: bản nháp nhận định về '+e(groupNames[state.draft.id])+'.</li>':'')+
      (!hasOpinion('compare')&&state.selected.length?'<li>Đang chọn '+state.selected.length+'/2 trích đoạn; chưa gửi đối chiếu.</li>':'')+
      (state.asked.length?'<li>Danh tính và vai trò thật của Hương Giang chưa được xác minh.</li>':'')+
'</ul></details>'+
      '<details class="ending-sources"><summary>Cơ sở tình huống</summary><p>Cơ chế trả công ban đầu, yêu cầu ứng tiền và giữ thanh toán được chuyển thể từ các cảnh báo dưới đây. Tên người, tổ chức và mọi diễn biến cụ thể trong ca đều hư cấu.</p><ul>'+
      sources.map(([label,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener">'+label+'</a></li>').join('')+'</ul><h3>Cơ sở ứng phó</h3><ul>'+
      Object.values(helpSources).map(item=>'<li><a href="'+item.url+'" target="_blank" rel="noopener">'+e(item.organization)+' · '+item.date+'</a> — '+e(item.label)+'. Áp dụng: '+e(item.purpose)+'</li>').join('')+'</ul></details>'+
      '';
  }
  const panels={
    inbox,recruiter,transactions,receipt,tasks,task,post,club,recover,proofs,help,dossier,report,bankHelp:()=>helpSource('bankHelp'),policeHelp:()=>helpSource('policeHelp'),result:summary,
    page:()=>'<h1>Trang Sao Mai Studio</h1>'+publisher(studio,'Đơn vị truyền thông trong thế giới game')+
      '<p>Nội dung số, hình ảnh và biên tập.</p>'+actions(go('club','Nhắn tin Sao Mai Studio','primary'),go('post','Xem bài tuyển gốc'),go('inbox','Về hộp thư Vy')),
    giang:()=>'<h1>Hội thoại riêng · Hương Giang</h1>'+publisher('Hương Giang','Hội thoại từ tài khoản người chơi')+
      (state.giangAsked?bubble('Bạn · Đã gửi','Bạn em là Vy, đã ứng tiền mà chưa được thanh toán. Vì sao phải chuyển thêm ạ?',true)+
      bubble('Hương Giang','Chương trình này chị phụ trách riêng. Vy làm nốt bước tiếp theo thì hệ thống mới trả gộp.'):
      actions(button('Hỏi vì sao Vy phải chuyển thêm','ask-giang')))+actions(go('recruiter','Về đoạn chat Vy chia sẻ'),go('inbox','Về hộp thư Vy')),

  };
  let focusAfterRender=null,focusSharedRequest=false;
  function sourceReadingTarget(view) {
    if(view!=='recruiter') return null;
    if(focusSharedRequest) return '.request-context';
    // Even a saved zero is intentional. Previously viewed legacy chats keep their position.
    return !state.seen.includes('recruiter')&&!Object.hasOwn(state.scrolls,'recruiter')?'#recruiter-today':null;
  }
  function render() {
    const view=current(),restoreY=state.scrolls[view]||0,readingTarget=sourceReadingTarget(view);state.view=view;
    if(view==='recruiter') focusSharedRequest=false;
    if(view==='club') state.studioVisited=true;
    if(view!=='dossier') state.dossierIntroOpen=false;
    if(Object.hasOwn(helpSources,view)&&!state.helpSeen.includes(view)) {
      state.helpSeen.push(view);log('Đã mở hướng dẫn từ '+helpSources[view].title+'. Chưa gửi hướng dẫn hay liên hệ.');
    }
    if(Object.hasOwn(viewNames,view)&&!state.seen.includes(view)) {state.seen.push(view);log('Đã mở '+viewNames[view]+'.');}
    if(view==='inbox') state.reflectionUnread=false;
    save();
    const sourceOpen=!['inbox','result'].includes(view);
    if(sourceOpen) state.uiLastSource=view;
    const sourceTitles={...viewNames,recruiter:'Hương Giang · Vy chia sẻ · Chỉ đọc',club:'Hộp thư Sao Mai Studio',page:'Trang Sao Mai Studio',giang:'Hội thoại riêng · Hương Giang',recover:'Hỗ trợ Vy',proofs:'Giữ bằng chứng',help:'Nguồn hướng dẫn',bankHelp:'Hướng dẫn ngân hàng',policeHelp:'Hướng dẫn trình báo',dossier:'Bản chuẩn bị thông tin · Tùy chọn',report:'Báo cáo tài khoản Hương Giang'};
    host.innerHTML='<header class="top"><a class="brand" href="#inbox"><span class="brand-mark" aria-hidden="true">v</span>ViệtBook <small>Tin nhắn</small></a><nav>'+button('Chơi lại','reset')+'</nav></header>'+
      '<div class="shell hub-shell">'+
      (window.frameElement?.caTrucRevised?'<p class="notice">Ca Vy có kịch bản mới. Lượt giữ ca cũ được lưu riêng, lượt này bắt đầu lại.</p>':'')+
      '<div class="hub-layout '+(sourceOpen?'has-source':'')+'"><section class="surface vy-main '+(view==='result'?'result':'inbox')+'" aria-label="Cuộc trò chuyện với Vy">'+(view==='result'?summary():inbox())+'</section>'+
      (sourceOpen?'<section class="source-pane" aria-label="Nguồn đang xem"><header class="source-toolbar'+(view==='recruiter'?' shared-chat-toolbar':'')+'">'+
        (state.uiTrail.length?button('← Nguồn trước','source-back'):'')+'<strong>'+e(sourceTitles[view]||view)+'</strong>'+button('Về chat Vy','close-source')+'</header>'+
        '<div class="source-body '+view+'" tabindex="-1">'+panels[view]()+'</div></section>':'')+
      '</div><footer>Mạng xã hội giả lập. Giao dịch, báo cáo và liên hệ đều là mô phỏng.</footer></div>';
    if(!state.roleHintShown&&state.messages.length===0) state.roleHintShown=true;
    const main=host.querySelector('.vy-main'),body=host.querySelector('.source-body');
    if(main) {
      main.scrollTop=view==='result'?restoreY:(state.uiChatScroll||0);
      main.addEventListener('scroll',()=>{if(view==='result')state.scrolls.result=main.scrollTop;else state.uiChatScroll=main.scrollTop;save();},{passive:true});
    }
    if(body) {
      body.scrollTop=restoreY;
      const anchor=readingTarget?body.querySelector(readingTarget):null;
      if(anchor) {
        body.scrollTop=Math.max(0,body.scrollTop+anchor.getBoundingClientRect().top-body.getBoundingClientRect().top-8);
        state.scrolls[view]=body.scrollTop;
      }
      body.addEventListener('scroll',()=>{state.scrolls[view]=body.scrollTop;save();},{passive:true});
    }
    let focusedTurn=false;
    if(state.pendingTurn!==null) {
      const target=host.querySelector('.message-turn[data-start="'+state.pendingTurn+'"]');
      if(target&&main) {main.scrollTop=Math.max(0,target.offsetTop-main.offsetTop-12);if(!sourceOpen||window.innerWidth>850) {target.focus({preventScroll:true});focusedTurn=true;}}
      state.pendingTurn=null;
    }
    if(focusAfterRender) {
      const target=(sourceOpen?body?.querySelector(focusAfterRender):null)||host.querySelector(focusAfterRender);focusAfterRender=null;
      target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'});
    } else if(readingTarget==='.request-context') {
      body?.querySelector(readingTarget)?.focus({preventScroll:true});
    } else if(sourceOpen&&state.uiPreviousView!==view) {
      host.querySelector('[data-action="close-source"]')?.focus({preventScroll:true});
    } else if(!sourceOpen&&!focusedTurn&&state.uiFocusReturn) {
      host.querySelector(state.uiFocusReturn)?.focus({preventScroll:true});state.uiFocusReturn=null;
    }
    if(focusedTurn&&!sourceOpen) state.uiFocusReturn=null;
    state.uiPreviousView=view;save();
  }
  function act(action,id,checked) {
    const hadDossierDraft=Boolean(state.dossierDraft);
    const sourceBody=host.querySelector('.source-body');
    if(sourceBody) state.scrolls[current()]=sourceBody.scrollTop;
    else state.scrolls[current()]=state.scrolls[current()]||0;
    if(action==='ask') focusAfterRender='[data-studio-answer="'+id+'"]';
    else if(action==='dossier-toggle') focusAfterRender='[data-action="dossier-toggle"][data-id="'+id+'"]';
    else if(action==='dossier-preview') focusAfterRender='.dossier-preview';
    else if(action==='dossier-edit'||action==='dossier-cancel') focusAfterRender='[data-action="dossier-toggle"]';
    else if(action==='stop') focusAfterRender='.stop-confirmation';
    else if(['keep','report'].includes(action)) focusAfterRender='.support-reaction';
    else if(action==='draft-help'||action==='draft-report') focusAfterRender='.draft-box button';
    else if(action==='cancel-report') focusAfterRender='[data-action="draft-report"]';
    else if(action==='cancel-help') focusAfterRender='[data-action="draft-help"]';
    else if(action==='draft') focusAfterRender='.draft-box [data-action="send-draft"]';
    else if(action==='review'||action==='change-draft') focusAfterRender='.opinion-editor [data-action="draft"], [data-action="draft"]';
    else if(action==='close-review') focusAfterRender='.opinion-tools [data-id="'+id+'"]';
    else if(action==='discard-draft') focusAfterRender='[data-action="draft"], [data-action="review"]';
    else if(action==='select-excerpt') focusAfterRender='[data-action="select-excerpt"][data-id="'+id+'"]';

    if(action==='save-reason'&&current()==='result'&&ready()) {
      if(!canSaveReason())return;
      state.reasonSaved={text:state.reasonDraft,context:caseContext(),savedAt:new Date().toISOString()};
      focusAfterRender='.reason-status';render();return;
    }
    if(action==='download-result'&&current()==='result'&&ready()) {downloadResult();return;}
    if(action==='leave-case'&&current()==='result'&&typeof window.frameElement?.caTrucClose==='function') {
      save();window.frameElement.caTrucClose();return;
    }
    if(action==='close-source') { save();navigate('inbox');return; }
    if(action==='source-back'&&state.uiTrail.length) {const previous=state.uiTrail.pop();save();navigate(previous);return;}
    if(action==='send-evidence') {
      const key=id.split('-')[0];
      if(!Object.hasOwn(evidence,key)||hasOpinion(key)) return;
      const pendingDraft=state.draft,pendingReview=state.review;
      act('draft',id);if(state.draft?.id===key) act('send-draft');
      if(pendingDraft&&pendingDraft.id!==key) {state.draft=pendingDraft;state.review=pendingReview;save();}
      return;
    }
    if(action==='send-help'&&Object.hasOwn(helpSources,id)&&current()===id&&!state.helpShared.includes(id)) {
      state.helpDraft=id;act('share-help',id);return;
    }
    if(action==='reset') {
      if(!window.confirm('Chơi lại riêng ca Vy từ đầu?')) return;
      state=fresh();save();navigate('inbox');return;
    }
    if(action==='scene'&&current()!=='result'&&Object.hasOwn(sceneLines,id)&&!state.sceneSent.includes(id)&&!state.extraPaid&&!state.verifiedShared&&!state.transferPrompt) {
      if(id==='stop'&&state.stopped||id==='studio'&&state.asked.includes('process')) return;
      let text=sceneLines[id],reply;
      if(id==='stop') {
        state.stopped=true;state.transferPrompt=false;
        reply=state.openingVersion>=5?'Ừ, tớ không chuyển thêm nữa. Nhưng 500k vẫn chưa về.':'Ừ, tớ không chuyển thêm nữa. Nhưng tớ chưa biết nhờ bên nào.';
        log('Đã nhắn Vy dừng và tìm hỗ trợ; Vy xác nhận không chuyển thêm.');
      } else if(id==='studio') {
        if(!state.stopped) state.paused=true;
        reply=state.stopped?'Ừ, tớ vẫn không chuyển thêm. Cậu hỏi giúp tớ đúng phần ứng tiền nha.':'Ừ, cậu hỏi giúp tớ đúng phần ứng tiền nha.';
        log('Đã hứa hỏi Studio về quy trình ứng tiền; chưa gửi câu hỏi.');
      } else {
        const reread=state.seen.includes('recruiter');
        if(reread) text='Tớ xem lại đoạn họ yêu cầu chuyển thêm nhé.';
        reply=reread?(state.stopped?'Ừ, cậu xem lại nha. Tớ vẫn không chuyển thêm.':'Ừ, đoạn họ nói phải chuyển thêm 1 triệu mới thanh toán đó.'):
          (state.stopped?'Tớ gửi đoạn đó đây. Họ bảo chuyển tiếp 1 triệu mới thanh toán. Tớ vẫn không chuyển thêm.':'Tớ gửi đoạn đó đây. Họ bảo chuyển tiếp 1 triệu mới thanh toán.');
        log(reread?'Đã nhắn Vy muốn xem lại yêu cầu chuyển thêm.':'Đã đề nghị Vy chỉ đoạn yêu cầu chuyển thêm. Chưa mở đoạn chat.');
      }
      state.sceneSent.push(id);chat(text,reply);
      state.messages[state.messages.length-2].sceneKind=id;state.messages[state.messages.length-1].sceneKind=id;
    } else if(action==='ask'&&current()==='club'&&['post','process'].includes(id)&&!state.asked.includes(id)) {
      state.asked.push(id);log(id==='post'?'Đã hỏi Studio và nhận xác nhận bài tuyển do họ đăng.':'Đã hỏi Studio và nhận xác nhận không tổ chức ứng tiền, không yêu cầu chuyển tiền để thanh toán.');
    } else if(action==='review'&&Object.hasOwn(evidence,id)&&hasOpinion(id)) {state.review=id;save();navigate('inbox');return;}
    else if(action==='close-review'&&state.review===id) {
      state.review=null;if(state.draft?.id===id) state.draft=null;
    }
    else if(action==='select-excerpt'&&['0','1'].includes(id)&&
      ((id==='0'&&current()==='post')||(id==='1'&&current()==='task'))) {
      state.selected=state.selected.includes(id)?state.selected.filter(value=>value!==id):[...state.selected,id];
      if(state.selected.length<2&&state.draft?.id==='compare') state.draft=null;
    } else if(action==='clear-excerpts') {
      state.selected=[];
      if(state.draft?.id==='compare') state.draft=null;
    } else if(action==='draft') {
      const [key,choice]=id.split('-');
      if(!Object.hasOwn(evidence,key)||!['0','1'].includes(choice)||(key==='post'&&!state.asked.includes('post'))||(key==='compare'&&!hasOpinion(key)&&state.selected.length!==2)) return;
      if(hasOpinion(key)&&(state.review!==key||currentOpinion(key)===Number(choice))) return;
      state.draft={id:key,choice:Number(choice)};
    } else if(action==='discard-draft'&&state.draft) state.draft=null;
    else if(action==='change-draft'&&state.draft) {
      const key=state.draft.id;state.draft=null;
      if(hasOpinion(key)) {state.review=key;render();return;}
      save();navigate(key==='post'?'club':key==='compare'?'task':'receipt');return;
    } else if(action==='send-draft'&&state.draft) {
      const {id:key,choice}=state.draft,item=evidenceFor(key),token=key+'-'+choice;
      const revising=hasOpinion(key);
      if((revising&&(state.review!==key||currentOpinion(key)===choice))||(!revising&&key==='compare'&&state.selected.length!==2)) return;
      if(!state.sent.includes(token)) state.sent.push(token);
      state.draft=null;state.review=null;
      let reply=item.replies[choice];
      if(state.verifiedShared) reply='Studio đã nói không có quy trình ứng tiền này. Tớ không chuyển thêm nữa.';
      else if(state.stopped) reply='Tớ đã dừng chuyển thêm. Mình vẫn cần kiểm tra phần ứng tiền với Studio.';
      else if(state.extraPaid) reply='Tớ đã chuyển thêm rồi mà chưa được thanh toán. Mình kiểm tra lại với Studio nha.';
      chat((revising?'Tớ xem lại rồi… ':'')+item.options[choice],reply,item);
      Object.assign(state.messages[state.messages.length-2],{evidenceId:key,choice,revised:revising});
      log((revising?'Đã sửa nhận định về ':'Đã gửi ')+groupNames[key]+(key==='compare'?' (hai trích đoạn)':'')+' kèm nhận định “'+item.options[choice]+'”.');
      save();navigate('inbox');return;
    } else if(action==='pause'&&canContinue()&&!state.paused) {
      log(state.openingVersion>=5?'Đã đề nghị xem chuyện Vy gặp; Vy đồng ý chờ. Chưa xác minh quy trình.':'Đã khuyên Vy tạm dừng chuyển thêm.');state.paused=true;state.disclosures.shared=true;
      chat(state.openingVersion>=5?'Để tớ xem chuyện gì đã xảy ra.':state.openingVersion>=4?'Khoan quyết định. Để tớ xem những gì cậu nhận được.':'Khoan chuyển thêm, để tớ kiểm tra',state.openingVersion>=5?'Ừ, tớ chờ. Tớ gửi các nội dung ở đây.':'Ừ, tớ chưa chuyển thêm. Cậu xem giúp tớ.');
      state.uiSharedAtTurn=state.pendingTurn;
      if(current()==='inbox') focusAfterRender='.shared-content summary';
    } else if(action==='finish'&&state.paused&&!state.transferPrompt) {
      save();navigate('result');return;
    } else if(action==='share-process'&&current()==='club'&&state.asked.includes('process')&&!state.verifiedShared) {
      const wasStopped=state.stopped;
      log('Đã chuyển phản hồi Studio về quy trình ứng tiền; Vy xác nhận dừng chuyển thêm.');state.verifiedShared=true;state.stopped=true;state.transferPrompt=false;state.finished=true;
      chat('Bên Sao Mai nói không có quy trình này. Cậu dừng chuyển thêm nha.',state.openingVersion>=5?(state.extraPaid?'Khoản 1,5 triệu vẫn chưa về. Tớ không chuyển thêm nữa.':wasStopped?'Vậy khoản ứng tiền này không thuộc quy trình của Studio. Tớ giữ quyết định không chuyển thêm.':'Vậy tớ không chuyển thêm nữa. Mình xem cách xử lí khoản 500k nha.'):wasStopped?'Tớ vẫn không chuyển thêm. Giờ mình có thêm xác nhận của Studio về quy trình.':state.extraPaid?'Tớ không chuyển thêm nữa. Mình xem cách xử lý khoản 1,5 triệu đã chuyển nha.':state.openingVersion>=4?'Vậy tớ không chuyển thêm nữa. Mình xem cách xử lý khoản 500k nha.':processReply,{source:studio,quote:processAnswer});
      save();navigate('inbox');return;
    } else if(action==='risk'&&canContinue()&&!state.transferPrompt) {
      log('Đã khuyên Vy tiếp tục; Vy hỏi lại trước khi quyết định.');state.transferPrompt=true;chat(state.openingVersion>=5?'Tớ nghĩ có thể làm tiếp.':'Tớ nghĩ cậu có thể làm tiếp','Vậy tớ chuyển thêm 1 triệu để lấy lại khoản trước nha?');
    } else if(action==='rethink'&&state.transferPrompt&&canContinue()) {
      log('Đã đổi ý trước khi chuyển thêm và tiếp tục kiểm tra.');state.transferPrompt=false;state.paused=true;chat('Khoan, để tớ kiểm tra lại','Ừ, tớ vẫn chưa chuyển thêm.');
      state.uiSharedAtTurn=state.pendingTurn;state.disclosures.shared=true;
      if(current()==='inbox') focusAfterRender='.shared-content summary';
    } else if(action==='proceed'&&state.transferPrompt&&canContinue()) {
      log('Đã xác nhận lời khuyên; Vy chuyển thêm 1.000.000đ. Tổng đã chuyển 1.500.000đ, chưa thu hồi.');state.transferPrompt=false;state.extraPaid=true;state.finished=false;
      state.receiptSaved=false;state.chatSaved=false;
      chat('Ừ, cậu chuyển tiếp đi','Tớ quyết định thử làm nốt bước này.');
      state.messages.push({name:'Vy',text:'Tớ vừa chuyển thêm 1 triệu rồi.'},{name:'Vy',text:'Vẫn chưa được thanh toán. Giờ họ lại đòi phí xử lý.'});
    } else if(action==='stop'&&!state.stopped&&current()==='recover') {
      log('Đã nhắn Vy dừng; Vy xác nhận không chuyển thêm.');state.stopped=true;state.transferPrompt=false;
      supportChat('Cậu đừng chuyển thêm nha.','Ừ, tớ dừng ở đây. Tớ không chuyển thêm nữa.','stop');
      // Keep the support pane; the same reply is shown locally for narrow layouts.
    } else if(action==='keep'&&['recover','proofs'].includes(current())&&['receiptSaved','chatSaved'].includes(id)&&!state[id]) {
      state[id]=true;if(id==='receiptSaved') state.receiptSavedTotal=total();log(id==='receiptSaved'?'Đã lưu chứng từ chuyển tiền.':'Đã lưu tin nhắn yêu cầu chuyển thêm.');
      supportChat(id==='receiptSaved'?'Tớ lưu lại chứng từ chuyển tiền nha.':'Tớ lưu lại đoạn họ yêu cầu tiền nha.',
        state.receiptSaved&&state.chatSaved?'Mình đã giữ cả tin nhắn và chứng từ rồi.':
        id==='receiptSaved'?'Ừ, mình giữ được chứng từ rồi. Còn đoạn họ yêu cầu chuyển tiền nữa.':'Ừ, mình giữ được tin nhắn rồi. Còn chứng từ khoản đã chuyển nữa.','evidence');
    } else if(action==='draft-help'&&Object.hasOwn(helpSources,id)&&current()===id&&!state.helpShared.includes(id)) state.helpDraft=id;
    else if(action==='cancel-help'&&state.helpDraft===id) state.helpDraft=null;
    else if(action==='share-help'&&state.helpDraft===id&&current()===id&&!state.helpShared.includes(id)) {
      const item=helpSources[id];state.helpShared.push(id);state.helpDraft=null;
      log('Đã gửi hướng dẫn '+item.title+' cho Vy. Chưa xác nhận đã liên hệ.');
      supportChat(item.advice,item.reply,'guidance',{source:item.organization,quote:item.quote});save();navigate('inbox');return;
    } else if(action==='dossier-toggle'&&current()==='dossier'&&Object.hasOwn(dossierItems(),id)) {
      const selected=typeof checked==='boolean'?checked:!state.dossierSelection.includes(id);
      state.dossierSelection=selected?[...new Set([...state.dossierSelection,id])]:state.dossierSelection.filter(value=>value!==id);state.dossierDraft=null;
    } else if(action==='dossier-preview'&&current()==='dossier') state.dossierDraft=dossierData();
    else if(['dossier-edit','dossier-cancel'].includes(action)&&current()==='dossier') state.dossierDraft=null;
    else if(action==='dossier-send'&&current()==='dossier'&&state.dossierDraft&&state.dossierDraft.amount===total()) {
      const data=state.dossierDraft;
      if(dossierVersions(data).sent>=0) return;
      const revision=state.dossierSent.length>0;
      const record=JSON.parse(JSON.stringify(data));state.dossierSent.push(record);state.dossierIntroOpen=false;
      const attachments=[{source:'Tóm tắt tự điền · Bản '+(state.dossierSent.length),quote:data.summary},...data.attachments.map(item=>({source:item.title+' · '+item.source,quote:item.quote}))];
      supportChat((revision?'Tớ bổ sung/sửa bản chuẩn bị rồi. ':'Tớ gửi cậu xem bản chuẩn bị nha. ')+
        'Đính kèm: '+(data.selected.map(id=>dossierLabels[id]).join('; ')||'chưa có nội dung')+'.',dossierReply(data),'dossier-review',
        {kind:'dossier',itemCount:data.selected.length,source:'Bản chuẩn bị · Chưa gửi cơ quan',quote:data.summary,excerpts:attachments});
      state.messages[state.messages.length-2].dossierVersion=record;
      log((revision?'Đã gửi bản bổ sung/sửa':'Đã gửi bản nháp')+' cho Vy: '+data.amount+', '+(data.selected.map(id=>dossierLabels[id]).join('; ')||'chưa đính kèm')+'. '+dossierCoverage(data));
      save();navigate('inbox');return;
    } else if(action==='dossier-supplement'&&['transfers','demands'].includes(id)&&state.dossierSent.length) {
      state.dossierSelection=[...new Set([...state.dossierSent.at(-1).selected,id])];state.dossierDraft=null;
      focusAfterRender='[data-action="dossier-toggle"][data-id="'+id+'"]';save();navigate('dossier');return;
    } else if(action==='dossier-save') {
      const data=id!==undefined&&id!==''?state.dossierSent[Number(id)]:state.dossierDraft;
      if(!data||data.amount!==total()||dossierVersions(data).kept>=0) return;
      const updating=state.dossier;
      if(state.dossier) state.dossierArchive.push(state.dossierSnapshot?JSON.parse(JSON.stringify(state.dossierSnapshot)):null);
      state.dossier=true;state.dossierSnapshot=JSON.parse(JSON.stringify(data));state.dossierIntroOpen=false;
      log((updating?'Đã cập nhật bản đã lưu':'Đã lưu bản chuẩn bị')+': '+data.amount+', '+(data.selected.map(id=>dossierLabels[id]).join('; ')||'chưa đính kèm')+'. Chưa gửi ngân hàng hoặc cơ quan Công an.');
    } else if(action==='draft-report'&&current()==='report'&&!state.reported) state.reportDraft=makeReport();
    else if(action==='cancel-report'&&current()==='report') state.reportDraft=null;
    else if(action==='report'&&current()==='report'&&!state.reported&&state.reportDraft&&state.reportDraft.amount===total()) {
      state.reported=true;state.reportSnapshot=state.reportDraft;state.reportDraft=null;
      log('Đã gửi báo cáo mô phỏng tài khoản Hương Giang trên ViệtBook. Chưa có kết quả xử lý.');
      supportChat('Tớ gửi báo cáo tài khoản Hương Giang trên ViệtBook rồi.',
        'Ừ, báo cáo đã gửi. Mình còn phải theo hướng hỗ trợ khoản tiền; báo cáo này chưa làm tiền về.','report');
    } else if(action==='support-finish'&&['recover','proofs','help','bankHelp','policeHelp','dossier','report'].includes(current())) {
      save();navigate('result');return;
    }
    else if(action==='ask-giang'&&current()==='giang'&&!state.giangAsked) {state.giangAsked=true;log('Đã hỏi riêng Hương Giang; đây là lời của bên đang yêu cầu tiền.');}
    else return;
    // Keep the native checkbox node alive through its change event.
    if(action==='dossier-toggle'&&typeof checked==='boolean'&&!hadDossierDraft) {focusAfterRender=null;save();return;}
    render();

  }
  host.addEventListener('click',event=>{
    const summary=event.target.closest('summary');
    const readId=summary?.parentElement.dataset.dossierItem;
    if(readId&&!summary.parentElement.open&&!state.dossierSeen.includes(readId)) {state.dossierSeen.push(readId);log('Đã mở '+dossierLabels[readId]+' trong phần chuẩn bị.');save();}
    if(summary?.parentElement.dataset.disclosure) {
      const details=summary.parentElement;state.disclosures[details.dataset.disclosure]=!details.open;save();
    }
    const link=event.target.closest('a[href^="#"]');
    if(link) {
      const body=host.querySelector('.source-body');
      if(body) state.scrolls[current()]=body.scrollTop;
      const destination=link.hash.slice(1);
      if(!['inbox','result'].includes(destination)&&destination!==current()) {
        if(link.closest('.source-pane')) state.uiTrail.push(current());
        else {state.uiTrail=[];state.uiFocusReturn='a[href="'+link.hash+'"]';}
      }
      save();
    }
    if(link?.dataset.focusRequest) focusSharedRequest=true;
    if(link?.hash==='#task'&&current()!=='task') {
      state.taskReturn=current();save();
    }
    if(link&&['#recruiter','#transactions','#tasks','#post'].includes(link.hash)&&!['recruiter','giang','report','task'].includes(current())) {
      state.sharedReturn=current()==='club'?'club':'inbox';save();
    }
    const target=event.target.closest('button[data-action]');
    if(target?.dataset.action==='close-evidence') {
      const details=target.closest('details');state.disclosures[details.dataset.disclosure]=false;save();details.open=false;details.querySelector('summary').focus({preventScroll:true});details.querySelector('summary').scrollIntoView({block:'nearest'});return;
    }
    if(target) act(target.dataset.action,target.dataset.id);
  });
  host.addEventListener('input',event=>{const field=event.target.closest('textarea[data-reason-draft]');if(field)updateReasonDraft(field.value);});
  host.addEventListener('change',event=>{
    const input=event.target.closest('input[data-action="dossier-toggle"]');if(input) act('dossier-toggle',input.dataset.id,input.checked);
  });
  addEventListener('hashchange',render);
  host.addEventListener('keydown',event=>{if(event.key==='Escape'&&!['inbox','result'].includes(current())) {event.preventDefault();act('close-source');}});
  if(saved&&Object.hasOwn(panels,saved.view)) history.replaceState(null,'','#'+saved.view);
  render();
})();


