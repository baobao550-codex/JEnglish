// JEnglish – lộ trình mở rộng: Phát âm cho người Việt, TOEIC, IELTS
// Nội dung tự biên soạn theo khung CEFR, cấu trúc đề TOEIC (ETS) và IELTS (British Council/IDP/Cambridge).
// Không sao chép đề thi thật.
// qr  (TOEIC Part 2): "câu hỏi|đáp án đúng|sai 1|sai 2"
// r.q (đọc hiểu, trắc nghiệm): "câu hỏi|đúng|sai|sai|sai"
// r.tf (IELTS TRUE/FALSE/NOT GIVEN): "nhận định|TRUE/FALSE/NOT GIVEN|giải thích"
// pairs (phát âm): "từ 1|từ 2"
const TRACKS = [
{ id:"PRON", track:"pron", name:"Phát âm cho người Việt", color:"#f59e0b",
  intro:"Những âm người Việt hay phát âm sai nhất. Nghe kỹ từng cặp từ gần giống nhau rồi làm bài nghe phân biệt.",
  units:[
{ t:"Âm cuối (ending sounds)", note:`
<p>Tiếng Việt không bật hơi âm cuối, nên người Việt hay <b>nuốt</b> hoặc <b>đọc nhầm</b> phụ âm cuối: <i>cat</i> nghe thành <i>cap</i>, <i>light</i> thành <i>like</i>.</p>
<ul><li>/p/, /t/, /k/ ở cuối: khép môi / chạm lưỡi rõ ràng, có thể bật nhẹ hơi.</li>
<li>/s/ và /z/: kéo dài tiếng "xì" hoặc "dz" ở cuối, đừng bỏ.</li>
<li>Âm cuối hữu thanh (/b/, /d/, /ɡ/, /z/) làm nguyên âm đứng trước <b>dài hơn</b>: <i>bag</i> dài hơn <i>back</i>.</li></ul>
<p class="tip">Luyện: nói chậm, phóng đại âm cuối, rồi tăng tốc dần.</p>`,
pairs:`cap|cat
map|mat
cup|cut
lock|lot
seat|seek
white|wide
bag|back
price|prize`},
{ t:"Đuôi -s và -ed", note:`
<p><b>Đuôi -s / -es</b> có 3 cách đọc:</p>
<table><tr><th>Cách đọc</th><th>Khi từ kết thúc bằng</th><th>Ví dụ</th></tr>
<tr><td>/s/</td><td>âm vô thanh /p t k f θ/</td><td>books, cats, stops</td></tr>
<tr><td>/z/</td><td>âm hữu thanh và nguyên âm</td><td>plays, dogs, calls</td></tr>
<tr><td>/ɪz/</td><td>/s z ʃ tʃ dʒ/</td><td>watches, boxes, pages</td></tr></table>
<p><b>Đuôi -ed</b> cũng có 3 cách đọc: /t/ sau âm vô thanh (worked, stopped), /d/ sau âm hữu thanh (played, called), /ɪd/ sau /t/ và /d/ (needed, wanted).</p>
<p class="tip">Bỏ đuôi -s / -ed khiến người nghe hiểu sai số ít / số nhiều, hiện tại / quá khứ – lỗi bị trừ điểm khi thi Speaking.</p>`,
pairs:`play|plays
walk|walked
cat|cats
work|worked
book|books
need|needed
watch|watches
stop|stopped`},
{ t:"Âm TH: /θ/ và /ð/", note:`
<p>Tiếng Việt không có âm /θ/ (think) và /ð/ (this). Người Việt hay đọc thành /t/, /s/ hoặc /d/, /z/.</p>
<ul><li><b>/θ/</b> (vô thanh): đặt đầu lưỡi giữa hai hàm răng, thổi hơi nhẹ – <i>think, three, mouth</i>.</li>
<li><b>/ð/</b> (hữu thanh): cùng vị trí nhưng rung dây thanh – <i>this, they, mother</i>.</li></ul>
<p class="tip">Soi gương: phải nhìn thấy đầu lưỡi khi nói "th".</p>`,
pairs:`think|sink
three|tree
thank|tank
they|day
then|den
thin|tin
mouth|mouse
bath|bass`},
{ t:"Âm /ʃ/, /s/, /tʃ/, /dʒ/", note:`
<ul><li><b>/s/</b>: lưỡi gần lợi trên, môi dẹt – <i>see, sip</i>.</li>
<li><b>/ʃ/</b>: lưỡi lùi về sau, <b>môi chu tròn</b> – <i>she, ship</i>.</li>
<li><b>/tʃ/</b>: như /ʃ/ nhưng bắt đầu bằng chặn hơi /t/ – <i>cheap, chip</i>.</li>
<li><b>/dʒ/</b>: phiên bản hữu thanh của /tʃ/ – <i>jeep, job</i>.</li></ul>
<p class="tip">Người miền Nam hay đọc "s" và "x" giống nhau – hãy chú ý chu môi cho /ʃ/.</p>`,
pairs:`ship|sip
she|see
shoe|sue
sheet|seat
chip|ship
cheap|sheep
jeep|cheap
watch|wash`},
{ t:"Nguyên âm dài và ngắn", note:`
<p>Tiếng Anh phân biệt nguyên âm <b>dài</b> và <b>ngắn</b>; đọc sai có thể đổi nghĩa (ship = tàu, sheep = cừu).</p>
<table><tr><th>Ngắn</th><th>Dài</th></tr>
<tr><td>/ɪ/ ship, sit, live – miệng thả lỏng, ngắn gọn</td><td>/iː/ sheep, seat, leave – kéo môi sang hai bên, dài hơn</td></tr>
<tr><td>/ʊ/ full, pull – môi tròn nhẹ</td><td>/uː/ fool, pool – môi tròn chặt, dài</td></tr></table>
<p class="tip">Âm dài không chỉ dài hơn mà còn <b>căng</b> hơn.</p>`,
pairs:`ship|sheep
live|leave
full|fool
sit|seat
pull|pool
bit|beat
fill|feel
hit|heat`},
{ t:"Âm /l/, /n/ và /r/", note:`
<ul><li><b>/l/</b>: đầu lưỡi chạm lợi trên, hơi thoát hai bên lưỡi – <i>light, low</i>.</li>
<li><b>/n/</b>: đầu lưỡi chạm lợi trên, hơi thoát qua <b>mũi</b> – <i>night, no</i>. (Một số vùng hay lẫn l/n.)</li>
<li><b>/r/</b>: lưỡi cong lên nhưng <b>không chạm</b> vòm miệng, môi hơi tròn – <i>right, grass</i>.</li></ul>
<p class="tip">Cụm phụ âm như /pl/, /pr/, /fl/, /fr/ phải đọc liền, không chèn nguyên âm: "play" chứ không phải "pơ-lay".</p>`,
pairs:`light|night
low|no
lice|nice
long|wrong
light|right
glass|grass
play|pray
fly|fry`}
]},

{ id:"TOEIC", track:"toeic", name:"Luyện thi TOEIC", color:"#0ea5e9",
  intro:"TOEIC Listening & Reading: 200 câu, khoảng 2 giờ. Listening 100 câu (Part 1–4, 45 phút), Reading 100 câu (Part 5–7, 75 phút). Mỗi phần 5–495 điểm, tổng 10–990. Nên học khi đã xong cấp A2.",
  units:[
{ t:"Văn phòng & nhân sự",
v:`supervisor|/ˈsuːpərvaɪzər/|người giám sát|Please ask your supervisor to sign the form.
department|/dɪˈpɑːrtmənt/|phòng, ban|She works in the sales department.
personnel|/ˌpɜːrsəˈnel/|nhân sự|All personnel must wear ID badges.
memo|/ˈmemoʊ/|bản ghi nhớ nội bộ|The manager sent a memo about the new policy.
submit|/səbˈmɪt/|nộp|Submit your report by Friday.
reimburse|/ˌriːɪmˈbɜːrs/|hoàn trả (chi phí)|The company will reimburse your travel costs.
attendance|/əˈtendəns/|sự có mặt, chuyên cần|Attendance at the meeting is required.
headquarters|/ˈhedkwɔːrtərz/|trụ sở chính|Our headquarters is in Singapore.
temporary|/ˈtempəreri/|tạm thời|We hired three temporary workers.
assign|/əˈsaɪn/|giao (việc)|The manager assigned the task to Mr. Park.
payroll|/ˈpeɪroʊl/|bảng lương|Payroll is processed at the end of each month.
extension|/ɪkˈstenʃən/|số máy lẻ; sự gia hạn|Please call me at extension 204.`,
g:{t:"Part 5: Từ loại (danh / động / tính / trạng từ)", h:`
<p>Part 5 có 30 câu điền từ; khoảng 1/3 là câu hỏi <b>từ loại</b>. Nhìn vị trí chỗ trống để biết cần loại từ nào:</p>
<table><tr><th>Vị trí</th><th>Cần</th><th>Ví dụ</th></tr>
<tr><td>Sau a / an / the / tính từ sở hữu</td><td>danh từ</td><td>the <b>opening</b> of the branch</td></tr>
<tr><td>Trước danh từ</td><td>tính từ</td><td>a <b>quick</b> decision</td></tr>
<tr><td>Sau to be / become / seem</td><td>tính từ</td><td>She is <b>responsible</b> for ...</td></tr>
<tr><td>Bổ nghĩa cho động từ, tính từ</td><td>trạng từ (-ly)</td><td>spoke <b>confidently</b></td></tr>
<tr><td>Sau have / has / had</td><td>V3</td><td>has <b>improved</b></td></tr></table>
<p><b>Đuôi nhận diện:</b> danh từ -tion, -ment, -ness, -ity, -ance; tính từ -ful, -ive, -ous, -able, -al; trạng từ -ly.</p>
<p class="tip">Mẹo thi: câu từ loại thường làm được trong 10–15 giây, không cần dịch cả câu.</p>`},
q:`The manager made a ___ decision to hire more staff.|quick|quickly|quicken|quickness|Trước danh từ (decision) cần tính từ.
Please submit your report ___ by Friday.|promptly|prompt|promptness|prompted|Bổ nghĩa cho động từ submit → trạng từ.
All employees must attend the safety ___.|training|train|trained|trains|Sau "the safety" cần danh từ.
Ms. Lee is ___ for organizing the annual conference.|responsible|responsibly|responsibility|respond|Sau "is" cần tính từ; cụm "responsible for".
The new software has significantly ___ productivity.|improved|improvement|improving|improve|has + V3.
Applicants should have ___ experience in accounting.|extensive|extensively|extend|extension|Trước danh từ cần tính từ.
The ___ of the new branch is scheduled for May.|opening|open|opened|opens|Sau "The", trước "of" cần danh từ.
Mr. Tan spoke ___ about the company's future.|confidently|confident|confidence|confide|Bổ nghĩa động từ spoke → trạng từ.`,
qr:`Where is the staff meeting being held?|In conference room B.|At three o'clock.|Yes, I'll be there.
When is the report due?|By Friday afternoon.|In the top drawer.|Mr. Kim wrote it.
Who's in charge of payroll?|Ms. Garcia in accounting.|It's paid monthly.|Yes, it is.
Why don't we take a short break?|Good idea, I'm a bit tired.|Because it broke.|About ten minutes ago.
Would you like me to print the agenda?|Yes, that would be helpful.|It's on the agenda.|I like it too.`,
r:{p:`MEMO
To: All staff
From: Linda Park, HR Director
Date: March 3
Subject: New attendance system

Starting Monday, March 10, all employees will record their working hours using the new online attendance system instead of paper time sheets. Each employee will receive a username and password by e-mail this Friday.

A short training session will be held in the main conference room on Thursday, March 6, at 2:00 P.M. Staff who cannot attend should contact the HR department to arrange an alternative time. Questions about the system can be sent to hr@company.example.`,
q:`What is the purpose of the memo?|To announce a new way of recording working hours|To invite staff to a party|To introduce a new HR director|To explain a change in salaries
When will employees receive their login information?|This Friday|On Monday, March 10|On Thursday, March 6|After the training session
What should staff who cannot attend the training do?|Contact the HR department|E-mail the HR director's assistant|Keep using paper time sheets|Attend a session on Monday`}},

{ t:"Hội họp & sự kiện",
v:`conference|/ˈkɑːnfərəns/|hội nghị|The conference attracted 500 participants.
venue|/ˈvenjuː/|địa điểm tổ chức|The venue has been changed to the Grand Hotel.
attendee|/əˌtenˈdiː/|người tham dự|Each attendee will receive a name badge.
register|/ˈredʒɪstər/|đăng ký|You can register online until May 1.
postpone|/poʊstˈpoʊn/|hoãn lại|The meeting was postponed until Thursday.
reschedule|/ˌriːˈskedʒuːl/|dời lịch|Can we reschedule our call to Monday?
keynote|/ˈkiːnoʊt/|bài phát biểu chính|The keynote speech starts at 9:30.
refreshments|/rɪˈfreʃmənts/|đồ ăn nhẹ, nước uống|Refreshments will be served during the break.
brochure|/broʊˈʃʊr/|tờ giới thiệu|Please take a brochure at the entrance.
catering|/ˈkeɪtərɪŋ/|dịch vụ ăn uống|The catering was excellent.
reservation|/ˌrezərˈveɪʃən/|sự đặt chỗ trước|I'd like to make a reservation for four.
confirm|/kənˈfɜːrm/|xác nhận|Please confirm your attendance by e-mail.`,
g:{t:"Part 5: Giới từ thời gian & nơi chốn", h:`
<table><tr><th>Giới từ</th><th>Dùng với</th><th>Ví dụ</th></tr>
<tr><td>at</td><td>giờ; vị trí cụ thể</td><td>at 9 A.M., at the front desk</td></tr>
<tr><td>on</td><td>ngày, thứ</td><td>on Monday, on June 5</td></tr>
<tr><td>in</td><td>tháng, năm, buổi; không gian bên trong</td><td>in May, in the morning, in the room</td></tr>
<tr><td>by</td><td><b>hạn chót</b> (không muộn hơn)</td><td>Submit it by Friday.</td></tr>
<tr><td>until</td><td>kéo dài <b>cho đến</b></td><td>The store is open until 9 P.M.</td></tr>
<tr><td>for / during</td><td>for + khoảng thời gian; during + danh từ sự kiện</td><td>for two hours; during the meeting</td></tr>
<tr><td>within</td><td>trong vòng</td><td>within 30 days</td></tr></table>`},
q:`The conference will begin ___ 9 A.M.|at|on|in|by|Giờ cụ thể → at.
The seminar is scheduled ___ Monday, June 5.|on|in|at|during|Ngày cụ thể → on.
Please register ___ the end of the month.|by|during|since|within|"by" = hạn chót.
The office will be closed ___ the holiday period.|during|for|while|since|during + danh từ chỉ giai đoạn.
The keynote speaker talked ___ two hours.|for|during|since|in|for + khoảng thời gian.
Refunds will be processed ___ 30 days.|within|among|between|along|within = trong vòng.
The event has been postponed ___ further notice.|until|by|since|on|until further notice = cho đến khi có thông báo mới.
Brochures are available ___ the reception desk.|at|to|on|of|Vị trí cụ thể → at.`,
qr:`Has the venue for the conference been confirmed?|Yes, it's the Grand Hotel.|It starts at nine.|Yes, a conference call.
How many people have registered so far?|About two hundred.|At the registration desk.|Yes, they have.
Should we postpone the meeting until next week?|That makes sense, many people are away.|It was posted yesterday.|We met last week.
Who will give the keynote speech?|Dr. Hassan from the university.|It was very interesting.|On the main stage.
Could you book a table for ten people?|Sure, for what time?|The table is made of wood.|Ten o'clock is fine.`,
r:{p:`Subject: Annual Marketing Conference – Change of Venue

Dear attendees,

Due to the large number of registrations, this year's Annual Marketing Conference will move from the Riverside Center to the larger Grand Hotel on Fifth Avenue. The date remains the same: Saturday, October 14.

Registration opens at 8:30 A.M., and the keynote speech will start at 9:30 A.M. Lunch and refreshments will be provided. If you need a parking permit, please reply to this e-mail by October 7.

We look forward to seeing you there.
The Event Team`,
q:`Why has the venue changed?|More people registered than expected|The Riverside Center has closed|The date of the event has changed|The keynote speaker requested it
What time does the keynote speech begin?|9:30 A.M.|8:30 A.M.|10:00 A.M.|12:00 P.M.
What should attendees do to get a parking permit?|Reply to the e-mail by October 7|Arrive before 8:30 A.M.|Call the Grand Hotel|Pay at the entrance`}},

{ t:"Khách hàng & đơn hàng",
v:`invoice|/ˈɪnvɔɪs/|hóa đơn|We will send the invoice with the goods.
purchase|/ˈpɜːrtʃəs/|mua; món hàng đã mua|Keep the receipt as proof of purchase.
supplier|/səˈplaɪər/|nhà cung cấp|We changed our paper supplier last year.
shipment|/ˈʃɪpmənt/|lô hàng|The shipment arrived two days late.
warranty|/ˈwɔːrənti/|bảo hành|The laptop comes with a two-year warranty.
refund|/ˈriːfʌnd/|hoàn tiền|You can get a full refund within 30 days.
discount|/ˈdɪskaʊnt/|giảm giá|Members receive a ten percent discount.
inventory|/ˈɪnvəntɔːri/|hàng tồn kho|We check our inventory every month.
estimate|/ˈestɪmət/|bản ước tính (giá)|The contractor gave us a cost estimate.
complaint|/kəmˈpleɪnt/|lời phàn nàn|We received a complaint about late delivery.
out of stock|-|hết hàng|That model is currently out of stock.
in bulk|-|số lượng lớn|Buying in bulk is cheaper.`,
g:{t:"Part 5: Thì của động từ & hòa hợp chủ ngữ", h:`
<p><b>Bước 1 – nhìn dấu hiệu thời gian:</b> yesterday / last → quá khứ; since / for / so far → hiện tại hoàn thành; next / soon → tương lai; by the time + quá khứ → quá khứ hoàn thành.</p>
<p><b>Bước 2 – chủ động hay bị động:</b> chủ ngữ tự làm hay bị tác động? (The catalog <b>will be sent</b>.)</p>
<p><b>Bước 3 – số ít hay số nhiều:</b></p>
<ul><li>Each / Every / The number of + ... → động từ <b>số ít</b>.</li>
<li>A number of + N số nhiều → động từ <b>số nhiều</b>.</li>
<li>Either ... or / Neither ... nor → chia theo chủ ngữ <b>gần nhất</b>.</li></ul>`},
q:`The shipment ___ yesterday afternoon.|arrived|arrives|will arrive|has arrive|"yesterday" → quá khứ đơn.
Each of the products ___ a one-year warranty.|comes|come|coming|have come|"Each of + N số nhiều" → động từ số ít.
We ___ with this supplier since 2015.|have worked|work|worked|are working|since + mốc → hiện tại hoàn thành.
The new catalog ___ to all customers next week.|will be sent|was sent|sends|has sent|"next week" + bị động → will be sent.
Neither the manager nor the assistants ___ aware of the problem.|were|was|is|be|Neither ... nor: chia theo chủ ngữ gần nhất (assistants).
By the time the customer called, we ___ the refund.|had already processed|already process|have already processed|will process|By the time + quá khứ → quá khứ hoàn thành.
The number of complaints ___ decreased this year.|has|have|are|were|"The number of" → động từ số ít.
If the item ___ out of stock, we will notify you.|is|will be|were|be|Điều kiện loại 1: If + hiện tại đơn.`,
qr:`Did you receive the invoice I sent?|Yes, I'll pay it today.|No, it's not expensive.|I sent it by mail.
How long is the warranty?|Two years from the date of purchase.|It's about two meters long.|Yes, it's guaranteed.
Can I get a discount if I buy in bulk?|Yes, ten percent for orders over 100 units.|It's a big bag.|No, I didn't buy it.
Why was the shipment delayed?|There was a problem at the port.|By express mail.|It will be shipped tomorrow.
Isn't this model out of stock?|We got some more this morning.|I'll go out later.|It's a new model of car.`,
r:{p:`To: customerservice@homestyle.example
From: David Lin
Subject: Order #4521

Hello,

I ordered a dining table and four chairs from your website on May 2. The chairs arrived on May 9, but the table has not been delivered yet, even though the website said all items would arrive within five business days.

In addition, one of the chairs has a scratch on its leg. Could you tell me when the table will arrive? I would also prefer to exchange the damaged chair rather than receive a refund.

Thank you,
David Lin`,
q:`What is the main purpose of the e-mail?|To report problems with an order|To order more chairs|To ask for a refund for the table|To change a delivery address
What is wrong with one of the chairs?|It is scratched|It is the wrong color|It is missing a leg|It was never delivered
What does Mr. Lin want for the damaged chair?|A replacement chair|A full refund|A discount on the table|A repair visit`}},

{ t:"Công tác & đi lại",
v:`itinerary|/aɪˈtɪnəreri/|lịch trình chuyến đi|I'll e-mail you the itinerary tonight.
departure|/dɪˈpɑːrtʃər/|sự khởi hành|Departure is at 6:45 P.M.
boarding pass|-|thẻ lên máy bay|Please show your boarding pass at the gate.
accommodation|/əˌkɑːməˈdeɪʃən/|chỗ ở|Accommodation is included in the price.
aisle seat|-|ghế cạnh lối đi|I always ask for an aisle seat.
layover|/ˈleɪoʊvər/|chặng dừng quá cảnh|We have a three-hour layover in Seoul.
round trip|-|khứ hồi|A round trip ticket costs 300 dollars.
fare|/fer/|giá vé|Bus fares will increase next month.
check in|-|làm thủ tục (nhận phòng, lên máy bay)|You can check in online 24 hours before your flight.
destination|/ˌdestɪˈneɪʃən/|điểm đến|Da Nang is a popular destination.
delayed|/dɪˈleɪd/|bị trì hoãn|Our flight was delayed by two hours.
expense report|-|báo cáo chi phí|Attach all receipts to your expense report.`,
g:{t:"Part 5: Đại từ & liên từ", h:`
<table><tr><th>Loại</th><th>Dạng</th><th>Ví dụ</th></tr>
<tr><td>Chủ ngữ / tân ngữ</td><td>he – him, she – her, they – them</td><td>He called <b>her</b>.</td></tr>
<tr><td>Tính từ sở hữu (+ N)</td><td>his, her, their, your</td><td><b>his</b> assistant</td></tr>
<tr><td>Đại từ sở hữu (thay N)</td><td>his, hers, theirs, yours</td><td>That one is <b>yours</b>.</td></tr>
<tr><td>Phản thân</td><td>himself, herself, themselves</td><td>She booked it <b>herself</b>.</td></tr></table>
<p><b>Liên từ:</b> because / although / once / unless + <b>mệnh đề</b>; because of / despite / due to + <b>danh từ</b>; cặp liên từ: both ... and, either ... or, neither ... nor.</p>`},
q:`Ms. Brown prefers to book the tickets ___.|herself|her|hers|she|Đại từ phản thân: tự mình làm.
The flight was delayed ___ the heavy snow.|because of|because|although|so|because of + danh từ.
___ the hotel was expensive, it was very convenient.|Although|Despite|Because of|However|Although + mệnh đề.
Please send me your itinerary ___ you have booked the flight.|once|during|despite|between|once = ngay khi (+ mệnh đề).
Mr. Ali and ___ assistant will travel to Tokyo.|his|him|he|himself|Trước danh từ → tính từ sở hữu.
You can choose ___ an aisle seat or a window seat.|either|neither|both|whether|either ... or.
The fare includes ___ breakfast and airport transfer.|both|either|neither|so|both ... and.
This suitcase is mine, and that one is ___.|yours|your|you|yourself|Đại từ sở hữu thay cho "your suitcase".`,
qr:`What time does the flight to Singapore depart?|At 6:45 this evening.|From gate 12.|It's a long flight.
Would you prefer an aisle or a window seat?|An aisle seat, please.|Yes, I would.|The window is open.
Where can I pick up my boarding pass?|At the check-in counter.|You can pass it to me.|At 7 A.M.
Is this a direct flight, or does it have a layover?|There's a two-hour stop in Seoul.|Yes, it's directly in front of you.|I'll lay it over there.
Who's going to approve my expense report?|Your department manager.|It's very expensive.|By next Tuesday.`,
r:{p:`TRAVEL ITINERARY – Ms. Sarah Cho

Monday, April 8: Depart Hanoi (HAN) 08:15 – Arrive Singapore (SIN) 12:30. Hotel: Marina Business Inn (3 nights, breakfast included).
Tuesday, April 9: 10:00 Meeting with Pacific Trade Ltd. 19:00 Dinner with the regional sales team.
Wednesday, April 10: Free morning. 14:00 Factory visit.
Thursday, April 11: Depart Singapore 15:20 – Arrive Hanoi 17:10.

Note: Please keep all receipts and submit your expense report within one week of returning.`,
q:`How many nights will Ms. Cho stay at the hotel?|Three|Two|Four|One
What will Ms. Cho do on Wednesday afternoon?|Visit a factory|Have dinner with the sales team|Fly back to Hanoi|Meet Pacific Trade Ltd.
When should the expense report be submitted?|Within a week after the trip|Before departure|On April 9|At the hotel`}}
]},

{ id:"IELTS", track:"ielts", name:"Luyện thi IELTS", color:"#e11d48",
  intro:"IELTS gồm 4 kỹ năng: Listening (40 câu, ~30 phút), Reading (40 câu, 60 phút), Writing (2 bài, 60 phút), Speaking (11–14 phút). Điểm từ 0–9. Từ 2026 IELTS chuyển dần sang thi trên máy tính, nội dung đề không đổi. Nên học khi đã xong cấp B1.",
  units:[
{ t:"Giáo dục",
v:`analyse|/ˈænəlaɪz/|phân tích|The study analyses data from 2,000 students.
approach|/əˈproʊtʃ/|cách tiếp cận|We need a new approach to teaching maths.
assess|/əˈses/|đánh giá|Students are assessed through exams and projects.
concept|/ˈkɑːnsept/|khái niệm|Young children find abstract concepts difficult.
significant|/sɪɡˈnɪfɪkənt/|đáng kể, quan trọng|There was a significant rise in student numbers.
factor|/ˈfæktər/|yếu tố|Cost is a key factor in choosing a university.
indicate|/ˈɪndɪkeɪt/|cho thấy|Research indicates that reading improves vocabulary.
require|/rɪˈkwaɪər/|đòi hỏi, yêu cầu|Most universities require an IELTS score of 6.5.
establish|/ɪˈstæblɪʃ/|thành lập; xác lập|The school was established in 1950.
interpret|/ɪnˈtɜːrprɪt/|diễn giải|Students must learn to interpret graphs.
evident|/ˈevɪdənt/|rõ ràng, hiển nhiên|It is evident that technology has changed education.
consequence|/ˈkɑːnsəkwens/|hậu quả|Dropping out of school can have serious consequences.`,
g:{t:"Câu phức cho Writing", h:`
<p>Tiêu chí <b>Grammatical Range and Accuracy</b> đánh giá việc dùng <b>đa dạng</b> và <b>chính xác</b> các cấu trúc. Để đạt band 6.5+, bài viết cần có câu phức một cách tự nhiên:</p>
<table><tr><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>While / Whereas + mệnh đề (đối lập)</td><td><i>While some argue that ..., others believe ...</i></td></tr>
<tr><td>It is + V3 + that (khách quan)</td><td><i>It is widely believed that ...</i></td></tr>
<tr><td>Mệnh đề quan hệ</td><td><i>Students who read regularly ...</i>; <i>..., which leads to ...</i></td></tr>
<tr><td>due to / owing to + danh từ</td><td><i>due to their flexibility</i></td></tr>
<tr><td>Not only ... but also (đảo ngữ)</td><td><i>Not only does it ..., but it also ...</i></td></tr></table>
<p class="tip">Đừng nhồi cấu trúc khó; một câu đơn đúng tốt hơn một câu phức sai.</p>`},
q:`___ some people believe that university should be free, others disagree.|While|Despite|Because of|However|While + mệnh đề: đối lập hai quan điểm.
It is widely ___ that education reduces poverty.|believed|believe|believing|belief|It is + V3 + that: cấu trúc khách quan.
Many students choose online courses ___ their flexibility.|due to|because|although|so that|due to + danh từ.
Children ___ read regularly tend to perform better at school.|who|which|whose|where|"who" thay cho người.
___ only does studying abroad improve language skills, but it also builds independence.|Not|No|Neither|Nor|Not only + đảo ngữ.
Governments should invest more in teachers, ___ would improve educational outcomes.|which|that|what|who|", which" thay cho cả mệnh đề phía trước.`,
r:{p:`EARLY LANGUAGE LEARNING

Many parents believe that children should start learning a foreign language as early as possible. Research partly supports this view. Studies show that young children are better at acquiring native-like pronunciation, especially if they begin before the age of seven.

However, older learners often make faster progress at first, because they can understand grammar rules and use learning strategies more effectively. In one long-term study, students who began a foreign language at the age of eleven caught up with those who had started at eight within a few years.

Experts therefore argue that the amount and quality of exposure matter more than the starting age. Children who hear a language for only one or two hours a week at school may gain little from an early start. In contrast, children who use the language daily, at home or in immersion programmes, tend to benefit significantly.`,
tf:`Young children are generally better at developing native-like pronunciation.|TRUE|Bài viết: "young children are better at acquiring native-like pronunciation".
Older learners usually progress more slowly at the beginning.|FALSE|Bài viết nói người học lớn tuổi hơn thường tiến bộ NHANH hơn lúc đầu.
The study mentioned in the passage took place in a private school.|NOT GIVEN|Bài không nói nghiên cứu diễn ra ở loại trường nào.
According to experts, how much and how well children are exposed to a language is more important than when they start.|TRUE|"the amount and quality of exposure matter more than the starting age".`}},

{ t:"Môi trường & đô thị",
v:`emission|/iˈmɪʃən/|khí thải|Carbon emissions must be reduced.
deforestation|/diːˌfɔːrɪˈsteɪʃən/|nạn phá rừng|Deforestation threatens many species.
urbanisation|/ˌɜːrbənaɪˈzeɪʃən/|đô thị hóa|Rapid urbanisation puts pressure on housing.
renewable|/rɪˈnuːəbəl/|tái tạo được|Wind and solar are renewable sources of energy.
biodiversity|/ˌbaɪoʊdaɪˈvɜːrsəti/|đa dạng sinh học|Coral reefs have high biodiversity.
conservation|/ˌkɑːnsərˈveɪʃən/|sự bảo tồn|Wildlife conservation needs more funding.
mitigate|/ˈmɪtɪɡeɪt/|giảm nhẹ|Trees can mitigate the effects of heat.
scarcity|/ˈskersəti/|sự khan hiếm|Water scarcity is a growing problem.
infrastructure|/ˈɪnfrəstrʌktʃər/|cơ sở hạ tầng|The city needs better transport infrastructure.
degrade|/dɪˈɡreɪd/|làm suy thoái|Pollution degrades the quality of soil.
consumption|/kənˈsʌmpʃən/|sự tiêu thụ|Energy consumption rose by ten percent.
initiative|/ɪˈnɪʃətɪv/|sáng kiến|The government launched a recycling initiative.`,
g:{t:"Mô tả xu hướng (Writing Task 1)", h:`
<p>Task 1 (Academic) yêu cầu mô tả biểu đồ / bảng / quy trình trong ít nhất <b>150 từ</b> (khoảng 20 phút).</p>
<table><tr><th>Xu hướng</th><th>Động từ</th><th>Danh từ</th></tr>
<tr><td>Tăng</td><td>rise (rose), increase, grow, climb</td><td>a rise, an increase, growth</td></tr>
<tr><td>Giảm</td><td>fall (fell), decrease, decline, drop</td><td>a fall, a decrease, a decline</td></tr>
<tr><td>Dao động</td><td>fluctuate</td><td>a fluctuation</td></tr>
<tr><td>Đạt đỉnh / đáy</td><td>peak at, reach a low of</td><td>a peak</td></tr></table>
<p><b>Mức độ:</b> sharply, dramatically, significantly (mạnh); steadily, gradually (đều); slightly (nhẹ).</p>
<p><b>Giới từ:</b> rose <b>from</b> 20% <b>to</b> 35% · rose <b>by</b> 15% (lượng thay đổi) · peaked <b>at</b> 12%.</p>
<p class="tip">Cấu trúc bài: mở bài (viết lại đề) → tổng quan (xu hướng chính, không số liệu) → 2 đoạn chi tiết có số liệu.</p>`},
q:`The number of tourists ___ sharply from 2010 to 2020.|rose|raised|rised|was risen|"rise" là nội động từ → rose; "raise" cần tân ngữ.
There was a ___ decline in car sales in 2019.|significant|significantly|significance|signify|Trước danh từ (decline) cần tính từ.
Sales increased ___ 20% to 35%.|from|by|at|with|from ... to: từ mức A đến mức B.
The price fell ___ 5 dollars, to 15 dollars.|by|to|at|from|by = thay đổi một lượng (5 đô).
Unemployment peaked ___ 12% in 2009.|at|to|by|on|peak at + mức cao nhất.
The figures ___ between 40 and 50 throughout the period.|fluctuated|fluctuating|were fluctuate|fluctuation|fluctuate = dao động; quá khứ → fluctuated.`,
r:{p:`URBAN HEAT ISLANDS

Cities are often several degrees warmer than the surrounding countryside, a phenomenon known as the urban heat island effect. Dark surfaces such as asphalt roads and roofs absorb sunlight during the day and release heat slowly at night. In addition, cities have fewer trees, which normally cool the air through shade and evaporation. Heat from cars, air conditioners and factories adds to the problem.

The effect is not only uncomfortable; during heatwaves it can increase the risk of illness among elderly people. Several solutions have been proposed. Painting roofs white or in light colours can reflect much of the sunlight. Planting trees along streets and creating green roofs can also lower temperatures. Some city governments now offer financial support to building owners who install green roofs, although the cost of such systems remains a barrier for many.`,
tf:`Cities are usually cooler than rural areas at night.|FALSE|Đô thị ấm hơn nông thôn; bề mặt tối tỏa nhiệt chậm vào ban đêm.
Trees help reduce temperatures in two ways.|TRUE|"through shade and evaporation" – bóng mát và sự bay hơi.
The urban heat island effect is the main cause of heatwaves.|NOT GIVEN|Bài chỉ nói hiệu ứng làm tăng rủi ro trong đợt nắng nóng, không nói nó gây ra nắng nóng.
Thanks to government support, green roofs are now affordable for all building owners.|FALSE|Bài nói chi phí vẫn là rào cản với nhiều người.`}},

{ t:"Công nghệ & việc làm",
v:`automation|/ˌɔːtəˈmeɪʃən/|tự động hóa|Automation has replaced many factory jobs.
obsolete|/ˌɑːbsəˈliːt/|lỗi thời|Some skills quickly become obsolete.
productivity|/ˌproʊdʌkˈtɪvəti/|năng suất|Technology can increase productivity.
remote|/rɪˈmoʊt/|từ xa|Remote work became common after 2020.
workforce|/ˈwɜːrkfɔːrs/|lực lượng lao động|Women make up half of the workforce.
efficiency|/ɪˈfɪʃənsi/|hiệu quả|The new system improved efficiency.
transform|/trænsˈfɔːrm/|biến đổi|The internet has transformed how we shop.
adapt|/əˈdæpt/|thích nghi|Workers must adapt to new technology.
algorithm|/ˈælɡərɪðəm/|thuật toán|Social media algorithms decide what we see.
disrupt|/dɪsˈrʌpt/|làm gián đoạn, thay đổi mạnh|Online shopping has disrupted traditional retail.
surveillance|/sərˈveɪləns/|sự giám sát|Some workers worry about workplace surveillance.
digital literacy|-|kỹ năng số|Digital literacy should be taught in schools.`,
g:{t:"Bị động & cấu trúc khách quan", h:`
<p>Văn học thuật thường <b>khách quan</b>, tránh "I think" lặp lại. Dùng bị động để nhấn mạnh sự việc:</p>
<table><tr><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>It is + V3 + that ...</td><td><i>It is predicted that robots will replace many jobs.</i></td></tr>
<tr><td>S + be + V3 + to V</td><td><i>AI is expected to transform the workplace.</i></td></tr>
<tr><td>S + be + said / thought + to have V3 (quá khứ)</td><td><i>The policy is thought to have failed.</i></td></tr>
<tr><td>Bị động các thì</td><td><i>have been replaced</i>, <i>will be introduced</i>, <i>had been analysed</i></td></tr></table>`},
q:`It ___ that robots will replace many jobs.|is predicted|predicts|is predicting|predicted|It is + V3 + that.
Artificial intelligence is ___ to transform the workplace.|expected|expecting|expect|expectation|S + be + V3 + to V.
New regulations ___ introduced next year.|will be|will|are being been|has|Bị động tương lai: will be + V3.
Many factory jobs ___ by machines over the past decade.|have been replaced|have replaced|were replacing|are replaced|"over the past decade" → hiện tại hoàn thành bị động.
Remote workers are said ___ more productive.|to be|being|be|been|be said + to V.
The data ___ carefully before the results were published.|had been analysed|has analysed|analysed|was analysing|Bị động quá khứ hoàn thành (xảy ra trước một hành động quá khứ khác).`,
r:{p:`THE RISE OF REMOTE WORK

Before 2020, working from home was relatively uncommon in most countries. The COVID-19 pandemic changed this almost overnight, as millions of office workers were asked to stay at home. Since then, many companies have adopted hybrid models, in which employees spend part of the week in the office.

Supporters of remote work point out that it saves commuting time and allows people to organise their day more flexibly. Some surveys suggest that employees who work from home feel more satisfied with their jobs. However, critics warn that remote work can make it harder for new staff to learn from experienced colleagues, and that some workers feel isolated. Managers also face the challenge of evaluating performance without seeing employees every day.

As a result, the debate is no longer about whether remote work should exist, but about how to combine it effectively with office-based work.`,
tf:`Working from home was widespread in most countries before 2020.|FALSE|"relatively uncommon" – khá hiếm.
In a hybrid model, employees work in the office on some days.|TRUE|"spend part of the week in the office".
Remote workers earn higher salaries than office workers.|NOT GIVEN|Bài không đề cập đến lương.
The writer suggests that the main question now is how to mix remote and office work.|TRUE|Câu cuối của bài.`}},

{ t:"Sức khỏe & lối sống",
v:`sedentary|/ˈsedənteri/|ít vận động|A sedentary lifestyle increases health risks.
obesity|/oʊˈbiːsəti/|béo phì|Childhood obesity is rising in many countries.
nutrition|/nuˈtrɪʃən/|dinh dưỡng|Good nutrition is essential for growth.
prevalence|/ˈprevələns/|mức độ phổ biến|The prevalence of diabetes has doubled.
chronic|/ˈkrɑːnɪk/|mãn tính|Smoking can cause chronic diseases.
well-being|/ˌwelˈbiːɪŋ/|sức khỏe và hạnh phúc|Exercise improves mental well-being.
prevention|/prɪˈvenʃən/|sự phòng ngừa|Prevention is better than cure.
longevity|/lɑːnˈdʒevəti/|tuổi thọ|Diet plays a role in longevity.
epidemic|/ˌepɪˈdemɪk/|dịch bệnh|Experts warn of an obesity epidemic.
moderate|/ˈmɑːdərət/|vừa phải|Moderate exercise is good for the heart.
mental health|-|sức khỏe tinh thần|Social media can affect teenagers' mental health.
intake|/ˈɪnteɪk/|lượng nạp vào|We should reduce our sugar intake.`,
g:{t:"Nói giảm (hedging) & so sánh nâng cao", h:`
<p><b>Hedging</b> – tránh khẳng định tuyệt đối, giúp lập luận học thuật thuyết phục hơn:</p>
<ul><li>tend to + V: <i>People who exercise tend to live longer.</i></li>
<li>be likely to + V; may / might / could</li>
<li>It could be argued that ...; to some extent ...</li></ul>
<p><b>So sánh nâng cao:</b></p>
<ul><li>The more ..., the more / better ...: <i>The more people sleep, the better they concentrate.</i></li>
<li>far / much / considerably + so sánh hơn: <i>far cheaper</i></li>
<li>twice / three times as ... as: <i>twice as fast as</i></li></ul>`},
q:`People who exercise regularly ___ to live longer.|tend|tends|tending|are tend|tend to + V: có xu hướng (hedging); chủ ngữ số nhiều.
___ people sleep, the better they concentrate.|The more|More|The most|Most|The more ..., the better ...: càng ... càng.
Fast food is ___ cheaper than healthy food in many cities.|far|very|too|so|far / much + so sánh hơn để nhấn mạnh.
This trend is ___ to continue in the coming years.|likely|likeable|alike|liking|be likely to + V: có khả năng.
Obesity rates have risen ___ as fast as in the 1990s.|twice|two|double times|second|twice as ... as: gấp đôi.
It could be argued that governments ___ tax sugary drinks.|should|must to|ought|shoulds|should + V nguyên mẫu.`,
r:{p:`TEENAGERS AND SLEEP

During adolescence, the body's internal clock shifts, so teenagers naturally feel sleepy later at night than younger children or adults. Yet most secondary schools start early in the morning, which means many students regularly get less than the eight to ten hours of sleep that health experts recommend for this age group. Lack of sleep has been linked to poor concentration, lower exam results and a higher risk of depression.

In response, some school districts have experimented with later start times. Where schools began classes later, students generally slept longer and attendance improved. Not everyone supports the change, however. Parents sometimes find later schedules inconvenient for work, and schools may need to reorganise bus services and after-school activities.

Researchers also recommend that families limit the use of phones and other screens before bedtime, since the light they produce can delay sleep.`,
tf:`Teenagers' internal clocks make them feel tired earlier in the evening.|FALSE|Đồng hồ sinh học dịch chuyển nên thanh thiếu niên buồn ngủ MUỘN hơn.
Experts recommend eight to ten hours of sleep for teenagers.|TRUE|Có trong câu thứ hai.
Later start times led to higher exam scores in every school district.|NOT GIVEN|Bài chỉ nói học sinh ngủ lâu hơn và đi học đều hơn, không nói về điểm thi.
Some parents find later school schedules difficult to fit around their jobs.|TRUE|"Parents sometimes find later schedules inconvenient for work".`}},

{ t:"Kỹ năng Writing", skill:"write", note:`
<h3>Cấu trúc bài thi Writing (60 phút)</h3>
<table><tr><th></th><th>Task 1</th><th>Task 2</th></tr>
<tr><td>Yêu cầu</td><td>Academic: mô tả biểu đồ / bảng / quy trình / bản đồ. General: viết thư.</td><td>Bài luận nêu quan điểm, thảo luận, vấn đề – giải pháp.</td></tr>
<tr><td>Độ dài</td><td>≥ 150 từ (~20 phút)</td><td>≥ 250 từ (~40 phút)</td></tr>
<tr><td>Trọng số</td><td>1/3 điểm Writing</td><td><b>2/3</b> điểm Writing</td></tr></table>
<h3>4 tiêu chí chấm (mỗi tiêu chí 25%)</h3>
<ul><li><b>Task Response / Achievement</b>: trả lời đúng và đủ mọi phần của đề, quan điểm rõ ràng, ý được phát triển có ví dụ.</li>
<li><b>Coherence and Cohesion</b>: bố cục logic, mỗi đoạn một ý chính, từ nối dùng tự nhiên (không lạm dụng).</li>
<li><b>Lexical Resource</b>: từ vựng đa dạng, chính xác, có collocation; ít lỗi chính tả.</li>
<li><b>Grammatical Range and Accuracy</b>: đa dạng cấu trúc câu, phần lớn câu không lỗi.</li></ul>
<h3>Dàn ý Task 2 (4 đoạn)</h3>
<ol><li><b>Mở bài</b> (2 câu): viết lại đề bằng từ khác + nêu quan điểm / hướng bài.</li>
<li><b>Thân bài 1</b>: câu chủ đề → giải thích → ví dụ.</li>
<li><b>Thân bài 2</b>: câu chủ đề → giải thích → ví dụ.</li>
<li><b>Kết bài</b>: tóm tắt và nhắc lại quan điểm, không thêm ý mới.</li></ol>
<h3>Cụm từ hữu ích</h3>
<ul><li>Mở bài: <i>It is often argued that ... / This essay will discuss ...</i></li>
<li>Nêu ý: <i>One major advantage of ... is that ... / Another reason is that ...</i></li>
<li>Ví dụ: <i>For instance, ... / A clear example of this is ...</i></li>
<li>Nhượng bộ: <i>Admittedly, ... However, ...</i></li>
<li>Kết bài: <i>In conclusion, although ..., I believe that ...</i></li></ul>
<h3>Bài mẫu Task 2</h3>
<p class="muted">Đề: Some people believe that university education should be free for all students. Others think students should pay for their own studies. Discuss both views and give your opinion.</p>
<div class="essay"><p>Whether higher education should be funded by the government or by students themselves is a controversial issue. While there are reasonable arguments on both sides, I believe that university should be free, or at least heavily subsidised, for most students.</p>
<p>On the one hand, those who support tuition fees argue that university graduates benefit personally from their degrees, usually earning higher salaries throughout their careers. It therefore seems fair that they, rather than all taxpayers, should cover the cost. In addition, when students pay for their education, they may take their studies more seriously and choose courses that lead to employment.</p>
<p>On the other hand, free university education brings significant benefits to society as a whole. A country needs well-trained doctors, engineers and teachers, and if fees are high, talented young people from poor families may be unable to study. For example, many students in developing countries leave school early because they cannot afford further education. Free tuition therefore promotes equal opportunities and helps the economy make full use of its talent.</p>
<p>In conclusion, although graduates do gain personal advantages, I am convinced that the wider social and economic benefits justify making university education free for all qualified students.</p></div>
<p class="muted">≈ 270 từ. Điểm mạnh: trả lời đủ hai quan điểm + ý kiến riêng, mỗi đoạn một ý, có ví dụ, từ nối tự nhiên.</p>
<p class="tip">Sau khi viết, dán bài vào công cụ chấm miễn phí như Cambridge "Write &amp; Improve" (cần mạng) để được nhận xét thêm.</p>`},

{ t:"Kỹ năng Speaking", skill:"speak", note:`
<h3>Cấu trúc bài thi Speaking (11–14 phút, nói trực tiếp với giám khảo)</h3>
<table><tr><th>Phần</th><th>Thời gian</th><th>Nội dung</th></tr>
<tr><td>Part 1</td><td>4–5 phút</td><td>Câu hỏi quen thuộc: bản thân, công việc, sở thích, quê hương.</td></tr>
<tr><td>Part 2</td><td>3–4 phút</td><td>Nhận thẻ chủ đề, <b>1 phút chuẩn bị</b>, nói <b>1–2 phút</b>.</td></tr>
<tr><td>Part 3</td><td>4–5 phút</td><td>Thảo luận sâu, trừu tượng hơn, liên quan chủ đề Part 2.</td></tr></table>
<h3>4 tiêu chí chấm</h3>
<ul><li><b>Fluency and Coherence</b>: nói trôi chảy, ít ngập ngừng, ý mạch lạc.</li>
<li><b>Lexical Resource</b>: từ vựng đa dạng, biết diễn đạt lại (paraphrase).</li>
<li><b>Grammatical Range and Accuracy</b>: dùng cả câu đơn và câu phức chính xác.</li>
<li><b>Pronunciation</b>: dễ hiểu, đúng trọng âm, ngữ điệu tự nhiên, rõ âm cuối.</li></ul>
<h3>Mẹo</h3>
<ul><li>Part 1: trả lời 2–3 câu: <b>trả lời + lý do + ví dụ</b>. Đừng chỉ nói "Yes" / "No".</li>
<li>Part 2: dùng 1 phút ghi từ khóa theo các gợi ý trên thẻ; nói đủ 2 phút.</li>
<li>Part 3: đưa quan điểm, so sánh quá khứ – hiện tại, nêu cả hai mặt.</li>
<li>Không hiểu câu hỏi? Hỏi lại: <i>Could you repeat the question, please?</i></li></ul>
<p class="tip">Ghi âm và nghe lại chính mình là cách nhanh nhất để phát hiện lỗi phát âm (đặc biệt âm cuối và -s / -ed).</p>`}
]}
];

// Ngân hàng câu hỏi Speaking: "part|câu hỏi|câu trả lời mẫu"
const SPEAKING = `1|Do you work or are you a student?|I'm currently a third-year student at a university in Ho Chi Minh City, majoring in business administration. I chose this field because I'd like to run my own company one day.
1|What do you like to do in your free time?|I'm really into reading, especially books about history. It helps me relax after a busy day, and I also pick up a lot of new vocabulary.
1|Do you prefer living in a city or in the countryside?|To be honest, I prefer the city because everything is so convenient. That said, I enjoy visiting my grandparents in the countryside, where it's much quieter.
1|How often do you use your phone?|Probably too often! I use it for almost everything, from studying to chatting with friends, so I'd say several hours a day.
1|What kind of food do you like?|I love Vietnamese food, particularly pho and fresh spring rolls. They're tasty, healthy and not too heavy.
1|Do you like learning English? Why?|Yes, I do. English opens up a lot of opportunities, for example watching films without subtitles and applying for international jobs.
2|Describe a teacher who influenced you. You should say: who this teacher was, what subject they taught, what they were like, and explain why they influenced you.|I'd like to talk about my high school English teacher, Ms. Lan. She taught us for three years, and she was incredibly patient and enthusiastic. Instead of just following the textbook, she used songs, short films and debates, so her lessons were never boring. What influenced me most was the way she believed in every student. When I was too shy to speak, she encouraged me to join the English club, and gradually I became much more confident. Thanks to her, I decided to keep learning English seriously, and that's one of the reasons I'm preparing for IELTS now.
2|Describe a place you would like to visit in the future. You should say: where it is, how you know about it, what you would like to do there, and explain why you want to go there.|One place I'd really love to visit is Kyoto in Japan. I first learned about it from a documentary, and I was amazed by its ancient temples and beautiful gardens. If I go there, I'd like to visit the famous bamboo forest, try traditional Japanese food and maybe wear a kimono for a day. The main reason I want to go is that Kyoto seems to combine history and modern life in a very peaceful way, and I'm curious to see how Japanese people preserve their traditions.
2|Describe a skill you learned that was difficult at first. You should say: what the skill was, when you learned it, how you learned it, and explain how you felt about learning it.|I'd like to describe learning to swim, which I did when I was about twelve. At first, I was really scared of the water and kept swallowing it. My father took me to a local pool every weekend and taught me step by step, starting with floating and breathing. It took about three months before I could swim a full length. Looking back, I feel proud because I overcame my fear, and it taught me that patience and practice can make difficult things possible.
3|Do you think teachers will be replaced by technology in the future?|I don't think they'll be completely replaced. Technology like online courses and AI tutors can certainly support learning, but teachers do much more than deliver information. They motivate students, notice when someone is struggling and teach social skills. So I'd expect the teacher's role to change rather than disappear.
3|Why do some people prefer to travel alone?|There are several reasons. Travelling alone gives people complete freedom to choose where to go and what to do. It can also be a great way to meet new people and become more independent. On the other hand, it can be lonely and less safe, so it really depends on the person's personality.
3|How has technology changed the way people work?|Technology has transformed work in many ways. Many tasks are now automated, and people can work remotely using video calls and online tools. This has made work more flexible, but it has also blurred the line between work and personal life, since people are expected to be available all the time.
3|What can governments do to encourage people to live healthier lives?|Governments could take several steps. For example, they could build more parks and cycle lanes, put taxes on sugary drinks, and run campaigns about healthy eating. Education is also crucial, so teaching children about nutrition at school would have long-term benefits.`;

// Đề Writing Task 2 để tự luyện
const WRITING_PROMPTS = [
"Some people believe that university education should be free for all students. Others think students should pay for their own studies. Discuss both views and give your own opinion.",
"In many cities, the use of private cars is increasing. What problems does this cause, and what measures could be taken to solve them?",
"Some people think that children should start school at a very early age, while others believe they should not start until they are at least seven. Discuss both views and give your own opinion.",
"Working from home is becoming more common. Do the advantages of this trend outweigh the disadvantages?",
"Some people say that the best way to improve public health is by increasing the number of sports facilities. Others think this would have little effect and other measures are needed. Discuss both views and give your opinion.",
"Many people believe that social media has a negative effect on young people. To what extent do you agree or disagree?"
];

// Tài liệu nên dùng thêm (cần mạng)
const RESOURCES = [
["IELTS – đề luyện miễn phí chính thức", "ielts.org và takeielts.britishcouncil.org"],
["TOEIC – đề mẫu chính thức của ETS", "ets.org/toeic"],
["LearnEnglish (British Council)", "learnenglish.britishcouncil.org"],
["BBC Learning English – 6 Minute English", "bbc.co.uk/learningenglish"],
["Write & Improve (Cambridge) – chấm bài viết miễn phí", "writeandimprove.com"],
["Oxford Learner's Dictionaries – từ điển, phát âm, Oxford 3000/5000", "oxfordlearnersdictionaries.com"],
["YouGlish – nghe một từ được người bản xứ nói trong video", "youglish.com"]
];
