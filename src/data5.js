// JEnglish – bài đọc, nghe, viết cho 20 bài lộ trình chính đầu tiên (nội dung tự biên soạn)
// r  (đọc hiểu):  p = đoạn văn, q = "câu hỏi|đúng|sai|sai|sai"
// ls (nghe hiểu): p = lời thoại, mỗi dòng "Tên: câu nói" (hoặc không có tên nếu là độc thoại), q như trên
// w  (viết):      p = đề bài, n = số từ tối thiểu, h = gợi ý (mỗi dòng một ý), m = bài mẫu
const addSkills = (li, no, x) => Object.assign(DATA[li].units[no - 1], x);

// ---------- A1 ----------
addSkills(0, 1, {
r:{p:`Hello! My name is Linh. I am twenty years old and I am a student. I am from Hue, but now I live in Da Nang with my aunt.
There are four people in my family. My father is a teacher and my mother is a nurse. My brother, Nam, is fifteen. He is very funny.
My best friend is Mai. She is a student too. We are in the same class.`,
q:`Where does Linh live now?|In Da Nang|In Hue|In Hanoi|In Ho Chi Minh City
What is her father's job?|He is a teacher|He is a nurse|He is a student|He is a doctor
How old is Nam?|Fifteen|Twenty|Four|Fifty
Who is Mai?|Linh's best friend|Linh's sister|Linh's aunt|Linh's teacher`},
ls:{p:`Tom: Hi! I'm Tom. What's your name?
Anna: Hello, Tom. I'm Anna. Nice to meet you.
Tom: Nice to meet you too. Are you a student?
Anna: No, I'm not. I'm a teacher. And you?
Tom: I'm a doctor. Is that your brother over there?
Anna: No, that's my husband, Peter.`,
q:`What is Anna's job?|She is a teacher|She is a student|She is a doctor|She is a nurse
What is Tom's job?|He is a doctor|He is a teacher|He is a student|He is a driver
Who is Peter?|Anna's husband|Anna's brother|Tom's brother|Anna's father`},
w:{p:"Write about yourself and your family.", n:35, h:`Tên, tuổi, quê quán: My name is ... / I am from ...
Gia đình có mấy người: There are ... people in my family.
Nghề của bố mẹ, anh chị em: My father is a ...`,
m:"My name is Hoa. I am twenty-two years old and I am from Hanoi. There are five people in my family. My father is a driver and my mother is a teacher. I have two brothers. They are students. I love my family."}});

addSkills(0, 2, {
r:{p:`This is my room. It is small, but I like it. There is a big table near the window. My books and my new phone are on the table. The table is brown and the chair is white.
My school bag is on the chair. It is blue. In my bag, I have three pens, two books and an umbrella. My umbrella is old, but it is still good.`,
q:`Where is the table?|Near the window|Near the door|Near the bed|On the chair
What colour is the bag?|Blue|Brown|White|Green
How many pens are in the bag?|Three|Two|One|Four
Which thing is old?|The umbrella|The phone|The bag|The table`},
ls:{p:`Woman: Excuse me. Is this your bag?
Man: Is it black?
Woman: No, it's red. It's a small red bag.
Man: No, that isn't my bag. My bag is big and black.
Woman: Oh, I see it. It's under the chair.
Man: Yes, that's my bag! Thank you very much.`,
q:`What colour is the man's bag?|Black|Red|Blue|Green
Where is the man's bag?|Under the chair|On the chair|On the table|Near the door
What is the small bag like?|It is red|It is black|It is new|It is heavy`},
w:{p:"Describe your room or your desk. What things are there? What colour are they?", n:35, h:`Mở đầu: This is my room / my desk.
Kể đồ vật kèm màu sắc: My chair is white.
Nói vị trí: on, under, near`,
m:"This is my desk. It is brown and it is near the window. There is a black lamp on the desk. I have six books and two blue pens. My phone is on the desk too. My chair is old, but I like it."}});

addSkills(0, 3, {
r:{p:`Minh is a cook. He works in a small restaurant. He wakes up at five o'clock every morning and drinks a cup of coffee. Then he goes to the market and buys fish and vegetables.
He starts work at nine. He doesn't have lunch at twelve because the restaurant is very busy. He usually eats at two.
In the evening, he reads a book or watches football on TV. He goes to bed at ten. On Mondays, Minh doesn't work. He sleeps a lot!`,
q:`What does Minh do after he drinks coffee?|He goes to the market|He starts work|He reads a book|He watches TV
What time does he start work?|At nine|At five|At twelve|At two
Why doesn't he have lunch at twelve?|The restaurant is very busy|He is not hungry|He sleeps then|He is at the market
Which day is his free day?|Monday|Sunday|Friday|Saturday`},
ls:{p:`Interviewer: What time do you get up, Susan?
Susan: I get up at six thirty. I always go for a run in the morning.
Interviewer: Do you eat breakfast at home?
Susan: No, I don't. I have breakfast at the office.
Interviewer: And what do you do in the evening?
Susan: I cook dinner and then I study Spanish. I never watch TV.`,
q:`What does Susan always do in the morning?|She goes for a run|She studies Spanish|She cooks|She watches TV
Where does she have breakfast?|At the office|At home|At a restaurant|At school
What does she never do?|Watch TV|Cook dinner|Study|Go for a run`},
w:{p:"Write about your day. What do you do in the morning, in the afternoon and in the evening?", n:40, h:`Dùng thì hiện tại đơn: I wake up at ...
Từ chỉ thứ tự: First, then, after that
Trạng từ tần suất: always, usually, never`,
m:"I usually wake up at six o'clock. First, I drink some water and eat breakfast. Then I go to work by motorbike. I work from eight to five. In the evening, I cook dinner with my sister. After that, I study English. I always go to bed at eleven."}});

addSkills(0, 4, {
r:{p:`There is a small market near my house. It opens at five in the morning. There are many fruit sellers, and the fruit is fresh and cheap. A kilo of apples is two dollars.
My mother goes there every day. She buys rice, eggs and vegetables. She doesn't buy fish there because it is expensive. She buys fish at the supermarket.
There isn't any coffee at the market, but there is a nice coffee shop next to it.`,
q:`When does the market open?|At five in the morning|At six in the morning|At five in the afternoon|At noon
What is the fruit like?|Fresh and cheap|Old and cheap|Fresh and expensive|Small and old
Why doesn't the mother buy fish at the market?|It is expensive there|It is not fresh|She doesn't like fish|There isn't any
What is next to the market?|A coffee shop|A supermarket|A school|A bakery`},
ls:{p:`Seller: Good morning. Can I help you?
Customer: Yes. Do you have any eggs?
Seller: Yes, we do. How many would you like?
Customer: Ten, please. And some bread.
Seller: I'm sorry, there isn't any bread today.
Customer: OK, just the eggs. How much is that?
Seller: That's three dollars, please.`,
q:`How many eggs does the customer buy?|Ten|Three|Two|Twelve
What does the shop not have today?|Bread|Eggs|Rice|Milk
How much does the customer pay?|Three dollars|Ten dollars|Thirty dollars|Two dollars`},
w:{p:"What do you eat and drink every day? What food do you buy at the market?", n:40, h:`Bữa sáng, trưa, tối: For breakfast, I have ...
Dùng some / any: I buy some ... / I don't buy any ...
Món yêu thích: My favourite food is ...`,
m:"For breakfast, I have noodles and a cup of coffee. For lunch, I eat rice, chicken and some vegetables. I don't eat any fish. In the evening, I have soup and fruit. On Sundays, I go to the market. I buy some eggs and some apples. My favourite food is pho."}});

// ---------- A2 ----------
addSkills(1, 1, {
r:{p:`Last July, my family and I went to Phu Quoc for five days. We took a plane from Hanoi and stayed at a small hotel near the beach. The hotel wasn't expensive, but the rooms were clean and the staff were friendly.
On the first day, it rained all afternoon, so we stayed in and played cards. After that, the weather was perfect. We swam every morning and ate fresh seafood every night. On the last day, I bought some souvenirs for my friends.
On the way home, the airline lost my suitcase! Luckily, they found it two days later.`,
q:`How did the family travel to Phu Quoc?|By plane|By train|By boat only|By car
What did they do on the first afternoon?|They played cards|They went swimming|They bought souvenirs|They ate seafood on the beach
What was the hotel like?|Cheap and clean|Expensive and clean|Cheap and dirty|Big and noisy
What problem did they have on the way home?|A suitcase was lost|The plane was late|They missed the flight|It rained`},
ls:{p:`Kate: How was your holiday, Ben?
Ben: It was great, thanks. I went to Italy with my sister.
Kate: Lucky you! How long did you stay?
Ben: Ten days. We visited Rome first, and then we spent a week in Florence.
Kate: Did you go to the beach?
Ben: No, we didn't have time. But the food was amazing. I ate pizza every day!`,
q:`Who did Ben travel with?|His sister|His wife|A friend|His parents
How long was the trip?|Ten days|A week|Two weeks|Seven days
Why didn't they go to the beach?|They didn't have time|It was raining|It was too far|They don't like beaches`},
w:{p:"Write about your last holiday. Where did you go? What did you do? Did you like it?", n:55, h:`Dùng quá khứ đơn: went, stayed, visited, ate, bought
Thời tiết, chỗ ở, món ăn
Cảm nhận: It was ... because ...`,
m:"Last summer, I went to Nha Trang with three friends. We travelled by train and stayed in a small hotel near the sea. The weather was sunny every day. In the mornings, we swam and played volleyball. In the evenings, we ate seafood at the night market. I bought a hat for my mother. It was a wonderful trip because we laughed a lot."}});

addSkills(1, 2, {
r:{p:`I grew up in a small village, but I moved to Ho Chi Minh City two years ago. The two places are very different.
The city is much bigger and more modern than my village. There are more jobs, better hospitals and hundreds of restaurants. However, it is also noisier and more crowded. The traffic is the worst thing. It takes me an hour to travel eight kilometres.
My village is quieter and the air is cleaner. Life is cheaper there too. I like the city, but I think my village is the most beautiful place in the world.`,
q:`When did the writer move to the city?|Two years ago|Eight years ago|Last year|An hour ago
What does the writer think is the worst thing about the city?|The traffic|The noise|The prices|The hospitals
Which sentence is true about the village?|The air is cleaner|There are more jobs|It is more modern|It is more crowded
How long does it take the writer to travel eight kilometres?|One hour|Eight hours|Two hours|Half an hour`},
ls:{p:`Tourist: Excuse me, is there a museum near here?
Local: Yes, there are two. The History Museum is nearer, but the Art Museum is more interesting.
Tourist: How far is the Art Museum?
Local: It's about two kilometres. You can take the number ten bus.
Tourist: Can I walk there?
Local: Yes, but it's hot today. The bus is easier.
Tourist: OK, I'll take the bus. Thank you.`,
q:`Which museum is nearer?|The History Museum|The Art Museum|They are the same distance|The Science Museum
How far is the Art Museum?|About two kilometres|About ten kilometres|About one kilometre|About twenty kilometres
How will the tourist get there?|By bus|On foot|By taxi|By bike`},
w:{p:"Compare two places you know, for example a city and a village. Which one do you prefer?", n:60, h:`So sánh hơn: bigger, noisier, more modern than
So sánh nhất: the most beautiful, the best
Kết: I prefer ... because ...`,
m:"I know Hanoi and Hoi An very well. Hanoi is bigger and busier than Hoi An. It has more shops and better universities, but the traffic is terrible. Hoi An is smaller and quieter. The air is cleaner and the old streets are beautiful at night. For work, Hanoi is better. For a holiday, I prefer Hoi An because it is the most peaceful town I know."}});

addSkills(1, 3, {
r:{p:`HOW TO SLEEP BETTER
Do you often feel tired in the morning? Here is some advice from Doctor Lee.
You should go to bed at the same time every night, even at weekends. You shouldn't drink coffee after three in the afternoon. You should also put your phone in another room, because its light keeps your brain awake.
Exercise helps too, but you shouldn't do it just before bed. If you can't sleep, don't stay in bed. Get up and read a book for twenty minutes.
If you have this problem for more than a month, you must see a doctor.`,
q:`When should you stop drinking coffee?|After three in the afternoon|After breakfast|After twenty minutes|After dinner
Why should you put your phone in another room?|Its light keeps you awake|It is too noisy|It is dangerous|You can lose it
What should you do if you can't sleep?|Get up and read|Stay in bed|Do some exercise|Drink some coffee
When must you see a doctor?|If the problem lasts more than a month|If you wake up early once|If you drink coffee|If you can't read at night`},
ls:{p:`Doctor: Good morning. What's the matter?
Patient: I have a terrible headache and a cough.
Doctor: How long have you felt like this?
Patient: For three days.
Doctor: Do you have a fever?
Patient: No, I don't think so.
Doctor: OK. You should drink a lot of water and rest at home. Take this medicine twice a day, after meals.
Patient: Do I have to stay home from work?
Doctor: Yes, for two days.`,
q:`What are the patient's problems?|A headache and a cough|A fever and a cough|A headache and a fever|A stomach ache
How often should the patient take the medicine?|Twice a day|Three times a day|Once a day|Every two days
How long should the patient stay home?|Two days|Three days|One week|One day`},
w:{p:"Your friend feels tired and sick all the time. Write a message and give some advice.", n:55, h:`Mở đầu: Hi ..., I'm sorry to hear that ...
Lời khuyên: You should ... / You shouldn't ...
Bắt buộc: You must see a doctor if ...`,
m:"Hi Nam, I'm sorry to hear that you feel sick. I think you work too much. You should go to bed before eleven and you shouldn't drink so much coffee. You should also eat more vegetables and walk for thirty minutes every day. If you still feel tired next week, you must see a doctor. Take care and call me soon!"}});

addSkills(1, 4, {
r:{p:`Hi Emma,
Guess what? I'm going to have a party next Saturday! It's my birthday, and I'm going to be twenty-five. The party is going to start at seven at my house. About fifteen people are coming.
My brother is going to cook, and my cousin Duy will play the guitar. You don't need to bring any food, but can you bring some music?
On Sunday morning, a few of us are going to drive to the beach. The weather will probably be hot. Do you want to come with us? Please tell me before Thursday.
Love, Trang`,
q:`Why is Trang having a party?|It is her birthday|She has a new house|She is leaving|It is New Year
Who is going to cook?|Her brother|Her cousin|Emma|Trang
What does Trang want Emma to bring?|Some music|Some food|A guitar|A present
When does Emma need to answer?|Before Thursday|On Saturday|On Sunday morning|Next week`},
ls:{p:`Leo: What are you going to do this weekend, Mia?
Mia: On Saturday I'm going to visit my grandparents. How about you?
Leo: I'm going to paint my bedroom, but I don't have any paint yet.
Mia: There's a big shop near my house. I'll go with you on Friday evening if you like.
Leo: Really? That's great! I'll buy you dinner.
Mia: It's a deal!`,
q:`What is Mia going to do on Saturday?|Visit her grandparents|Paint a bedroom|Go shopping|Cook dinner
When will they go to the shop?|On Friday evening|On Saturday morning|On Sunday|On Friday morning
What does Leo offer to do?|Buy Mia dinner|Paint Mia's room|Visit Mia's grandparents|Drive Mia home`},
w:{p:"Invite a friend to do something with you next weekend. Tell your friend your plans.", n:55, h:`Lời mời: Would you like to ...? / Do you want to ...?
Kế hoạch: I'm going to ...
Giờ và nơi gặp: Let's meet at ...`,
m:"Hi Phong, are you free next Sunday? Some friends and I are going to visit Ba Vi. We are going to leave at seven in the morning and come back before dinner. We are going to walk in the forest and have a picnic. I think the weather will be nice. Would you like to come? Let's meet at my house at a quarter to seven."}});

// ---------- B1 ----------
addSkills(2, 1, {
r:{p:`FROM WAITER TO MANAGER
Eight years ago, Quang Tran was carrying plates in a hotel restaurant. Today, at thirty, he manages the whole hotel.
"I've done almost every job in this building," he says. "I've washed dishes, cleaned rooms and worked at the front desk." Quang has never been to university, but he has taken several evening courses in business and English. He believes that experience matters more than certificates in his field.
His career hasn't always been easy. In his third year, he applied for a promotion and didn't get it. "I was disappointed, but I asked my boss for feedback. She told me my English wasn't good enough, so I studied every night for a year."
Quang's advice to young workers is simple: "Say yes to difficult jobs. You learn nothing from easy ones."`,
q:`What was Quang's first job at the hotel?|He was a waiter|He was a cleaner|He was a receptionist|He was a cook
Why didn't he get the promotion at first?|His English was not good enough|He was too young|He had no experience|He was often late
What does Quang think is most important in his field?|Experience|A university degree|Money|Luck
What does he advise young workers to do?|Accept difficult tasks|Change jobs often|Go to university first|Look for easy jobs`},
ls:{p:`Interviewer: Thanks for coming, Laura. Have you ever worked in sales before?
Laura: Yes, I have. I worked for a clothing company for three years.
Interviewer: Why did you leave?
Laura: The company moved to another city, and I didn't want to move.
Interviewer: I see. And what are you proud of in your last job?
Laura: Last year, I trained four new members of staff, and our team had its best results ever.
Interviewer: That's impressive. When could you start?
Laura: At the beginning of next month.`,
q:`How long did Laura work for the clothing company?|Three years|Four years|One year|One month
Why did she leave her job?|The company moved away|She had a low salary|She didn't like her team|She wanted to study
What is she proud of?|Training new staff|Moving to a new city|Designing clothes|Starting a company
When can she start the new job?|At the start of next month|Tomorrow|Next week|In four months`},
w:{p:"Write about a job you have done or would like to do. What skills does it need? Why is it right for you?", n:90, h:`Giới thiệu công việc và lý do thích
Kỹ năng cần có: You need to be good at ...
Kinh nghiệm của bạn (hiện tại hoàn thành): I have worked / I have learned ...`,
m:"I would like to become a tour guide. I have always enjoyed meeting people from other countries, and I know a lot about the history of my city. A good tour guide needs to speak clearly, solve problems quickly and stay calm when plans change. I have already worked as a volunteer at a museum for six months. During that time, I learned how to explain difficult ideas in simple English. The salary is not very high at first, but the job is never boring. I think it suits me because I love telling stories and I hate sitting in an office all day."}});

addSkills(2, 2, {
r:{p:`THE STORY OF THE STICKY NOTE
Some of the most useful inventions were made by accident. In 1968, a scientist called Spencer Silver was trying to create a very strong glue. Instead, he produced a weak one that could be removed easily. Nobody knew what to do with it.
A few years later, his colleague Art Fry had a problem. He sang in a church choir, and the paper bookmarks kept falling out of his song book. He remembered Silver's glue and put some on the back of a small piece of paper. It stayed in place, and it didn't damage the page.
The product was first sold across the United States in 1980. Today, sticky notes are used in offices and schools all over the world, even though most of us carry a phone that can store our notes.`,
q:`What was Spencer Silver trying to make?|A very strong glue|A weak glue|A new kind of paper|A bookmark
What was Art Fry's problem?|His bookmarks fell out|His book was damaged|He forgot the songs|He lost his phone
Why was the weak glue useful?|It held the paper without damaging the page|It was cheaper than strong glue|It dried quickly|It could be used on wood
What is the main idea of the text?|A useful product came from a mistake|Phones are better than paper|Scientists always work alone|Strong glue is dangerous`},
ls:{p:`Assistant: Good afternoon, Tech Help. How can I help you?
Customer: Hi. My laptop was repaired here last week, but now the screen goes black after a few minutes.
Assistant: I'm sorry about that. Has it been dropped or damaged since then?
Customer: No, it hasn't left my desk.
Assistant: It may be the battery. Was the battery replaced last week?
Customer: No, only the keyboard was changed.
Assistant: All right. Please bring it in tomorrow. The repair is still covered, so you won't be charged.`,
q:`What is wrong with the laptop?|The screen goes black|The keyboard doesn't work|It makes a noise|It won't connect to the internet
What was changed last week?|The keyboard|The battery|The screen|The whole laptop
How much will the customer pay for the new repair?|Nothing|Half price|The full price|The price of a battery`},
w:{p:"Which piece of technology is most important in your life? Describe it and explain how it is used.", n:90, h:`Giới thiệu thiết bị và lý do quan trọng
Dùng bị động: It is made of ... / It was given to me by ...
Mặt trái (nếu có): However, ...`,
m:"The most important piece of technology in my life is my old laptop. It was given to me by my uncle when I started university, and it has been repaired twice. It is used for almost everything: my reports are written on it, my photos are stored on it, and my English lessons are done on it every evening. It isn't fast, and the battery has to be charged every two hours. However, I don't want a new one yet, because it still works well. If it broke tomorrow, I would lose a lot of time, so all my files are saved online every week."}});

addSkills(2, 3, {
r:{p:`A TOWN WITHOUT PLASTIC BAGS
Three years ago, the seaside town of Marlow Bay had a serious problem. Every weekend, volunteers collected more than two hundred plastic bags from the beach. Fish and birds were eating the plastic, and tourists were complaining.
A group of students suggested a simple idea: if every shop stopped giving away free bags, people would bring their own. At first, shop owners were worried. "I thought that if I didn't offer bags, customers would go somewhere else," says baker Rosa Diaz.
That didn't happen. The shops began to sell strong cotton bags at a low price, and most people reused them. Last month, volunteers found only nine plastic bags on the beach. Now the students have a new plan. If they raise enough money, they will put free water stations along the beach so that visitors don't need to buy bottled water.`,
q:`Who had the idea about the bags?|A group of students|The shop owners|The tourists|The mayor
Why was Rosa worried?|She thought she would lose customers|Cotton bags were too expensive|She didn't like the students|The beach was too dirty
What happened after the change?|There was far less plastic on the beach|Many shops closed|Tourists stopped coming|People bought more plastic bags
What is the students' new plan?|To provide free water stations|To sell bottled water|To open a new shop|To collect more bags`},
ls:{p:`Presenter: Today we're talking about saving energy at home. David, what's the easiest thing people can do?
David: Turn off the air conditioner when you leave a room. If everyone did that, we would save a huge amount of electricity.
Presenter: What about old machines, like fridges?
David: If your fridge is more than fifteen years old, it probably uses twice as much power as a new one.
Presenter: But new fridges are expensive.
David: That's true. If you can't buy a new one, just check that the door closes properly. It costs nothing.`,
q:`What is the easiest way to save energy, according to David?|Turn off the air conditioner when you leave|Buy a new fridge|Use fewer lights|Close the windows
What does he say about old fridges?|They use about twice as much power|They are safer|They are cheaper to repair|They keep food colder
What can people do if they can't buy a new fridge?|Check that the door closes properly|Turn it off at night|Put less food in it|Sell the old one`},
w:{p:"What environmental problem worries you most? What would you do to solve it?", n:90, h:`Nêu vấn đề và ví dụ nơi bạn sống
Điều kiện loại 1: If we ..., we will ...
Điều kiện loại 2: If I were the mayor, I would ...`,
m:"The environmental problem that worries me most is plastic waste. In my street, people throw away hundreds of plastic cups and bags every day, and many of them end up in the river. When it rains, the drains are blocked and the road floods. If we carried our own bottles and bags, there would be much less rubbish. If I were the mayor, I would make shops charge for every plastic bag, and I would put recycling bins on every corner. I would also ask schools to teach children how to separate waste. If we don't change our habits soon, the river will become a rubbish dump."}});

addSkills(2, 4, {
r:{p:`THE WRONG BUS
It was raining heavily and I was running to the bus station when I saw the number 12 bus leaving. I jumped on, found a seat at the back and fell asleep.
When I woke up, it was dark and the bus was driving along a narrow road between rice fields. I realised, with a cold feeling in my stomach, that I was on the wrong bus. I was looking at the map on my phone when the battery died.
The driver noticed my face. "Last stop," he said kindly. "Where are you trying to go?" When I told him, he laughed. He was driving back to the city in an hour. While we were waiting, his wife brought me a bowl of hot soup and told me stories about the village.
I got home at midnight, tired but happy. I still visit that family every Tet.`,
q:`Why didn't the writer notice the mistake sooner?|The writer was asleep|It was too dark to see|The driver said nothing|The phone was broken
How did the writer feel after waking up?|Scared|Proud|Bored|Angry
How did the writer get home?|On the same driver's bus|By taxi|On foot|By train
What does the last sentence tell us?|The writer and the family became friends|The writer moved to the village|The writer never takes buses now|The family lives in the city`},
ls:{p:`Nina: You look upset. What happened?
Jack: Something really embarrassing. I was giving a talk at work this morning when my phone started ringing.
Nina: That's not so bad. It happens to everyone.
Jack: Wait. It was my mother, and my phone was connected to the speakers. Everyone heard her say, "Did you remember your lunch, darling?"
Nina: Oh no! What did your boss do?
Jack: She laughed, and then everybody laughed. After that, I wasn't nervous any more. The talk went really well, in fact.`,
q:`What was Jack doing when the phone rang?|Giving a talk|Having lunch|Talking to his boss|Driving to work
Why did everyone hear the call?|The phone was connected to the speakers|His mother was shouting|The room was small|He answered it loudly
How did Jack feel after everybody laughed?|Less nervous|Angry|More nervous|Bored`},
w:{p:"Tell the story of a surprising or embarrassing day. What was happening? What happened next?", n:100, h:`Bối cảnh (quá khứ tiếp diễn): It was raining / I was walking ...
Sự việc xen vào (quá khứ đơn): when suddenly ...
Cảm xúc và kết thúc: In the end, ...`,
m:"Last year, I was waiting for a job interview in a large office. I was feeling very nervous, so I started talking to the man who was sitting next to me. I told him that the company looked boring and that I only wanted the job because it was close to my house. He smiled and wished me good luck. Ten minutes later, a secretary called my name. When I opened the door, the same man was sitting behind the desk! My face turned red. Luckily, he laughed and said that he liked honest people. I was so surprised when he offered me the job. I have never complained to strangers since then."}});

// ---------- B2 ----------
addSkills(3, 1, {
r:{p:`SHOULD HOMEWORK DISAPPEAR?
Few topics divide parents and teachers as sharply as homework. Those who defend it argue that regular practice builds discipline and helps students remember what they have learned. Those who oppose it point to exhausted children who have no time to play, read or simply rest.
Research offers a more complicated picture. For teenagers, a moderate amount of homework is associated with better results, although the benefit seems to disappear once students spend more than about two hours a night on it. For younger children, whose attention span is shorter, the academic gains appear to be very small.
Quality may matter more than quantity. Tasks that simply repeat what was done in class are often completed without much thought. By contrast, projects which ask students to interview a relative or test an idea at home tend to be remembered.
Some schools, where teachers had long complained about marking, have replaced daily exercises with one longer weekly task. Early reports suggest that students complain less, and that teachers do too.`,
q:`What does research suggest about teenagers and homework?|A moderate amount is linked to better results|More is always better|It has no effect at all|It harms their results
Why might homework help younger children less?|They cannot concentrate for long|They have too many projects|Their parents do it for them|Their teachers do not mark it
What kind of homework does the writer seem to prefer?|Tasks that make students explore ideas|Exercises that repeat class work|Daily tests|Tasks finished quickly
What have some schools done?|Introduced one longer task each week|Stopped all homework|Hired more teachers|Made the school day longer`},
ls:{p:`Presenter: Dr. Evans, you believe that students should take a gap year before university. Why?
Dr Evans: Because many eighteen-year-olds choose a course that they know very little about. A year which includes some work gives them time to think.
Presenter: But isn't there a risk that they'll never go back to studying?
Dr Evans: That's what parents fear, but most students who plan their year do return, and they are often more motivated.
Presenter: What about the cost?
Dr Evans: That's the real problem. Travelling is expensive. I'd tell students whose families can't support them to find a paid job close to home. It's just as valuable.`,
q:`Why does Dr Evans support a gap year?|It gives students time to think about their choices|It is cheaper than university|It helps them forget exams|It is required by employers
What do parents worry about?|Their children will not return to study|Their children will be lonely|Their children will work too hard|Their children will choose the wrong country
What does she recommend for students with less money?|Finding a paid job near home|Travelling cheaply abroad|Starting university at once|Borrowing from a bank`},
w:{p:"Do you think homework is useful for students? Give reasons and examples from your own experience.", n:130, h:`Mở bài: nêu ý kiến rõ ràng
Hai lý do, mỗi lý do một ví dụ; dùng mệnh đề quan hệ (which, who, whose)
Nhượng bộ ý kiến trái chiều rồi kết luận`,
m:"In my opinion, homework is useful, but only when it is carefully designed. The main benefit is that it teaches students to organise their own time, which is a skill they will need at university and at work. When I was in high school, I had a literature teacher whose assignments were always interesting. She once asked us to interview our grandparents about their childhood, and I still remember the stories that I heard.\n\nOn the other hand, homework that only repeats what was done in class is often a waste of time. I had friends who stayed up until midnight copying exercises, and they were too tired to concentrate the next day. This is something that schools should take more seriously.\n\nTo sum up, I believe that students should have homework, but teachers should give fewer tasks and make them more meaningful."}});

addSkills(3, 2, {
r:{p:`HOW A FALSE STORY TRAVELS
In a well-known study published in 2018, researchers examined thousands of news stories that had been shared on a social network over more than ten years. They found that false stories spread faster and reached more people than true ones. The authors concluded that this was mainly caused by human users rather than by automated accounts.
Why are we so easily misled? One explanation is novelty. False stories are often more surprising than real events, and people enjoy being the first to share something new. Another is emotion: a headline that makes us angry is more likely to be passed on before it has been checked.
Media experts recommend a simple habit. Before sharing, readers should ask who published the story, whether other reliable sources have reported it, and how it makes them feel. If a headline seems designed to make you furious, one journalist told us, that is precisely the moment to slow down.`,
q:`What did the 2018 study find?|False stories spread faster than true ones|True stories reached more people|Automated accounts wrote most news|People had stopped sharing news
According to the authors, who was mainly responsible?|Ordinary human users|Automated accounts|Journalists|The social network's staff
Why does novelty matter?|People like to share surprising things first|New stories are always true|Old stories are difficult to find|New websites are more reliable
What should readers do when a headline makes them furious?|Slow down and check it|Share it quickly|Write to the newspaper|Stop reading the news`},
ls:{p:`Host: Our guest is Maya Cole, who has been a reporter for twenty years. Maya, how has the job changed?
Maya: When I started, my editor told me that I had to have two sources for every story. Now people ask whether I can publish within five minutes.
Host: Does that lead to mistakes?
Maya: Of course. Last year a website reported that an actor had died. He called them himself to say that he was having breakfast.
Host: So what would you say to young journalists?
Maya: I'd tell them that being second and right is better than being first and wrong.`,
q:`What did Maya's first editor insist on?|Two sources for each story|Publishing within five minutes|Writing two stories a day|Interviewing actors
What mistake did the website make?|It reported a death that had not happened|It published an old photo|It gave the wrong name|It copied Maya's story
What is Maya's message to young journalists?|Accuracy is more important than speed|Speed is everything|Avoid websites|Work for two newspapers`},
w:{p:"Some people get their news only from social media. Is this a good idea? Give your opinion.", n:130, h:`Nêu lợi ích (nhanh, miễn phí) và rủi ro (tin giả, thiên lệch)
Dùng câu tường thuật: A friend told me that ...
Đề xuất cách đọc tin an toàn`,
m:"More and more people, especially those under thirty, follow the news only on social media. I understand why: it is fast, free and always in our pocket. However, I do not think it is a good idea to depend on it completely.\n\nThe main problem is reliability. Last year, a friend told me that our city was going to close all its schools because of a storm. She said that she had seen it on three different pages. When I checked the official website, I found that only two schools were affected. Social media also shows us stories that we already agree with, so we may never hear another point of view.\n\nFor these reasons, I believe that social media should be a starting point, not the only source. Reading one or two serious newspapers takes ten minutes a day, and it helps us judge what we see online."}});

addSkills(3, 3, {
r:{p:`THE PRICE OF "BUY NOW, PAY LATER"
When Hannah bought a pair of shoes online, she was offered the chance to pay in four small instalments. There was no interest, and approval took ten seconds. Six months later, she had eleven separate plans and could not remember how much she owed. "If I had seen the total on one page, I would never have agreed to it," she says.
Services like this have grown rapidly in recent years. Supporters claim that they are cheaper than credit cards for people who pay on time. Critics reply that they make spending feel painless, which encourages customers to buy things they cannot afford. Missing a payment can lead to fees, and in some countries it may affect a person's ability to get a loan.
Financial advisers suggest a simple test: if you could not pay the full price today, you should probably wait. Hannah agrees. She has now cleared her debts and keeps a list on her fridge of everything she wants. "Most of it," she admits, "I don't even want a week later."`,
q:`What was Hannah's main problem?|She lost track of how much she owed|She paid very high interest|She was refused a credit card|She bought the wrong shoes
What do supporters say about these services?|They can cost less than credit cards|They help people save money|They are free from all fees|They improve customers' income
What do critics believe?|They encourage people to overspend|They are too slow|They are difficult to use|They only help rich customers
What does Hannah do now?|She waits before buying things|She uses a credit card|She avoids all shops|She borrows from friends`},
ls:{p:`Adviser: So, Mark, tell me what happened.
Mark: I invested all my savings in my cousin's restaurant. If I'd asked someone for advice, I wouldn't have done it.
Adviser: Did the restaurant close?
Mark: Yes, after eight months. The food was good, but the rent was too high. I wish I'd kept at least half of the money in the bank.
Adviser: It's a common mistake. The rule I give my clients is never to put more than ten percent of their savings into one business.
Mark: I'll remember that. So what should I do now?
Adviser: Start small. Build up enough savings to cover three months of expenses before you invest again.`,
q:`Why did the restaurant fail?|The rent was too high|The food was bad|The cook left|There were no customers at all
What does Mark regret?|Not keeping some of his money|Not working in the kitchen|Asking for advice|Opening a bank account
What should Mark do first now?|Save enough for three months of expenses|Invest ten percent at once|Open another restaurant|Borrow from his cousin`},
w:{p:"Describe a time when you spent money badly (or well). What would have happened if you had acted differently?", n:130, h:`Kể ngắn gọn sự việc
Điều kiện loại 3: If I had ..., I would have ...
Câu ước: I wish I had / hadn't ... và bài học rút ra`,
m:"Two years ago, I spent almost two months' salary on a new phone. All my colleagues had the latest model, and I felt that mine looked old. The seller told me that I could pay in twelve months, so I signed the contract without thinking.\n\nThree weeks later, my motorbike broke down. I had no savings left, so I had to borrow money from my sister. If I had kept my old phone, I would have been able to pay for the repair myself. I wish I had waited for a few days before I decided, because I would probably have changed my mind.\n\nThe experience taught me two things. First, I should never buy something just because other people have it. Second, I need some money for emergencies. Since then, I have saved ten percent of my income every month, and I feel much more relaxed."}});

addSkills(3, 4, {
r:{p:`LIVING ALONE, TOGETHER
In many large cities, more people are choosing to live by themselves. Some enjoy having complete control over their space; others simply cannot find a partner or flatmate they get on with. Whatever the reason, living alone does not necessarily mean feeling lonely.
Co-housing projects are an attempt to offer the best of both worlds. Residents have their own small flats but share a kitchen, a garden and sometimes a workshop. They agree to cook for the group once or twice a month and to help with repairs. In return, they avoid eating alone every night, and older residents have someone nearby in an emergency.
It does not suit everybody. Meetings can be long, and people who dislike making compromises tend to leave. Yet waiting lists for well-managed projects are growing. "I expected to miss my privacy," says Elena, 67, who moved in three years ago. "In fact, I miss having nothing to complain about."`,
q:`What does the writer say about living alone?|It is not the same as being lonely|It is always a sad choice|It is cheaper than sharing|It is less common in cities
What must co-housing residents do?|Cook for the group sometimes|Eat together every night|Share a bedroom|Pay for all repairs
Who tends to leave these projects?|People who do not like compromising|Older people|People with jobs|People who enjoy cooking
What does Elena's last comment suggest?|She is joking, and she is happy there|She wants to move out|She has lost all her privacy|She complains every day`},
ls:{p:`Sara: I've decided to give up my car.
Omar: Really? Don't you mind waiting for buses?
Sara: Actually, I enjoy walking to work now. It only takes twenty-five minutes, and I've stopped paying for the gym.
Omar: What about shopping?
Sara: I get heavy things delivered. And I've joined a car-sharing club, so I can afford to rent one at weekends.
Omar: I keep promising to exercise more, but I never manage to do it.
Sara: Why don't you try leaving your car at home one day a week?`,
q:`How does Sara get to work now?|She walks|She takes the bus|She cycles|She shares a car
What has she stopped paying for?|The gym|Deliveries|The bus|A car-sharing club
What does she suggest to Omar?|Not using his car one day a week|Selling his car|Joining a gym|Moving closer to work`},
w:{p:"How is life for young people today different from life for your parents' generation? Is it better or worse?", n:130, h:`So sánh 2–3 mặt: công việc, gia đình, thời gian rảnh
Dùng V-ing / to V: tend to, avoid + V-ing, can afford to
Kết luận: tốt hơn hay tệ hơn, vì sao`,
m:"Life for young people in Vietnam has changed enormously since my parents were my age. They grew up without the internet, and most of their friends lived in the same village. They expected to marry early and to keep one job for life.\n\nMy generation has far more freedom. We can choose what to study, and many of us enjoy travelling abroad or working online. On the other hand, we face different kinds of pressure. Housing is so expensive that few of my friends can afford to buy a flat, and we spend too much time comparing ourselves with others on social media. My parents had less money, but they did not mind living simply, and they always managed to find time for their neighbours.\n\nOverall, I think our lives are better because we have more choices. However, we should avoid losing the close relationships that made our parents' lives so rich."}});

// ---------- C1 ----------
addSkills(4, 1, {
r:{p:`THE BACKFIRE THAT WASN'T
For years, students of persuasion were taught a discouraging lesson: when people are shown evidence that contradicts their beliefs, they cling to those beliefs even more firmly. This so-called backfire effect was cited in countless articles, and it seemed to justify a certain pessimism about public debate. Why bother arguing if facts only make matters worse?
Subsequent research, however, has painted a rather different picture. When larger studies attempted to reproduce the effect, they generally failed to find it. Most participants, regardless of their political loyalties, adjusted their factual beliefs at least slightly in the direction of the evidence. The change was frequently modest and it sometimes faded; nevertheless, it was real.
What corrections rarely do is alter people's broader attitudes. A voter may accept that a politician has quoted a false figure and still support that politician, whereas a critic will treat the same error as decisive. Facts, in other words, inform our judgements without entirely determining them.
The practical implication is an encouraging one. Presenting evidence calmly is unlikely to do harm, and it may do some good. Expecting it to win every argument, on the other hand, is a recipe for frustration.`,
q:`What was the "backfire effect" supposed to show?|Contrary evidence strengthens existing beliefs|Evidence always changes minds|People enjoy political debate|Facts are quickly forgotten
What did later, larger studies find?|People usually moved slightly towards the evidence|The effect was even stronger|Only experts changed their beliefs|People refused to take part
According to the text, what do corrections rarely change?|General attitudes|Factual beliefs|Quoted figures|Short-term memory
What is the writer's overall conclusion?|Evidence is worth presenting, but its power is limited|Argument is pointless|Politicians should avoid figures|Calm people always win arguments`},
ls:{p:`Moderator: Tonight's motion is that voting should be compulsory. Priya, you're in favour.
Priya: Yes. When only half the population votes, governments pay attention to that half. Compulsory voting would force parties to address everyone, including the young and the poor.
Moderator: Daniel, you disagree.
Daniel: I do. A right that you're punished for not using is no longer a right. Besides, a vote cast by someone who has no interest in the outcome hardly improves democracy.
Priya: I accept that some people would vote carelessly. Even so, they could always leave the paper blank.
Daniel: Then what have we gained? I'd rather see automatic registration and voting at weekends, so that people participate because they want to.`,
q:`What is Priya's main argument?|Parties would have to consider all groups|Fines would raise money|Young people vote carelessly|Voting would become faster
What does Priya concede?|Some people would not vote thoughtfully|Punishment is unfair|Blank votes are useless|Daniel's solution is better
What does Daniel propose instead?|Making voting easier and voluntary|Higher fines|Limiting who can vote|Teaching politics at school`},
w:{p:"\"It is more important to be kind than to be right.\" To what extent do you agree?", n:160, h:`Định nghĩa phạm vi: khi nào "đúng" thật sự quan trọng
Dùng từ nối đối lập / kết quả: nevertheless, whereas, consequently
Phản biện một ý trái chiều trước khi kết luận`,
m:"At first glance, the statement seems difficult to oppose. Most of our daily disagreements concern trivial matters, and insisting on winning them can undermine friendships that took years to build. In such cases, kindness is plainly the wiser choice.\n\nNevertheless, the claim becomes questionable when the stakes are high. An engineer who notices a crack in a bridge, or a nurse who suspects a wrong dose, has a duty to speak up, however uncomfortable it may be. Remaining silent in order to spare a colleague's feelings would not be kind at all, since others would pay the price.\n\nIt could be argued, furthermore, that the two values are rarely in genuine conflict. The way in which we correct people matters as much as the correction itself: a private word is usually more effective than public criticism. Those who are both honest and considerate tend to be listened to; those who are merely right are often ignored.\n\nI therefore agree with the statement only in part. In minor matters, kindness should come first. Where safety or justice is involved, we must be right, and be as kind as possible about it."}});

addSkills(4, 2, {
r:{p:`LEARNING FROM SLIME
Rarely has such a simple organism attracted so much attention from engineers. Slime mould has no brain and no nervous system, yet it is remarkably good at finding food. As it grows, it sends out a web of thin tubes, thickening those that lead to nourishment and abandoning those that do not.
In a celebrated experiment, Japanese researchers placed oat flakes on a damp surface in a pattern representing the cities around Tokyo. Within about a day, the mould had linked the flakes in a network that closely resembled the region's actual railway system. Not only was the result efficient, but it was also resilient: if one connection was cut, the others could compensate.
No one is suggesting that transport should be planned by a yellow blob. What interests scientists is the underlying rule. Because the organism reinforces useful paths and lets others die, it arrives at sound solutions without any central plan. Models based on this behaviour have since been proposed for designing communication networks and, on a very different scale, for mapping the threads of gas that connect galaxies.
Seldom does nature hand us a finished design. More often, as here, it offers a principle, and leaves the engineering to us.`,
q:`What is surprising about slime mould?|It solves problems without a brain|It grows only in Tokyo|It can survive without food|It builds with metal
What did the oat flakes represent?|Cities around Tokyo|Railway workers|Galaxies|Food shops
Why is the network described as resilient?|It still works if one link is cut|It grows very fast|It never changes|It is cheap to build
What do scientists find most useful?|The rule behind the behaviour|The organism's colour|The exact map it draws|The oat flakes`},
ls:{p:`Interviewer: Professor Lindqvist, your team published a negative result this spring. That's unusual, isn't it?
Lindqvist: Sadly, yes. We had a promising hypothesis about a new battery material, and after three years we showed that it doesn't work.
Interviewer: Were you tempted not to publish?
Lindqvist: Under no circumstances would I have hidden it. If we stay silent, another laboratory will waste the same three years.
Interviewer: How did your colleagues react?
Lindqvist: Two groups wrote to thank us, because they'd been about to start the same experiment. Not until then did my students realise that failure can be useful.`,
q:`What did the team discover?|Their material does not work|A powerful new battery|An error in another study|A cheaper method
Why did the professor publish the result?|To save other researchers' time|To win a prize|To please the students|To end the project early
What did two other groups do?|They thanked the team|They repeated the experiment|They complained|They hired the students`},
w:{p:"Should governments spend money on scientific research that has no immediate practical use? Discuss.", n:160, h:`Ví dụ nghiên cứu cơ bản sau này mới có ứng dụng
Dùng ít nhất một câu đảo ngữ: Not only ... / Rarely ...
Cân nhắc ý phản đối về ngân sách, rồi kết luận`,
m:"When hospitals are crowded and roads need repair, funding research with no obvious application can look like a luxury. I would argue, however, that it is one of the soundest investments a government can make.\n\nHistory offers plenty of support for this view. Rarely can scientists predict where a discovery will lead. The mathematics of prime numbers was once considered beautifully useless; today it protects every online payment we make. Not only does basic research produce unexpected technology, but it also trains people whose skills are later needed in industry and medicine.\n\nCritics are right to point out that public money is limited, and that some projects will come to nothing. That is an argument for careful selection, not for abandoning the effort. Private companies, which must satisfy their shareholders, are unlikely to pay for work whose benefits may appear in fifty years. If the state does not support it, nobody will.\n\nA reasonable compromise would be to devote a small but stable share of the science budget to pure curiosity. Only by accepting some failures can a society hope for genuine breakthroughs."}});

addSkills(4, 3, {
r:{p:`WHY WE SPEAK IN PICTURES
Imagine telling a newcomer to English that the exam was a piece of cake, that your car cost an arm and a leg, and that you will look into the matter once you have got over your cold. Taken literally, it must have sounded alarming.
Idioms often outlive the world that produced them. Few of us have ever seen a ship's crew struggling with ropes, yet we go on "learning the ropes" in every new office. Nor can we always trust the stories attached to them. Popular explanations of where phrases come from are frequently invented long after the event, and scholars who go through old documents often find no trace of the supposed origin.
Why, then, do we bother with them? Partly because they are economical: "break the ice" compresses a whole social situation into three words. Partly, too, because they signal belonging. Using an idiom well shows that you share a culture; using one slightly wrongly can be charming, or merely confusing.
For learners, the safest advice is to understand many and to use few. An idiom you have come across once might have gone out of fashion decades ago, and nothing dates a speaker faster.`,
q:`What does the writer say about the origins of idioms?|Many popular stories about them are unreliable|They are always recorded in documents|They all come from the sea|They are unimportant to scholars
Why does the writer mention "break the ice"?|To show that idioms say a lot in few words|To explain its origin|To warn learners about it|To show it is out of date
What advice is given to learners?|Recognise many idioms but use them carefully|Avoid learning idioms|Use as many as possible|Translate them word for word
What does "learning the ropes" mean here?|Learning how to do a new job|Working on a ship|Repeating old stories|Tying things together`},
ls:{p:`Grace: You look under the weather. Are you all right?
Henry: I didn't sleep. I was trying to figure out what happened to the Morton contract. It should have arrived on Monday.
Grace: It can't have been lost in the post, because they send everything by e-mail now.
Henry: Then it might have gone to the wrong address. I'd better look into it.
Grace: Don't put it off. You could have asked Olga yesterday; she knows everybody there.
Henry: You're right. I must have been too tired to think of it. I'll bring it up with her at lunch.`,
q:`How is Henry feeling?|Slightly unwell|Excited|Angry with Grace|Confident
Why does Grace think the contract was not lost in the post?|It would have been sent by e-mail|She saw it on Monday|Olga has a copy|Henry signed it already
What will Henry do at lunch?|Talk to Olga about it|Go home and sleep|Write to the post office|Meet the Morton team`},
w:{p:"Write a short story that begins: \"I should have checked the address before I got into the taxi.\"", n:160, h:`Dùng modal + have + V3: must have, can't have, might have
Chèn 2–3 thành ngữ hoặc cụm động từ một cách tự nhiên
Có một bất ngờ ở cuối`,
m:"I should have checked the address before I got into the taxi. I was already late for my cousin's wedding, and I read the street name aloud from an old message. Forty minutes later, the driver dropped me off outside a brightly lit hall, wished me luck and drove away.\n\nI went in, sat down and helped myself to some soup. Everyone was charming. To break the ice, I told the man beside me an embarrassing story about the groom, who had once fallen into a pond. He looked puzzled. \"You must have mixed him up with someone else,\" he said. \"My son has never been near a pond.\"\n\nIt took me a moment to figure out the truth. This couldn't have been my cousin's wedding; my cousin has red hair, and the groom was completely bald.\n\nI stood up to apologise, but the bride's mother would not hear of it. She might have been offended; instead she laughed until she cried, brought me cake and called me another taxi. I missed my cousin's wedding. I have, however, been invited to dinner by complete strangers every year since."}});

addSkills(4, 4, {
r:{p:`THE ART OF WALKING AWAY
Ask inexperienced negotiators what matters most and they will usually mention confidence, charm or a talent for argument. Ask experienced ones and they are more likely to talk about alternatives. What will you do if there is no deal? The person with a good answer to that question seldom needs to raise their voice.
Specialists call this the best alternative to a negotiated agreement. Suppose a small supplier depends on a single supermarket chain for most of its revenue. However skilful its managers may be, they are bargaining from weakness, and both sides know it. Had they spent the previous year finding two other customers, the same conversation would feel quite different today.
Preparation of this kind also protects us from a subtler danger: agreeing to a bad deal simply because so much time has been invested in reaching one. Negotiators who have written down their limit in advance find it easier to stop.
None of this implies that toughness is a virtue in itself. The most durable agreements are those in which each side gains something it values more than what it gives up. But a compromise freely chosen is worth more than one accepted out of fear, and only those who can walk away are truly free to stay.`,
q:`What do experienced negotiators focus on?|What they can do if there is no agreement|Speaking with charm|Raising their voices|Finishing quickly
Why is the small supplier in a weak position?|It relies on one customer|Its managers lack skill|Its products are poor|It has too many clients
What danger does writing down a limit help to avoid?|Accepting a poor deal after investing much time|Forgetting the other side's name|Losing confidence|Paying a specialist
What makes agreements last, according to the writer?|Both sides gain something they value|One side is tougher|They are signed quickly|They avoid compromise`},
ls:{p:`Ms Tan: We'd like to renew the contract, but your price has gone up by twelve percent.
Mr Reed: Our costs have risen sharply. Were we to keep last year's price, we'd be losing money.
Ms Tan: I understand that, but I can't take twelve percent to my board. Would you consider six if we signed for three years instead of one?
Mr Reed: Three years would certainly help us plan. I could agree to seven.
Ms Tan: Seven, with free delivery?
Mr Reed: Should you place your orders monthly rather than weekly, I think we can include delivery.
Ms Tan: Then I believe we have a deal, subject to board approval.`,
q:`Why has the price increased?|The supplier's costs have risen|The product has improved|Delivery is now included|The board asked for it
What price increase do they finally agree on?|Seven percent|Twelve percent|Six percent|Three percent
What must Ms Tan do in return for free delivery?|Order monthly|Pay weekly|Sign for one year|Collect the goods`},
w:{p:"Write a formal e-mail to a business partner. You want better terms, but you also want to keep a good relationship.", n:150, h:`Mở đầu lịch sự, nhắc lại quan hệ hợp tác
Đề nghị cụ thể kèm lý do; dùng đảo ngữ điều kiện: Should you ... / Were we to ...
Kết: đề xuất họp, lời chào trang trọng`,
m:"Dear Mr Okafor,\n\nI am writing with regard to our supply agreement, which is due for renewal on 1 March. Over the past two years, your team has been consistently reliable, and we would very much like to continue working with you.\n\nHowever, our order volume has grown by almost forty percent since the original contract was signed, while our unit price has remained unchanged. We believe that the terms should now reflect this. We would therefore like to propose a discount of eight percent on monthly orders above 5,000 units, together with payment within forty-five days rather than thirty.\n\nWere we to agree on these points, we would be prepared to commit to a further two years, which I hope would help you to plan your production. Should you find any part of this proposal difficult, I would be glad to discuss alternatives.\n\nWould you be available for a call in the week of 10 February? I look forward to hearing from you.\n\nYours sincerely,\nNguyen Thu Ha\nPurchasing Manager"}});
