// JEnglish – hội thoại nhập vai (luyện nói offline)
// Mỗi dòng: "P|câu của bạn hội thoại"  hoặc  "U|câu trả lời mẫu|từ khóa1,từ khóa2|gợi ý tiếng Việt"
// Người học trả lời bằng cách gõ, đọc chính tả (Win + H) hoặc ghi âm; app kiểm tra theo từ khóa.
const ROLEPLAYS = [
{ id:"cafe", lv:"A1", t:"Gọi đồ ở quán cà phê", scene:"Bạn vào một quán cà phê và gọi đồ uống.", s:`
P|Hi there! What can I get for you today?
U|Can I have an iced coffee, please?|coffee,please|Gọi một ly cà phê đá một cách lịch sự.
P|Sure. What size would you like? Small, medium or large?
U|Medium, please.|medium|Chọn cỡ vừa.
P|Would you like anything to eat with that?
U|Yes, a chocolate muffin, please.|muffin,cake,sandwich,croissant,cookie,no|Gọi thêm một món ăn (hoặc từ chối: No, thank you).
P|That's six dollars fifty. Is that for here or to go?
U|To go, please. Here you are.|go,here|Nói mang đi và đưa tiền.
P|Thank you! Have a great day.`},

{ id:"direction", lv:"A2", t:"Hỏi đường", scene:"Bạn đang ở một thành phố lạ và cần tìm ga tàu.", s:`
U|Excuse me, could you tell me the way to the train station?|excuse,station,way|Lịch sự hỏi đường đến ga tàu.
P|Of course. Go straight down this street and turn left at the traffic lights.
U|Turn left at the traffic lights. Is it far from here?|left,far|Nhắc lại chỉ dẫn và hỏi có xa không.
P|Not really. It's about ten minutes on foot. You'll see it opposite a big supermarket.
U|Opposite the supermarket. Thank you so much!|thank|Cảm ơn người chỉ đường.
P|You're welcome. Enjoy your trip!`},

{ id:"hotel", lv:"A2", t:"Nhận phòng khách sạn", scene:"Bạn đến quầy lễ tân khách sạn để nhận phòng đã đặt.", s:`
P|Good evening. Welcome to the Riverside Hotel. How can I help you?
U|Hi, I have a reservation under the name Nguyen.|reservation,booking,name|Nói bạn đã đặt phòng và cho biết tên.
P|Let me check... Yes, a double room for three nights. Could I see your passport, please?
U|Sure, here it is.|here|Đưa hộ chiếu.
P|Thank you. Breakfast is served from 6:30 to 10 in the restaurant on the first floor.
U|Great. What time is check-out?|check-out,checkout,time|Hỏi giờ trả phòng.
P|Check-out is at noon. Here's your key card. Your room is 512.
U|Thank you. Is there free Wi-Fi in the room?|wi-fi,wifi,internet|Hỏi về Wi-Fi.
P|Yes, the password is on the back of your key card. Enjoy your stay!`},

{ id:"doctor", lv:"B1", t:"Đi khám bác sĩ", scene:"Bạn bị ốm vài ngày và đến gặp bác sĩ.", s:`
P|Hello, please take a seat. What seems to be the problem?
U|I've had a headache and a sore throat for three days.|headache,throat,days|Mô tả triệu chứng và thời gian bị.
P|I see. Do you have a fever as well?
U|Yes, I had a slight fever last night.|fever|Nói bạn bị sốt nhẹ tối qua.
P|Are you taking any medicine at the moment?
U|No, I'm not taking anything right now.|no,not,medicine|Nói hiện không uống thuốc gì.
P|It looks like a throat infection. I'll prescribe some medicine. Take it twice a day after meals, and drink plenty of water.
U|Twice a day after meals. Should I stay at home?|twice,stay,home,work|Nhắc lại liều dùng và hỏi có nên nghỉ ở nhà không.
P|Yes, rest for two or three days. Come back if you don't feel better by Friday.`},

{ id:"plans", lv:"B1", t:"Rủ bạn đi chơi cuối tuần", scene:"Bạn gọi điện rủ một người bạn đi chơi cuối tuần này.", s:`
U|Hi Tom! Are you free this weekend?|free,weekend|Hỏi bạn có rảnh cuối tuần không.
P|Hey! I'm busy on Saturday morning, but I'm free after that. Why?
U|How about going to the cinema on Saturday evening?|how about,cinema,movie,film,evening|Rủ đi xem phim tối thứ Bảy.
P|Sounds good! Which film do you want to see?
U|There's a new action film. People say it's really good.|film,movie,action,comedy|Gợi ý một bộ phim.
P|Great. What time shall we meet?
U|Let's meet at seven in front of the cinema.|meet,seven,eight,o'clock|Hẹn giờ và địa điểm gặp.
P|Perfect. See you on Saturday!`},

{ id:"interview", lv:"B2", t:"Phỏng vấn xin việc", scene:"Bạn phỏng vấn vị trí nhân viên marketing ở một công ty quốc tế.", s:`
P|Thank you for coming in today. Could you start by telling me a little about yourself?
U|Sure. I graduated in business administration last year, and since then I've been working as a marketing assistant at a local company.|graduated,working,marketing,experience|Giới thiệu học vấn và kinh nghiệm.
P|Why are you interested in this position?
U|I'm interested because your company works with international clients, and I'd like to develop my skills in a global environment.|interested,skills,develop,international|Giải thích lý do ứng tuyển.
P|What would you say is your greatest strength?
U|I think my greatest strength is that I'm well organised. I always plan my work carefully and meet deadlines.|strength,organised,organized,deadline|Nêu điểm mạnh và ví dụ.
P|And what about a weakness?
U|Sometimes I spend too much time on details, but I'm learning to prioritise more effectively.|weakness,sometimes,learning,improve|Nêu một điểm yếu và cách khắc phục.
P|Thank you. Do you have any questions for us?
U|Yes. Could you tell me what a typical day in this role looks like?|question,typical,role,team|Đặt một câu hỏi cho nhà tuyển dụng.
P|Of course. Thank you, we'll be in touch within a week.`},

{ id:"complaint", lv:"B2", t:"Khiếu nại sản phẩm lỗi", scene:"Chiếc tai nghe bạn mua tuần trước bị hỏng. Bạn quay lại cửa hàng.", s:`
P|Hello, how can I help you?
U|Hi. I bought these headphones here last week, but the left side has stopped working.|bought,last week,working,broken|Trình bày vấn đề.
P|I'm sorry to hear that. Do you have the receipt?
U|Yes, here's the receipt.|receipt|Đưa hóa đơn.
P|Thank you. We can repair them, but it will take about two weeks.
U|I'd rather have a replacement or a refund, if possible. I use them every day for work.|replacement,refund,rather|Đề nghị đổi mới hoặc hoàn tiền.
P|Let me check... We have the same model in stock. I can exchange them for you now.
U|That would be great. Thank you for your help.|great,thank|Đồng ý và cảm ơn.`},

{ id:"ielts1", lv:"B2", t:"IELTS Speaking Part 1 – Quê hương", scene:"Giám khảo IELTS hỏi bạn về quê hương. Trả lời 2–3 câu cho mỗi câu hỏi.", s:`
P|Let's talk about your hometown. Where is your hometown?
U|My hometown is Hue, a city in central Vietnam. It used to be the capital of the country.|hometown,city,vietnam|Nói quê ở đâu + một thông tin thêm.
P|What do you like most about it?
U|What I like most is the peaceful atmosphere. There are lots of historical sites and the food is amazing.|like,peaceful,food,because|Nêu điều thích nhất + lý do.
P|Has your hometown changed much in recent years?
U|Yes, quite a lot. There are more modern buildings and cafés now, but the old town still looks the same.|changed,more,now|So sánh trước và nay.
P|Would you like to live there in the future?
U|Maybe. I'd like to work in a big city for a few years first, but I'd love to move back when I'm older.|would,like,future,maybe|Nói về dự định tương lai.
P|Thank you. That's the end of Part 1.`}
];
