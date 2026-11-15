// ---------- Master data (v1). Nutrition per 100 g raw, approximate (IFCT-style values). Prices are rough metro estimates, editable in-app.
const CATS=['Grains & Flours','Dals & Pulses','Dairy & Soy','Eggs','Meat','Seafood','Vegetables','Leafy Greens','Fruits','Nuts & Seeds','Oils & Fats','Spices & Condiments','Vrat Items','Other'];
// id|name|cat|kcal|protein|carb|fat|Rs per kg|flags|zones|season months|piece grams
// flags: m meat, f fish, h shellfish, e egg, d dairy, g gluten, n tree nuts, p peanut, s soy, j not-Jain, x premium
const ING_RAW=`
atta|Whole wheat atta|0|340|12|71|1.7|45|g
mgatta|Multigrain atta|0|345|13|68|2.5|70|g
maida|Maida|0|348|10|74|1|45|g
rice|Rice (white)|0|356|7|78|0.5|60
brice|Brown rice|0|354|7.5|75|2.4|110
poha|Poha / puffed rice|0|350|6.5|77|1.2|60
suji|Suji (rava)|0|348|11|73|1|50|g
oats|Oats|0|380|13|67|7|180|g
dalia|Dalia (broken wheat)|0|342|12|72|1.5|60|g
besan|Besan / sattu|0|360|22|58|5.5|100
quinoa|Quinoa|0|368|14|64|6|350|x
bread|Multigrain bread|0|250|10|45|3.5|180|g|||28
wrap|Whole wheat wrap|0|300|9|50|7|300|g|||45
ragi|Ragi flour|0|328|7.3|72|1.3|60||S,W
jowar|Jowar flour|0|349|10|73|1.9|60||W,S,C
bajra|Bajra flour|0|361|11.6|67|5|50||N,W,C
idlibatter|Idli / dosa batter|0|150|4.5|30|0.8|70
moong|Moong dal (yellow)|1|348|24|60|1.2|130
moongw|Green moong (whole / sprouts)|1|334|24|57|1.2|130
toor|Toor / arhar dal|1|343|22|63|1.5|160
masoor|Masoor dal|1|343|25|60|1|110
chanadal|Chana dal|1|360|21|60|5|100
urad|Urad dal|1|341|25|59|1.4|140
rajma|Rajma|1|333|23|60|1.3|150
chole|Kabuli chana (chole)|1|360|19|61|6|140
kalachana|Kala chana|1|360|19|61|5|100
lobia|Lobia (black-eyed peas)|1|336|24|60|1|120
soya|Soya chunks|1|345|52|33|0.5|160|s
milk|Milk (toned)|2|60|3.2|4.7|3|58|d
curd|Curd (dahi)|2|60|3.5|4.5|3|80|d
paneer|Paneer|2|265|18|3|20|440|d
gyog|Hung curd / Greek yogurt|2|95|8|4|5|300|d
cheese|Cheese (low fat)|2|310|20|2|25|550|d
feta|Feta cheese|2|265|14|4|21|1400|dx
butter|Butter|2|720|0.5|0|81|560|d
ghee|Ghee|2|900|0|0|100|650|d
tofu|Tofu|2|76|8|2|4.5|300|s
egg|Eggs|3|143|12.5|0.7|9.5|150|e|||50
chickenb|Chicken breast (boneless)|4|120|23|0|2.5|320|m
chickenc|Chicken curry cut|4|190|18|0|13|240|m
mutton|Mutton|4|195|19|0|13|800|m
fish|Fish (local catch)|5|110|20|0|3|500|f
prawn|Prawns|5|90|19|0.5|1|600|h
salmon|Salmon|5|208|20|0|13|1800|fx
onion|Onion|6|40|1.2|9|0.1|35|j
tomato|Tomato|6|20|0.9|3.9|0.2|40
potato|Potato|6|77|2|17|0.1|30|j
ginger|Ginger & garlic|6|100|3|20|0.5|200|j
lemon|Lemon|6|29|1.1|9|0.3|120||||40
cucumber|Cucumber|6|15|0.7|3.6|0.1|40
carrot|Carrot|6|41|0.9|9.6|0.2|50|j
beans|French beans|6|31|1.8|7|0.2|80
capsicum|Capsicum|6|26|1|6|0.3|80
cauliflower|Cauliflower|6|25|1.9|5|0.3|50
cabbage|Cabbage|6|25|1.3|5.8|0.1|35
lauki|Lauki (bottle gourd)|6|15|0.6|3.4|0.1|40
bhindi|Bhindi (okra)|6|33|1.9|7|0.2|60
brinjal|Brinjal|6|25|1|6|0.2|50
tinda|Tinda|6|21|1.4|3.4|0.2|60||N,W,C|4,5,6,7,8,9
turai|Turai (ridge gourd)|6|20|1.2|4.4|0.2|50
karela|Karela|6|17|1|3.7|0.2|60
pumpkin|Pumpkin (kaddu)|6|26|1|6.5|0.1|35
peas|Green peas|6|81|5.4|14|0.4|100
mushroom|Mushroom|6|22|3.1|3.3|0.3|240
broccoli|Broccoli|6|34|2.8|7|0.4|180
zucchini|Zucchini|6|17|1.2|3.1|0.3|160|x
beetroot|Beetroot|6|43|1.6|10|0.2|50|j
sweetpotato|Sweet potato (shakarkandi)|6|86|1.6|20|0.1|60|j||10,11,12,1,2,3
corn|Sweet corn|6|86|3.2|19|1.2|90
lettuce|Lettuce / salad leaves|6|15|1.4|2.9|0.2|250|x
gawar|Gawar (cluster beans)|6|40|3.2|8|0.4|70||W,N,C
drumstick|Drumstick|6|37|2.1|8.5|0.2|80||S,W,E
rawbanana|Raw banana|6|89|1.2|23|0.3|50||S,E,W
avocado|Avocado|6|160|2|8.5|14.7|500|x
coconut|Fresh coconut (grated)|6|354|3.3|15|33|120
spinach|Spinach (palak)|7|23|2.9|3.6|0.4|50
methi|Methi leaves|7|49|4.4|6|0.9|60|||10,11,12,1,2,3
sarson|Sarson (mustard greens)|7|27|2.9|4.7|0.4|50||N|11,12,1,2
greens|Coriander & mint|7|30|3|4|0.5|150
papaya|Papaya|8|43|0.5|11|0.3|50
apple|Apple|8|52|0.3|14|0.2|180||||150
banana|Banana|8|89|1.1|23|0.3|60||||100
orange|Orange|8|47|0.9|12|0.1|90|||11,12,1,2,3|130
mosambi|Mosambi|8|43|0.8|9|0.3|70|||7,8,9,10,11,12|150
pomegranate|Pomegranate|8|83|1.7|19|1.2|180
guava|Guava|8|68|2.6|14|1|80|||8,9,10,11,12,1,2,3|120
grapes|Grapes|8|69|0.7|18|0.2|100|||1,2,3,4,5
kiwi|Kiwi|8|61|1.1|15|0.5|400|x|||70
watermelon|Watermelon|8|30|0.6|8|0.2|30|||3,4,5,6,7
mango|Mango|8|60|0.8|15|0.4|120|||4,5,6,7
pineapple|Pineapple|8|50|0.5|13|0.1|70
strawberry|Strawberries|8|32|0.7|7.7|0.3|300||W,N|12,1,2,3
peanut|Peanuts|9|567|26|16|49|160|p
almond|Almonds|9|579|21|22|50|900|n
walnut|Walnuts|9|654|15|14|65|1200|n
cashew|Cashews|9|553|18|30|44|900|n
chia|Chia seeds|9|486|17|42|31|600
flax|Flax seeds|9|534|18|29|42|300
seeds|Mixed seeds (pumpkin, sunflower)|9|560|25|20|45|600
oil|Cooking oil|10|884|0|0|100|160
olive|Olive oil|10|884|0|0|100|900|x
spice|Basic spices & salt|11|300|10|50|10|500
sugar|Sugar / jaggery|11|387|0|100|0|50
makhana|Makhana|12|347|9.7|77|0.1|1100
kuttu|Kuttu atta (buckwheat)|12|343|13|72|3.4|200
sabudana|Sabudana|12|351|0.2|87|0.2|90
samak|Samak rice (barnyard millet)|12|342|6|65|2.2|160
rajgira|Rajgira atta (amaranth)|12|371|14|65|7|220
cocowater|Coconut water|13|19|0.7|3.7|0.2|200||||250
protein|Plant protein powder|13|380|75|8|6|2500||||30
`;
// name|slots (B,L,D,S,K)|role|tags|cuisine zones|ingredient:grams per serving
// role: C complete meal, P protein main, A dal, V sabzi, R roti/rice (per piece or bowl), I side, O soup, N snack, K shake
const DISH_RAW=`
Vegetable Poha with Peanuts|B|C|light|W,C|poha:60,onion:30,peas:20,peanut:12,oil:6,spice:2,lemon:10
Rava Upma|B|C||S,W|suji:60,onion:25,carrot:20,beans:15,oil:7,spice:2
Masala Oats with Vegetables|B|C|light||oats:50,onion:20,tomato:30,carrot:20,peas:20,oil:5,spice:2
Masala Oats + 2 Boiled Eggs|B|C|egg||oats:45,onion:20,tomato:30,carrot:20,oil:5,spice:2,egg:100
Idli Sambar|B|C|light|S|idlibatter:180,toor:25,drumstick:20,tomato:25,onion:15,spice:3,oil:4
Dosa Sambar|B|C||S|idlibatter:160,toor:25,tomato:25,onion:15,oil:8,spice:3
Onion Uttapam with Chutney|B|C||S|idlibatter:170,onion:30,tomato:20,coconut:15,oil:7,spice:2
Moong Dal Cheela with Green Chutney|B,D|C|light,dal|N,W,C|moong:60,onion:15,greens:10,oil:6,spice:2
Besan Veggie Cheela + Curd|B|C|light||besan:50,onion:20,tomato:20,capsicum:15,oil:6,curd:80,spice:2
Vegetable Dalia|B,D|C|light|N,C|dalia:50,carrot:20,peas:20,beans:15,onion:15,oil:5,spice:2
2 Boiled Eggs + Multigrain Toast|B|C|egg,light||egg:100,bread:56
Vegetable Omelette + Toast|B|C|egg||egg:100,onion:15,tomato:15,capsicum:15,oil:5,bread:56,spice:1
Egg Bhurji + Toast|B|C|egg||egg:100,onion:25,tomato:25,oil:6,bread:28,spice:2
Paneer Bhurji + Curd|B|C|paneer||paneer:100,onion:25,tomato:30,capsicum:20,oil:6,curd:80,spice:2
Paneer Egg Bhurji|B|C|paneer,egg||paneer:80,egg:100,spinach:30,tomato:30,oil:6,spice:2
Greek Yogurt + Chia + Flax + Fruit|B|C|light||gyog:150,chia:10,flax:8,apple:80
Protein Overnight Oats|B|C|||oats:40,milk:120,protein:15,chia:8,almond:8,banana:50
Steamed Moong Sprouts with Lemon|B,S|C|light,dal||moongw:50,onion:15,tomato:20,cucumber:30,lemon:10,spice:1
Aloo Paratha + Curd|B|C|comfort|N|atta:80,potato:100,ghee:10,curd:80,spice:2
Paneer Paratha + Curd|B|C|comfort,paneer|N|atta:80,paneer:60,ghee:10,curd:80,spice:2
Methi Thepla + Curd|B|C||W|atta:60,methi:25,besan:10,oil:8,curd:80,spice:2
Thalipeeth + Curd|B|C||W|jowar:30,besan:20,atta:20,onion:20,oil:8,curd:80,spice:2
Misal Pav|B,L|C|comfort|W|moongw:50,onion:25,tomato:25,oil:12,bread:60,spice:4
Ragi Dosa with Chutney|B|C|light|S|ragi:50,suji:10,onion:15,coconut:15,oil:6,spice:2
Pesarattu|B|C|light,dal|S|moongw:60,onion:15,ginger:3,oil:6,spice:2
Vegetable Sandwich (Multigrain)|B|C|light||bread:56,cucumber:30,tomato:30,capsicum:15,gyog:20,spice:1
Vegetable Egg Sandwich|B|C|egg||bread:56,egg:100,cucumber:25,tomato:25,spice:1
Oats Vegetable Uttapam|B|C|light||oats:40,suji:15,curd:40,onion:15,tomato:20,capsicum:15,oil:5,spice:2
Spicy Paneer Oats Upma|B|C|paneer||oats:40,paneer:80,onion:20,tomato:25,peas:15,oil:5,spice:2
Avocado Egg Toast|B|C|egg||bread:56,avocado:60,egg:100,lemon:5,spice:1
Luchi + Aloo Dum|B|C|comfort|E|maida:70,potato:120,oil:18,tomato:25,spice:3
Chole Bhature|B,L|C|comfort|N|chole:60,maida:80,onion:30,tomato:40,oil:20,spice:4
Puri Bhaji|B|C|comfort|W,N|atta:70,potato:120,oil:18,onion:20,spice:3
Vrat Fruit & Nut Bowl|B,L,D|C|vrat,light||banana:100,apple:100,almond:15,peanut:15
Tofu Veggie Scramble|B|C|light||tofu:150,onion:20,tomato:30,capsicum:20,oil:6,spice:2
Besan Cheela with Green Chutney|B|C|light||besan:60,onion:20,tomato:20,greens:8,oil:6,spice:2
Sabudana Khichdi + Curd|B,L,D|C|vrat|W,C,N|sabudana:60,peanut:20,potato:50,ghee:6,curd:80,spice:1
Kuttu Cheela + Curd|B,D|C|vrat,light|N,W,C|kuttu:50,potato:30,ghee:5,curd:100,greens:8,spice:1
Kuttu Dosa + Aloo Sabzi + Curd|B,L|C|vrat|N,W,C|kuttu:55,potato:100,ghee:8,curd:80,spice:2
Makhana Kheer (no sugar)|B|C|vrat,light||makhana:25,milk:250,almond:8
Shakarkandi Chaat with Peanuts|B,S|C|vrat,light||sweetpotato:180,peanut:15,lemon:10,spice:1
Samak Khichdi + Cucumber Raita|L,D|C|vrat||samak:60,potato:40,peanut:12,ghee:6,curd:100,cucumber:50,spice:1
Fruit Chaat + Roasted Makhana|D,S|C|vrat,light||papaya:100,apple:80,pomegranate:50,makhana:20,ghee:3
Lauki Peanut Curry + Cucumber Raita|L,D|C|vrat,light||lauki:200,peanut:25,ghee:6,curd:100,cucumber:50,spice:2
Coconut Water + Curd + Roasted Peanuts|L|C|vrat,light||cocowater:250,curd:150,peanut:25
Vrat Paneer Tikka + Cucumber|L,D|C|vrat,paneer,light||paneer:120,gyog:30,cucumber:80,ghee:4,spice:2
Rajgira Roti + Aloo Tamatar|L,D|C|vrat||rajgira:60,potato:120,tomato:50,ghee:8,spice:2
Lauki Raita + Roasted Makhana + Cucumber|D|C|vrat,light||lauki:120,curd:150,makhana:25,cucumber:80,ghee:3
Grilled Chicken|L,D|P|chicken,light||chickenb:160,gyog:20,oil:5,lemon:8,spice:3
Tandoori Chicken|L,D|P|chicken,light||chickenc:200,gyog:30,oil:5,spice:4,lemon:8
Lemon Pepper Chicken|L,D|P|chicken,light||chickenb:160,oil:6,lemon:12,spice:2
Home-style Chicken Curry|L,D|P|chicken||chickenc:180,onion:50,tomato:50,ginger:8,oil:10,spice:4
Butter Chicken|L,D|P|chicken,comfort|N|chickenc:180,butter:15,tomato:80,milk:40,cashew:10,oil:6,spice:4
Chicken Sukka|L,D|P|chicken|W,S|chickenc:180,coconut:25,onion:40,oil:8,spice:5
Chicken Chettinad|L,D|P|chicken|S|chickenc:180,onion:50,tomato:40,coconut:15,oil:10,spice:6
Tawa Fish|L,D|P|fish,light||fish:170,oil:7,lemon:8,spice:3
Grilled Garlic-Herb Fish|L,D|P|fish,light||fish:170,oil:6,ginger:6,lemon:8,spice:2
Light Fish Curry|L,D|P|fish||fish:160,onion:40,tomato:50,oil:8,spice:4
Coconut Fish Curry|L,D|P|fish|W,S|fish:160,coconut:30,onion:30,tomato:30,oil:6,spice:4
Macher Jhol|L,D|P|fish|E|fish:160,potato:50,tomato:40,oil:10,spice:3
Prawn Masala|L,D|P|fish||prawn:150,onion:50,tomato:50,oil:9,spice:4
Grilled Salmon|L,D|P|fish,light||salmon:150,olive:5,lemon:10,spice:2
Paneer Bhurji|L,D|P|paneer||paneer:120,onion:30,tomato:40,capsicum:20,oil:6,spice:2
Air-fried Paneer Tikka|L,D|P|paneer,light||paneer:130,gyog:30,capsicum:40,onion:30,oil:4,spice:3
Palak Paneer|L,D|P|paneer|N|paneer:110,spinach:150,onion:30,tomato:30,oil:7,spice:3
Paneer Tikka Masala|L|P|paneer|N|paneer:130,onion:40,tomato:70,gyog:20,oil:9,spice:4
Matar Paneer|L,D|P|paneer|N|paneer:100,peas:60,onion:35,tomato:60,oil:8,spice:3
Paneer Capsicum Stir-fry|L,D|P|paneer,light||paneer:120,capsicum:60,beans:40,onion:25,oil:6,spice:2
Stuffed Capsicum with Paneer|L,D|P|paneer,light||capsicum:150,paneer:90,onion:20,oil:5,spice:2
Egg Curry|L,D|P|egg||egg:100,onion:50,tomato:60,oil:9,spice:4
Egg Bhurji|L,D|P|egg,light||egg:150,onion:30,tomato:30,oil:7,spice:2
Soya Chunks Curry|L,D|P|||soya:40,onion:40,tomato:60,oil:8,spice:3
Tofu Vegetable Stir-fry|L,D|P|light||tofu:150,capsicum:40,beans:40,carrot:30,oil:6,spice:2
Grilled Tofu|D|P|light||tofu:160,oil:5,lemon:6,spice:2
Kala Chana Masala|L|P|dal||kalachana:60,onion:40,tomato:50,oil:7,spice:3
Chole Masala|L|P|dal|N|chole:60,onion:40,tomato:60,oil:8,spice:4
Rajma Masala|L|P|dal|N|rajma:60,onion:40,tomato:60,oil:8,spice:3
Mutton Curry|L,D|P|mutton||mutton:160,onion:60,tomato:40,oil:10,spice:5
Moong Dal|L,D|A|dal,light||moong:50,tomato:20,ghee:4,spice:2
Toor Dal Tadka|L,D|A|dal||toor:50,onion:15,tomato:25,ghee:6,spice:2
Masoor Dal|L,D|A|dal||masoor:50,onion:15,tomato:25,oil:5,spice:2
Chana Dal|L|A|dal||chanadal:50,onion:15,tomato:25,oil:6,spice:2
Palak Dal|L,D|A|dal,light||moong:40,spinach:80,tomato:20,ghee:4,spice:2
Methi Moong Dal|L,D|A|dal,light|N,W|moong:45,methi:40,tomato:20,ghee:4,spice:2
Dal Makhani|L|A|dal,comfort|N|urad:45,rajma:10,butter:12,milk:30,tomato:40,spice:3
Mixed Vegetable Sambar|L,D|A|dal|S|toor:40,drumstick:30,pumpkin:30,tomato:30,onion:15,oil:5,spice:4
Light Kadhi|L,D|A|light|N,W|curd:120,besan:15,ghee:4,spice:2
Varan (Maharashtrian dal)|L,D|A|dal,light|W|toor:50,ghee:5,spice:1
Amti|L|A|dal|W|toor:50,coconut:8,oil:5,spice:3,sugar:3
Panchmel Dal|L|A|dal|N,W|toor:15,moong:12,chanadal:12,masoor:8,urad:8,ghee:6,tomato:25,spice:3
Lobia Curry|L|A|dal||lobia:55,onion:35,tomato:50,oil:7,spice:3
Lauki Sabzi|L,D|V|light||lauki:180,tomato:30,oil:5,spice:2
Lauki Chana Dal Sabzi|L|V|||lauki:150,chanadal:20,tomato:30,oil:6,spice:2
Bhindi Sabzi|L,D|V|||bhindi:150,onion:30,oil:8,spice:2
French Beans & Carrot Sabzi|L,D|V|light||beans:100,carrot:60,oil:5,spice:2
Cauliflower & Peas Sabzi|L,D|V|||cauliflower:140,peas:40,tomato:30,oil:7,spice:2
Tinda Sabzi|L|V|light|N,W,C|tinda:170,tomato:30,onion:20,oil:6,spice:2
Turai Sabzi|L,D|V|light||turai:180,tomato:30,oil:5,spice:2
Baingan Bharta|L,D|V|||brinjal:180,onion:35,tomato:40,oil:8,spice:2
Cabbage Peas Sabzi|L,D|V|light||cabbage:150,peas:30,oil:6,spice:2
Gawar Sabzi|L|V||W,N,C|gawar:140,onion:25,oil:7,spice:2
Pumpkin Sabzi|L,D|V|light||pumpkin:180,oil:5,spice:2,sugar:2
Karela Sabzi|L|V|||karela:140,onion:40,oil:9,spice:2
Methi Aloo|L|V||N|methi:80,potato:100,oil:8,spice:2
Aloo Gobi|L|V||N|potato:90,cauliflower:110,tomato:30,oil:8,spice:2
Sarson ka Saag|L,D|V||N|sarson:180,spinach:60,ghee:8,ginger:6,spice:2
Beans Poriyal|L,D|V|light|S|beans:140,coconut:15,oil:5,spice:2
Cabbage Thoran|L,D|V|light|S|cabbage:150,coconut:20,oil:5,spice:2
Drumstick Masala|L|V||S,W|drumstick:150,onion:30,tomato:40,oil:7,spice:3
Mushroom Masala|L,D|V|||mushroom:150,onion:35,tomato:50,oil:7,spice:3
Sauteed Mushrooms & Spinach|D|V|light||mushroom:120,spinach:100,oil:5,ginger:5,spice:1
Stir-fried Vegetables|L,D|V|light||beans:50,carrot:40,capsicum:40,cabbage:40,oil:6,spice:2
Steamed Vegetables|D|V|light||carrot:60,beans:60,broccoli:60,spice:1
Grilled Vegetables|L,D|V|light||capsicum:60,carrot:40,beans:40,onion:30,oil:5,spice:1
Grilled Zucchini & Bell Peppers|L,D|V|light||zucchini:90,capsicum:70,olive:5,spice:1
Raw Banana Fry|L|V||S,E|rawbanana:140,oil:8,spice:2
Begun Bhaja|L|V||E|brinjal:150,oil:12,spice:2
Multigrain Roti|L,D|R||N,W,C|mgatta:30
Phulka (wheat roti)|L,D|R||N,W,C|atta:30
Steamed Rice (small bowl)|L,D|R|rice|S,E|rice:50
Brown Rice (small bowl)|L,D|R|rice||brice:50
Jowar Bhakri|L,D|R||W,C|jowar:45
Bajra Roti|L,D|R||N,W|bajra:45
Ragi Roti|L,D|R||S|ragi:40
Cucumber Salad|L,D|I|light||cucumber:100,lemon:5,spice:1
Green Salad|L,D|I|light||cucumber:60,tomato:50,onion:20,carrot:30,lemon:5
Curd|L,D|I|light||curd:100
Cucumber Raita|L,D|I|light||curd:100,cucumber:50,spice:1
Beetroot Salad|L,D|I|light||beetroot:80,lemon:5,spice:1
Roasted Makhana|D,S|I|light,vrat||makhana:25,ghee:3
Sprouts Chaat|D,S|I|light,dal||moongw:35,onion:15,tomato:20,cucumber:20,lemon:8,spice:1
Buttermilk (Chaas)|L,S|I|light||curd:80,spice:1
Vegetable Khichdi + Kadhi|L,D|C|dal,light|W,N,C|rice:40,moong:30,carrot:20,peas:20,ghee:5,curd:100,besan:10,spice:3
Dal Khichdi + Cucumber Raita|L,D|C|dal,light||rice:40,moong:35,ghee:6,curd:80,cucumber:40,spice:2
Vegetable Pulao + Raita|L|C|||rice:60,carrot:25,peas:25,beans:20,onion:20,oil:7,curd:100,spice:3
Quinoa Veg Pulao + Moong Dal|L|C|dal||quinoa:50,carrot:25,peas:25,beans:20,oil:5,moong:35,spice:3
Rajma Chawal|L|C|dal|N|rajma:60,rice:60,onion:40,tomato:60,oil:8,spice:3
Kadhi Chawal|L|C||N,W|curd:150,besan:20,rice:60,ghee:5,spice:3
Curd Rice|L,D|C|light|S|rice:50,curd:150,cucumber:30,oil:3,spice:1
Sambar Rice|L,D|C|dal|S|rice:55,toor:35,drumstick:25,pumpkin:25,tomato:25,oil:5,spice:4
Bisi Bele Bath|L|C|dal|S|rice:45,toor:30,carrot:25,beans:25,peas:20,ghee:7,spice:5
Lemon Rice + Curd|L|C||S|rice:65,peanut:12,oil:7,lemon:15,curd:100,spice:2
Rasam Rice + Beans Poriyal|L,D|C|light|S|rice:55,toor:15,tomato:60,beans:100,coconut:10,oil:6,spice:4
Chicken Biryani + Raita|L|C|chicken,comfort||rice:75,chickenc:150,onion:50,curd:100,ghee:10,oil:6,spice:6
Chicken Tikka Roll|L,D|C|chicken||wrap:45,chickenb:130,gyog:30,onion:20,capsicum:25,lettuce:20,oil:4,spice:3
Mediterranean Chicken Bowl|L|C|chicken||chickenb:150,zucchini:120,chole:30,cucumber:50,tomato:50,feta:25,olive:8,lemon:8
Paneer Tikka Roll|L,D|C|paneer||wrap:45,paneer:110,gyog:30,onion:20,capsicum:25,lettuce:20,oil:4,spice:3
Paneer Peri-Peri Lettuce Cups|L,D|C|paneer,light||paneer:130,lettuce:60,gyog:40,capsicum:30,tomato:30,seeds:8,spice:3
Mushroom & Paneer Rice Bowl|L|C|paneer||rice:50,mushroom:80,paneer:80,capsicum:30,beans:30,oil:6,cucumber:50,spice:2
Fish Curry Rice|L|C|fish|W,S,E|fish:150,rice:60,coconut:20,onion:30,tomato:40,oil:7,spice:4
Grilled Fish with Paneer Salad|L,D|C|fish,paneer,light||fish:150,paneer:50,lettuce:40,cucumber:50,tomato:40,oil:6,lemon:8,spice:2
Pithla Bhakri|L,D|C||W|besan:45,onion:30,oil:8,jowar:60,spice:2
Zunka Bhakri + Thecha|L|C||W|besan:50,onion:40,oil:10,jowar:60,peanut:8,spice:3
Dal Baati|L|C|dal,comfort|N,W|atta:90,ghee:20,toor:25,chanadal:15,moong:10,spice:3
Litti Chokha|L|C||E,N|atta:80,besan:30,brinjal:100,potato:60,tomato:40,ghee:8,spice:3
Pav Bhaji|L,D|C|comfort|W|potato:120,peas:40,cauliflower:50,capsicum:25,tomato:70,butter:15,bread:80,spice:4
Egg Fried Rice + Vegetables|L,D|C|egg||rice:60,egg:100,carrot:25,beans:25,capsicum:20,oil:8,spice:2
Masoor Pulao + Raita|L|C|dal||rice:50,masoor:30,onion:25,oil:7,curd:100,spice:3
Soya Pulao + Raita|L|C|||rice:55,soya:30,onion:25,peas:20,oil:7,curd:100,spice:3
Sweet Corn Chaat + 2 Egg Omelette|L,D|C|egg,light||corn:100,paneer:40,capsicum:25,lemon:8,egg:100,oil:5,spice:2
Mushroom Soup|D|O|light||mushroom:120,onion:20,milk:80,butter:4,spice:1
Lemon Coriander Soup|D|O|light||greens:20,carrot:25,cabbage:25,lemon:12,spice:1
Tomato Soup|D|O|light||tomato:220,carrot:30,butter:4,spice:1
Tomato Egg Drop Soup|D|O|light,egg||tomato:200,egg:100,ginger:4,spice:1
Pumpkin Soup|D|O|light||pumpkin:220,onion:20,butter:4,spice:1
Palak-Tomato Shorba|D|O|light||spinach:120,tomato:120,ginger:4,ghee:3,spice:1
Chicken Clear Soup|D|O|light,chicken||chickenb:100,carrot:25,cabbage:25,ginger:5,spice:1
Mixed Vegetable Clear Soup|D|O|light||carrot:40,beans:30,cabbage:40,corn:20,ginger:4,spice:1
Moong Dal Shorba|D|O|light,dal||moong:40,tomato:40,ghee:3,lemon:6,spice:1
Sweet Corn Vegetable Soup|D|O|light||corn:80,carrot:25,beans:20,spice:1
Tomato Rasam|D|O|light|S|tomato:150,toor:15,ghee:3,spice:3
Roasted Chana|S|N|light,dal||kalachana:30
Peanut Chaat|S|N|||peanut:30,onion:15,tomato:20,lemon:8,spice:1
Sweet Corn Chaat|S|N|light||corn:120,lemon:8,butter:3,spice:1
Boiled Eggs (2)|S|N|egg,light||egg:100
Dhokla|S|N|light|W|besan:50,curd:30,oil:5,sugar:4,spice:2
Bhel|S|N|comfort|W|poha:30,onion:20,tomato:20,peanut:10,spice:2
Fruit + Nuts Bowl|S|N|light||apple:100,almond:12,walnut:8
Plant Protein Shake (1 scoop, water)|K|K|light||protein:30
Banana Peanut Smoothie|K|K|||banana:100,milk:200,peanut:15
Masala Chaas|K|K|light||curd:120,spice:1
`;
const FRUIT_PORTION={banana:100,kiwi:140,pomegranate:100,grapes:120,apple:150,orange:130,mosambi:150,guava:120};
// city: [zone, coastal]
const CITIES={Pune:'W',Mumbai:'W',Nashik:'W',Nagpur:'C',Ahmedabad:'W',Surat:'W',Vadodara:'W',Goa:'W',Indore:'C',Bhopal:'C',Raipur:'C','Delhi NCR':'N',Chandigarh:'N',Jaipur:'N',Lucknow:'N',Kanpur:'N',Varanasi:'N',Dehradun:'N',Amritsar:'N',Patna:'E',Ranchi:'E',Kolkata:'E',Bhubaneswar:'E',Guwahati:'E',Bengaluru:'S',Chennai:'S',Hyderabad:'S',Kochi:'S',Thiruvananthapuram:'S',Coimbatore:'S',Visakhapatnam:'S',Mangaluru:'S',Mysuru:'S',Vijayawada:'S','Other – North India':'N','Other – South India':'S','Other – East India':'E','Other – West India':'W','Other – Central India':'C'};
const ZONE_NAME={N:'North',S:'South',E:'East',W:'West',C:'Central'};
const FISH={W:'surmai / pomfret / bangda',S:'seer / mackerel / sardine',E:'rohu / katla / bhetki',N:'rohu / singhara / basa',C:'rohu / basa'};
