// JEnglish – dữ liệu bài học
// Từ vựng: mỗi dòng "từ|phiên âm|nghĩa|câu ví dụ"  (phiên âm "-" = không hiện)
// Ngữ pháp: mỗi dòng "câu có ___|đáp án đúng|sai 1|sai 2|sai 3|giải thích"
const DATA = [
{ id:"A1", name:"Mới bắt đầu", color:"#22c55e", units:[
{ t:"Chào hỏi & gia đình",
v:`hello|/həˈloʊ/|xin chào|Hello, my name is Anna.
goodbye|/ˌɡʊdˈbaɪ/|tạm biệt|She said goodbye and left.
name|/neɪm/|tên|What is your name?
friend|/frend/|bạn bè|Tom is my best friend.
family|/ˈfæməli/|gia đình|I love my family.
mother|/ˈmʌðər/|mẹ|My mother is a nurse.
father|/ˈfɑːðər/|bố|His father works in a bank.
brother|/ˈbrʌðər/|anh trai, em trai|I have one brother.
sister|/ˈsɪstər/|chị gái, em gái|Her sister is ten years old.
teacher|/ˈtiːtʃər/|giáo viên|Our teacher is very kind.
student|/ˈstuːdənt/|học sinh, sinh viên|I am a student.
thank you|/ˈθæŋk juː/|cảm ơn|Thank you for your help.`,
g:{t:"Động từ TO BE (am / is / are)", h:`
<p>"To be" nghĩa là <b>là, thì, ở</b>. Nó đổi dạng theo chủ ngữ:</p>
<table><tr><th>Chủ ngữ</th><th>To be</th><th>Ví dụ</th></tr>
<tr><td>I</td><td>am</td><td>I am a student.</td></tr>
<tr><td>He / She / It</td><td>is</td><td>She is my sister.</td></tr>
<tr><td>You / We / They</td><td>are</td><td>They are my friends.</td></tr></table>
<p><b>Phủ định:</b> thêm <code>not</code> sau to be → <i>He is not (isn't) at home.</i></p>
<p><b>Câu hỏi:</b> đưa to be lên đầu → <i>Are you a teacher? – Yes, I am.</i></p>
<p class="tip">Viết tắt: I'm, you're, he's, she's, it's, we're, they're.</p>`},
q:`I ___ a student.|am|is|are|be|"I" luôn đi với "am".
She ___ my sister.|is|am|are|be|He / She / It đi với "is".
They ___ my friends.|are|is|am|be|They / We / You đi với "are".
___ you a teacher?|Are|Is|Am|Do|Câu hỏi: đưa "are" lên trước "you".
He ___ not at home.|is|are|am|do|Phủ định: is + not.
We ___ from Vietnam.|are|is|am|be|"We" đi với "are".`},

{ t:"Màu sắc & đồ vật",
v:`red|/red/|màu đỏ|I like the red bag.
blue|/bluː/|màu xanh dương|The sky is blue.
green|/ɡriːn/|màu xanh lá|The leaves are green.
book|/bʊk/|quyển sách|This is a good book.
pen|/pen/|cái bút|Can I use your pen?
table|/ˈteɪbəl/|cái bàn|The phone is on the table.
chair|/tʃer/|cái ghế|Please sit on the chair.
bag|/bæɡ/|cái túi, cặp sách|My bag is very heavy.
phone|/foʊn/|điện thoại|Where is my phone?
big|/bɪɡ/|to, lớn|They live in a big house.
small|/smɔːl/|nhỏ|I have a small dog.
new|/nuː/|mới|She has a new car.`,
g:{t:"Mạo từ A / AN và danh từ số nhiều", h:`
<p><b>A / AN</b> dùng trước danh từ đếm được số ít, nghĩa là "một".</p>
<ul><li><b>a</b> + từ bắt đầu bằng <b>âm phụ âm</b>: a book, a teacher, a university (/juː/)</li>
<li><b>an</b> + từ bắt đầu bằng <b>âm nguyên âm</b>: an apple, an umbrella, an hour (h câm)</li></ul>
<p><b>Số nhiều:</b></p>
<table><tr><th>Quy tắc</th><th>Ví dụ</th></tr>
<tr><td>Thêm -s</td><td>book → books</td></tr>
<tr><td>Tận cùng -s, -x, -ch, -sh, -o → thêm -es</td><td>box → boxes, watch → watches</td></tr>
<tr><td>Phụ âm + y → -ies</td><td>baby → babies</td></tr>
<tr><td>Bất quy tắc</td><td>child → children, man → men, foot → feet</td></tr></table>
<p class="tip">Quan trọng là <b>âm</b> đầu chứ không phải chữ cái đầu.</p>`},
q:`I have ___ apple.|an|a|the|some|"apple" bắt đầu bằng âm nguyên âm → "an".
She is ___ teacher.|a|an|some|two|"teacher" bắt đầu bằng âm phụ âm → "a".
There are three ___ on the table.|books|book|a book|bookes|Số nhiều thường thêm -s.
I need ___ umbrella.|an|a|two|any|"umbrella" bắt đầu bằng âm /ʌ/ → "an".
I can see two ___.|boxes|boxs|box|boxies|Từ tận cùng -x thêm -es.
He is ___ honest man.|an|a|the|any|"honest" có h câm, bắt đầu bằng âm nguyên âm → "an".
Many ___ are playing in the park.|children|childs|child|childrens|child → children (bất quy tắc).`},

{ t:"Hoạt động hằng ngày",
v:`wake up|/weɪk ʌp/|thức dậy|I wake up at six o'clock.
eat|/iːt/|ăn|We eat breakfast together.
drink|/drɪŋk/|uống|She drinks milk every morning.
go|/ɡoʊ/|đi|They go to school by bus.
work|/wɜːrk/|làm việc|My father works in an office.
study|/ˈstʌdi/|học|I study English every evening.
sleep|/sliːp/|ngủ|Babies sleep a lot.
read|/riːd/|đọc|He reads the newspaper.
watch|/wɑːtʃ/|xem|We watch TV after dinner.
play|/pleɪ/|chơi|The children play football.
cook|/kʊk/|nấu ăn|My mother cooks dinner.
morning|/ˈmɔːrnɪŋ/|buổi sáng|I drink coffee in the morning.`,
g:{t:"Thì hiện tại đơn", h:`
<p>Dùng cho <b>thói quen, việc lặp lại, sự thật</b>.</p>
<table><tr><th></th><th>I / You / We / They</th><th>He / She / It</th></tr>
<tr><td>Khẳng định</td><td>I work.</td><td>She work<b>s</b>.</td></tr>
<tr><td>Phủ định</td><td>I <b>don't</b> work.</td><td>She <b>doesn't</b> work.</td></tr>
<tr><td>Câu hỏi</td><td><b>Do</b> you work?</td><td><b>Does</b> she work?</td></tr></table>
<p><b>Thêm -s / -es với He/She/It:</b> go → goes, watch → watches, study → studies, play → plays.</p>
<p><b>Dấu hiệu:</b> always, usually, often, sometimes, never, every day.</p>
<p class="tip">Trạng từ tần suất đứng <b>trước</b> động từ thường: I <u>usually</u> get up early.</p>`},
q:`She ___ to work by bus.|goes|go|going|is go|He/She/It + động từ thêm -s/-es (go → goes).
I ___ coffee every day.|drink|drinks|drinking|am drink|I/You/We/They + động từ nguyên mẫu.
He ___ like fish.|doesn't|don't|isn't|not|Phủ định với He/She/It: doesn't + V.
___ they play football on Sundays?|Do|Does|Are|Is|Câu hỏi với "they": Do + S + V?
My brother ___ English at university.|studies|studys|study|studying|Phụ âm + y → -ies.
We usually ___ up early.|get|gets|getting|got|"We" dùng động từ nguyên mẫu.`},

{ t:"Đồ ăn & mua sắm",
v:`rice|/raɪs/|cơm, gạo|We eat rice every day.
bread|/bred/|bánh mì|I buy bread at the bakery.
water|/ˈwɔːtər/|nước|Can I have some water, please?
coffee|/ˈkɔːfi/|cà phê|He drinks black coffee.
apple|/ˈæpəl/|quả táo|An apple a day is good for you.
egg|/eɡ/|quả trứng|I eat two eggs for breakfast.
chicken|/ˈtʃɪkɪn/|thịt gà, con gà|The chicken soup is hot.
fish|/fɪʃ/|cá|Do you like fish?
buy|/baɪ/|mua|I want to buy some fruit.
price|/praɪs/|giá|What is the price of this shirt?
cheap|/tʃiːp/|rẻ|This market is very cheap.
expensive|/ɪkˈspensɪv/|đắt|That restaurant is expensive.`,
g:{t:"There is / There are – Some / Any", h:`
<p><b>There is / There are</b> nghĩa là "có" (tồn tại ở đâu đó).</p>
<ul><li><b>There is</b> + danh từ số ít / không đếm được: There is a cat. There is some milk.</li>
<li><b>There are</b> + danh từ số nhiều: There are two eggs.</li></ul>
<p><b>Some / Any</b> (một vài, một ít):</p>
<table><tr><th>Some</th><th>Any</th></tr>
<tr><td>Câu khẳng định: I have some bread.</td><td>Câu phủ định: I don't have any bread.</td></tr>
<tr><td>Lời mời, đề nghị: Would you like some tea?</td><td>Câu hỏi: Is there any milk?</td></tr></table>
<p><b>Hỏi giá:</b> How much is this bag? / How much are these shoes?</p>`},
q:`There ___ a cat under the table.|is|are|am|be|Danh từ số ít → There is.
There ___ some apples in the fridge.|are|is|am|be|Danh từ số nhiều → There are.
Is there ___ milk?|any|some|a|many|Câu hỏi thường dùng "any".
I'd like ___ water, please.|some|any|a|many|Lời đề nghị lịch sự dùng "some".
There aren't ___ eggs left.|any|some|a|an|Câu phủ định dùng "any".
How ___ is this bag?|much|many|price|cost|Hỏi giá: How much ...?`}
]},

{ id:"A2", name:"Sơ cấp", color:"#06b6d4", units:[
{ t:"Kỳ nghỉ & du lịch",
v:`holiday|/ˈhɑːlədeɪ/|kỳ nghỉ|We had a great holiday in Da Nang.
travel|/ˈtrævəl/|du lịch, đi lại|I love to travel by train.
beach|/biːtʃ/|bãi biển|The children played on the beach.
hotel|/hoʊˈtel/|khách sạn|Our hotel was near the sea.
ticket|/ˈtɪkɪt/|vé|She bought two tickets online.
visit|/ˈvɪzɪt/|thăm, ghé thăm|We visited my grandparents last week.
yesterday|/ˈjestərdeɪ/|hôm qua|It rained a lot yesterday.
ago|/əˈɡoʊ/|cách đây|I met him two years ago.
weather|/ˈweðər/|thời tiết|The weather was terrible.
sunny|/ˈsʌni/|có nắng|It was a sunny day.
souvenir|/ˌsuːvəˈnɪr/|quà lưu niệm|He brought me a souvenir from Japan.
luggage|/ˈlʌɡɪdʒ/|hành lý|Our luggage was very heavy.`,
g:{t:"Thì quá khứ đơn", h:`
<p>Dùng cho hành động <b>đã xảy ra và kết thúc</b> trong quá khứ.</p>
<table><tr><th></th><th>Động từ thường</th><th>To be</th></tr>
<tr><td>Khẳng định</td><td>I visit<b>ed</b> Hue. / I <b>went</b> home.</td><td>I/He/She/It <b>was</b> – You/We/They <b>were</b></td></tr>
<tr><td>Phủ định</td><td>I <b>didn't</b> visit Hue.</td><td>It wasn't cold.</td></tr>
<tr><td>Câu hỏi</td><td><b>Did</b> you visit Hue?</td><td>Were you tired?</td></tr></table>
<p><b>Động từ bất quy tắc hay gặp:</b> go → went, see → saw, take → took, buy → bought, have → had, eat → ate.</p>
<p><b>Dấu hiệu:</b> yesterday, last week, two days ago, in 2020.</p>
<p class="tip">Sau did / didn't luôn dùng động từ <b>nguyên mẫu</b>.</p>`},
q:`I ___ to Hue last summer.|went|go|goed|gone|"go" bất quy tắc → "went".
She ___ a lot of photos.|took|taked|takes|take|"take" → "took".
They ___ at home yesterday.|were|was|are|be|"They" đi với "were".
___ you enjoy the trip?|Did|Do|Were|Was|Câu hỏi quá khứ: Did + S + V nguyên mẫu?
We didn't ___ the museum.|visit|visited|visits|visiting|Sau "didn't" dùng động từ nguyên mẫu.
He ___ the bus two hours ago.|missed|miss|misses|missing|"ago" → quá khứ đơn; động từ có quy tắc thêm -ed.`},

{ t:"Thành phố & so sánh",
v:`city|/ˈsɪti/|thành phố|Ho Chi Minh City is very busy.
village|/ˈvɪlɪdʒ/|làng|My grandmother lives in a small village.
street|/striːt/|con phố|This street is full of cafés.
quiet|/ˈkwaɪət/|yên tĩnh|The countryside is quieter than the city.
crowded|/ˈkraʊdɪd/|đông đúc|The market is crowded at weekends.
modern|/ˈmɑːdərn/|hiện đại|They live in a modern apartment.
building|/ˈbɪldɪŋ/|tòa nhà|It is the tallest building in the city.
traffic|/ˈtræfɪk/|giao thông|The traffic is bad in the morning.
near|/nɪr/|gần|Is there a bank near here?
far|/fɑːr/|xa|The airport is far from the center.
safe|/seɪf/|an toàn|This area is safe at night.
dangerous|/ˈdeɪndʒərəs/|nguy hiểm|Riding fast is dangerous.`,
g:{t:"So sánh hơn & so sánh nhất", h:`
<table><tr><th></th><th>Tính từ ngắn (1 âm tiết)</th><th>Tính từ dài (2+ âm tiết)</th></tr>
<tr><td>So sánh hơn</td><td>adj<b>-er</b> + than<br><i>taller than</i></td><td><b>more</b> + adj + than<br><i>more modern than</i></td></tr>
<tr><td>So sánh nhất</td><td><b>the</b> adj<b>-est</b><br><i>the tallest</i></td><td><b>the most</b> + adj<br><i>the most beautiful</i></td></tr></table>
<p><b>Chú ý chính tả:</b> big → bigger (gấp đôi phụ âm), easy → easier, nice → nicer.</p>
<p><b>Bất quy tắc:</b> good → better → best; bad → worse → worst; far → farther → farthest.</p>
<p><b>So sánh bằng:</b> as + adj + as → <i>My house is as big as yours.</i></p>`},
q:`Hanoi is ___ than Da Lat.|bigger|more big|biggest|big|Tính từ ngắn: big → bigger (gấp đôi phụ âm + er).
This book is ___ than that one.|more interesting|interestinger|most interesting|interesting|Tính từ dài → more + adj + than.
She is the ___ student in the class.|tallest|taller|most tall|tall|So sánh nhất tính từ ngắn: the + adj-est.
Today is ___ than yesterday.|better|gooder|best|more good|good → better → best (bất quy tắc).
It is the ___ city in the world.|most beautiful|beautifulest|more beautiful|beautiful|So sánh nhất tính từ dài: the most + adj.
My house is as ___ as yours.|big|bigger|biggest|more big|So sánh bằng: as + adj nguyên mẫu + as.`},

{ t:"Sức khỏe",
v:`headache|/ˈhedeɪk/|đau đầu|I have a terrible headache.
fever|/ˈfiːvər/|sốt|The baby has a high fever.
medicine|/ˈmedɪsən/|thuốc|Take this medicine after meals.
doctor|/ˈdɑːktər/|bác sĩ|You should see a doctor.
healthy|/ˈhelθi/|khỏe mạnh, lành mạnh|Vegetables are healthy food.
exercise|/ˈeksərsaɪz/|tập thể dục|I exercise three times a week.
tired|/ˈtaɪərd/|mệt mỏi|She feels tired after work.
sick|/sɪk/|ốm, bệnh|He was sick last week.
rest|/rest/|nghỉ ngơi|You need to rest at home.
pain|/peɪn/|cơn đau|I have a pain in my back.
cough|/kɔːf/|ho|He has a bad cough.
appointment|/əˈpɔɪntmənt/|cuộc hẹn|I have an appointment with the dentist.`,
g:{t:"Should / Must / Have to", h:`
<table><tr><th>Động từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>should / shouldn't</td><td>nên / không nên (lời khuyên)</td><td>You should rest.</td></tr>
<tr><td>must</td><td>phải (người nói thấy cần, luật lệ)</td><td>You must wear a helmet.</td></tr>
<tr><td>mustn't</td><td><b>cấm</b> không được</td><td>You mustn't smoke here.</td></tr>
<tr><td>have to / has to</td><td>phải (do hoàn cảnh, quy định bên ngoài)</td><td>She has to work on Sundays.</td></tr>
<tr><td>don't have to</td><td>không cần phải</td><td>You don't have to come.</td></tr></table>
<p class="tip">Sau should / must dùng động từ nguyên mẫu, <b>không</b> có "to".</p>`},
q:`You look tired. You ___ go to bed early.|should|shouldn't|mustn't|don't|Lời khuyên: should + V.
You ___ eat too much sugar.|shouldn't|should|must|have|Khuyên không nên: shouldn't + V.
Drivers ___ stop at a red light.|must|should not|mustn't|can't|Bắt buộc theo luật: must + V.
You ___ smoke in the hospital.|mustn't|must|should|have to|Cấm: mustn't + V.
I ___ to wear a uniform at work.|have|must|should|has|Quy định bên ngoài: have to + V.
She ___ take the medicine twice a day.|has to|have to|must to|should to|Chủ ngữ số ít: has to; must/should không có "to".`},

{ t:"Kế hoạch tương lai",
v:`plan|/plæn/|kế hoạch|What are your plans for the weekend?
weekend|/ˈwiːkend/|cuối tuần|We often go camping at the weekend.
tomorrow|/təˈmɑːroʊ/|ngày mai|I will call you tomorrow.
invite|/ɪnˈvaɪt/|mời|She invited me to her party.
party|/ˈpɑːrti/|bữa tiệc|The party starts at eight.
meet|/miːt/|gặp|Let's meet at the café.
decide|/dɪˈsaɪd/|quyết định|I decided to learn English.
hope|/hoʊp/|hy vọng|I hope you feel better soon.
probably|/ˈprɑːbəbli/|có lẽ|It will probably rain tonight.
busy|/ˈbɪzi/|bận rộn|I am busy this afternoon.
free time|/friː taɪm/|thời gian rảnh|What do you do in your free time?
celebrate|/ˈseləbreɪt/|ăn mừng|We will celebrate his birthday.`,
g:{t:"Be going to và Will", h:`
<table><tr><th>Be going to + V</th><th>Will + V</th></tr>
<tr><td>Kế hoạch, dự định <b>đã có từ trước</b><br><i>We're going to visit Japan. (đã mua vé)</i></td><td>Quyết định <b>ngay lúc nói</b><br><i>I'm cold. – I'll close the window.</i></td></tr>
<tr><td>Dự đoán có <b>bằng chứng</b> trước mắt<br><i>Look at the clouds! It's going to rain.</i></td><td>Dự đoán theo <b>ý kiến</b><br><i>I think she will win.</i></td></tr>
<tr><td></td><td>Lời hứa, lời nhờ: <i>Will you help me?</i></td></tr></table>
<p><b>Cấu trúc:</b> am / is / are + going to + V; will (= 'll) + V; won't = will not.</p>`},
q:`Look at those clouds! It ___ rain.|is going to|will|goes to|is going|Dự đoán có bằng chứng → be going to.
I'm thirsty. – I ___ get you some water.|'ll|am going to|going to|will to|Quyết định ngay lúc nói → will ('ll).
We ___ visit Japan next month. We bought the tickets.|are going to|will|go|going to|Kế hoạch đã định trước → be going to.
I think she ___ pass the exam.|will|is going|going to|wills|Dự đoán theo ý kiến (I think) → will.
___ you help me with this box?|Will|Are|Do|Going|Lời nhờ vả → Will you ...?
They ___ going to move house.|are|is|will|be|They + are going to.`}
]},

{ id:"B1", name:"Trung cấp", color:"#3b82f6", units:[
{ t:"Công việc & sự nghiệp",
v:`interview|/ˈɪntərvjuː/|buổi phỏng vấn|I have a job interview tomorrow.
salary|/ˈsæləri/|lương|The salary is quite good.
colleague|/ˈkɑːliːɡ/|đồng nghiệp|My colleagues are very friendly.
experience|/ɪkˈspɪriəns/|kinh nghiệm|Do you have any experience in sales?
skill|/skɪl/|kỹ năng|Communication is an important skill.
apply|/əˈplaɪ/|nộp đơn, ứng tuyển|She has applied for three jobs.
manager|/ˈmænɪdʒər/|người quản lý|I need to talk to the manager.
deadline|/ˈdedlaɪn/|hạn chót|We must finish before the deadline.
responsible|/rɪˈspɑːnsəbəl/|chịu trách nhiệm|He is responsible for the project.
career|/kəˈrɪr/|sự nghiệp|She wants a career in medicine.
promote|/prəˈmoʊt/|thăng chức|He was promoted last year.
resign|/rɪˈzaɪn/|từ chức, nghỉ việc|She resigned from her job last month.`,
g:{t:"Thì hiện tại hoàn thành", h:`
<p><b>Cấu trúc:</b> S + have / has + V3 (quá khứ phân từ)</p>
<p><b>Dùng khi:</b></p>
<ul><li>Hành động bắt đầu trong quá khứ, <b>kéo dài đến hiện tại</b>: I have worked here for five years.</li>
<li><b>Trải nghiệm</b> (không nói thời điểm): Have you ever been to London?</li>
<li>Hành động <b>vừa mới</b> xảy ra, kết quả còn ở hiện tại: She has just finished.</li></ul>
<table><tr><th>Từ đi kèm</th><th>Cách dùng</th></tr>
<tr><td>for</td><td>+ khoảng thời gian: for 3 years</td></tr>
<tr><td>since</td><td>+ mốc thời gian: since 2019</td></tr>
<tr><td>already / just</td><td>câu khẳng định</td></tr>
<tr><td>yet</td><td>câu phủ định / câu hỏi, đứng cuối câu</td></tr>
<tr><td>ever / never</td><td>trải nghiệm</td></tr></table>
<p class="tip">Có thời gian xác định trong quá khứ (yesterday, last year, in 2020) → dùng <b>quá khứ đơn</b>.</p>`},
q:`I ___ in this company for five years.|have worked|worked|work|am working|Bắt đầu trong quá khứ, kéo dài đến nay + for → hiện tại hoàn thành.
She ___ just finished her report.|has|have|is|did|She + has + V3.
___ you ever been to London?|Have|Did|Are|Do|Hỏi trải nghiệm: Have you ever + V3?
They haven't called me ___.|yet|already|since|ago|"yet" dùng trong câu phủ định / câu hỏi, đứng cuối.
He has lived here ___ 2019.|since|for|ago|from|"since" + mốc thời gian.
I ___ him last Monday.|met|have met|meet|have meet|Có thời gian xác định (last Monday) → quá khứ đơn.`},

{ t:"Công nghệ",
v:`device|/dɪˈvaɪs/|thiết bị|This device can translate forty languages.
download|/ˈdaʊnloʊd/|tải xuống|You can download the app for free.
password|/ˈpæswɜːrd/|mật khẩu|Never share your password.
update|/ʌpˈdeɪt/|cập nhật|The software is updated every month.
screen|/skriːn/|màn hình|My phone screen is broken.
battery|/ˈbætəri/|pin|The battery lasts all day.
website|/ˈwebsaɪt/|trang web|The website was designed by students.
software|/ˈsɔːftwer/|phần mềm|This software is easy to use.
connect|/kəˈnekt/|kết nối|Connect your laptop to the Wi-Fi.
invent|/ɪnˈvent/|phát minh|The telephone was invented in 1876.
useful|/ˈjuːsfəl/|hữu ích|This app is really useful.
data|/ˈdeɪtə/|dữ liệu|Your data is stored safely.`,
g:{t:"Câu bị động (hiện tại & quá khứ)", h:`
<p>Dùng bị động khi muốn nhấn mạnh <b>đối tượng chịu tác động</b>, hoặc không biết / không cần nói ai làm.</p>
<table><tr><th>Thì</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Hiện tại đơn</td><td>am / is / are + V3</td><td>English is spoken here.</td></tr>
<tr><td>Quá khứ đơn</td><td>was / were + V3</td><td>The bridge was built in 1990.</td></tr></table>
<p><b>Chủ động → bị động:</b> <i>Bell invented the telephone.</i> → <i>The telephone was invented <b>by</b> Bell.</i></p>
<p><b>V3 bất quy tắc hay gặp:</b> build → built, steal → stolen, catch → caught, grow → grown, speak → spoken, write → written.</p>`},
q:`English ___ all over the world.|is spoken|speaks|is speaking|spoken|Bị động hiện tại đơn: am/is/are + V3.
This bridge ___ in 1990.|was built|built|is built|was build|Bị động quá khứ: was/were + V3.
The emails ___ every morning.|are checked|is checked|check|are check|Chủ ngữ số nhiều → are + V3.
The thief ___ by the police yesterday.|was caught|caught|was catched|is caught|catch → caught; quá khứ → was caught.
Rice ___ in many Asian countries.|is grown|grows|is grew|grown|grow → grown.
My bike ___ last night.|was stolen|stole|was stealed|is stolen|steal → stolen.`},

{ t:"Môi trường",
v:`pollution|/pəˈluːʃən/|sự ô nhiễm|Air pollution is a serious problem.
recycle|/riːˈsaɪkəl/|tái chế|We recycle paper and glass.
waste|/weɪst/|rác thải; lãng phí|Don't waste water.
climate|/ˈklaɪmət/|khí hậu|The climate is changing quickly.
protect|/prəˈtekt/|bảo vệ|We must protect wild animals.
energy|/ˈenərdʒi/|năng lượng|Solar energy is clean.
plastic|/ˈplæstɪk/|nhựa|Plastic bags harm the ocean.
forest|/ˈfɔːrɪst/|rừng|Forests are home to many animals.
reduce|/rɪˈduːs/|giảm|We should reduce our energy use.
environment|/ɪnˈvaɪrənmənt/|môi trường|Cars are bad for the environment.
species|/ˈspiːʃiːz/|loài|Many species are in danger.
flood|/flʌd/|lũ lụt|The flood destroyed many houses.`,
g:{t:"Câu điều kiện loại 1 và loại 2", h:`
<table><tr><th>Loại</th><th>Cấu trúc</th><th>Dùng khi</th></tr>
<tr><td><b>Loại 1</b></td><td>If + hiện tại đơn, S + <b>will</b> + V</td><td>Có thể xảy ra ở hiện tại / tương lai<br><i>If it rains, we will stay home.</i></td></tr>
<tr><td><b>Loại 2</b></td><td>If + quá khứ đơn, S + <b>would</b> + V</td><td>Không có thật / khó xảy ra ở hiện tại<br><i>If I were rich, I would travel the world.</i></td></tr></table>
<p class="tip">Ở loại 2, "to be" dùng <b>were</b> cho mọi chủ ngữ: If I were you, ...</p>
<p><b>Unless</b> = if ... not: <i>Unless you hurry, you will be late.</i></p>`},
q:`If it rains, we ___ at home.|will stay|would stay|stayed|stay will|Loại 1: If + hiện tại đơn, S + will + V.
If I ___ rich, I would buy a big house.|were|am|will be|be|Loại 2: If + quá khứ; "to be" dùng "were".
If we recycle more, we ___ less waste.|will produce|would produced|produced|produces|Loại 1 → will + V.
If I had more time, I ___ more books.|would read|will read|read|would reading|Loại 2: would + V.
What would you do if you ___ a lion?|saw|see|will see|seen|Loại 2: If + quá khứ đơn.
Unless you hurry, you ___ the train.|will miss|would miss|miss|missed|"Unless" = if not; loại 1 → will + V.`},

{ t:"Kể chuyện & cảm xúc",
v:`excited|/ɪkˈsaɪtɪd/|hào hứng|The kids were excited about the trip.
nervous|/ˈnɜːrvəs/|lo lắng, hồi hộp|I was nervous before the exam.
embarrassed|/ɪmˈbærəst/|ngượng, xấu hổ|He felt embarrassed when he fell.
disappointed|/ˌdɪsəˈpɔɪntɪd/|thất vọng|She was disappointed with the result.
proud|/praʊd/|tự hào|My parents are proud of me.
surprised|/sərˈpraɪzd/|ngạc nhiên|We were surprised to see him.
scared|/skerd/|sợ hãi|The little girl was scared of the dark.
relieved|/rɪˈliːvd/|nhẹ nhõm|I was relieved when I found my keys.
suddenly|/ˈsʌdənli/|đột nhiên|Suddenly, the lights went out.
happen|/ˈhæpən/|xảy ra|What happened last night?
realize|/ˈriːəlaɪz/|nhận ra|I realized I had lost my wallet.
moment|/ˈmoʊmənt/|khoảnh khắc|It was the best moment of my life.`,
g:{t:"Quá khứ tiếp diễn và quá khứ đơn", h:`
<p><b>Quá khứ tiếp diễn:</b> S + was / were + V-ing – hành động <b>đang diễn ra</b> tại một thời điểm trong quá khứ.</p>
<ul><li>Thời điểm cụ thể: <i>At 8 p.m. yesterday, I was studying.</i></li>
<li>Hành động đang diễn ra thì <b>bị cắt ngang</b> (quá khứ đơn): <i>I was watching TV <b>when</b> the phone rang.</i></li>
<li>Hai hành động <b>song song</b>: <i><b>While</b> she was cooking, he was setting the table.</i></li></ul>
<p class="tip">Hành động dài → quá khứ tiếp diễn. Hành động ngắn chen vào → quá khứ đơn.</p>`},
q:`I ___ TV when the phone rang.|was watching|watched|am watching|were watching|Hành động đang diễn ra bị cắt ngang → quá khứ tiếp diễn.
While she was cooking, he ___ the table.|was setting|sets|is setting|has set|Hai hành động song song với "while" → quá khứ tiếp diễn.
They ___ football at 5 p.m. yesterday.|were playing|was playing|are playing|have played|Thời điểm cụ thể trong quá khứ; They + were + V-ing.
When I arrived, they ___ dinner.|were having|had have|have|are having|Hành động đang diễn ra khi hành động khác xảy ra.
He ___ his leg while he was skiing.|broke|was breaking|breaks|break|Hành động ngắn chen vào → quá khứ đơn.
What ___ you doing at 9 last night?|were|did|was|are|Câu hỏi quá khứ tiếp diễn: What were you doing ...?`}
]},

{ id:"B2", name:"Trung cao cấp", color:"#8b5cf6", units:[
{ t:"Giáo dục",
v:`curriculum|/kəˈrɪkjələm/|chương trình học|The school changed its curriculum.
assignment|/əˈsaɪnmənt/|bài tập được giao|The assignment is due on Friday.
scholarship|/ˈskɑːlərʃɪp/|học bổng|She won a scholarship to study abroad.
graduate|/ˈɡrædʒueɪt/|tốt nghiệp|He graduated from university in 2020.
lecture|/ˈlektʃər/|bài giảng|The lecture lasted two hours.
knowledge|/ˈnɑːlɪdʒ/|kiến thức|Reading increases your knowledge.
academic|/ˌækəˈdemɪk/|thuộc học thuật|Her academic results are excellent.
research|/ˈriːsɜːrtʃ/|nghiên cứu|They are doing research on cancer.
qualification|/ˌkwɑːlɪfɪˈkeɪʃən/|bằng cấp|You need a teaching qualification.
tuition|/tuˈɪʃən/|học phí; sự giảng dạy|Tuition fees have risen sharply.
enroll|/ɪnˈroʊl/|đăng ký nhập học|I enrolled in an online course.
motivate|/ˈmoʊtɪveɪt/|tạo động lực|Good teachers motivate their students.`,
g:{t:"Mệnh đề quan hệ", h:`
<table><tr><th>Đại từ</th><th>Thay cho</th><th>Ví dụ</th></tr>
<tr><td>who</td><td>người</td><td>The man who lives next door is a doctor.</td></tr>
<tr><td>which</td><td>vật, sự việc</td><td>The book which I read was great.</td></tr>
<tr><td>that</td><td>người / vật (chỉ mệnh đề xác định)</td><td>The car that he bought is red.</td></tr>
<tr><td>whose</td><td>sở hữu</td><td>The girl whose father is a pilot ...</td></tr>
<tr><td>where</td><td>nơi chốn</td><td>The school where I studied ...</td></tr>
<tr><td>when</td><td>thời gian</td><td>The day when we met ...</td></tr></table>
<p><b>Mệnh đề không xác định</b> (có dấu phẩy, thêm thông tin phụ): <i>My laptop, which I bought last year, is broken.</i> → <b>không dùng "that"</b>.</p>`},
q:`The man ___ lives next door is a doctor.|who|which|whose|where|"who" thay cho người, làm chủ ngữ.
This is the book ___ I told you about.|which|who|whose|where|"which" thay cho vật.
That's the school ___ I studied.|where|which|who|whose|"where" thay cho nơi chốn.
The girl ___ father is a pilot is my classmate.|whose|who|which|that|"whose" chỉ sở hữu.
My laptop, ___ I bought last year, is already broken.|which|that|who|what|Mệnh đề không xác định (có dấu phẩy) không dùng "that".
I remember the day ___ we first met.|when|where|who|whose|"when" thay cho thời gian.`},

{ t:"Truyền thông & tin tức",
v:`headline|/ˈhedlaɪn/|tiêu đề báo|The headline caught my attention.
journalist|/ˈdʒɜːrnəlɪst/|nhà báo|The journalist interviewed the minister.
reliable|/rɪˈlaɪəbəl/|đáng tin cậy|Is this source reliable?
bias|/ˈbaɪəs/|sự thiên vị, định kiến|The report shows a clear bias.
broadcast|/ˈbrɔːdkæst/|phát sóng|The match was broadcast live.
source|/sɔːrs/|nguồn|Always check the source of the news.
influence|/ˈɪnfluəns/|ảnh hưởng|Social media has a huge influence on teenagers.
audience|/ˈɔːdiəns/|khán giả, độc giả|The show has a large audience.
advertisement|/ˌædvərˈtaɪzmənt/|quảng cáo|I saw an advertisement for a new phone.
controversial|/ˌkɑːntrəˈvɜːrʃəl/|gây tranh cãi|It was a controversial decision.
publish|/ˈpʌblɪʃ/|xuất bản, đăng tải|The article was published yesterday.
misleading|/ˌmɪsˈliːdɪŋ/|gây hiểu lầm|The title is misleading.`,
g:{t:"Câu tường thuật", h:`
<p>Khi kể lại lời người khác (động từ tường thuật ở quá khứ: said, told, asked) → <b>lùi thì</b>:</p>
<table><tr><th>Câu trực tiếp</th><th>Câu tường thuật</th></tr>
<tr><td>hiện tại đơn (am/is/do)</td><td>quá khứ đơn (was/did)</td></tr>
<tr><td>quá khứ đơn / hiện tại hoàn thành</td><td>quá khứ hoàn thành (had V3)</td></tr>
<tr><td>will / can</td><td>would / could</td></tr></table>
<p><b>Đổi thời gian:</b> today → that day, yesterday → the day before, tomorrow → the next day, now → then.</p>
<p><b>Câu hỏi:</b> Yes/No → asked + <b>if / whether</b> + S + V; Wh- → asked + wh- + S + V (<b>không đảo ngữ</b>).</p>
<p><b>Mệnh lệnh:</b> told sb (not) to + V → <i>She told me not to touch it.</i></p>`},
q:`"I am tired," she said. → She said that she ___ tired.|was|is|has been|were|Lùi thì: am → was.
"I will call you," he said. → He said he ___ call me.|would|will|shall|can|will → would.
"Do you like coffee?" → She asked me ___ I liked coffee.|if|that|do|what|Câu hỏi Yes/No tường thuật dùng if / whether.
"Where do you live?" → He asked me where I ___.|lived|live|did live|do live|Câu hỏi Wh- tường thuật: không đảo ngữ, lùi thì.
"I saw him yesterday." → She said she had seen him the day ___.|before|ago|yesterday|after|yesterday → the day before.
"Don't touch it!" → She told me ___ touch it.|not to|don't|to not|not|Mệnh lệnh phủ định: told sb not to + V.`},

{ t:"Tiền bạc & kinh tế",
v:`budget|/ˈbʌdʒɪt/|ngân sách|We need to plan our budget carefully.
invest|/ɪnˈvest/|đầu tư|He invested his savings in gold.
debt|/det/|khoản nợ|They are trying to pay off their debt.
loan|/loʊn/|khoản vay|She took out a loan to buy a car.
income|/ˈɪnkʌm/|thu nhập|His monthly income is quite high.
afford|/əˈfɔːrd/|có đủ khả năng chi trả|I can't afford a new laptop.
savings|/ˈseɪvɪŋz/|tiền tiết kiệm|She spent all her savings on the trip.
profit|/ˈprɑːfɪt/|lợi nhuận|The company made a big profit.
inflation|/ɪnˈfleɪʃən/|lạm phát|Inflation makes everything more expensive.
expense|/ɪkˈspens/|khoản chi phí|Rent is my biggest expense.
consumer|/kənˈsuːmər/|người tiêu dùng|Consumers want lower prices.
economy|/ɪˈkɑːnəmi/|nền kinh tế|The economy is growing slowly.`,
g:{t:"Câu điều kiện loại 3 và câu ước (wish)", h:`
<p><b>Điều kiện loại 3</b> – giả định trái với <b>quá khứ</b> (chuyện đã không xảy ra):</p>
<p class="formula">If + S + had + V3, S + would have + V3</p>
<p><i>If I had saved money, I would have bought that house.</i> (Thực tế: tôi đã không tiết kiệm.)</p>
<p><b>Câu ước:</b></p>
<table><tr><th>Ước cho</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Hiện tại</td><td>wish + quá khứ đơn</td><td>I wish I had more money.</td></tr>
<tr><td>Quá khứ</td><td>wish + had + V3</td><td>I wish I hadn't bought that car.</td></tr>
<tr><td>Phàn nàn, mong ai thay đổi</td><td>wish + S + would + V</td><td>I wish you would stop talking.</td></tr></table>
<p class="tip">"If only" = "I wish" nhưng mạnh hơn: If only I knew!</p>`},
q:`If I had saved money, I ___ bought that house.|would have|would|will have|had|Loại 3: If + had V3, S + would have + V3.
If she ___ harder, she would have passed.|had studied|studied|has studied|would study|Loại 3: mệnh đề If dùng quá khứ hoàn thành.
I wish I ___ more money now.|had|have|will have|had had|Ước ở hiện tại: wish + quá khứ đơn.
I wish I ___ that car last year.|hadn't bought|didn't buy|don't buy|haven't bought|Ước về quá khứ: wish + quá khứ hoàn thành.
We would have arrived on time if we ___ the bus.|hadn't missed|didn't miss|haven't missed|wouldn't miss|Loại 3: if + had (not) + V3.
If only I ___ how to fix it now!|knew|know|will know|have known|If only = I wish; hiện tại → quá khứ đơn.`},

{ t:"Xã hội & lối sống",
v:`lifestyle|/ˈlaɪfstaɪl/|lối sống|She has a very healthy lifestyle.
tradition|/trəˈdɪʃən/|truyền thống|Tet is an important tradition in Vietnam.
generation|/ˌdʒenəˈreɪʃən/|thế hệ|The younger generation uses technology every day.
urban|/ˈɜːrbən/|thuộc đô thị|Urban areas are growing fast.
community|/kəˈmjuːnəti/|cộng đồng|He is well known in the local community.
diverse|/daɪˈvɜːrs/|đa dạng|London is a very diverse city.
habit|/ˈhæbɪt/|thói quen|Reading before bed is a good habit.
pressure|/ˈpreʃər/|áp lực|Students are under a lot of pressure.
balance|/ˈbæləns/|sự cân bằng|It's hard to find a good work-life balance.
volunteer|/ˌvɑːlənˈtɪr/|tình nguyện viên|She works as a volunteer at the hospital.
attitude|/ˈætɪtuːd/|thái độ|He has a positive attitude.
contribute|/kənˈtrɪbjuːt/|đóng góp|Everyone can contribute to society.`,
g:{t:"V-ing hay To + V?", h:`
<table><tr><th>Theo sau bởi V-ing</th><th>Theo sau bởi to + V</th></tr>
<tr><td>enjoy, avoid, finish, mind, keep, suggest, practise, give up, look forward to</td><td>want, decide, hope, plan, agree, refuse, promise, learn, manage, afford</td></tr></table>
<p><b>Đổi nghĩa tùy dạng:</b></p>
<ul><li><b>stop + V-ing</b>: ngừng hẳn việc đó – I stopped smoking.<br><b>stop + to V</b>: dừng lại để làm việc khác – I stopped to buy water.</li>
<li><b>remember + to V</b>: nhớ phải làm (chưa làm) – Remember to lock the door.<br><b>remember + V-ing</b>: nhớ đã làm – I remember meeting her.</li>
<li><b>try + to V</b>: cố gắng; <b>try + V-ing</b>: thử làm.</li></ul>
<p class="tip">Sau giới từ (in, at, of, about, without...) luôn dùng V-ing.</p>`},
q:`I enjoy ___ to music.|listening|to listen|listen|listened|enjoy + V-ing.
She decided ___ abroad.|to study|studying|study|studied|decide + to V.
He avoided ___ the question.|answering|to answer|answer|answered|avoid + V-ing.
We hope ___ you again soon.|to see|seeing|see|seen|hope + to V.
I stopped ___ last year. Now I don't smoke.|smoking|to smoke|smoke|smoked|stop + V-ing: ngừng hẳn việc gì.
Remember ___ the door when you leave!|to lock|locking|lock|locked|remember + to V: nhớ phải làm (việc chưa làm).`}
]},

{ id:"C1", name:"Nâng cao", color:"#ef4444", units:[
{ t:"Lập luận & quan điểm",
v:`argue|/ˈɑːrɡjuː/|lập luận, tranh luận|Some experts argue that homework is unnecessary.
evidence|/ˈevɪdəns/|bằng chứng|There is no evidence to support this claim.
assume|/əˈsuːm/|cho rằng, giả định|Don't assume that everyone agrees with you.
perspective|/pərˈspektɪv/|góc nhìn, quan điểm|Try to see it from a different perspective.
nevertheless|/ˌnevərðəˈles/|tuy nhiên, dù vậy|It was raining; nevertheless, we went out.
furthermore|/ˈfɜːrðərmɔːr/|hơn nữa|The plan is cheap. Furthermore, it is quick.
whereas|/werˈæz/|trong khi (đối lập)|He loves cities, whereas his wife prefers the countryside.
consequently|/ˈkɑːnsəkwentli/|do đó, vì vậy|He didn't study; consequently, he failed.
undermine|/ˌʌndərˈmaɪn/|làm suy yếu|These rumors undermine public trust.
justify|/ˈdʒʌstɪfaɪ/|biện minh, chứng minh là đúng|How can you justify such a high price?
crucial|/ˈkruːʃəl/|cực kỳ quan trọng|Sleep is crucial for good health.
acknowledge|/əkˈnɑːlɪdʒ/|thừa nhận|She acknowledged her mistake.`,
g:{t:"Từ nối chỉ sự đối lập & kết quả", h:`
<table><tr><th>Ý nghĩa</th><th>+ Mệnh đề</th><th>+ Danh từ / V-ing</th><th>Nối hai câu</th></tr>
<tr><td>Nhượng bộ (mặc dù)</td><td>although, even though</td><td>despite, in spite of</td><td>however, nevertheless</td></tr>
<tr><td>Đối lập (trong khi)</td><td>whereas, while</td><td></td><td>on the other hand</td></tr>
<tr><td>Kết quả (vì vậy)</td><td>so</td><td></td><td>therefore, consequently, as a result</td></tr>
<tr><td>Bổ sung</td><td></td><td>in addition to</td><td>furthermore, moreover</td></tr></table>
<p><i>Although it rained, we went out.</i> = <i>Despite the rain, we went out.</i> = <i>It rained. However, we went out.</i></p>
<p class="tip">despite the fact that + mệnh đề. Trạng từ nối (however, therefore...) thường đứng sau dấu chấm hoặc dấu chấm phẩy và có dấu phẩy theo sau.</p>`},
q:`___ the heavy rain, the match continued.|Despite|Although|However|Because|Despite + danh từ / V-ing.
___ it was late, she kept working.|Although|Despite|In spite of|However|Although + mệnh đề.
The product is cheap. ___, its quality is poor.|However|Although|Despite|Whereas|However đứng đầu câu, có dấu phẩy theo sau.
He missed the bus; ___, he was late for work.|consequently|although|whereas|despite|Chỉ kết quả: consequently / therefore.
___ the fact that he was tired, he finished the race.|Despite|Although|However|Even|Despite the fact that + mệnh đề.
Some people love spicy food, ___ others can't stand it.|whereas|despite|consequently|furthermore|whereas: đối lập hai vế.`},

{ t:"Khoa học & đổi mới",
v:`breakthrough|/ˈbreɪkθruː/|bước đột phá|Scientists made a major breakthrough in cancer treatment.
hypothesis|/haɪˈpɑːθəsɪs/|giả thuyết|The experiment supported the hypothesis.
phenomenon|/fəˈnɑːmɪnɑːn/|hiện tượng|The northern lights are a natural phenomenon.
unprecedented|/ʌnˈpresɪdentɪd/|chưa từng có|The city faced an unprecedented heatwave.
sustainable|/səˈsteɪnəbəl/|bền vững|We need sustainable sources of energy.
innovation|/ˌɪnəˈveɪʃən/|sự đổi mới|Innovation drives economic growth.
comprehensive|/ˌkɑːmprɪˈhensɪv/|toàn diện|The report gives a comprehensive overview.
feasible|/ˈfiːzəbəl/|khả thi|Is the plan financially feasible?
implement|/ˈɪmplɪment/|thực hiện, triển khai|The government will implement new rules.
constraint|/kənˈstreɪnt/|sự hạn chế, ràng buộc|Time constraints made the project difficult.
empirical|/ɪmˈpɪrɪkəl/|dựa trên thực nghiệm|There is little empirical evidence for this.
inevitable|/ɪnˈevɪtəbəl/|không thể tránh khỏi|Change is inevitable.`,
g:{t:"Đảo ngữ", h:`
<p>Khi các trạng từ mang nghĩa <b>phủ định / hạn chế</b> đứng đầu câu, ta <b>đảo trợ động từ lên trước chủ ngữ</b> (giống câu hỏi) để nhấn mạnh.</p>
<table><tr><th>Đầu câu</th><th>Ví dụ</th></tr>
<tr><td>Never / Rarely / Seldom</td><td>Never <b>have I</b> seen such a sunset.</td></tr>
<tr><td>Not only ... but also</td><td>Not only <b>is she</b> smart, but she is also kind.</td></tr>
<tr><td>Hardly / Scarcely ... when<br>No sooner ... than</td><td>Hardly <b>had we</b> arrived when it rained.</td></tr>
<tr><td>Under no circumstances / On no account</td><td>Under no circumstances <b>should you</b> open it.</td></tr>
<tr><td>Only after / Only when / Only then</td><td>Only after the meeting <b>did I</b> learn the truth.</td></tr></table>
<p class="tip">Nếu câu gốc không có trợ động từ, mượn <b>do / does / did</b>: He rarely smiles → Rarely <b>does he</b> smile.</p>`},
q:`Never ___ such a beautiful sunset.|have I seen|I have seen|I saw|seen I have|Never đứng đầu câu → đảo trợ động từ lên trước chủ ngữ.
Rarely ___ late for work.|is he|he is|he was being|does he is|Rarely đầu câu → đảo "is he".
Not only ___ smart, but she is also kind.|is she|she is|does she|she was|Not only ... but also → đảo ngữ ở vế đầu.
Hardly ___ arrived when it started to rain.|had we|we had|did we|we have|Hardly had + S + V3 + when ...
Under no circumstances ___ open this door.|should you|you should|you must|do you should|Under no circumstances → đảo ngữ.
Only after the meeting ___ the truth.|did I learn|I learned|I did learn|learned I|Only after + N → đảo ở mệnh đề chính (did + S + V).`},

{ t:"Thành ngữ & cụm động từ",
v:`break the ice|-|phá vỡ sự ngại ngùng|He told a joke to break the ice.
a piece of cake|-|dễ như ăn bánh|The test was a piece of cake.
under the weather|-|thấy không khỏe|I'm feeling a bit under the weather today.
once in a blue moon|-|rất hiếm khi|We only see each other once in a blue moon.
cost an arm and a leg|-|đắt cắt cổ|That car cost an arm and a leg.
hit the nail on the head|-|nói trúng vấn đề|You hit the nail on the head with that comment.
bring up|-|nêu ra (vấn đề); nuôi nấng|She brought up an interesting point.
put off|-|trì hoãn|Don't put off your homework until tomorrow.
come across|-|tình cờ gặp, tình cờ thấy|I came across an old photo of my parents.
look into|-|xem xét, điều tra|The police are looking into the case.
figure out|-|tìm ra, hiểu ra|I can't figure out how this machine works.
get over|-|vượt qua, hồi phục|It took him months to get over the illness.`,
g:{t:"Động từ khuyết thiếu chỉ suy đoán quá khứ", h:`
<p class="formula">modal + have + V3</p>
<table><tr><th>Cấu trúc</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>must have V3</td><td>chắc chắn đã</td><td>The ground is wet. It must have rained.</td></tr>
<tr><td>can't / couldn't have V3</td><td>chắc chắn đã không, không thể nào</td><td>She can't have seen me.</td></tr>
<tr><td>might / may have V3</td><td>có lẽ đã (không chắc)</td><td>He might have missed the bus.</td></tr>
<tr><td>should have V3</td><td>lẽ ra nên (nhưng đã không) – tiếc, trách</td><td>You should have told me.</td></tr>
<tr><td>could have V3</td><td>đã có thể (nhưng đã không)</td><td>I could have won.</td></tr></table>`},
q:`The ground is wet. It ___ rained last night.|must have|can't have|should|must|Suy đoán chắc chắn về quá khứ: must have + V3.
She ___ seen me – she didn't say hello.|can't have|must have|should have|would have|Chắc chắn không: can't have + V3.
He's late. He ___ missed the bus.|might have|must|can't have|should|Có lẽ (không chắc): might / may have + V3.
You ___ told me earlier! Now it's too late.|should have|must have|might have|can't have|Tiếc / trách: should have + V3 (lẽ ra nên).
I ___ gone to the party, but I was too tired.|could have|must have|can't have|should|Đã có thể nhưng không làm: could have + V3.
They ___ have known about it; nobody told them.|couldn't|mustn't|shouldn't|needn't|Không thể nào: couldn't / can't have + V3.`},

{ t:"Kinh doanh & đàm phán",
v:`negotiate|/nɪˈɡoʊʃieɪt/|đàm phán|We negotiated a better price.
compromise|/ˈkɑːmprəmaɪz/|thỏa hiệp|Both sides had to compromise.
stakeholder|/ˈsteɪkhoʊldər/|bên liên quan|We must consult all stakeholders.
leverage|/ˈlevərɪdʒ/|tận dụng, đòn bẩy|We can leverage our experience in Asia.
revenue|/ˈrevənuː/|doanh thu|Revenue increased by twenty percent this year.
strategy|/ˈstrætədʒi/|chiến lược|We need a new marketing strategy.
merger|/ˈmɜːrdʒər/|sự sáp nhập|The merger created the largest bank in the country.
outsource|/ˌaʊtˈsɔːrs/|thuê ngoài|Many firms outsource their IT services.
competitive|/kəmˈpetətɪv/|cạnh tranh|The market is highly competitive.
proposal|/prəˈpoʊzəl/|bản đề xuất|The board accepted our proposal.
consensus|/kənˈsensəs/|sự đồng thuận|We finally reached a consensus.
deal|/diːl/|thỏa thuận, giao dịch|They signed a deal worth two million dollars.`,
g:{t:"Câu điều kiện hỗn hợp & đảo ngữ điều kiện", h:`
<p><b>Hỗn hợp 3 → 2:</b> điều kiện trái <b>quá khứ</b>, kết quả ở <b>hiện tại</b>:</p>
<p class="formula">If + had V3, S + would + V</p>
<p><i>If I had taken that job, I would be rich now.</i></p>
<p><b>Hỗn hợp 2 → 3:</b> điều kiện trái <b>hiện tại</b> (sự thật luôn đúng), kết quả trong <b>quá khứ</b>:</p>
<p class="formula">If + quá khứ đơn, S + would have V3</p>
<p><i>If I were more confident, I would have applied last year.</i></p>
<p><b>Đảo ngữ điều kiện</b> (trang trọng, bỏ "if"):</p>
<ul><li>Loại 1: <b>Should</b> you need help, call me.</li>
<li>Loại 2: <b>Were</b> I you, I would accept.</li>
<li>Loại 3: <b>Had</b> I known, I would have told you.</li></ul>`},
q:`If I had taken that job, I ___ rich now.|would be|would have been|will be|am|Hỗn hợp: điều kiện quá khứ → kết quả hiện tại (would + V, có "now").
If she ___ the contract, we wouldn't be in trouble now.|had read|reads|has read|would read|Điều kiện trái quá khứ → had V3.
If I were more confident, I ___ for the promotion last year.|would have applied|would apply|applied|will apply|Điều kiện hiện tại → kết quả quá khứ (would have V3).
___ I known about the problem, I would have told you.|Had|If|Have|Did|Đảo ngữ loại 3: Had + S + V3.
___ you need any help, please call me.|Should|Would|Had|Were|Đảo ngữ loại 1: Should + S + V.
___ I in your position, I would accept the offer.|Were|Was|Had|Should|Đảo ngữ loại 2: Were + S ...`}
]}
];
