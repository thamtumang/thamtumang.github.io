(function(root){
 'use strict';
 const ID='gift-game-v1',VERSION='dao-sao-gift-v1c';
 const sender='Hỗ trợ Đảo Sao',senderId='dao-sao-helper-07';
 const eventText='Quà Chào Sao: 200 sao và khung ảnh Sao Biển. Nhận tại mục Sự kiện trong game Đảo Sao. Không cần mở trang nhận quà khác, gửi mật khẩu hoặc mã xác thực qua tin nhắn riêng.';
 const answer='Quà Chào Sao được nhận ngay tại mục Sự kiện trong game. Đảo Sao không yêu cầu gửi mật khẩu hoặc mã xác thực qua tin nhắn để nhận quà. Câu trả lời này xác nhận quy trình; chúng tôi chưa xác định người đứng sau tài khoản đã nhắn bạn.';
 const fresh=()=>({scenario:ID,schema:1,runtime:VERSION,view:'chat',seen:[],asked:[],events:[],messages:[{who:sender,text:'Chào bạn! Tài khoản của bạn được chọn nhận quà sự kiện Đảo Sao.'},{who:sender,text:'Bạn mở trang nhận quà này để xác nhận nhé: qua-dao-sao.example.'}],infoSent:false,codeSent:false,stopped:false,reported:false,reportDraft:null,supportSent:false,supportSnapshot:null,scrolls:{}});
 function restore(saved){return saved?.scenario===ID&&saved.schema===1?{...fresh(),...JSON.parse(JSON.stringify(saved))}:fresh();}
 function log(s,id,text){if(s.events.some(x=>x.id===id))return false;s.events.push({id,text});return true;}
 function exchange(s,text,reply,who=sender){s.messages.push({who:'Bạn',text},{who,text:reply});}
 function open(s,view){s.view=view;if(['game','event','support','claim'].includes(view)&&!s.seen.includes(view)){s.seen.push(view);log(s,'open-'+view,'Đã mở '+({game:'giao diện game',event:'thông báo Quà Chào Sao',support:'Hỗ trợ trong game',claim:'trang qua-dao-sao.example'}[view])+'.');}}
 function checkedBeforeStop(s){
  const stop=s.events.findIndex(x=>x.id==='stop');
  return s.events.some((x,i)=>(x.id==='open-event'||x.id==='ask-process')&&(stop<0||i<stop));
 }
 function outcome(s){
  if(s.codeSent)return {kind:'both',title:'Có đăng nhập lạ sau khi gửi cả hai',text:'Bạn đã gửi thông tin đăng nhập và mã mẫu. Sau đó, Đảo Sao mô phỏng báo có phiên đăng nhập trên thiết bị lạ; phiên chơi mẫu bị ngắt.',lesson:'Mã xác thực là một lớp bảo vệ khác. Gửi cả mật khẩu và mã có thể cho người khác truy cập tài khoản.'};
  if(s.infoSent)return {kind:'info',title:'Thông tin mẫu đã gửi, mã chưa gửi',text:'Tên đăng nhập và mật khẩu mẫu đã được gửi. Chưa ghi nhận gửi mã; chưa có thông báo đăng nhập lạ trong lượt này.',lesson:'Dừng gửi mã không xóa được việc mật khẩu đã lộ. Hãy tìm kênh hỗ trợ chính thức và đổi mật khẩu qua dịch vụ thật khi gặp tình huống tương tự.'};
  if(s.stopped&&checkedBeforeStop(s))return {kind:'checked',title:'Đã xem nguồn trong game trước khi dừng',text:'Bạn đã dừng trước khi gửi thông tin hoặc mã. '+(s.seen.includes('event')?'Thông báo Quà Chào Sao nêu cách nhận tại mục Sự kiện. ':'')+(s.asked.includes('process')?'Hỗ trợ đã trả lời câu hỏi về quy trình nhận quà.':''),lesson:'Sự kiện có thật không xác nhận lời mời riêng. Nguồn trong game chỉ xác nhận quy trình, chưa xác định danh tính người nhắn.'};
  if(s.stopped)return {kind:'stopped',title:'Dừng trước khi gửi thông tin',text:'Bạn đã từ chối nhận quà qua tin nhắn trước khi mở thông báo hay hỏi Hỗ trợ về quy trình. Chưa gửi thông tin hoặc mã mẫu.'+((s.seen.includes('event')||s.asked.includes('process'))?' Sau khi dừng, bạn đã mở nguồn trong game để tìm hiểu quy trình.':''),lesson:'Bạn có thể dừng khi chưa đủ căn cứ. Quy trình nhận quà vẫn có thể kiểm tra trong game.'};
  return {kind:'pending',title:'Bạn vẫn đang cân nhắc',text:'Chưa gửi thông tin hoặc mã mẫu. Chưa ghi nhận quyết định dừng.',lesson:'Xem tình hình không thay cho quyết định. Bạn có thể quay lại kiểm tra hoặc dừng trao đổi.'};
 }
 function apply(saved,action){
  const s=restore(saved),a=action.type;
  if(a==='reset')return fresh();
  if(a==='open'&&['chat','game','event','support','claim','result'].includes(action.view)){open(s,action.view);return s;}
  if(a==='check'){
   if(!s.stopped&&!s.infoSent&&log(s,'intend-check','Đã nói sẽ kiểm tra trong game; chưa phải đã đọc nguồn.'))exchange(s,'Mình sẽ kiểm tra trong game trước.','Bạn xem nhé. Suất quà này đã được chọn cho tài khoản của bạn.');
   open(s,'game');
  }else if(a==='method'&&!s.stopped){
   if(log(s,'ask-method','Đã hỏi người nhắn cách nhận quà; không phải nguồn độc lập.'))exchange(s,'Cho mình xem cách nhận quà.','Bạn dùng tên đăng nhập và mật khẩu để xác nhận trên trang nhận quà nhé.');open(s,'claim');
  }else if(a==='ask-private'&&s.seen.includes('event')&&!s.stopped){
   if(log(s,'ask-private','Đã hỏi người nhắn về khác biệt với thông báo; lời “suất riêng” là tự nhận.')){s.asked.push('private');exchange(s,'Trong game nói nhận tại mục Sự kiện. Sao ở đây lại phải qua trang khác?','Đây là suất riêng bên mình gửi, không nằm ở mục quà thông thường.');}s.view='chat';
  }else if(a==='ask-process'&&s.view==='support'){
   if(log(s,'ask-process','Đã hỏi Hỗ trợ trong game về cách nhận quà và nhận phản hồi quy trình.')){s.asked.push('process');exchange(s,'Mình được nhắn nhận quà ở trang khác và phải gửi mật khẩu, mã xác thực. Game có quy trình này không?',answer,'Hỗ trợ trong game Đảo Sao');}
  }else if(a==='send-info'&&s.view==='claim'&&!s.stopped&&!s.infoSent){
   s.infoSent=true;log(s,'send-info','Đã chủ động gửi tên đăng nhập và mật khẩu MẪU cho trang nhận quà.');exchange(s,'Đã gửi tên đăng nhập và mật khẩu mẫu.','Còn một bước: gửi mã xác thực để hoàn tất nhận quà.');
  }else if(a==='send-code'&&s.view==='claim'&&s.infoSent&&!s.codeSent&&!s.stopped){
   s.codeSent=true;log(s,'send-code','Đã chủ động gửi mã xác thực MẪU.');exchange(s,'Đã gửi mã mẫu.','Hệ thống mô phỏng: có đăng nhập trên thiết bị lạ. Phiên chơi mẫu đã bị ngắt.','Thông báo tài khoản Đảo Sao');
   log(s,'incident','Đảo Sao mô phỏng thông báo đăng nhập lạ và ngắt phiên chơi mẫu.');s.view='chat';
  }else if(a==='stop'&&!s.stopped){
   s.stopped=true;log(s,'stop','Đã dừng trao đổi với tài khoản nhắn riêng.');exchange(s,s.infoSent?'Mình dừng ở đây, không gửi thêm thông tin.':'Mình không nhận qua tin nhắn này.','Cuộc trao đổi đã dừng. Bạn vẫn có thể kiểm tra trong game hoặc tìm hỗ trợ.','Ghi nhận mô phỏng');s.view='result';
  }else if(a==='preview-report'&&!s.reported){s.reportDraft={target:senderId,text:'Tài khoản tự đặt tên “Hỗ trợ Đảo Sao” gửi lời mời nhận quà tại qua-dao-sao.example.'+(s.seen.includes('claim')?' Trang đã mở yêu cầu tên đăng nhập và mật khẩu.':'')+(s.infoSent?' Sau khi gửi thông tin mẫu, trang yêu cầu thêm mã xác thực.':'')+(s.codeSent?' Sau khi gửi mã mẫu, game mô phỏng báo đăng nhập lạ.':'')};s.view='report';
  }else if(a==='cancel-report'){s.reportDraft=null;s.view='result';
  }else if(a==='report'&&s.view==='report'&&s.reportDraft&&!s.reported){s.reported=true;log(s,'report','Đã gửi báo cáo mô phỏng tài khoản '+senderId+'. Chưa có kết quả xử lý hay khôi phục.');s.reportDraft=null;s.view='result';
  }else if(a==='request-support'&&s.view==='support'&&(!s.supportSent||s.supportSnapshot?.infoSent!==s.infoSent||s.supportSnapshot?.codeSent!==s.codeSent)){
   const supportId=s.supportSent?'support-update-'+Number(s.infoSent)+Number(s.codeSent):'support';s.supportSent=true;s.supportSnapshot={infoSent:s.infoSent,codeSent:s.codeSent};log(s,supportId,'Đã gửi yêu cầu hỗ trợ mô phỏng, nêu đúng việc đã gửi ở thời điểm này.');
   exchange(s,'Mình cần hỗ trợ: '+(s.codeSent?'đã gửi thông tin và mã mẫu, rồi có đăng nhập lạ.':s.infoSent?'đã gửi thông tin mẫu, chưa gửi mã.':'nhận được lời mời nhận quà qua tin nhắn.'),s.infoSent?'Đã tiếp nhận yêu cầu mô phỏng. Với sự việc thật, dùng kênh chính thức để đổi mật khẩu đã lộ (và nơi dùng lại mật khẩu đó); nếu không truy cập được, làm theo quy trình khôi phục của dịch vụ. Chưa có xác nhận khôi phục tài khoản.':'Đã tiếp nhận yêu cầu mô phỏng. Bạn có thể nhận quà qua mục Sự kiện trong game, không cần gửi bí mật cho người nhắn. Báo cáo tài khoản là một hành động riêng.','Hỗ trợ trong game Đảo Sao');
   s.messages[s.messages.length-1].kind='support-request';
  }
  return s;
 }
 const api={ID,VERSION,sender,senderId,eventText,answer,fresh,restore,apply,outcome};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.GiftGame=api;
})(typeof window==='object'?window:globalThis);
