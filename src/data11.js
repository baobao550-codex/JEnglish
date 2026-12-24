// JEnglish – IELTS: phần nghe cho bài 1–4, 8 bài mới, thêm đề Writing. Nội dung tự biên soạn, không sao chép đề thật.
addTrack(2, 1, { ls:{p:`Officer: Good morning, Student Services. How can I help?
Student: Hi. I'd like to join one of the study skills courses, please.
Officer: Of course. We have three this term: academic writing, note-taking and time management.
Student: Which one is on Wednesday? I have lectures every other day.
Officer: Only note-taking. It runs from four to five thirty, for six weeks, starting on the twelfth.
Student: That suits me. Is there a charge?
Officer: It's free for full-time students, but we ask for a ten-pound deposit, which you get back if you attend at least five of the six sessions.
Student: Fine. My name is Marta Kowal. That's K-O-W-A-L.`,
q:`Which course will the student take?|Note-taking|Academic writing|Time management|Public speaking
How long is each session?|One and a half hours|One hour|Two hours|Six hours
How can the student get the deposit back?|By attending at least five sessions|By passing a test|By finishing early|By being a full-time student
How is the student's surname spelled?|KOWAL|KOVAL|KOWEL|COWAL`}});
addTrack(2, 2, { ls:{p:`Welcome to the Riverside Nature Reserve. Before you set off, let me tell you a little about the site.
Until 1988 this was a gravel pit, and when the company left, the holes slowly filled with water. The local council planned to turn it into a car park, but residents collected nine thousand signatures and saved it.
Today we have more than one hundred and forty species of birds. The best place to see them is the wooden tower at the north end of the lake, especially early in the morning.
Please keep to the paths on the east side between March and June, because birds are nesting on the ground there.
Finally, the visitor centre closes at five, but the car park gate is locked at seven, so do make sure you're back by then.`,
q:`What was the site before 1988?|A gravel pit|A car park|A farm|A lake
How was the site saved?|Residents signed a petition|The council bought it|A company donated it|Scientists protested
Why should visitors stay on the paths on the east side in spring?|Birds nest on the ground|The ground is wet|The tower is closed|There is building work
What happens at seven o'clock?|The car park is locked|The visitor centre closes|The birds arrive|A tour begins`}});
addTrack(2, 3, { ls:{p:`Tutor: So, how is your presentation on robots in warehouses coming along?
Ali: We've got plenty of material, perhaps too much.
Tutor: What's your main argument?
Beth: That robots haven't reduced the number of jobs, but they have changed the pace of work.
Ali: We interviewed eleven workers. Most said the robots saved them walking, but that they felt under more pressure.
Tutor: That's interesting. I'd put that in the centre and cut the history section.
Beth: But I spent a week on the history!
Tutor: Keep it for the written report. In a ten-minute talk, one slide is enough.
Ali: And should we include the graphs?
Tutor: One, at most. And make sure you explain where the figures come from.`,
q:`What is the students' main argument?|Robots have changed the speed of work|Robots have destroyed jobs|Workers dislike walking|Warehouses are too expensive
What did most workers report?|Less walking but more pressure|Higher pay|Fewer accidents|Longer holidays
What does the tutor advise about the history section?|To shorten it for the talk|To make it the main part|To delete it from the report|To add more graphs
How many graphs should they use?|One at most|Two|Ten|None`}});
addTrack(2, 4, { ls:{p:`In today's lecture I want to look at why people find it so hard to change their habits.
For many years it was said that a new habit takes twenty-one days to form. This figure appears in countless self-help books, but there is very little evidence for it.
In a study carried out in London, volunteers chose one simple behaviour, such as drinking a glass of water after breakfast, and repeated it every day. On average, it took sixty-six days before the action felt automatic. However, there was enormous variation: from eighteen days for one person to a predicted two hundred and fifty-four for another.
Encouragingly, missing a single day made no real difference.
What mattered most was the cue, that is, the event that comes just before the behaviour. Habits that were linked to a fixed moment, like finishing breakfast, developed much more reliably than those linked to a time on the clock.`,
q:`What does the speaker say about the figure of twenty-one days?|It has little scientific support|It is correct for most people|It comes from the London study|It is too long
How long did it take on average to form a habit?|66 days|21 days|18 days|254 days
What was the effect of missing one day?|Almost none|The habit was lost|People had to start again|The habit formed faster
Which kind of cue worked best?|A regular event in the day|A fixed time|A phone reminder|A written note`}});

TRACKS[2].units.push(
{ t:"Văn hóa & truyền thống",
v:`cultural diversity|/ˌkʌltʃərəl daɪˈvɜːrsəti/|đa dạng văn hóa|Cultural diversity enriches a society.
indigenous|/ɪnˈdɪdʒənəs/|bản địa|Indigenous languages need protection.
ritual|/ˈrɪtʃuəl/|nghi lễ|The ritual is performed once a year.
folklore|/ˈfoʊklɔːr/|văn hóa dân gian|The dragon appears in local folklore.
artefact|/ˈɑːrtɪfækt/|hiện vật|The museum displays ancient artefacts.
craftsmanship|/ˈkræftsmənʃɪp/|tay nghề thủ công|The bowl shows fine craftsmanship.
extinct|/ɪkˈstɪŋkt/|tuyệt chủng, biến mất|Many languages have become extinct.
revive|/rɪˈvaɪv/|khôi phục, làm sống lại|The town revived its old festival.
authentic|/ɔːˈθentɪk/|đích thực, nguyên bản|Tourists look for authentic food.
prevalent|/ˈprevələnt/|phổ biến|The custom is still prevalent in rural areas.
distinctive|/dɪˈstɪŋktɪv/|đặc trưng, riêng biệt|The region has a distinctive style of music.
adhere to|/ədˈhɪr tuː/|tuân theo, giữ theo|Older people adhere to these customs.`,
g:{t:"Viết lại đề bài (paraphrasing)", h:`
<p>Câu mở bài Task 1 và Task 2 phải <b>viết lại đề</b>. Chép nguyên văn sẽ không được tính vào số từ.</p>
<table><tr><th>Cách</th><th>Ví dụ</th></tr>
<tr><td>Từ đồng nghĩa</td><td>children → young people; important → crucial; show → illustrate</td></tr>
<tr><td>Đổi từ loại</td><td>Tourism is <u>growing</u> → the <b>growth</b> of tourism</td></tr>
<tr><td>Chủ động ↔ bị động</td><td>People destroy forests → Forests <b>are being destroyed</b></td></tr>
<tr><td>Đổi cấu trúc</td><td>It is difficult to ... → ... <b>poses a challenge</b></td></tr></table>
<p><b>Ví dụ:</b> Đề: <i>Many traditional customs are disappearing because of globalisation.</i><br>
Viết lại: <i>As the world becomes more connected, a large number of long-established practices are dying out.</i></p>
<ul><li>Giữ nguyên thuật ngữ không có từ thay thế tốt: <i>globalisation, climate change</i>.</li>
<li>Kiểm tra từ đồng nghĩa có đúng ngữ cảnh: <i>big problem → <b>serious</b> problem</i>, không phải <i><s>large problem</s></i>.</li></ul>
<p class="tip">Trong Reading và Listening, đáp án gần như luôn là câu <b>đã viết lại</b>. Luyện paraphrase là luyện cả ba kỹ năng.</p>`},
q:`"Many languages disappear" → "The ___ of many languages is a concern."|disappearance|disappear|disappearing of it|disappeared|Đổi động từ thành danh từ: disappearance.
"The chart shows" → "The chart ___".|illustrates|says|tells to|speaks|Từ đồng nghĩa trang trọng của show: illustrate.
"People built the temple in 1200" → "The temple ___ in 1200."|was built|built|has built|was building|Đổi sang bị động quá khứ.
A more academic way to say "a big problem" is "a ___ problem".|serious|large|fat|tall|Kết hợp từ đúng: a serious problem.
"Fewer people attend festivals" → "Attendance at festivals has ___."|declined|reduced it|lessened to|fallen it|decline: nội động từ, không cần tân ngữ.
"It is hard to preserve customs" → "Preserving customs ___ a challenge."|poses|does|gives to|puts|pose a challenge.`,
r:{p:`THE WHISTLED LANGUAGE OF LA GOMERA

On La Gomera, a small and mountainous island in the Canaries, shepherds once held conversations across valleys more than two kilometres wide. They did so by whistling. Known as Silbo Gomero, the system is not a code of fixed signals but a way of reproducing spoken Spanish: the whistler uses changes in pitch to represent vowels and consonants, so that, in principle, any sentence can be expressed.

By the middle of the twentieth century, Silbo was in decline. Roads and telephones had removed much of its practical purpose, and many islanders associated it with poverty. Some parents discouraged their children from learning it.

Its revival began in the 1980s, led by a handful of older whistlers who were afraid that it would become extinct. In 1999 it was made a compulsory subject in the island's schools, and ten years later it was added to UNESCO's list of intangible cultural heritage. Today almost all of the island's schoolchildren can understand it.

Researchers have also taken an interest. Brain scans of experienced whistlers suggest that they process Silbo in areas normally associated with speech, whereas people unfamiliar with it do not. Whether children will continue to whistle outside the classroom, when a mobile phone is easier, is less certain.`,
tf:`Silbo Gomero can only be used to send a small number of fixed messages.|FALSE|Bài nói "not a code of fixed signals"; về nguyên tắc diễn đạt được mọi câu.
Some islanders used to feel that whistling was a sign of being poor.|TRUE|"many islanders associated it with poverty".
Silbo became a required school subject before it was recognised by UNESCO.|TRUE|Bắt buộc năm 1999, mười năm sau mới vào danh sách UNESCO.
Similar whistled languages are used in more than fifty countries.|NOT GIVEN|Bài không nhắc đến các nước khác.
All people process whistled language in the same part of the brain.|FALSE|Người không quen với Silbo không xử lý ở vùng ngôn ngữ.`},
ls:{p:`Guide: The mask in this case is one of our most popular artefacts. It was made around 1890 for a harvest ritual.
Visitor: What's it made of? It looks like leather.
Guide: Many people think so, but it's actually wood covered with painted cloth. That's why it's so light. Dancers had to wear it for up to seven hours.
Visitor: Seven hours! And is the ritual still performed?
Guide: It stopped in the 1950s, when young people left for the cities. Then, about fifteen years ago, a local teacher found some old photographs and asked the elderly villagers what they remembered. It's now held every October.
Visitor: Can visitors attend?
Guide: Yes, but photography isn't allowed during the dance itself.`,
q:`What is the mask made of?|Wood and cloth|Leather|Paper and wood|Metal
Why did the ritual stop?|Young people moved away|It was banned|The masks were stolen|The harvests failed
Who helped to bring the ritual back?|A teacher|A museum guide|A photographer|A dancer
What are visitors not allowed to do?|Take photographs during the dance|Attend the dance|Touch the case|Speak to villagers`}},

{ t:"Truyền thông & quảng cáo",
v:`mass media|/ˌmæs ˈmiːdiə/|truyền thông đại chúng|The mass media shape public opinion.
coverage of|/ˈkʌvərɪdʒ əv/|sự đưa tin về|Coverage of the election was fair.
credible|/ˈkredəbəl/|đáng tin|Is this a credible source?
censorship|/ˈsensərʃɪp/|sự kiểm duyệt|Censorship limits free speech.
sensational|/senˈseɪʃənəl/|giật gân|Sensational headlines attract readers.
viewer|/ˈvjuːər/|người xem|The show has two million viewers.
subscribe|/səbˈskraɪb/|đăng ký theo dõi|I subscribe to a weekly magazine.
exposure|/ɪkˈspoʊʒər/|sự tiếp xúc|Limit children's exposure to adverts.
portray|/pɔːrˈtreɪ/|khắc họa, miêu tả|The film portrays life in the city.
objective|/əbˈdʒektɪv/|khách quan; mục tiêu|Journalists should be objective.
propaganda|/ˌprɑːpəˈɡændə/|tuyên truyền (thiên lệch)|The poster was wartime propaganda.
proportion|/prəˈpɔːrʃən/|tỷ lệ|A large proportion of adults read online.`,
g:{t:"So sánh số liệu (Writing Task 1)", h:`
<p>Task 1 không chỉ liệt kê số. Giám khảo muốn thấy bạn <b>so sánh</b> và <b>nhóm</b> số liệu.</p>
<table><tr><th>Mục đích</th><th>Cách viết</th></tr>
<tr><td>Phần trăm</td><td>25% → a quarter; 50% → half; 67% → about two thirds; 48% → just under half</td></tr>
<tr><td>Gấp mấy lần</td><td>twice / three times <b>as many</b> women <b>as</b> men</td></tr>
<tr><td>Chiếm bao nhiêu</td><td>TV <b>accounted for</b> 40% of the total.</td></tr>
<tr><td>Đối lập</td><td><b>while / whereas</b> only 10% chose radio; <b>compared with</b> 10%</td></tr>
<tr><td>Lần lượt</td><td>stood at 30% and 45% <b>respectively</b></td></tr>
<tr><td>Ngoại lệ</td><td><b>with the exception of</b> France</td></tr></table>
<p><b>the number of</b> + N đếm được · <b>the amount of</b> + N không đếm được · <b>the proportion / percentage of</b> + cả hai.</p>
<p class="tip">Luôn có đoạn <b>Overall</b> nêu 2 đặc điểm nổi bật nhất. Thiếu overview thường khó vượt band 5 ở tiêu chí Task Achievement.</p>`},
q:`Television ___ for 40% of advertising spending.|accounted|counted|made|took|account for = chiếm.
Three times as ___ people read online as in print.|many|much|more|most|"people" đếm được → as many ... as.
The figures for 2010 and 2020 were 12% and 30% ___.|respectively|respectfully|both|separately of|respectively = lần lượt.
A quarter of adults listened to the radio, ___ with half in 1990.|compared|comparing|compare|comparison|compared with = so với.
___ half of the viewers (48%) were under thirty.|Just under|Just over|Exactly|More than|48% < 50% → just under half.
The ___ of money spent on newspapers fell.|amount|number|many|figure number|"money" không đếm được → amount.`,
r:{p:`THE ATTENTION MERCHANTS OF 1833

When Benjamin Day launched the New York Sun in September 1833, most newspapers in the city cost six cents, an amount that few working people could spare. Day sold his for one. On each copy he lost money. His plan was to attract so many readers that advertisers would pay for access to them. It was the readers, not the news, that he was really selling.

The strategy worked. Within a few years the Sun was the best-selling newspaper in New York. To keep its audience, it printed crime reports, human-interest stories and, on at least one occasion, pure invention. In 1835 it published a series of articles claiming that a famous astronomer had observed winged creatures living on the moon. The paper never formally withdrew the story, and its sales do not appear to have suffered.

Media historians see in the Sun the outline of much that followed. Commercial radio, broadcast television and most social networks have relied on the same exchange: content that costs the user little or nothing, paid for by advertisers in return for attention.

The model has made information widely available, and that is no small achievement. It has also created a lasting temptation to publish whatever people will look at, whether or not it deserves to be seen.`,
tf:`Day made a profit on every copy of the Sun that he sold.|FALSE|"On each copy he lost money".
In 1833, most New York newspapers were too expensive for many workers.|TRUE|Giá sáu xu "few working people could spare".
The story about the moon damaged the newspaper's reputation with scientists.|NOT GIVEN|Bài chỉ nói doanh số có vẻ không bị ảnh hưởng, không nhắc đến giới khoa học.
The Sun officially admitted that the moon story was untrue.|FALSE|"never formally withdrew the story".
The writer believes the advertising model has had both good and bad results.|TRUE|Đoạn cuối nêu cả thành tựu và mặt trái.`},
ls:{p:`Interviewer: Hello. Could you spare two minutes for a survey about how you follow the news?
Man: All right, but I'm catching a train at ten past four.
Interviewer: It won't take long. First, how do you usually get your news?
Man: Mostly podcasts. I listen while I'm driving to work.
Interviewer: And do you ever buy a printed newspaper?
Man: Only on Sundays, for the crossword, to be honest.
Interviewer: How much do you pay for news each month?
Man: I subscribe to one podcast. It's four pounds fifty a month.
Interviewer: And how far do you trust the news that you see on social media, from one to five?
Man: Two. Actually, no, make it one.`,
q:`When does the man listen to podcasts?|On his way to work|On the train|On Sundays|Before bed
Why does he buy a Sunday newspaper?|For the crossword|For the sports news|For the headlines|For his wife
How much does he pay each month?|£4.50|£4.15|£4.10|£5.40
What score does he finally give to social media?|1|2|4|5`}},

{ t:"Tội phạm & luật pháp",
v:`offender|/əˈfendər/|người phạm tội|Young offenders need a second chance.
commit a crime|/kəˈmɪt ə kraɪm/|phạm tội|He committed a crime at sixteen.
punishment|/ˈpʌnɪʃmənt/|hình phạt|The punishment should fit the crime.
imprisonment|/ɪmˈprɪzənmənt/|sự bỏ tù|He faces two years' imprisonment.
rehabilitation|/ˌriːəˌbɪlɪˈteɪʃən/|sự cải tạo, phục hồi|Prisons should focus on rehabilitation.
deterrent|/dɪˈtɜːrənt/|biện pháp răn đe|Cameras act as a deterrent.
victim|/ˈvɪktɪm/|nạn nhân|The victim described the man to the police.
enforce|/ɪnˈfɔːrs/|thực thi|The law is rarely enforced.
juvenile|/ˈdʒuːvənaɪl/|vị thành niên|Juvenile crime has fallen.
reoffend|/ˌriːəˈfend/|tái phạm|Many former prisoners reoffend.
community service|/kəˌmjuːnəti ˈsɜːrvɪs/|lao động công ích|She did 100 hours of community service.
legislation|/ˌledʒɪˈsleɪʃən/|luật pháp|New legislation was passed in May.`,
g:{t:"Câu nhượng bộ trong Task 2", h:`
<p>Bài band cao luôn cho thấy bạn <b>hiểu ý kiến trái chiều</b> rồi mới bảo vệ ý của mình.</p>
<table><tr><th>Cấu trúc</th><th>Phía sau</th><th>Ví dụ</th></tr>
<tr><td>Although / Even though / While</td><td>mệnh đề</td><td><i>Although prison is costly, ...</i></td></tr>
<tr><td>Despite / In spite of</td><td>danh từ, V-ing</td><td><i>Despite its cost, ...</i></td></tr>
<tr><td>However / Nevertheless</td><td>câu mới, có dấu phẩy</td><td><i>It is costly. Nevertheless, ...</i></td></tr>
<tr><td>Adj + as / though + S + be</td><td>đảo, trang trọng</td><td><i>Expensive as it is, ...</i></td></tr>
<tr><td>No matter how / However + adj</td><td>S + V</td><td><i>However strict the law is, ...</i></td></tr></table>
<p><b>Khung hai bước:</b> <i>It is true that ... / Admittedly, ... </i> → <i>Nevertheless, ... / This does not mean that ...</i></p>
<p class="tip">Không dùng <b>although</b> và <b>but</b> trong cùng một câu: <i>Although it is expensive, <s>but</s> it works.</i></p>`},
q:`___ prison is expensive, it protects the public.|Although|Despite|However|In spite of|Phía sau là mệnh đề → Although.
___ its high cost, the programme was successful.|Despite|Although|However|Even though|Phía sau là danh từ → Despite.
Harsh as the punishment ___, it did not reduce crime.|was|did|it was|been|Đảo: Adj + as + S + be.
However ___ the penalties are, some people will take the risk.|severe|severely|severity|more severity|However + adj + S + be.
The scheme is popular. ___, there is little proof that it works.|Nevertheless|Although|Despite|Whereas|Câu mới, có dấu phẩy phía sau → Nevertheless.
In spite of ___ younger, the offenders were treated as adults.|being|they were|be|were|In spite of + V-ing.`,
r:{p:`A PRISON WITHOUT BARS

Visitors to Bastoy, an island in the Oslo fjord, sometimes ask when they will reach the prison. They have usually been walking through it for ten minutes. The men who live there are serving sentences, some of them for serious offences, but they stay in wooden houses, keep animals, grow vegetables and catch the ferry to work or study.

Norway has not always taken this approach. Until the 1990s its prisons were harsher, and a large share of released inmates returned to them. Reforms then changed the training of prison officers, which now takes at least two years, and introduced a guiding principle: the punishment is the loss of liberty, and nothing more. Life inside should resemble life outside as closely as security allows.

Supporters point to Norway's reoffending rate, which is commonly reported to be among the lowest in the world. Comparisons between countries are difficult, however, because each defines and measures reoffending differently, and Norway is a wealthy society with a strong welfare system.

The most common objection is a moral one. Victims, critics argue, may feel insulted by such comfortable conditions. Officers at Bastoy reply with a question of their own. Almost every prisoner will one day be somebody's neighbour. What kind of neighbour would you like him to be?`,
tf:`All of the prisoners on Bastoy have committed minor crimes.|FALSE|"some of them for serious offences".
Norwegian prison officers are trained for two years or more.|TRUE|"which now takes at least two years".
Bastoy costs less to run than other Norwegian prisons.|NOT GIVEN|Bài không nói về chi phí.
It is easy to compare reoffending rates in different countries.|FALSE|"Comparisons between countries are difficult".
Some people think that Bastoy is unfair to victims.|TRUE|"Victims, critics argue, may feel insulted".`},
ls:{p:`Good evening, and thank you for coming to this talk on home security. I've been a police officer for nineteen years, and I'd like to correct a few myths.
The first is that burglars work at night. In our area, most break-ins happen between ten in the morning and three in the afternoon, when people are at work.
The second is that burglars are experts with special tools. In fact, about a third of them simply walk in through an unlocked door or window.
So what works? A dog is a good deterrent, but the most effective step costs almost nothing: get to know your neighbours. Streets where people recognise each other report far fewer crimes.
And please don't hide a key under the flowerpot. Believe me, that's the first place they look.
There's a leaflet with ten more tips on the table near the exit.`,
q:`When do most break-ins happen in the area?|During working hours|Late at night|Early in the morning|At weekends
How do about a third of burglars enter?|Through unlocked doors or windows|With special tools|Through the roof|With a stolen key
What does the officer consider the most effective measure?|Knowing your neighbours|Buying a dog|Installing cameras|Leaving lights on
What can listeners take home?|A leaflet|A lock|A phone number|A flowerpot`}},

{ t:"Du lịch & hàng không",
v:`aviation|/ˌeɪviˈeɪʃən/|ngành hàng không|Aviation produces carbon emissions.
carbon footprint|/ˌkɑːrbən ˈfʊtprɪnt/|lượng khí thải cá nhân|Flying increases your carbon footprint.
ecotourism|/ˈiːkoʊtʊrɪzəm/|du lịch sinh thái|Ecotourism supports small villages.
influx|/ˈɪnflʌks/|dòng người đổ vào|The island faced an influx of visitors.
seasonal|/ˈsiːzənəl/|theo mùa|Many hotel jobs are seasonal.
revenue from|/ˈrevənuː frəm/|nguồn thu từ|Revenue from tourism doubled.
strain|/streɪn/|áp lực, sự căng thẳng|Tourism puts a strain on water supplies.
resident|/ˈrezɪdənt/|cư dân|Residents complained about the noise.
scenic|/ˈsiːnɪk/|có cảnh đẹp|We took the scenic route.
sustainable tourism|/səˌsteɪnəbəl ˈtʊrɪzəm/|du lịch bền vững|Sustainable tourism protects nature.
peak season|/ˌpiːk ˈsiːzən/|mùa cao điểm|Prices rise in peak season.
diversify|/daɪˈvɜːrsɪfaɪ/|đa dạng hóa|The town must diversify its economy.`,
g:{t:"Mô tả quy trình & bản đồ (Task 1)", h:`
<p><b>Quy trình (process):</b> dùng <b>hiện tại đơn, bị động</b>, kèm từ chỉ thứ tự.</p>
<table><tr><th>Vị trí</th><th>Từ nối</th></tr>
<tr><td>Bắt đầu</td><td>First, / To begin with, / In the first stage,</td></tr>
<tr><td>Tiếp theo</td><td>Next, / After that, / Subsequently, / Once + mệnh đề</td></tr>
<tr><td>Đồng thời</td><td>At the same time, / Meanwhile,</td></tr>
<tr><td>Kết thúc</td><td>Finally, / In the final stage,</td></tr></table>
<p><i>Once the bags <b>have been weighed</b>, they <b>are placed</b> on a belt. They <b>are then scanned</b>, <b>after which</b> they <b>are loaded</b> onto the plane.</i></p>
<p><b>Bản đồ (map):</b> dùng quá khứ hoặc hiện tại hoàn thành, bị động.</p>
<ul><li>was replaced by, was converted into, was demolished, was extended, was constructed</li>
<li>Vị trí: to the north of, in the south-east corner, adjacent to, opposite</li></ul>
<p class="tip">Đoạn overview của quy trình: nêu <b>số bước</b> và <b>bắt đầu – kết thúc</b> ở đâu. Không đưa ý kiến cá nhân.</p>`},
q:`First, the luggage ___ at the check-in desk.|is weighed|weighs|weighed it|is weighing|Quy trình: hiện tại đơn bị động.
Once the bags have been scanned, they ___ onto the plane.|are loaded|load|are loading|loaded are|Tiếp tục bị động hiện tại đơn.
The old factory was converted ___ a hotel.|into|to be|in|by|be converted into = được chuyển thành.
The trees were removed and ___ by a car park.|replaced|replacing|replace|were replacing|be replaced by; "were" dùng chung cho hai động từ.
A new airport was built to ___ north of the town.|the|a|an|no article (–)|to the north of.
The water is heated, after ___ it is filtered.|which|that|this|what|after which = sau đó (nối hai mệnh đề).`,
r:{p:`WHEN THE CRUISE SHIPS LEFT

For decades, enormous cruise ships sailed past St Mark's Square in Venice, close enough for passengers to look down on the rooftops. Residents had long protested that the ships damaged the foundations of buildings, polluted the air and delivered thousands of people who spent a few hours, and little money, in the city. After a ship crashed into a dock in 2019, pressure for action grew, and in 2021 the Italian government banned the largest vessels from the canal in question.

The city has since tried other measures. In 2024, on certain busy days, it began charging visitors who did not stay overnight an entrance fee of five euros. Supporters described it as the first scheme of its kind for a major city. Opponents replied that so small a sum was unlikely to discourage anyone, and that turning Venice into a place with a ticket would only confirm that it had become a museum.

Behind the debate lies a stubborn fact. The population of the historic centre, about 175,000 in the early 1950s, has fallen below 50,000. Shops that once sold bread and nails now sell masks. Tourism did not cause this decline alone, since housing costs, flooding and a shortage of other work have all played a part. Yet it is hard to imagine a solution that leaves tourism as it is.`,
tf:`The largest ships were banned from the canal before the 2019 accident.|FALSE|Tai nạn năm 2019, lệnh cấm năm 2021.
Visitors who spend the night in Venice have to pay the five-euro entrance fee.|FALSE|Phí áp dụng cho khách KHÔNG ở lại qua đêm.
Critics of the fee doubted that it would reduce the number of visitors.|TRUE|"so small a sum was unlikely to discourage anyone".
Most former residents of the historic centre have moved to Rome.|NOT GIVEN|Bài không nói họ chuyển đi đâu.
The writer thinks that tourism is the only reason for the falling population.|FALSE|"Tourism did not cause this decline alone".`},
ls:{p:`Agent: Sunway Travel, Holly speaking.
Customer: Hello. I'm interested in the walking holiday in Slovenia. Is there still space in September?
Agent: Let me check. The group on the sixth is full, but there are four places on the twentieth.
Customer: That's fine. How difficult is the walking?
Agent: It's graded moderate. You walk about fourteen kilometres a day, and your luggage is taken ahead by van.
Customer: Good. What does the price include?
Agent: It's six hundred and eighty pounds, with accommodation, breakfast and a guide. Flights and evening meals are extra.
Customer: And do I need special equipment?
Agent: Just proper boots. Please don't bring new ones, though. That's the most common mistake.`,
q:`Which date will the customer probably choose?|20 September|6 September|4 September|14 September
How far do people walk each day?|About 14 km|About 4 km|About 20 km|About 40 km
What is NOT included in the price?|Evening meals|Breakfast|A guide|Accommodation
What advice does the agent give about boots?|Do not wear brand new ones|Buy them in Slovenia|Bring two pairs|Rent them`}},

{ t:"Khoa học & vũ trụ",
v:`astronomer|/əˈstrɑːnəmər/|nhà thiên văn học|Astronomers discovered a new planet.
orbit|/ˈɔːrbɪt/|quỹ đạo; bay quanh|The satellite orbits the Earth.
gravity|/ˈɡrævəti/|trọng lực|Gravity is weaker on the moon.
spacecraft|/ˈspeɪskræft/|tàu vũ trụ|The spacecraft landed safely.
expedition|/ˌekspəˈdɪʃən/|cuộc thám hiểm|The expedition lasted two years.
funding|/ˈfʌndɪŋ/|kinh phí|The project lost its funding.
theory|/ˈθɪri/|lý thuyết|The theory was tested many times.
laboratory|/ˈlæbrətɔːri/|phòng thí nghiệm|Samples were sent to a laboratory.
detect|/dɪˈtekt/|phát hiện|The machine can detect tiny movements.
atmosphere|/ˈætməsfɪr/|khí quyển, bầu không khí|Mars has a thin atmosphere.
habitable|/ˈhæbɪtəbəl/|có thể ở được|Is the planet habitable?
precise|/prɪˈsaɪs/|chính xác|We need precise measurements.`,
g:{t:"Rút gọn mệnh đề để viết súc tích", h:`
<p>Bài đọc IELTS dùng rất nhiều mệnh đề rút gọn. Biết nhận ra chúng giúp đọc nhanh hơn; biết dùng chúng giúp tăng điểm ngữ pháp.</p>
<table><tr><th>Dạng</th><th>Đầy đủ</th><th>Rút gọn</th></tr>
<tr><td>Quan hệ, chủ động</td><td>scientists <u>who work</u> in Chile</td><td>scientists <b>working</b> in Chile</td></tr>
<tr><td>Quan hệ, bị động</td><td>data <u>which was collected</u> in 2020</td><td>data <b>collected</b> in 2020</td></tr>
<tr><td>Đồng vị ngữ</td><td>Pluto, <u>which is</u> a dwarf planet, ...</td><td>Pluto, <b>a dwarf planet</b>, ...</td></tr>
<tr><td>Kết quả</td><td>It exploded, <u>and this created</u> dust.</td><td>It exploded, <b>creating</b> dust.</td></tr>
<tr><td>Thời gian</td><td><u>When it is seen</u> from space, ...</td><td><b>(When) seen</b> from space, ...</td></tr></table>
<p><b>Đọc nhanh:</b> gặp danh từ + V-ing / V3, hãy tạm bỏ qua cụm đó để tìm <b>động từ chính</b>.</p>
<p><i>The images <u>sent back by the spacecraft launched in 1977</u> <b>surprised</b> everyone.</i></p>
<p class="tip">Chủ ngữ của phần rút gọn phải trùng với chủ ngữ chính.</p>`},
q:`The images ___ by the telescope are extremely clear.|taken|taking|took|are taken|Bị động, rút gọn → V3.
Scientists ___ at the station spend six months in the dark.|working|worked|work|are working|Chủ động, rút gọn → V-ing.
The rocket failed, ___ the project by two years.|delaying|delayed|delays|to be delayed|Kết quả của cả mệnh đề trước → V-ing.
___ from the moon, the Earth looks small and blue.|Seen|Seeing|Saw|To see it|Trái Đất được nhìn thấy → bị động V3.
Titan, the largest ___ of Saturn, has a thick atmosphere.|moon|moons|is a moon|which moon|Đồng vị ngữ: cụm danh từ số ít.
The samples collected during the mission ___ now being studied.|are|is|have|been|Chủ ngữ chính là "The samples" → are.`,
r:{p:`THE LONGEST ROAD TRIP

Launched in 1977, the two Voyager spacecraft were designed to last five years. Their task was to study Jupiter and Saturn, taking advantage of a rare arrangement of the outer planets that occurs roughly once every 175 years. When both survived, engineers extended the mission, and Voyager 2 went on to become the only spacecraft to have visited Uranus and Neptune.

Among the surprises they sent home were active volcanoes on Io, one of Jupiter's moons. In 1990, before its cameras were switched off, Voyager 1 turned around to take a last photograph of the Earth: a pale dot, smaller than a single pixel, in a beam of scattered sunlight.

Both craft have since crossed into interstellar space, Voyager 1 in 2012 and its twin six years later. They are powered by the heat of decaying plutonium, which weakens a little each year, and instruments are being shut down one by one to save energy. A message now takes the best part of a day to reach them.

Each carries a gold-plated record containing music, greetings in 55 languages and the sound of a mother's first words to her child. The chance that anyone will ever play it is tiny. Its designers understood this. The record, one of them suggested, was a message to ourselves as much as to the stars.`,
tf:`The Voyager spacecraft were originally expected to operate for five years.|TRUE|"designed to last five years".
Both spacecraft have visited Neptune.|FALSE|Chỉ Voyager 2 từng đến Sao Thiên Vương và Sao Hải Vương.
Voyager 2 entered interstellar space before Voyager 1.|FALSE|Voyager 1 năm 2012, "its twin six years later".
The photograph of the Earth taken in 1990 was suggested by a member of the public.|NOT GIVEN|Bài không nói ai đề xuất bức ảnh.
Some of the instruments on the spacecraft have been turned off to save power.|TRUE|"instruments are being shut down one by one to save energy".`},
ls:{p:`Today I'd like to talk about how astronauts sleep, or rather, why they often don't.
On the International Space Station, the sun rises and sets about sixteen times every twenty-four hours, so the body loses its normal signals of day and night.
There's also noise. Fans run constantly, because without them the air wouldn't move, and a sleeping astronaut could be surrounded by the carbon dioxide they had just breathed out.
As there's no up or down, astronauts sleep in bags attached to a wall. Some say it's wonderfully comfortable. Others miss the feeling of a pillow so much that they tie one to their heads.
Officially, they have eight and a half hours in bed. Studies show, however, that they sleep for only about six.
One solution, now in use, is a set of lamps that change colour during the day: bluish light in the morning, and warmer, redder light before bedtime.`,
q:`Why is it difficult for the body to know the time in space?|The sun rises many times a day|There are no clocks|The work is tiring|The windows are closed
Why must the fans run all the time?|To keep the air moving|To cool the computers|To make noise|To dry the sleeping bags
How long do astronauts actually sleep?|About six hours|About eight and a half hours|About sixteen hours|About four hours
What is special about the new lamps?|Their colour changes during the day|They are attached to pillows|They are silent|They use sunlight`}},

{ t:"Kinh tế & tiêu dùng",
v:`expenditure on|/ɪkˈspendɪtʃər ɑːn/|chi tiêu cho|Expenditure on food fell sharply.
household|/ˈhaʊshoʊld/|hộ gia đình|The average household owns two phones.
purchasing power|/ˈpɜːrtʃəsɪŋ paʊər/|sức mua|Inflation reduces purchasing power.
commodity|/kəˈmɑːdəti/|hàng hóa|Coffee is a valuable commodity.
recession|/rɪˈseʃən/|suy thoái kinh tế|Many shops closed during the recession.
subsidy|/ˈsʌbsədi/|trợ cấp|Farmers receive a government subsidy.
materialistic|/məˌtɪriəˈlɪstɪk/|thực dụng, chuộng vật chất|Society is becoming more materialistic.
disposable income|/dɪˌspoʊzəbəl ˈɪnkʌm/|thu nhập khả dụng|Young couples have less disposable income.
stimulate|/ˈstɪmjəleɪt/|kích thích|Tax cuts can stimulate the economy.
durable|/ˈdʊrəbəl/|bền|We should buy durable goods.
second-hand|/ˌsekənd ˈhænd/|đồ cũ, đã qua sử dụng|Second-hand clothes are in fashion.
boom|/buːm/|sự bùng nổ|The city enjoyed a building boom.`,
g:{t:"Diễn đạt nguyên nhân – kết quả", h:`
<table><tr><th>Loại</th><th>Cấu trúc</th><th>Ví dụ</th></tr>
<tr><td>Nguyên nhân → kết quả</td><td>lead to, result in, cause, bring about</td><td>Low wages <b>lead to</b> debt.</td></tr>
<tr><td>Kết quả ← nguyên nhân</td><td>result from, stem from, be caused by, be attributed to</td><td>Debt often <b>stems from</b> low wages.</td></tr>
<tr><td>Từ nối</td><td>As a result, Consequently, Therefore, Thus</td><td><i>Prices rose. <b>As a result</b>, ...</i></td></tr>
<tr><td>Giới từ + danh từ</td><td>because of, due to, owing to, as a result of</td><td><b>owing to</b> high prices</td></tr>
<tr><td>Phân từ</td><td>..., V-ing</td><td>Prices rose, <b>forcing</b> families to save.</td></tr></table>
<p><b>Danh từ:</b> the main cause <b>of</b> · a reason <b>for</b> · the effect <b>on</b> · the consequence <b>of</b> · a factor <b>in</b></p>
<p><b>Dạng đề Causes / Effects / Solutions:</b> mỗi đoạn một phần, có câu chủ đề rõ: <i>There are two main causes of this trend.</i></p>
<p class="tip">Cẩn thận với khẳng định tuyệt đối. Viết <i>may lead to, is likely to result in</i> khi bạn không có bằng chứng chắc chắn.</p>`},
q:`Easy credit has ___ to higher levels of debt.|led|leaded|resulted|caused|lead to (led); result thì đi với "in".
The problem ___ from a lack of financial education.|stems|leads|causes|results in|stem from = bắt nguồn từ.
The crisis resulted ___ thousands of job losses.|in|from|to|of|result in + kết quả.
Advertising has a strong effect ___ young shoppers.|on|to|in|for|effect on.
Prices doubled, ___ many families to change their habits.|forcing|forced|force|to forcing|Kết quả của cả mệnh đề → V-ing.
The rise can be attributed ___ growing demand.|to|for|by|from|be attributed to = được cho là do.`,
r:{p:`THE LIGHT BULB CONSPIRACY

In a fire station in Livermore, California, a light bulb has been burning almost continuously since 1901. Its admirers often ask a pointed question: if we could make bulbs like that more than a century ago, why do ours fail?

Part of the answer lies in Geneva. In 1924, the world's leading manufacturers formed a cartel known as Phoebus, which limited the life of an ordinary household bulb to 1,000 hours, although many at the time lasted considerably longer. Factories sent samples for testing, and companies whose bulbs burned for too long had to pay fines. The arrangement collapsed at the outbreak of the Second World War.

The case is frequently described as the first example of planned obsolescence, the deliberate design of products with a short life. The members of the cartel defended themselves by pointing out that longer-lasting bulbs were dimmer and wasted more electricity, and engineers agree that there is some truth in this. The Livermore bulb itself gives off about as much light as a child's night lamp.

Even so, documents show that the companies expected sales to rise, and the fines are difficult to explain as a service to the customer. Several governments have recently passed laws requiring manufacturers to supply spare parts for years after a product is sold. Whether shoppers will repair what they could cheaply replace remains to be seen.`,
tf:`Members of the Phoebus cartel could be fined if their bulbs lasted too long.|TRUE|"companies whose bulbs burned for too long had to pay fines".
Before 1924, no household bulb lasted longer than 1,000 hours.|FALSE|"many at the time lasted considerably longer".
The cartel came to an end because of a legal decision in the United States.|FALSE|Nó sụp đổ khi Thế chiến thứ hai bùng nổ.
The Livermore bulb is not very bright.|TRUE|Sáng tương đương đèn ngủ của trẻ em.
Modern shoppers prefer repairing products to replacing them.|NOT GIVEN|Bài nói điều này "remains to be seen", chưa có thông tin.`},
ls:{p:`Presenter: With me is Dr. Hughes, who studies why we buy things. Is it true that shopping makes us happy?
Dr Hughes: For a short time, yes. But in our research, people who had spent money on experiences, a concert, say, or a meal, were still pleased with their choice a year later. With objects, the pleasure usually faded within about three months.
Presenter: Why is that?
Dr Hughes: Partly because we get used to objects. And partly because we compare them. Your neighbour's car can spoil your own. Nobody can spoil your memories.
Presenter: So should we stop buying things?
Dr Hughes: Not at all. Buy things that lead to experiences, like a bicycle or a guitar. And there's one more finding I like: people were happiest of all when they'd spent the money on someone else.`,
q:`How long did pleasure from objects usually last?|About three months|About a year|A few days|Three years
Why do objects lose their value to us?|We compare them with other people's|They break easily|They are too cheap|We forget where they are
What does Dr. Hughes recommend buying?|Things that create experiences|Nothing at all|A better car|Expensive clothes
Which kind of spending made people happiest?|Buying for others|Buying concert tickets|Buying a house|Saving money`}},

{ t:"Động vật & đại dương",
v:`habitat|/ˈhæbɪtæt/|môi trường sống|The forest is the tiger's habitat.
endangered|/ɪnˈdeɪndʒərd/|có nguy cơ tuyệt chủng|The turtle is an endangered species.
marine life|/məˌriːn ˈlaɪf/|sinh vật biển|Plastic harms marine life.
coral reef|/ˈkɔːrəl riːf/|rạn san hô|Coral reefs are home to many fish.
overfishing|/ˌoʊvərˈfɪʃɪŋ/|đánh bắt quá mức|Overfishing has emptied these waters.
predator|/ˈpredətər/|động vật ăn thịt|Sharks are top predators.
poaching|/ˈpoʊtʃɪŋ/|săn trộm|Poaching is a serious crime.
captivity|/kæpˈtɪvəti/|sự nuôi nhốt|Some animals never breed in captivity.
ecosystem|/ˈiːkoʊsɪstəm/|hệ sinh thái|Every ecosystem is fragile.
breed|/briːd/|sinh sản; giống|These birds breed in spring.
exploitation|/ˌeksplɔɪˈteɪʃən/|sự khai thác, bóc lột|The law bans the exploitation of animals.
restore nature|/rɪˌstɔːr ˈneɪtʃər/|phục hồi thiên nhiên|Volunteers help to restore nature.`,
g:{t:"Điều kiện trong bài luận: unless, provided that, otherwise", h:`
<p>Dùng câu điều kiện để nêu <b>hậu quả</b> và <b>điều kiện của giải pháp</b>, rất hợp với đoạn thân bài và kết bài.</p>
<table><tr><th>Từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>unless</td><td>trừ khi (= if not)</td><td><i>Unless action is taken, reefs will disappear.</i></td></tr>
<tr><td>provided / providing that, as long as</td><td>miễn là</td><td><i>Zoos can help, provided that they fund research.</i></td></tr>
<tr><td>otherwise</td><td>nếu không thì</td><td><i>We must act now; otherwise, it will be too late.</i></td></tr>
<tr><td>even if</td><td>cho dù</td><td><i>Even if fishing stopped today, recovery would take decades.</i></td></tr>
<tr><td>without / but for + N</td><td>nếu không có</td><td><i>Without bees, many crops would fail.</i></td></tr>
<tr><td>were to</td><td>giả sử</td><td><i>If the ice were to melt, sea levels would rise.</i></td></tr></table>
<p class="tip">Sau <b>unless</b> không thêm "not": <i>unless we <s>don't</s> act</i> → <i>unless we act</i>.</p>`},
q:`___ governments act quickly, many species will vanish.|Unless|If|Provided that|Even if|Trừ khi hành động → Unless.
Fishing can continue ___ that limits are respected.|provided|unless|otherwise|even|provided that = miễn là.
Poaching must be stopped; ___, elephants may die out.|otherwise|unless|provided|although|otherwise = nếu không thì.
___ bees, many crops would fail.|Without|Unless|Otherwise|Even if|Without + danh từ = nếu không có.
Even if fishing ___ today, recovery would take decades.|stopped|will stop|stops to|has stopped|Vế chính "would" → quá khứ đơn.
If the reef were ___ disappear, thousands would lose their income.|to|will|being|have|If S were to V: giả định trang trọng.`,
r:{p:`THE RETURN OF THE SEA OTTER

Sea otters have the densest fur of any mammal, and it nearly cost them their existence. Hunted intensively from the 1740s, they had almost vanished from the North Pacific when an international treaty protected them in 1911. Perhaps two thousand remained.

What followed taught biologists a lesson. Otters eat sea urchins, spiny creatures that feed on kelp, the giant seaweed that forms underwater forests. Where otters had disappeared, urchins multiplied and stripped the sea floor bare. Where otters returned, the kelp grew back, and with it came fish, seals and seabirds. In the 1970s the ecologist James Estes compared islands with and without otters and demonstrated how a single predator could shape an entire ecosystem.

The recovery has not pleased everyone. An otter eats about a quarter of its body weight every day, and its taste for crabs and clams brings it into conflict with fishing communities, including some Indigenous peoples whose food supply depends on shellfish.

Recent studies have added an economic argument. Kelp forests absorb carbon, protect coasts from storms and attract visitors, and one analysis of the Canadian coast concluded that these benefits were worth several times more than the losses to shellfish fisheries. The gains and the losses, however, do not necessarily reach the same people.`,
tf:`Sea otters were hunted because of their fur.|TRUE|Bộ lông dày "nearly cost them their existence".
Kelp forests grow better in areas without sea otters.|FALSE|Không có rái cá, nhím biển ăn trụi tảo bẹ.
James Estes was the first scientist to study sea otters.|NOT GIVEN|Bài không nói ông là người đầu tiên.
Some Indigenous communities have been negatively affected by the otters' return.|TRUE|Nguồn thức ăn của họ phụ thuộc vào động vật có vỏ.
The Canadian study found that the losses to fisheries were greater than the benefits.|FALSE|Lợi ích lớn hơn thiệt hại nhiều lần.`},
ls:{p:`Manager: Thanks for offering to help at the turtle centre. Let me explain what you'll be doing.
Volunteer: I was hoping to work with the baby turtles.
Manager: You will, but not in the first week. New volunteers start with cleaning tanks and preparing food.
Volunteer: OK. What are the hours?
Manager: Six in the morning until noon. Afternoons are free, because it's too hot. Twice a week there's a night patrol on the beach, from ten to one.
Volunteer: What do I need to bring?
Manager: A torch with a red light. White light confuses the turtles, and they go the wrong way.
Volunteer: I didn't know that. And where will I be staying?
Manager: With a family in the village. It's about a ten-minute walk.`,
q:`What will the volunteer do in the first week?|Clean tanks and prepare food|Work with baby turtles|Lead tours|Repair the beach
When does the daily work finish?|At noon|At six|At one in the morning|At ten
Why is a red light necessary?|White light confuses the turtles|It is cheaper|It lasts longer|It keeps insects away
Where will the volunteer stay?|With a local family|In a tent|At the centre|In a hotel`}},

{ t:"Gia đình & các thế hệ",
v:`nuclear family|/ˌnuːkliər ˈfæməli/|gia đình hạt nhân|The nuclear family is now the norm.
extended family|/ɪkˌstendɪd ˈfæməli/|đại gia đình|She lives with her extended family.
ageing population|/ˌeɪdʒɪŋ pɑːpjəˈleɪʃən/|dân số già|Japan has an ageing population.
birth rate|/ˈbɜːrθ reɪt/|tỷ lệ sinh|The birth rate has fallen.
life expectancy|/ˈlaɪf ɪkspektənsi/|tuổi thọ trung bình|Life expectancy is rising.
generation gap|/dʒenəˈreɪʃən ɡæp/|khoảng cách thế hệ|Music shows the generation gap.
childcare|/ˈtʃaɪldker/|việc trông trẻ|Childcare is expensive in cities.
sibling|/ˈsɪblɪŋ/|anh chị em ruột|Do you have any siblings?
nursing home|/ˈnɜːrsɪŋ hoʊm/|viện dưỡng lão|His aunt lives in a nursing home.
independence|/ˌɪndɪˈpendəns/|sự độc lập|Teenagers want more independence.
obedient|/oʊˈbiːdiənt/|vâng lời|Children were expected to be obedient.
bring up children|/ˌbrɪŋ ʌp ˈtʃɪldrən/|nuôi dạy con|It is hard to bring up children alone.`,
g:{t:"Liên kết câu: this, such, the former, the latter", h:`
<p>Tiêu chí <b>Coherence and Cohesion</b> không chỉ là từ nối. Người viết tốt dùng <b>từ quy chiếu</b> để nối ý một cách kín đáo.</p>
<table><tr><th>Cách</th><th>Ví dụ</th></tr>
<tr><td>this / these + danh từ tóm tắt</td><td><i>Birth rates are falling. <b>This trend</b> worries governments.</i></td></tr>
<tr><td>such + danh từ</td><td><i>... free childcare. <b>Such policies</b> are popular.</i></td></tr>
<tr><td>the former / the latter</td><td><i>Families choose care at home or in a nursing home. <b>The former</b> is cheaper.</i></td></tr>
<tr><td>doing so / do so</td><td><i>Parents should talk to teenagers. <b>Doing so</b> builds trust.</i></td></tr>
<tr><td>one ... another; some ... others</td><td><i><b>One</b> reason is cost. <b>Another</b> is time.</i></td></tr>
<tr><td>they / their (đúng số)</td><td><i>Older people value <b>their</b> independence.</i></td></tr></table>
<p><b>Danh từ tóm tắt hữu ích:</b> trend, issue, problem, approach, policy, view, argument, change, factor.</p>
<p class="tip">Mở đầu câu nào cũng Firstly, Moreover, Furthermore khiến bài máy móc. Hãy thay một nửa bằng <b>this + danh từ</b>.</p>`},
q:`Birth rates are falling. This ___ worries many governments.|trend|trending|people|they|this + danh từ tóm tắt: trend.
Some countries pay parents to have more children. ___ policies are expensive.|Such|So|That|It|such + danh từ số nhiều, chỉ loại vừa nhắc.
Care can be given at home or in a hospital. The ___ (at home) is cheaper.|former|first of|latter|earlier one|former = cái nhắc trước.
Parents should listen to teenagers. Doing ___ builds trust.|so|it so|such|that so|doing so thay cho hành động vừa nêu.
One reason is money. ___ is a lack of time.|Another|Other|Others|The another|One ... Another ...
Older people want to keep ___ independence.|their|its|his|there|"Older people" số nhiều → their.`,
r:{p:`GRANDMOTHERS AND THE PUZZLE OF OLD AGE

In most animal species, females remain fertile until close to the end of their lives. Human women are an exception: they commonly live for decades after their last child is born. From the point of view of evolution, this looks like a puzzle. Why should a body last so long once it can no longer reproduce?

One influential answer came from anthropologists studying the Hadza, a hunter-gatherer people of Tanzania. Kristen Hawkes and her colleagues noticed that older women were among the most energetic members of the group, spending long hours digging for tubers, a task too difficult for small children. When a mother had a new baby, the growth of her older children depended largely on the work of their grandmother.

This led to the "grandmother hypothesis": by feeding their grandchildren, older women helped more of them to survive, and so passed on the genes for a long life. Historical records offer some support. A study of church registers from Finland and Canada in the eighteenth and nineteenth centuries found that women who lived longer after fifty had more grandchildren.

The idea is not universally accepted, and other explanations exist. Killer whales, interestingly, show a similar pattern. Old females lead their families to salmon, particularly in years when fish are scarce, and the death of a grandmother makes it less likely that a young whale will survive.`,
tf:`Most female animals live for many years after they stop having young.|FALSE|Phần lớn loài vẫn sinh sản đến gần cuối đời.
Hadza grandmothers did work that young children were unable to do.|TRUE|"a task too difficult for small children".
Hadza men were less active than older women.|NOT GIVEN|Bài không so sánh với đàn ông.
Every scientist now agrees with the grandmother hypothesis.|FALSE|"not universally accepted".
Older female killer whales help their families to find food.|TRUE|"Old females lead their families to salmon".`},
ls:{p:`Tutor: Your essay is about elderly care in three countries. How will you organise it?
Mei: I was going to describe each country in turn.
Tutor: The risk is that you'll have three separate reports. I'd organise it by theme instead: cost, family duties and government support.
Mei: That makes sense. I've found a lot on cost and government support, but very little on families.
Tutor: Try interviews in newspapers. And speak to Dr. Romano, who spent four years researching this in Italy.
Mei: Is she on campus this week?
Tutor: Only on Thursday. E-mail her first.
Mei: I will. And is the word limit still three thousand?
Tutor: Two and a half thousand, not including references. The deadline is the ninth of May.`,
q:`How does the tutor suggest organising the essay?|By theme|By country|By date|By cost only
Which topic does Mei need more information about?|Family duties|Cost|Government support|Hospitals
Who should Mei contact?|Dr. Romano|A newspaper|The library|An Italian family
What is the word limit?|2,500|3,000|2,000|9,000`}}
);

// Đề Writing Task 2 bổ sung (đủ cho cả năm, mỗi tuần một đề)
WRITING_PROMPTS.push(
"Some people think that children should begin school at a very early age. Others believe they should start later. Discuss both views and give your own opinion.",
"In many countries, people are moving from the countryside to large cities. What problems does this cause, and what solutions can you suggest?",
"Some people believe that the best way to reduce crime is to give longer prison sentences. To what extent do you agree or disagree?",
"More and more people buy products online instead of in shops. Do the advantages of this trend outweigh the disadvantages?",
"Some people say that zoos are cruel and should be closed. Others believe they help to protect endangered animals. Discuss both views and give your opinion.",
"Many museums charge an entrance fee, while others are free. Should museums be free for everyone? Give reasons for your answer.",
"In some countries, the number of people who are overweight is rising. What are the causes of this problem, and what measures could be taken?",
"Some people think that students should learn practical skills, such as cooking and managing money, at school. To what extent do you agree or disagree?",
"International tourism has brought enormous benefits to many places, but there is concern about its impact on local people and the environment. Do the benefits outweigh the drawbacks?",
"Some people prefer to work for a large company, while others prefer a small one. Discuss both views and give your own opinion.",
"Nowadays many people have little contact with their neighbours. Why is this happening, and what can be done about it?",
"Governments should spend money on railways rather than roads. To what extent do you agree or disagree with this statement?",
"In many places, traditional food is being replaced by international fast food. Is this a positive or a negative development?",
"Some people believe that famous athletes and entertainers earn too much money. Others think their income is fair. Discuss both views and give your opinion.",
"Many languages are disappearing around the world. Some say this makes life easier because there are fewer languages. To what extent do you agree or disagree?",
"People in many countries are living longer than ever before. What challenges does an ageing population create, and how can governments respond?",
"Some parents limit the time their children spend on computers and phones. Is this the best way to protect them? Give reasons and examples.",
"University students should pay the full cost of their education, because it benefits the individual rather than society. To what extent do you agree or disagree?",
"Some people think that it is better to live in the same place all their life. Others prefer to move often. Discuss both views and give your opinion.",
"Space exploration costs a great deal of money. Is this money well spent, or should it be used for more urgent problems on Earth?",
"In some companies, promotion depends on age and length of service. In others, it depends only on performance. Which system do you think is better?",
"Many young people today choose to have children later in life. What are the reasons, and is this a positive or a negative development?",
"Some people argue that advertising encourages us to buy things we do not need. Others say it gives us useful information. Discuss both views and give your opinion.",
"It is more important to protect the environment than to develop the economy. To what extent do you agree or disagree?",
"In many cities, there is a shortage of affordable housing. What are the causes, and what could be done to solve this problem?",
"Some people think that competitive sports teach children valuable lessons. Others believe they cause stress and disappointment. Discuss both views and give your opinion.",
"Employers should give their staff at least four weeks of holiday a year to improve their work. To what extent do you agree or disagree?",
"News reports often focus on problems rather than on positive events. What effect does this have on people, and should it change?",
"Some people believe that robots will care for the elderly in the future. Is this a positive or a negative development?",
"Public libraries are no longer necessary because information is available online. To what extent do you agree or disagree?",
"Some people think that parents have the greatest influence on children, while others say that friends are more important. Discuss both views and give your opinion.",
"Many cities have banned cars from their centres. Do the advantages of such bans outweigh the disadvantages?",
"In the modern world, people throw away more things than they did in the past. What are the causes, and what can individuals and governments do?",
"Learning a foreign language should be compulsory for all primary school children. To what extent do you agree or disagree?",
"Some people make important decisions quickly, while others think for a long time. Which approach is better? Give reasons and examples.",
"Some people believe that success comes from hard work, while others think that luck is more important. Discuss both views and give your opinion.",
"Medical care should be free for everyone, paid for by taxes. To what extent do you agree or disagree?",
"Many people now follow the lives of celebrities on social media. Is this harmless entertainment or a waste of time?",
"Governments should tax unhealthy food in order to improve public health. To what extent do you agree or disagree?",
"In some countries, students take a year off to work or travel before university. Do the advantages outweigh the disadvantages?",
"Some people think that history is one of the most important school subjects. Others believe that science and technology matter more. Discuss both views and give your opinion.",
"Water is becoming scarce in many parts of the world. What are the causes of this problem, and how can it be solved?",
"Many people believe that money is the most important factor in choosing a job. To what extent do you agree or disagree?",
"Looking back at the last fifty years, has technology made our lives simpler or more complicated? Give reasons and examples from your own experience.",
"Some people believe that everyone should learn to grow some of their own food, even in cities. To what extent do you agree or disagree?",
"Working hours are getting shorter in some countries. Would a four-day working week benefit society as a whole? Give your opinion."
);
