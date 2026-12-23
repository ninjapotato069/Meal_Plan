// ---------- Common foods eaten off the plan: tea, street food, restaurant plates, sweets, packets, drinks.
// name|one portion|kcal|protein g|carbs g|fat g|fruit-veg servings|other words people search. Typical values per portion, rounded; estimates only.
const FOODS_RAW=`
Chai with milk and sugar|1 cup|90|2.5|13|3||tea cutting
Chai without sugar|1 cup|45|2.5|4|2||tea
Filter coffee with sugar|1 cup|95|3|13|3.5||kaapi
Black coffee|1 cup|5|0|1|0||americano
Cappuccino or latte|1 cup|130|7|12|6||coffee
Cold coffee|1 glass|220|6|32|8||shake
Green tea|1 cup|2|0|0|0||
Haldi milk|1 glass|140|7|13|7||turmeric doodh
Nimbu pani, sweet|1 glass|70|0|18|0||lemonade shikanji
Sweet lassi|1 glass|210|7|32|6||
Chaas|1 glass|45|3|4|2||buttermilk
Coconut water|1 glass|45|1.5|9|0.5||nariyal
Fresh fruit juice|1 glass|115|1|27|0.5|1|orange mosambi
Packaged juice|200 ml pack|105|0.5|26|0||real tropicana
Sugarcane juice|1 glass|150|0|38|0||ganna
Cola or soft drink|300 ml|130|0|33|0||coke pepsi thums up sprite
Diet cola|300 ml|1|0|0|0||coke zero
Beer|330 ml|145|1.5|11|0||kingfisher pint
Wine|1 glass|125|0|4|0||
Whisky, rum or vodka|30 ml peg|70|0|0|0||gin
Samosa|1 piece|260|4|30|14||
Vada pav|1 piece|290|7|40|11||wada
Batata vada|1 piece|150|3|17|8||
Kachori|1 piece|230|4|24|13||
Pakora or bhajiya|5 pieces|290|7|27|17||kanda bhaji pakoda
Medu vada|1 piece|135|4.5|13|7||wada
Dabeli|1 piece|250|6|38|8||
Pani puri|6 pieces|180|4|30|5||golgappa puchka
Sev puri|1 plate|300|7|40|13||
Dahi puri|1 plate|320|8|42|13||chaat
Bhel puri|1 plate|270|7|42|8||
Aloo tikki chaat|1 plate|350|9|48|14||
Papdi chaat|1 plate|330|8|42|14||
Ragda pattice|1 plate|340|11|52|10||
Momos, steamed veg|6 pieces|220|6|38|4||dumpling
Momos, steamed chicken|6 pieces|260|15|34|7||dumpling
Momos, fried|6 pieces|350|9|40|17||
Paneer kathi roll|1 roll|420|16|44|20|0.5|frankie
Chicken kathi roll|1 roll|430|24|42|18|0.5|frankie
Egg roll|1 roll|350|13|38|16||frankie
Chicken shawarma|1 roll|450|25|42|20|0.5|
Masala dosa|1 piece|370|7|52|15||
Plain idli|2 pieces|120|4|25|0.5||
Upma|1 plate|250|6|38|8||
Instant noodles|1 pack|300|6.5|43|11||maggi yippee
Bread and butter|2 slices|210|5|27|9||toast
Bread and jam|2 slices|190|5|38|2||toast
Cornflakes with milk|1 bowl|220|8|40|4||cereal
Muesli with milk|1 bowl|270|10|42|7||granola cereal
Grilled veg sandwich|1 sandwich|280|9|36|11|0.5|
Cheese sandwich|1 sandwich|340|13|33|17||toastie
Chicken sandwich|1 sandwich|350|21|34|14||sub
Veg burger|1 burger|360|10|46|15||aloo tikki
Chicken burger|1 burger|420|20|42|19||
French fries|1 medium|340|4|44|16||chips
Cheese pizza|1 slice|215|9|26|8.5||margherita
Chicken pizza|1 slice|240|12|26|10||
Pasta in white sauce|1 plate|480|14|55|22|0.5|
Pasta in red sauce|1 plate|390|11|60|11|0.5|
Veg fried rice|1 plate|380|8|60|11|0.5|
Chicken fried rice|1 plate|450|18|58|15|0.5|
Hakka noodles|1 plate|420|10|62|14|0.5|chow mein
Veg Manchurian|1 bowl|260|6|28|14|0.5|
Chilli paneer|1 bowl|380|18|18|26|0.5|
Chilli chicken|1 bowl|330|26|14|18|0.5|
Veg biryani|1 plate|430|10|66|14|1|
Chicken biryani|1 plate|560|28|65|21||
Mutton biryani|1 plate|620|28|64|28||
Butter naan|1 piece|310|8|45|11||
Garlic naan|1 piece|320|8|46|11||
Tandoori roti|1 piece|120|4|23|1||
Rumali roti|1 piece|150|4|28|2||
Phulka or chapati|1 piece|100|3.5|21|0.5||roti
Cooked rice|1 bowl|200|4|44|0.5||chawal
Dal makhani, restaurant|1 bowl|330|11|28|20||
Paneer butter masala, restaurant|1 bowl|400|15|16|31||
Butter chicken, restaurant|1 bowl|430|28|14|30||
Tandoori chicken, restaurant|2 pieces|280|34|4|14||
Fish fry|1 piece|220|20|8|12||
Veg thali, restaurant|1 thali|850|25|115|32|2|
Non-veg thali, restaurant|1 thali|980|45|110|40|1.5|
Gulab jamun|1 piece|150|2|23|5.5||mithai sweet
Rasgulla|1 piece|110|2.5|24|0.5||mithai sweet
Jalebi|2 pieces|220|2|38|7||mithai sweet
Kaju katli|1 piece|75|1.5|8.5|4||mithai barfi sweet
Besan ladoo|1 piece|180|3|18|10.5||mithai laddu sweet
Motichoor ladoo|1 piece|180|2.5|24|8.5||mithai laddu sweet
Gajar halwa|1 small bowl|240|4|29|12||mithai carrot sweet
Shrikhand|1 small bowl|240|6|38|7||mithai sweet
Puran poli|1 piece|290|7|48|8||
Kheer|1 bowl|220|6|34|7||payasam sweet
Rasmalai|1 piece|150|5|18|6||mithai sweet
Ice cream|1 scoop|135|2.5|16|7||
Kulfi|1 stick|150|4|17|8||
Falooda|1 glass|340|7|56|10||
Milk chocolate|4 squares|135|2|15|7.5||dairy milk
Dark chocolate|2 squares|115|1.5|9|8.5||
Cake or pastry|1 slice|300|4|38|15||
Cookies|2 pieces|150|2|20|7||biscuit
Marie biscuits|3 pieces|75|1|13|2||
Cream biscuits|3 pieces|160|2|23|7||oreo bourbon
Rusk|2 pieces|100|2|17|2.5||toast
Khari|2 pieces|140|2|13|9||puff
Veg puff|1 piece|260|4|25|16||patties
Potato chips|1 small pack|160|2|15|10||lays wafers
Namkeen or farsan|1 handful|165|4|14|10.5||mixture sev bhujia
Chivda|1 small bowl|150|3|16|8.5||
Chakli|2 pieces|150|2.5|17|8.5||murukku
Khakhra|1 piece|50|1.5|7|1.5||
Popcorn|1 small tub|155|3|17|8.5||
Roasted peanuts|1 handful|175|8|5|15||shengdana moongphali
Roasted chana|1 handful|110|6|17|2||
Mixed nuts|1 handful|185|5.5|6|16||almond cashew badam kaju
Dates|2 pieces|65|0.5|17|0||khajur
Boiled egg|1 egg|75|6.5|0.5|5||anda
Omelette|2 eggs|210|13|2|17||anda
Curd|1 bowl|95|5.5|7|5||dahi yogurt
Greek yogurt cup|1 cup|80|8|7|2.5||dahi
Whey protein|1 scoop|120|24|3|1.5||shake
Protein bar|1 bar|220|20|22|7||
Peanut butter|1 tbsp|95|4|3|8||
Ghee|1 tsp|40|0|0|4.5||
Butter|1 tsp|35|0|0|4||
Sugar|1 tsp|16|0|4|0||
Honey|1 tsp|21|0|6|0||
Papad|1 piece|40|2.5|6.5|0.5||
Banana|1 medium|90|1|23|0.5|1|kela
Apple|1 medium|80|0.5|21|0.5|1.5|seb
Mixed fruit|1 bowl|90|1|22|0.5|2|
Salad|1 bowl|40|2|8|0.5|1.5|kachumber
Vegetable soup|1 bowl|90|3|14|2.5|1|
`;
let FOODS=[];
function buildFoods(){FOODS=FOODS_RAW.trim().split('\n').map((l,i)=>{const a=l.split('|');return{id:'f-'+slug(a[0]),name:a[0],unit:a[1],k:+a[2]||0,p:+a[3]||0,c:+a[4]||0,f:+a[5]||0,v:+a[6]||0,alt:(a[7]||'').toLowerCase()}});
 Object.values(S.foods||{}).forEach(x=>FOODS.push(Object.assign({unit:'1 portion',v:0,alt:'',mine:1},x)))}
