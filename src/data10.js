// JEnglish – TOEIC: phần nghe Part 3/4 cho bài 1–4 và 8 bài mới (5–12). Nội dung tự biên soạn, không sao chép đề thật.
const addTrack = (ti, no, x) => Object.assign(TRACKS[ti].units[no - 1], x);
addTrack(1, 1, { ls:{p:`Woman: Hi, Mark. Have you finished the attendance report for the personnel department?
Man: Almost. I'm still missing the figures for the temporary staff.
Woman: Their supervisor, Ms. Ortega, should have those. She's at headquarters today, though.
Man: I'll e-mail her now. When does the report have to be submitted?
Woman: By noon tomorrow. The payroll team needs it before Friday.`,
q:`What are the speakers mainly discussing?|A report that is not complete|A new employee|A trip to headquarters|A pay rise
What will the man probably do next?|Send an e-mail|Visit headquarters|Call the payroll team|Submit the report
When is the report due?|By noon tomorrow|On Friday|This afternoon|Next week`}});
addTrack(1, 2, { ls:{p:`Good morning, and welcome to the tenth annual Green Building Conference.
Before we begin, I have two announcements. First, this afternoon's workshop on solar roofs has been moved from Room 12 to the main hall, because so many of you have registered.
Second, the lunch break will be fifteen minutes longer than the program says, so please be back at one forty-five.
Coffee and refreshments are available all day outside the main hall. And now, please welcome our keynote speaker, architect Diana Wells.`,
q:`Why was the workshop moved?|Many people signed up for it|Room 12 is being repaired|The speaker requested it|The equipment is broken
What time should attendees return from lunch?|1:45|1:30|1:15|2:15
Who is Diana Wells?|An architect|A caterer|A roof engineer|An event organizer`}});
addTrack(1, 3, { ls:{p:`Man: Customer service, this is Kevin. How can I help you?
Woman: Hello. I ordered twenty office chairs, but the invoice is for twenty-two.
Man: I'm sorry about that. Can you give me the order number?
Woman: It's 7-0-4-1-8.
Man: Thank you. I see the mistake. I'll send you a corrected invoice within the hour.
Woman: Good. And is it too late to change the color from black to gray?
Man: I'll have to check with the warehouse. The shipment is scheduled to leave this evening.`,
q:`Why is the woman calling?|There is an error on an invoice|The chairs are damaged|A shipment is late|She wants a refund
What will the man send?|A new invoice|Two more chairs|A catalog|A discount code
What must the man check with the warehouse?|Whether the color can be changed|The price of gray chairs|The delivery address|The order number`}});
addTrack(1, 4, { ls:{p:`Attention, passengers on Flight 482 to Chicago. Because of heavy fog in Chicago, this flight has been delayed. The new departure time is 5:20 P.M.
Please note that the gate has also changed. Boarding will now take place at Gate B9 instead of Gate B4.
Passengers with connecting flights should speak to a member of staff at the service desk, next to the bookstore. Meal vouchers will be available there from three o'clock.
We apologize for the inconvenience.`,
q:`What has caused the delay?|Bad weather|A mechanical problem|A missing passenger|A strike
Where will passengers board?|Gate B9|Gate B4|The service desk|The bookstore
What can passengers get at the service desk?|A meal voucher|A new boarding pass|A hotel room|A refund`}});

TRACKS[1].units.push(
{ t:"Tuyển dụng & đào tạo",
v:`applicant|/ˈæplɪkənt/|người nộp đơn|Each applicant must complete this form.
hire|/ˈhaɪər/|thuê, tuyển|We plan to hire ten new workers.
resume|/ˈrezəmeɪ/|sơ yếu lý lịch|Please attach your resume.
qualified|/ˈkwɑːlɪfaɪd/|đủ trình độ|She is highly qualified for the position.
opening|/ˈoʊpənɪŋ/|vị trí tuyển dụng|There is an opening in the sales office.
orientation|/ˌɔːriənˈteɪʃən/|buổi định hướng|New staff attend an orientation on Monday.
trainee|/ˌtreɪˈniː/|thực tập sinh, học viên|Each trainee works with a mentor.
certificate|/sərˈtɪfɪkət/|chứng chỉ|You will receive a certificate after the course.
requirement|/rɪˈkwaɪərmənt/|yêu cầu|Two years of experience is a requirement.
full-time|/ˌfʊl ˈtaɪm/|toàn thời gian|He is looking for a full-time job.
evaluate|/ɪˈvæljueɪt/|đánh giá|Managers evaluate staff twice a year.
retire|/rɪˈtaɪər/|nghỉ hưu|Mr. Kato will retire in June.`,
g:{t:"Part 5: To V, V-ing hay phân từ", h:`
<table><tr><th>Vị trí</th><th>Dạng</th><th>Ví dụ</th></tr>
<tr><td>Sau want, plan, decide, agree, hope, offer</td><td><b>to V</b></td><td>We plan <b>to hire</b> more staff.</td></tr>
<tr><td>Sau consider, avoid, finish, suggest, recommend</td><td><b>V-ing</b></td><td>She suggested <b>postponing</b> it.</td></tr>
<tr><td>Sau giới từ</td><td><b>V-ing</b></td><td>before <b>signing</b>, by <b>calling</b></td></tr>
<tr><td>allow, encourage, ask, require + người</td><td><b>to V</b></td><td>Staff are required <b>to wear</b> badges.</td></tr>
<tr><td>Bổ nghĩa cho danh từ, chủ động</td><td><b>V-ing</b></td><td>the woman <b>leading</b> the team</td></tr>
<tr><td>Bổ nghĩa cho danh từ, bị động</td><td><b>V3</b></td><td>the form <b>attached</b> to this e-mail</td></tr></table>
<p><b>Bẫy "to":</b> look forward <b>to</b>, be committed <b>to</b>, be used <b>to</b> + <b>V-ing</b>.</p>
<p class="tip">Chiến thuật: nhìn từ ngay <b>trước</b> chỗ trống trước, rồi mới xem có tân ngữ phía sau hay không.</p>`},
q:`We are planning ___ five new engineers this year.|to hire|hiring|hire|hired|plan + to V.
Please read the instructions before ___ the form.|completing|complete|to complete|completed|Sau giới từ "before" → V-ing.
All trainees are required ___ the safety course.|to attend|attending|attend|attended|be required + to V.
The manager suggested ___ the interview until Monday.|postponing|to postpone|postpone|postponed|suggest + V-ing.
The documents ___ to this e-mail are confidential.|attached|attaching|attach|to attach|Bị động, bổ nghĩa cho danh từ → V3.
We look forward to ___ you at the orientation.|meeting|meet|met|be met|look forward to + V-ing.
Applicants ___ for the position should send a resume.|applying|applied|apply|to applying|Chủ động, bổ nghĩa cho danh từ → V-ing.
The company is committed to ___ its staff.|training|train|trained|be trained|be committed to + V-ing.`,
qr:`When does the orientation begin?|At nine on Monday.|In the main building.|Yes, it's for new staff.
Have you reviewed all the applications?|Not yet, there are over a hundred.|It's a new application.|I applied last year.
Who's training the new receptionist?|I believe Hannah is.|The train leaves at six.|At the front desk.
Why did Mr. Kato leave the company?|He retired last month.|He left it on the desk.|By taxi, I think.
Do you want to interview her today or tomorrow?|Tomorrow would be better.|Yes, I do.|She was very nervous.
How many openings do we have in accounting?|Just two at the moment.|It opens at eight.|The accountant is out.`,
r:{p:`JOB OPENING: Front Desk Manager
Lakeview Hotel, Portland

Lakeview Hotel is seeking an experienced Front Desk Manager to lead a team of twelve. The successful candidate will be responsible for training new employees, preparing weekly schedules and dealing with guest complaints.

Requirements:
- At least three years of experience in a hotel
- Excellent communication skills; a second language is an advantage but is not required
- Willingness to work some weekends

We offer a competitive salary, free meals during working hours and four weeks of paid vacation. To apply, e-mail your resume and the names of two references to jobs@lakeview.example by March 31. Interviews will be held in the second week of April.`,
q:`What is NOT a duty of the position?|Preparing meals for guests|Training new staff|Making weekly schedules|Handling complaints
What is required of applicants?|Hotel experience|A second language|A university degree|A driver's license
What benefit is mentioned?|Free meals at work|A company car|Free hotel stays|Language classes
What should applicants send?|A resume and two references' names|A photograph|A cover letter only|A copy of a certificate`},
ls:{p:`Woman: Did you see the list of applicants for the design position?
Man: Yes. Two of them look very strong. Mr. Lopez has ten years of experience, but Ms. Grant's portfolio is more creative.
Woman: Our clients have been asking for fresh ideas lately.
Man: True. Why don't we invite both of them for a second interview?
Woman: Good idea. I'm out of town until Wednesday, so let's do it on Thursday.
Man: I'll ask Jun to book the conference room.`,
q:`What are the speakers discussing?|Candidates for a job|A client's complaint|A design competition|A business trip
What does the man say about Ms. Grant?|Her work is creative|She has ten years of experience|She is out of town|She is a client
What will probably happen on Thursday?|Interviews will be held|The woman will leave|A client will visit|A room will be painted`}},

{ t:"Tài chính & kế toán",
v:`bank statement|/ˈbæŋk ˌsteɪtmənt/|sao kê ngân hàng|Check your bank statement every month.
balance sheet|/ˈbæləns ʃiːt/|bảng cân đối kế toán|The balance sheet is ready.
quarter|/ˈkwɔːrtər/|quý; một phần tư|Sales rose in the third quarter.
fiscal year|/ˌfɪskəl ˈjɪr/|năm tài chính|Our fiscal year ends in March.
audit|/ˈɔːdɪt/|kiểm toán|The annual audit starts next week.
expenditure|/ɪkˈspendɪtʃər/|khoản chi|We must reduce our expenditure.
transaction|/trænˈzækʃən/|giao dịch|Every transaction is recorded.
deposit|/dɪˈpɑːzɪt/|gửi tiền; tiền đặt cọc|Please pay a deposit of ten percent.
withdraw|/wɪðˈdrɔː/|rút (tiền), rút lui|You can withdraw cash here.
due|/duː/|đến hạn|The payment is due on Friday.
overdue|/ˌoʊvərˈduː/|quá hạn|Your bill is two weeks overdue.
interest rate|/ˈɪntrəst reɪt/|lãi suất|The bank raised its interest rate.`,
g:{t:"Part 5: So sánh trong câu TOEIC", h:`
<table><tr><th>Dấu hiệu</th><th>Dạng cần chọn</th><th>Ví dụ</th></tr>
<tr><td>than</td><td>so sánh hơn</td><td><b>higher than</b> last year</td></tr>
<tr><td>the ... of / in; ever</td><td>so sánh nhất</td><td><b>the highest</b> in the region</td></tr>
<tr><td>as ... as</td><td>nguyên cấp</td><td>as <b>accurate</b> as possible</td></tr>
<tr><td>much / far / even / considerably</td><td>đi với so sánh hơn</td><td><b>considerably</b> cheaper</td></tr>
<tr><td>by far</td><td>đi với so sánh nhất</td><td><b>by far</b> the best offer</td></tr>
<tr><td>the + hơn, the + hơn</td><td>càng ... càng</td><td>The sooner, the better.</td></tr></table>
<p><b>Tính từ hay trạng từ?</b> Bỏ phần so sánh ra để kiểm tra: <i>work as <b>efficiently</b> as</i> (bổ nghĩa cho work) – <i>be as <b>efficient</b> as</i> (sau be).</p>
<p class="tip"><b>no later than</b> = muộn nhất là; <b>more than</b> + số = hơn; <b>at least / at most</b> = ít nhất / nhiều nhất.</p>`},
q:`This quarter's profits are ___ than last quarter's.|higher|high|highest|highly|"than" → so sánh hơn.
It was the ___ audit the company has ever had.|most thorough|more thorough|thoroughly|as thorough|the ... ever → so sánh nhất.
Please send the figures as ___ as possible.|quickly|quicker|quick than|quickest|as + trạng từ (bổ nghĩa cho send) + as.
The new system is ___ more accurate than the old one.|considerably|very|by far of|most|Nhấn mạnh so sánh hơn → considerably.
This bank offers ___ the lowest interest rate in the city.|by far|much more|very|far more|by far + so sánh nhất.
Invoices must be paid no ___ than the 15th.|later|late|latest|lately|no later than = muộn nhất là.
The earlier you invest, the ___ your savings will grow.|faster|fast|fastest|more fastly|the + so sánh hơn, the + so sánh hơn.
Our expenses this year are as ___ as they were in 2025.|high|higher|highest|highly|Sau "are", giữa as ... as → tính từ nguyên cấp.`,
qr:`When is this invoice due?|By the end of the month.|Yes, it's in voice mail.|About four hundred dollars.
Why was my card rejected?|It expired last week.|I'd like to pay by card.|At the cash desk.
Could you check these figures for me?|Sure, leave them on my desk.|The figure on the left.|No, I paid by check.
How often is the company audited?|Once a year, in April.|By an outside firm.|It took three days.
Where can I find last quarter's results?|They're in the shared folder.|A quarter to three.|The results were excellent.
Haven't we paid the electricity bill yet?|It was paid yesterday.|Bill will be here soon.|Turn off the lights, please.`,
r:{p:`NOTICE TO ALL EMPLOYEES
From: Accounting Department
Date: February 20
Subject: New expense system

Starting March 1, paper expense forms will no longer be accepted. All expenses must be entered in the online system, which can be reached from the staff home page.

Please photograph each receipt and attach it to your request. Requests under $200 will be approved automatically. Anything above that amount requires your manager's approval.

Payments will be made every Friday, considerably faster than under the old system, which took up to a month.

Short training sessions will be held in Room 5 on February 26 and 27 at 10 A.M. No registration is necessary. Expenses from February must be submitted on paper no later than February 28.`,
q:`What is the purpose of the notice?|To announce a new procedure|To announce pay rises|To invite staff to a party|To explain a delay
What is true of a request for $350?|A manager must approve it|It is approved automatically|It must be on paper|It will be refused
What is an advantage of the new system?|Faster payment|No receipts are needed|Longer deadlines|Higher limits
What should employees do to attend the training?|Just go to Room 5|Register online|Ask their manager|Send a receipt`},
ls:{p:`Hello, this message is for Mr. Alan Pierce. This is Nora from Westfield Bank.
We've noticed three unusual transactions on your business account this morning, for a total of nine hundred and forty dollars. For your safety, we have temporarily stopped your card.
Please call us back at 555-0170 before six this evening. If the payments were made by you, we can switch the card back on immediately. If not, we will send you a new one within two business days.
Please remember that we will never ask for your password over the phone.`,
q:`Why is the caller contacting Mr. Pierce?|There was unusual activity on his account|His payment is overdue|He asked for a loan|His card has expired
What has the bank done?|Stopped his card|Closed his account|Refunded the money|Changed his password
What should Mr. Pierce do by 6 P.M.?|Call the bank|Visit the bank|Send an e-mail|Destroy his card`}},

{ t:"Marketing & bán hàng",
v:`advertise|/ˈædvərtaɪz/|quảng cáo|We advertise on local radio.
promotion|/prəˈmoʊʃən/|khuyến mãi; thăng chức|The promotion ends on Sunday.
market share|/ˌmɑːrkɪt ˈʃer/|thị phần|Our market share grew by five percent.
survey|/ˈsɜːrveɪ/|khảo sát|Please complete our customer survey.
feedback|/ˈfiːdbæk/|phản hồi|We value your feedback.
release|/rɪˈliːs/|phát hành, ra mắt|They will release a new model in May.
sample|/ˈsæmpəl/|mẫu thử|Free samples are available at the door.
loyalty card|/ˈlɔɪəlti kɑːrd/|thẻ khách hàng thân thiết|Show your loyalty card to get points.
retail|/ˈriːteɪl/|bán lẻ|She works in retail.
wholesale|/ˈhoʊlseɪl/|bán buôn|We buy goods at wholesale prices.
trend|/trend/|xu hướng|This report describes market trends.
attract|/əˈtrækt/|thu hút|The store attracts young shoppers.`,
g:{t:"Part 5: Tính từ đuôi -ing / -ed và kết hợp từ", h:`
<p><b>-ing</b>: tính chất, đang diễn ra. <b>-ed</b>: chịu tác động hoặc cảm xúc của người.</p>
<table><tr><th>-ing</th><th>-ed</th></tr>
<tr><td>a <b>growing</b> market</td><td>an <b>experienced</b> manager</td></tr>
<tr><td><b>existing</b> customers</td><td>a <b>limited</b> time</td></tr>
<tr><td><b>promising</b> results</td><td><b>detailed</b> information</td></tr>
<tr><td>a <b>demanding</b> job</td><td>a <b>complicated</b> process</td></tr>
<tr><td><b>leading</b> company</td><td><b>satisfied</b> customers</td></tr></table>
<p><b>Kết hợp từ hay gặp trong đề:</b></p>
<ul><li>conduct a survey · place an order · meet a deadline · launch a product</li>
<li>take advantage of · in charge of · on behalf of · in response to</li>
<li>be eligible for · be subject to · be likely to</li></ul>
<p class="tip">Đừng dịch từng chữ. Hãy học thuộc cả cụm, vì Part 5 thường chỉ kiểm tra <b>một</b> từ trong cụm đó.</p>`},
q:`We offer discounts to ___ customers as well as new ones.|existing|existed|exist|existence|Cụm cố định: existing customers = khách hiện có.
This offer is available for a ___ time only.|limited|limiting|limit|limits|for a limited time.
The early sales figures are very ___.|promising|promised|promise|promisingly|promising = hứa hẹn, sau "are" cần tính từ.
The team will ___ a survey of 500 shoppers.|conduct|do up|place|launch at|conduct a survey.
Members can take ___ of special prices.|advantage|benefit|profit|use|take advantage of.
Ms. Reyes is in ___ of the spring campaign.|charge|duty|control over|responsible|in charge of = phụ trách.
Holders of a loyalty card are eligible ___ free delivery.|for|to|with|of|be eligible for + danh từ.
We are looking for an ___ sales manager.|experienced|experiencing|experience|experiences|experienced = có kinh nghiệm.`,
qr:`What did customers think of the new packaging?|Most of them liked it.|In a cardboard box.|They'll pack it tomorrow.
How long does the promotion last?|Until the end of August.|Twenty percent off.|She was promoted in May.
Should we advertise online or in the newspaper?|Online would reach more people.|I read it this morning.|Yes, we should.
Where are the product samples?|In the cabinet behind you.|They're simple to use.|For new customers.
Who designed this brochure?|An agency in Seoul.|It's very colorful.|On the second page.
Our sales went up again this month, didn't they?|Yes, by about six percent.|No, it's on the ground floor.|They're for sale.`,
r:{p:`From: Priya Nair, Marketing Director
To: Sales team
Subject: Customer survey results

Hi all,

Thank you for helping with last month's survey. We received 1,240 replies, almost twice as many as last year.

The good news is that 88 percent of customers are satisfied with the quality of our kitchen products. However, only 54 percent are satisfied with our delivery times, and many say that our website is difficult to use on a phone.

In response, we will redesign the mobile website in June, and we have begun talks with a second delivery company. In the meantime, please tell customers to expect delivery within seven days, not five.

All customers who completed the survey will receive a coupon for 15 percent off their next purchase.

Best regards,
Priya`,
q:`What is the e-mail mainly about?|What customers think of the company|A new kitchen product|A change of staff|A sales competition
What are customers least happy about?|How long delivery takes|The quality of products|The number of products|The coupon
What will happen in June?|The mobile website will be improved|Prices will rise|A new survey will begin|A store will open
What should the sales team tell customers?|Delivery may take seven days|Delivery is free|The website is closed|Coupons have expired`},
ls:{p:`Man: How is the new soap selling?
Woman: Better than we expected in supermarkets, but online sales are disappointing.
Man: Maybe people want to smell it before they buy it.
Woman: That's what the feedback says. So I was thinking we could put a free sample in every online order in October.
Man: How much would that cost?
Woman: About three thousand dollars. I've already asked for an estimate.
Man: That's within our budget. Let's present the idea at Tuesday's meeting.`,
q:`What problem does the woman mention?|Low online sales|High production costs|Bad smells in the store|Late deliveries
What does the woman suggest?|Giving away samples|Lowering the price|Changing the packaging|Closing the online store
What will the speakers probably do on Tuesday?|Present a proposal|Order more soap|Visit a supermarket|Meet a supplier`}},

{ t:"Nhà máy & sản xuất",
v:`manufacture|/ˌmænjuˈfæktʃər/|sản xuất|These parts are manufactured in Japan.
assembly line|/əˈsembli laɪn/|dây chuyền lắp ráp|The assembly line stopped for an hour.
equipment|/ɪˈkwɪpmənt/|thiết bị|All equipment is checked daily.
maintenance|/ˈmeɪntənəns/|bảo trì|The elevator is closed for maintenance.
defective|/dɪˈfektɪv/|bị lỗi|We will replace any defective item.
inspect|/ɪnˈspekt/|kiểm tra|An engineer inspects the machines weekly.
output|/ˈaʊtpʊt/|sản lượng|Output has increased by ten percent.
raw material|/ˌrɔː məˈtɪriəl/|nguyên liệu thô|The price of raw materials is rising.
warehouse|/ˈwerhaʊs/|nhà kho|The goods are stored in a warehouse.
safety gear|/ˈseɪfti ɡɪr/|đồ bảo hộ|Visitors must wear safety gear.
capacity|/kəˈpæsəti/|công suất, sức chứa|The plant is working at full capacity.
install|/ɪnˈstɔːl/|lắp đặt|They installed two new machines.`,
g:{t:"Part 5: Chủ động hay bị động", h:`
<p>Cách làm nhanh trong 10 giây:</p>
<ol><li>Chủ ngữ <b>tự làm</b> → chủ động. Chủ ngữ <b>được / bị</b> → bị động (be + V3).</li>
<li>Sau chỗ trống <b>có tân ngữ</b> → thường là chủ động. Sau chỗ trống là <b>by, giới từ, trạng từ</b> hoặc hết câu → thường là bị động.</li>
<li>Xem dấu hiệu thời gian để chọn thì.</li></ol>
<table><tr><th>Thì</th><th>Bị động</th></tr>
<tr><td>Hiện tại đơn</td><td>is / are inspected</td></tr>
<tr><td>Quá khứ đơn</td><td>was / were inspected</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>has / have been inspected</td></tr>
<tr><td>Tiếp diễn</td><td>is being inspected</td></tr>
<tr><td>Tương lai, modal</td><td>will be / must be inspected</td></tr></table>
<p><b>Nội động từ không có bị động:</b> arrive, happen, occur, rise, remain, take place, expire.</p>
<p class="tip">Các cụm bị động hay gặp: be located in, be equipped with, be scheduled to, be scheduled for, be based on, be known for.</p>`},
q:`All machines ___ once a week by our technicians.|are inspected|inspect|are inspecting|inspected them|Có "by" → bị động.
The factory ___ 5,000 bicycles a month.|produces|is produced|producing|are produced|Có tân ngữ "5,000 bicycles" → chủ động.
The accident ___ at about 3 P.M.|occurred|was occurred|occurring|is occurred|occur là nội động từ, không có bị động.
New equipment ___ next month.|will be installed|will install|installed|is installing|"next month" + bị động → will be installed.
The warehouse is ___ near the airport.|located|locating|location|locates|be located = nằm ở.
Safety gear must ___ at all times.|be worn|wear|be wearing|worn|must be + V3.
The main building is currently ___ repaired.|being|been|be|to be|"currently" → is being + V3.
Defective items have ___ removed from the line.|been|being|be|to|have been + V3.`,
qr:`Why has the assembly line stopped?|One of the machines is overheating.|Yes, please stand in line.|At the bus stop.
Who's responsible for maintenance?|Mr. Silva's team is.|In the main tent.|It was very responsible.
When will the new machines be installed?|Over the weekend.|By the back wall.|They were quite expensive.
Shouldn't you be wearing a helmet?|You're right, I'll get one.|I'd rather wear it out.|It's somewhere here.
How many units did we produce last week?|Nearly four thousand.|In unit number six.|It's a new product.
Would you like to see the factory floor?|I'd love to.|It's on the first floor, thanks.|No, it's made of wood.`,
r:{p:`Article: Halden Bikes to Double Its Output

BERGEN (May 3) – Halden Bikes announced yesterday that it will open a second assembly line at its Bergen plant in September. The company, which is known for its light folding bicycles, currently manufactures about 2,000 units a month.

"Demand has been higher than our capacity for almost two years," said plant manager Ingrid Moe. "Some customers have waited four months for a bicycle."

The new line will be equipped with machines that are quieter and use thirty percent less energy. Around forty workers will be hired this summer, and training will be provided.

Local residents were invited to a meeting last week to discuss the project. Several expressed concern about truck traffic, and the company has agreed that no deliveries will be made after 7 P.M.`,
q:`Why is the company expanding?|It cannot meet demand|Its machines are broken|It has moved to a new city|It wants to make trucks
How many bicycles are made each month now?|About 2,000|About 4,000|About 40|About 200
What is said about the new machines?|They use less energy|They are cheaper|They are larger|They need fewer repairs
What did residents worry about?|Traffic|Noise from machines|Loss of jobs|Air pollution`},
ls:{p:`Welcome to the Morrow Glass factory. My name is Beth, and I'll be your guide today.
Before we enter the production area, please put on the safety glasses and the yellow jacket you were given at reception.
We'll begin with the furnace room, where raw materials are heated to fifteen hundred degrees. Photography is not permitted there, but you may take pictures everywhere else.
The tour lasts about fifty minutes and ends at the gift shop, where visitors receive a ten percent discount today. Are there any questions before we start?`,
q:`Where is the talk taking place?|At a factory|At a museum|At a jewelry store|At a hospital
What are listeners asked to do first?|Put on safety items|Turn off their phones|Buy a ticket|Take a photograph
Where are photographs not allowed?|In the furnace room|In the gift shop|At reception|In any part of the building`}},

{ t:"Văn phòng mới & bất động sản",
v:`lease|/liːs/|hợp đồng thuê; cho thuê|Our lease ends in December.
tenant|/ˈtenənt/|người thuê|The tenant pays rent monthly.
landlord|/ˈlændlɔːrd/|chủ nhà|The landlord agreed to fix the roof.
property|/ˈprɑːpərti/|bất động sản, tài sản|They own property in the city center.
relocate|/riːˈloʊkeɪt/|chuyển địa điểm|The firm will relocate to Osaka.
renovate|/ˈrenəveɪt/|cải tạo, sửa sang|The lobby is being renovated.
spacious|/ˈspeɪʃəs/|rộng rãi|The new office is bright and spacious.
furnished|/ˈfɜːrnɪʃt/|có sẵn nội thất|The apartment is fully furnished.
parking lot|/ˈpɑːrkɪŋ lɑːt/|bãi đỗ xe|The parking lot is behind the building.
utilities|/juːˈtɪlətiz/|điện nước (tiện ích)|Utilities are included in the rent.
floor plan|/ˈflɔːr plæn/|sơ đồ mặt bằng|Here is the floor plan.
vacant|/ˈveɪkənt/|còn trống|The third floor is still vacant.`,
g:{t:"Part 5: Mệnh đề quan hệ", h:`
<table><tr><th>Từ</th><th>Thay cho</th><th>Phía sau là</th></tr>
<tr><td>who</td><td>người (chủ ngữ)</td><td>động từ</td></tr>
<tr><td>whom</td><td>người (tân ngữ)</td><td>chủ ngữ + động từ</td></tr>
<tr><td>which</td><td>vật</td><td>động từ hoặc S + V</td></tr>
<tr><td>that</td><td>người, vật (không sau dấu phẩy, giới từ)</td><td>động từ hoặc S + V</td></tr>
<tr><td>whose</td><td>sở hữu</td><td><b>danh từ</b></td></tr>
<tr><td>where / when</td><td>nơi chốn / thời gian</td><td><b>câu đầy đủ</b></td></tr></table>
<p><b>Mẹo phân biệt:</b></p>
<ul><li>Sau chỗ trống là danh từ không có mạo từ → nghĩ tới <b>whose</b>.</li>
<li>Sau chỗ trống là câu đủ chủ ngữ và tân ngữ → <b>where / when</b>.</li>
<li>Sau chỗ trống thiếu chủ ngữ → <b>who / which / that</b>.</li>
<li>Sau dấu phẩy hoặc giới từ → không dùng <b>that</b>.</li></ul>
<p class="tip">Động từ trong mệnh đề chia theo danh từ đứng trước: <i>the tenants who <b>live</b> here</i>.</p>`},
q:`The tenants ___ live on the fifth floor are moving out.|who|which|whose|whom|Người, làm chủ ngữ của "live" → who.
We need an office ___ is close to a station.|that|who|where|whose|Vật, làm chủ ngữ → that / which.
The company ___ lease expires in May is looking for a new site.|whose|which|who|that|Sau chỗ trống là danh từ "lease" → whose.
This is the building ___ our first store opened.|where|which|that|whose|Phía sau là câu đầy đủ → where.
The property, ___ was built in 1920, needs repairs.|which|that|who|where|Sau dấu phẩy, chỉ vật → which.
The architect with ___ we worked has won an award.|whom|who|that|which|Sau giới từ, chỉ người → whom.
Anyone ___ needs a parking space should contact reception.|who|which|whose|whom|Anyone + who + động từ.
The rooms that face the street ___ noisier.|are|is|be|being|Chủ ngữ chính là "The rooms" → are.`,
qr:`Is the rent negotiable?|You'd have to ask the landlord.|I rented a car.|No, it's a new gate.
How large is the conference room?|It seats about thirty people.|It's a large company.|On the ninth floor.
When does your lease expire?|At the end of next year.|I released it yesterday.|The least expensive one.
Why don't we look at another office?|Good idea. This one is too dark.|Because it's official.|I looked it up.
Are utilities included in the price?|Everything except electricity.|It's very useful.|The price tag is missing.
Who has the keys to the storage room?|Try the front desk.|It's quite a long story.|At the key moment.`,
r:{p:`OFFICE SPACE FOR LEASE – 48 Harbor Street

Second floor, 220 square meters. Recently renovated, bright and spacious. The property includes two meeting rooms, a small kitchen and eight parking spaces behind the building.

Rent: $4,300 a month, including water and heating. Electricity and internet are not included. Minimum lease: two years.

The first and third floors are occupied by a law firm and a design studio. There is a cafe on the ground floor, which offers tenants a ten percent discount.

The space will be vacant from August 1. To arrange a visit, call Dana Kowalski at 555-0139 on weekdays between 9 A.M. and 5 P.M.`,
q:`What is included in the rent?|Water and heating|Electricity|Internet|Lunch at the cafe
What is true about the lease?|It must be for at least two years|It can be monthly|It starts in June|It includes the third floor
Who else uses the building?|A law firm|A bank|A hospital|A school
How can someone arrange a visit?|By phone on weekdays|By e-mail|By visiting the cafe|By calling on Sunday`},
ls:{p:`Woman: So, what do you think of the space?
Man: It's exactly what we're looking for. My only concern is the noise from the street.
Woman: The owner has agreed to replace all the windows before the first of June. You'll hardly hear anything.
Man: That's good to know. And is there room for our delivery van?
Woman: The parking lot is only for cars, but there's a loading area at the back that you can use until noon.
Man: That would work, as we do our deliveries early. Could I bring my business partner to see it tomorrow?
Woman: Of course. I'm free after two.`,
q:`Who most likely is the woman?|A real estate agent|A delivery driver|A window cleaner|A business partner
What will happen before June 1?|New windows will be installed|The parking lot will close|The rent will go up|A van will be sold
What does the man want to do tomorrow?|Show the space to a colleague|Sign the lease|Make a delivery|Move in`}},

{ t:"Khách sạn & nhà hàng",
v:`guest|/ɡest/|khách|The hotel has 200 guests tonight.
front desk|/ˌfrʌnt ˈdesk/|quầy lễ tân|Leave your key at the front desk.
suite|/swiːt/|phòng cao cấp|They booked a suite with a sea view.
amenities|/əˈmenətiz/|tiện nghi|Hotel amenities include a pool and a gym.
complimentary|/ˌkɑːmplɪˈmentəri/|miễn phí (tặng kèm)|Breakfast is complimentary.
housekeeping|/ˈhaʊskiːpɪŋ/|bộ phận dọn phòng|Call housekeeping for more towels.
occupied|/ˈɑːkjupaɪd/|có người ở, đang dùng|All the rooms are occupied.
chef|/ʃef/|bếp trưởng|The chef changes the menu every season.
cuisine|/kwɪˈziːn/|ẩm thực|The restaurant serves Thai cuisine.
beverage|/ˈbevərɪdʒ/|đồ uống|Beverages are not included.
banquet|/ˈbæŋkwɪt/|tiệc lớn|The banquet hall seats 300 people.
cancel|/ˈkænsəl/|hủy|You can cancel free of charge.`,
g:{t:"Part 5: Từ chỉ số lượng", h:`
<table><tr><th>Từ</th><th>Đi với</th><th>Ví dụ</th></tr>
<tr><td>each, every, another</td><td>N đếm được <b>số ít</b></td><td>every <b>guest</b></td></tr>
<tr><td>many, few, a few, several, both</td><td>N <b>số nhiều</b></td><td>several <b>rooms</b></td></tr>
<tr><td>much, little, a little</td><td>N <b>không đếm được</b></td><td>little <b>time</b></td></tr>
<tr><td>all, most, some, other, a lot of</td><td>N số nhiều hoặc không đếm được</td><td>most <b>guests</b> / <b>information</b></td></tr>
<tr><td>either, neither</td><td>N số ít (hai đối tượng)</td><td>neither <b>option</b></td></tr></table>
<p><b>Có "of":</b> most <b>of the</b> guests, all <b>of our</b> rooms, one <b>of the</b> chefs (luôn số nhiều sau "one of the").</p>
<p><b>few / little</b> = rất ít, gần như không. <b>a few / a little</b> = có một ít.</p>
<p><b>almost</b> (trạng từ) đi với all, every: <i>almost all guests</i>. Không nói <i><s>almost guests</s></i>.</p>
<p class="tip">Nhìn danh từ ngay <b>sau</b> chỗ trống: số ít, số nhiều hay không đếm được. Thường loại ngay được hai đáp án.</p>`},
q:`___ room has a balcony and a coffee machine.|Every|All|Most|Several|Danh từ số ít "room" → Every.
___ guests prefer to check in online.|Most|Every|Each|Much|Danh từ số nhiều, không có "of the" → Most.
One of the ___ speaks Vietnamese.|chefs|chef|chef's|cheffing|one of the + danh từ số nhiều.
There is very ___ information on the website.|little|few|many|several|"information" không đếm được → little.
Would you like ___ cup of tea?|another|other|others|all|another + N số ít.
___ all the tables were reserved.|Almost|Most|Mostly of|The most|almost + all.
___ of the two restaurants is open on Mondays.|Neither|None|All|Both|Hai đối tượng, động từ số ít "is" → Neither.
We have only a ___ suites left.|few|little|much|lot|"suites" đếm được → a few.`,
qr:`Could I have a late checkout?|Certainly, until one o'clock.|I checked it already.|It's never too late to learn.
What's included in the room rate?|Breakfast and use of the pool.|On the top floor.|I rate it very highly.
Is there a table available for six tonight?|Not until nine, I'm afraid.|We're open six days a week.|It's a wooden table.
Who should I call about the broken shower?|Housekeeping can help you.|It's raining heavily.|About an hour ago.
How did you like the new restaurant?|The food was excellent.|I'd like some soup.|It's on Pine Street.
Didn't you book a room with a view?|Yes, there must be a mistake.|I read that book.|The viewers enjoyed it.`,
r:{p:`Review: The Orchard Hotel, Hoi An
Rating: 4 out of 5
Posted by: Martin Keller

I stayed here for five nights in April while attending a conference nearby. My room was small but spotless, and the complimentary breakfast was the best I have had in Asia. Almost every member of staff knew my name by the second day.

There were two minor problems. The gym was closed for renovation, which was not mentioned on the website, and the Wi-Fi was weak on the third floor. When I mentioned the second problem at the front desk, the manager, Ms. Thu, moved me to a larger room downstairs at no extra cost.

The hotel is a fifteen-minute walk from the old town, and guests can borrow bicycles free of charge. I would certainly return, although I would ask for a room on a lower floor.`,
q:`Why was Mr. Keller in Hoi An?|For a conference|For a vacation|To visit family|To inspect the hotel
What was he NOT told before arriving?|That the gym was closed|That breakfast was free|That the room was small|That bicycles were available
How did Ms. Thu solve the problem?|She gave him another room|She repaired the Wi-Fi|She gave him a refund|She lent him a bicycle
What does he suggest about the hotel?|He would stay there again|It is too far from the town|It is too expensive|The staff are too few`},
ls:{p:`Man: Good evening, Bella Vista. How may I help you?
Woman: Hi. I have a reservation for eight people this Saturday, under the name Foster. I'd like to change it to twelve.
Man: Let me see. Our main dining room is full, but I could put you in the private room upstairs.
Woman: Is there an extra charge for that?
Man: Not for groups of ten or more.
Woman: Perfect. One more thing: two of my guests are vegetarian.
Man: No problem. I'll e-mail you our vegetarian menu tonight so that they can choose in advance.`,
q:`Why is the woman calling?|To change a reservation|To cancel a party|To complain about a meal|To ask for directions
What does the man offer?|A private room|A discount|A free dessert|An earlier time
What will the man do tonight?|Send a menu|Call the guests|Prepare a table|Cook a vegetarian meal`}},

{ t:"Công nghệ & hỗ trợ kỹ thuật",
v:`technician|/tekˈnɪʃən/|kỹ thuật viên|A technician will visit you today.
malfunction|/ˌmælˈfʌŋkʃən/|trục trặc|The alarm malfunctioned last night.
user manual|/ˈjuːzər ˈmænjuəl/|sách hướng dẫn sử dụng|Read the user manual first.
troubleshoot|/ˈtrʌbəlʃuːt/|xử lý sự cố|He can troubleshoot network problems.
upgrade|/ˈʌpɡreɪd/|nâng cấp|We upgraded our computers in July.
compatible|/kəmˈpætəbəl/|tương thích|The printer is compatible with all phones.
backup|/ˈbækʌp/|bản sao lưu|Make a backup every Friday.
access|/ˈækses/|quyền truy cập; truy cập|You need a password to access the file.
server|/ˈsɜːrvər/|máy chủ|The server will be down tonight.
restore|/rɪˈstɔːr/|khôi phục|They restored the lost files.
security|/sɪˈkjʊrəti/|an ninh, bảo mật|Security is our first concern.
subscription|/səbˈskrɪpʃən/|gói đăng ký|Your subscription ends on May 1.`,
g:{t:"Part 5: Câu điều kiện & đảo ngữ", h:`
<table><tr><th>Loại</th><th>Vế If</th><th>Vế chính</th></tr>
<tr><td>1 – có thể xảy ra</td><td>hiện tại đơn</td><td>will / can / mệnh lệnh</td></tr>
<tr><td>2 – trái hiện tại</td><td>quá khứ đơn</td><td>would + V</td></tr>
<tr><td>3 – trái quá khứ</td><td>had + V3</td><td>would have + V3</td></tr></table>
<p><b>Đảo ngữ (hay gặp trong e-mail TOEIC):</b></p>
<ul><li><b>Should</b> you have any questions, please contact us. (= If you should have ...)</li>
<li><b>Had</b> we known, we would have acted sooner.</li></ul>
<p><b>Từ thay cho if:</b> <b>unless</b> (trừ khi), <b>provided that / as long as</b> (miễn là), <b>in case</b> (phòng khi), <b>otherwise</b> (nếu không thì).</p>
<p class="tip">Nhìn vế còn lại để suy ra: có <b>would have V3</b> → chọn <b>had V3</b>; có <b>will</b> → chọn <b>hiện tại đơn</b>.</p>`},
q:`If the printer ___ again, call the help desk.|malfunctions|will malfunction|malfunctioned|had malfunctioned|Điều kiện loại 1 → hiện tại đơn.
___ you need assistance, please press the red button.|Should|Would|Had|Were|Đảo ngữ loại 1: Should + S + V.
If we ___ the files, we would not have lost them.|had backed up|back up|backed up|have backed up|Vế chính would have V3 → had V3.
You cannot open the file ___ you enter a password.|unless|if|in case|so that|unless = trừ khi.
Access is free provided ___ you register before May.|that|if|when|for|provided that = miễn là.
Save your work now; ___, you may lose it.|otherwise|unless|if|therefore|otherwise = nếu không thì.
If our budget were larger, we ___ all the computers.|would replace|will replace|replaced|would have replaced|Vế If quá khứ đơn → would + V.
___ the technician arrived earlier, the meeting would have started on time.|Had|If|Should|Were|Đảo ngữ loại 3: Had + S + V3.`,
qr:`Why can't I log in to my account?|Your password may have expired.|Yes, count them again.|In the log book.
When will the server be back online?|In about twenty minutes.|I waited in line.|She served the coffee.
Have you tried restarting it?|Yes, twice, but nothing changed.|I started in March.|A very tiring day.
Is this software compatible with my phone?|Only if it's a recent model.|It's very comfortable.|I'll phone you later.
Who can show me how to use the scanner?|I have a minute now.|Next to the printer.|It was very useful.
Would you rather upgrade or buy a new laptop?|A new one, if we can afford it.|The grades were good.|Yes, I would.`,
r:{p:`From: IT Support
To: All staff
Subject: Server maintenance this Saturday

Please be aware that the main server will be shut down for maintenance on Saturday, November 8, from 6 A.M. until approximately 2 P.M. During this time, you will not have access to e-mail, shared folders or the customer database.

If you plan to work on Saturday, please copy the files you need to your laptop by Friday evening.

After the maintenance, everyone will be asked to choose a new password. It must contain at least twelve characters. Should you experience any problems on Monday morning, call extension 300. Two additional technicians will be on duty until noon.

Thank you for your patience.`,
q:`What is the purpose of the e-mail?|To warn staff about a service interruption|To advertise a new laptop|To report a security problem|To cancel a meeting
What should staff who will work on Saturday do?|Copy files in advance|Come after 6 A.M.|Call extension 300|Change their laptop
What will staff have to do after the maintenance?|Create a new password|Reinstall their e-mail|Return their laptops|Attend a training session
What will be different on Monday morning?|More technicians will be available|The server will be off|The office will open late|Extension 300 will be closed`},
ls:{p:`Man: Hi, this is Daniel in accounting. My screen froze again. That's the third time today.
Woman: OK. Which program were you using?
Man: The new invoicing software.
Woman: Ah, you're not the only one. Six people have reported the same thing since we upgraded it on Monday.
Man: Is there anything I can do? I have to finish the payroll by five.
Woman: You can still use the old version until we fix it. I'll send you the link right now.
Man: That would be a great help. Thanks.`,
q:`What problem does the man have?|His computer keeps freezing|He forgot his password|His screen is broken|He missed a deadline
What does the woman say about the software?|Other people have had the same problem|It is six years old|It was removed on Monday|It is very expensive
What will the woman send?|A link|An invoice|A technician|A new screen`}},

{ t:"Sức khỏe, bảo hiểm & ngân hàng",
v:`insurance|/ɪnˈʃʊrəns/|bảo hiểm|Health insurance is provided by the company.
policy|/ˈpɑːləsi/|hợp đồng bảo hiểm, chính sách|Read your insurance policy carefully.
claim|/kleɪm/|yêu cầu bồi thường|She filed a claim after the accident.
coverage|/ˈkʌvərɪdʒ/|phạm vi bảo hiểm|This plan offers full coverage.
prescription|/prɪˈskrɪpʃən/|đơn thuốc|You need a prescription for this medicine.
pharmacy|/ˈfɑːrməsi/|hiệu thuốc|The pharmacy closes at eight.
checkup|/ˈtʃekʌp/|khám sức khỏe định kỳ|Staff get a free annual checkup.
physician|/fɪˈzɪʃən/|bác sĩ|Consult your physician first.
loan application|/ˈloʊn æplɪˌkeɪʃən/|đơn xin vay|His loan application was approved.
branch|/bræntʃ/|chi nhánh|Visit your nearest branch.
fee|/fiː/|phí|There is a small fee for this service.
eligible|/ˈelɪdʒəbəl/|đủ điều kiện|You are eligible for a discount.`,
g:{t:"Part 5: Những cặp từ dễ nhầm", h:`
<table><tr><th>Cặp từ</th><th>Phân biệt</th></tr>
<tr><td>affect / effect</td><td>affect (động từ) ảnh hưởng · effect (danh từ) tác động</td></tr>
<tr><td>raise / rise</td><td>raise + tân ngữ (nâng) · rise không có tân ngữ (tăng)</td></tr>
<tr><td>borrow / lend</td><td>borrow <b>from</b> (vay) · lend <b>to</b> (cho vay)</td></tr>
<tr><td>economic / economical</td><td>thuộc kinh tế · tiết kiệm</td></tr>
<tr><td>considerable / considerate</td><td>đáng kể · chu đáo</td></tr>
<tr><td>late / lately</td><td>muộn · gần đây</td></tr>
<tr><td>hard / hardly</td><td>chăm, khó · hầu như không</td></tr>
<tr><td>beside / besides</td><td>bên cạnh · ngoài ra</td></tr>
<tr><td>complement / compliment</td><td>bổ sung · khen ngợi</td></tr>
<tr><td>personal / personnel</td><td>cá nhân · nhân sự</td></tr></table>
<p class="tip">Lập sổ tay riêng cho những cặp bạn từng chọn sai. Đề TOEIC lặp lại chúng rất thường xuyên.</p>`},
q:`The new law will ___ everyone with a private policy.|affect|effect|effective|affection|Sau will cần động từ → affect.
The bank has decided to ___ its fees.|raise|rise|arise|rose|Có tân ngữ "its fees" → raise.
You can ___ up to $10,000 from the bank.|borrow|lend|loan to|owe|borrow ... from.
There has been a ___ increase in claims this year.|considerable|considerate|considering|considerably|considerable = đáng kể.
This small car is very ___; it uses little fuel.|economical|economic|economy|economist|economical = tiết kiệm.
I have not visited the dentist ___.|lately|late|later|latest|lately = gần đây.
Please contact the ___ department about your insurance.|personnel|personal|person|personality|personnel department = phòng nhân sự.
___ health insurance, the company offers free checkups.|Besides|Beside|Next|Except that|Besides = ngoài ... ra.`,
qr:`Do I need an appointment to see the doctor?|Yes, but there's a free time at three.|She's very good.|I disappointed him.
How much will the insurance cover?|About eighty percent of the bill.|It's under the cover.|For two more years.
Where's the nearest pharmacy?|Across from the post office.|On a farm outside town.|Take it twice a day.
When will I hear about my loan?|Within three business days.|I'm not alone.|Yes, I heard it too.
Why is there a fee on my statement?|It's for the international transfer.|It's free of charge.|The statement was clear.
Would you like to speak to an adviser?|If one is available, yes.|That's good advice.|I spoke loudly.`,
r:{p:`CARLTON EMPLOYEE HEALTH PLAN – Changes for next year

Beginning January 1, all full-time employees will be eligible for dental coverage at no additional cost. Part-time employees may add dental coverage for $12 a month.

The plan will continue to pay for one complete checkup per year. However, checkups must now take place at one of the clinics on our approved list, which can be found on the staff website.

Prescription costs: employees will pay $5 for each prescription, instead of $8.

How to make a claim: send the completed form and the original receipt to the personnel office within 60 days of treatment. Claims received after this period cannot be accepted.

Information sessions will take place on December 4 and 11 at noon in the cafeteria. Lunch will be provided.`,
q:`Who can get free dental coverage?|Full-time employees|Part-time employees|All employees|New employees only
What is changing about yearly checkups?|They must be at an approved clinic|They are no longer free|They will be twice a year|They need a prescription
How much will a prescription cost next year?|$5|$8|$12|$60
When must a claim be sent?|Within 60 days of treatment|Before January 1|On December 11|Within 12 days`},
ls:{p:`Thank you for calling Brightside Dental Clinic. Our office is now closed.
Our regular hours are eight to six, Monday through Friday, and nine to one on Saturday.
If you would like to make, change or cancel an appointment, the fastest way is to use our website. Please note that there is a twenty-dollar fee for appointments canceled less than twenty-four hours in advance.
If you are in severe pain, press one to be connected to the dentist on duty.
To leave a message, please wait for the tone.`,
q:`When is the clinic open on Saturday?|From 9 to 1|From 8 to 6|All day|It is closed
When must a patient pay a fee?|When canceling at the last minute|When using the website|When calling at night|When changing dentist
What should callers in severe pain do?|Press one|Leave a message|Visit the website|Call back on Monday`}}
);
