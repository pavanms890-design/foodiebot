// ============================================================
// FOODIEBOT — Complete Frontend Script v3.0
// Auth, Modals, Favorites (server-side), Chatbot, Search,
// Hero Slider, Category/Recipe/Cuisine Panels, Profile
// ============================================================

// ── CONFIG ──────────────────────────────────────────────────
// Optional: Replace with your own free key from https://aistudio.google.com/app/apikey
const GEMINI_KEY = 'AIzaSyD_PLACEHOLDER_REPLACE_ME';

// ── RECIPE DATABASE ─────────────────────────────────────────
const RECIPES_DB = {
  // BREAKFAST
  'Idli': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600',time:'20 min',difficulty:'Easy',servings:4,desc:'Soft fluffy steamed rice cakes — a healthy South Indian breakfast.',ingredients:['2 cups parboiled rice','1 cup urad dal','Salt','Water','Oil for greasing'],steps:['Soak rice and dal 6 hrs, grind to smooth batter.','Ferment overnight.','Add salt, mix.','Pour into greased molds.','Steam 10-12 min.','Serve with sambar and chutney.'],video:'https://www.youtube.com/embed/4_n1XsY5I2c?si=qrrkTLeahO3TfAFJ'},
  'Masala Dosa': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/12392915/pexels-photo-12392915.jpeg',time:'45 min',difficulty:'Medium',servings:3,desc:'Crispy dosa with spiced potato filling.',ingredients:['Dosa batter','3 boiled potatoes','1 onion','Mustard seeds','Turmeric','Curry leaves','Oil'],steps:['Make potato masala with onion and spices.','Spread batter thin on hot griddle.','Add masala, fold, serve with chutney.'],video:'https://www.youtube.com/embed/x2ik0goDhes?si=p-ol-bm4Eb0ILzwg'},
  'Poha': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/13063292/pexels-photo-13063292.jpeg',time:'20 min',difficulty:'Easy',servings:2,desc:'Flattened rice cooked with spices and peanuts.',ingredients:['2 cups poha','Onion','Peanuts','Mustard seeds','Turmeric','Lemon juice'],steps:['Wash poha; drain.','Sauté mustard, peanuts, onion.','Add poha and seasoning.','Garnish with lemon and coriander.'],video:'https://www.youtube.com/embed/hZYTdjV4dd0?si=olAJyWfid9rbn5sh'},
  'Upma': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/9148225/pexels-photo-9148225.jpeg',time:'20 min',difficulty:'Easy',servings:2,desc:'Savory semolina porridge with vegetables.',ingredients:['1 cup semolina','2 cups water','Onion','Vegetables','Mustard seeds'],steps:['Roast semolina golden.','Sauté onion and vegetables.','Add water and boil.','Stir in semolina. Cook 3 min.'],video:'https://www.youtube.com/embed/HO8INO2ykFg?si=KYMUo6NkBavJuWbH'},
  'Aloo Paratha': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600',time:'40 min',difficulty:'Medium',servings:4,desc:'Whole wheat flatbread stuffed with spiced potato.',ingredients:['2 cups wheat flour','3 boiled potatoes','Spices','Butter'],steps:['Make dough; rest 20 min.','Mix mashed potatoes with spices.','Stuff and roll.','Cook on griddle with butter.'],video:'https://www.youtube.com/embed/7xQ-YYsi6ps?si=UUKUPN_dFcXzX24X'},
  'Pongal': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/9191935/pexels-photo-9191935.jpeg',time:'25 min',difficulty:'Easy',servings:3,desc:'Creamy rice and lentil porridge with ghee and pepper.',ingredients:['1 cup rice','1/4 cup moong dal','Ghee','Cumin','Pepper','Cashews','Ginger'],steps:['Roast dal golden.','Pressure cook rice and dal.','Mash and temper with ghee, pepper, cashews.','Serve hot.'],video:'https://www.youtube.com/embed/GpOKfBlCPeg?si=BJ_sH3eHLFjNlW0z'},
  'Banana Oatmeal': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600',time:'10 min',difficulty:'Easy',servings:1,desc:'Nutritious oatmeal bowl with banana and honey.',ingredients:['1 cup oats','Milk','1 banana','Honey','Nuts','Cinnamon'],steps:['Cook oats in milk 5 min.','Top with banana slices.','Drizzle honey, sprinkle nuts and cinnamon.'],video:'https://www.youtube.com/embed/LgZeATxZPDk?si=9LupbVNMaGfotFlh'},
  'Lemon Rice': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/4595316/pexels-photo-4595316.jpeg',time:'15 min',difficulty:'Easy',servings:2,desc:'Tangy South Indian rice with lemon and mustard seeds.',ingredients:['2 cups cooked rice','2 tbsp lemon juice','Mustard seeds','Curry leaves','Turmeric','Oil'],steps:['Temper mustard, curry leaves in oil.','Add turmeric.','Mix in rice.','Add lemon juice and salt.'],video:'https://www.youtube.com/embed/Gz1i4pB8bGs?si=cVIaK6CE2rVR4547'},
  'Vada': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/28978284/pexels-photo-28978284.jpeg',time:'40 min',difficulty:'Medium',servings:6,desc:'Crispy fried lentil donuts.',ingredients:['2 cups urad dal','Pepper','Curry leaves','Ginger','Salt','Oil'],steps:['Soak dal 2 hrs, grind.','Shape into rings.','Deep fry golden.','Serve with sambar.'],video:'https://www.youtube.com/embed/wyu6vKmVWIQ?si=R9wp9vVJe6EVilZa'},
  'Bisibele Bath': {category:'breakfast',badge:'breakfast',img:'https://images.pexels.com/photos/6363501/pexels-photo-6363501.jpeg',time:'45 min',difficulty:'Medium',servings:4,desc:'Karnataka one-pot rice, lentils and vegetables with aromatic spices.',ingredients:['Rice','Toor dal','Vegetables','Bisibele bath powder','Tamarind','Ghee','Cashews'],steps:['Pressure cook rice and dal.','Cook vegetables in tamarind.','Combine and simmer with spice powder.','Temper with ghee and cashews.'],video:'https://www.youtube.com/embed/ekXWJZQ5nF0?si=W97YJU1n97Iz8J9t'},
  // LUNCH
  'Chicken Biryani': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',time:'75 min',difficulty:'Hard',servings:5,desc:'Aromatic layered rice with tender chicken.',ingredients:['1 kg rice','1 kg chicken','Biryani masala','Yogurt','Saffron','Mint','Fried onions'],steps:['Marinate chicken 2 hrs.','Fry onions golden.','Parboil rice.','Layer chicken, rice, mint.','Dum cook 30 min.'],video:'https://www.youtube.com/embed/HIZepsgFxYw?si=_MjYId4jBysUrRqy'},
  'Sambar Rice': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/14882284/pexels-photo-14882284.jpeg',time:'40 min',difficulty:'Medium',servings:4,desc:'Classic South Indian comfort meal with tangy sambar.',ingredients:['Rice','Toor dal','Vegetables','Sambar powder','Tamarind','Mustard seeds'],steps:['Cook dal and mash.','Cook vegetables in tamarind.','Add dal and sambar powder.','Simmer and temper.','Serve over rice.'],video:'https://www.youtube.com/embed/d2u82nlg78Y?si=QK_0sCrLsNguD4RJ'},
  'Dal Rice': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/4595313/pexels-photo-4595313.jpeg',time:'30 min',difficulty:'Easy',servings:4,desc:'Simple comforting yellow dal with steamed rice.',ingredients:['1 cup toor dal','Rice','Tomato','Onion','Turmeric','Ghee'],steps:['Pressure cook dal.','Temper with ghee, cumin, onion.','Serve with rice.'],video:'https://www.youtube.com/embed/AGxFED_o7Po?si=VocopEvFh5L9I349'},
  'Paneer Butter Masala': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600',time:'40 min',difficulty:'Medium',servings:4,desc:'Creamy tomato-based paneer curry.',ingredients:['250g paneer','Onion','Tomatoes','Cashews','Butter','Cream','Spices'],steps:['Blend onion, tomato, cashews.','Cook paste in butter.','Add spices and paneer.','Stir in cream, simmer.'],video:'https://www.youtube.com/embed/NFRL-O606nM?si=P-jaAb2QmNUKL4at'},
  'Fish Curry': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/10050659/pexels-photo-10050659.jpeg',time:'35 min',difficulty:'Medium',servings:4,desc:'Tangy South Indian fish curry with coconut and tamarind.',ingredients:['500g fish','Coconut milk','Tamarind','Onion','Chilli powder','Curry leaves'],steps:['Sauté onions and spices.','Add tamarind and water.','Add fish, cook 10 min.','Add coconut milk, simmer.'],video:'https://www.youtube.com/embed/XWBIQch6SHk?si=3kL5ozBlzJts0H3i'},
  'Vegetable Pulao': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600',time:'30 min',difficulty:'Easy',servings:3,desc:'Fragrant one-pot rice with colorful vegetables.',ingredients:['Basmati rice','Mixed vegetables','Whole spices','Ghee'],steps:['Sauté spices and onion in ghee.','Add vegetables and rice.','Add water, pressure cook.'],video:'https://www.youtube.com/embed/UHtODjV9vuw?si=LPz1aBtFW9e1P5zJ'},
  'Mutton Biryani': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/9609863/pexels-photo-9609863.jpeg',time:'90 min',difficulty:'Hard',servings:6,desc:'Royal slow-cooked biryani with tender mutton.',ingredients:['750g mutton','Basmati rice','Yogurt','Saffron','Fried onions','Biryani masala','Ghee'],steps:['Marinate mutton 1 hr.','Cook mutton 45 min.','Layer rice and mutton.','Dum cook 30 min.'],video:'https://www.youtube.com/embed/ljjPIN6foBw?si=mPy7Okb-kd5IGUnT'},
  'Chole Bhature': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/29066704/pexels-photo-29066704.jpeg',time:'60 min',difficulty:'Medium',servings:4,desc:'Spicy chickpea curry with fluffy deep-fried bread.',ingredients:['Chickpeas','Bhature dough','Onion','Tomato','Chole masala'],steps:['Cook chickpeas.','Make masala with onion, tomato.','Simmer 20 min.','Fry bhature till puffed.'],video:'https://www.youtube.com/embed/Q2qIUMiskl4?si=9GAU2Uen7KILRRT9'},
  'Jeera Rice': {category:'lunch',badge:'lunch',img:'https://images.pexels.com/photos/28674713/pexels-photo-28674713.jpeg',time:'20 min',difficulty:'Easy',servings:2,desc:'Aromatic cumin-flavored steamed rice.',ingredients:['1 cup basmati rice','Cumin seeds','Ghee','Salt'],steps:['Temper cumin in ghee.','Add rice and water.','Cook on low flame 15 min.'],video:'https://www.youtube.com/embed/Eg5vN1be-xw?si=NuyJi_fsSa2HUSNs'},
  'Pasta Salad': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600',time:'20 min',difficulty:'Easy',servings:3,desc:'Fresh pasta salad with Mediterranean flavors.',ingredients:['Cooked pasta','Cherry tomatoes','Cucumber','Olives','Feta','Olive oil','Lemon'],steps:['Cook pasta, drain, cool.','Chop vegetables.','Mix with pasta.','Dress with oil and lemon.'],video:'https://www.youtube.com/embed/PWWEIIW72Bk?si=ABNJRMDFAdkTGQnr'},
  // DINNER
  'Butter Chicken': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/29685054/pexels-photo-29685054.jpeg',time:'50 min',difficulty:'Medium',servings:4,desc:'Iconic creamy North Indian chicken curry in tomato-butter sauce.',ingredients:['500g chicken','Tomato puree','Cream','Butter','Kashmiri chilli','Garam masala','Kasuri methi'],steps:['Marinate and grill chicken.','Cook tomato puree in butter.','Add spices and chicken.','Stir in cream, simmer.'],video:'https://www.youtube.com/embed/iUsSpTtYycQ?si=uzZfkKB0oZMq5MKp'},
  'Palak Paneer': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/36701465/pexels-photo-36701465.jpeg',time:'30 min',difficulty:'Medium',servings:4,desc:'Creamy North Indian curry with fresh spinach and paneer.',ingredients:['Spinach puree','200g paneer','Onion','Tomato','Ginger-garlic','Cream','Spices'],steps:['Blanch spinach, blend.','Sauté onion and tomatoes.','Add spinach puree and spices.','Add paneer and cream.'],video:'https://www.youtube.com/embed/8YG6UZUxGfs?si=IzMPt2D6LmBJTI58'},
  'Dal Makhani': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/28674561/pexels-photo-28674561.jpeg',time:'60 min',difficulty:'Medium',servings:4,desc:'Slow-cooked buttery black lentil dish.',ingredients:['Black lentils','Kidney beans','Tomatoes','Butter','Cream','Garam masala'],steps:['Soak and pressure cook lentils.','Cook tomato-onion masala in butter.','Simmer all together 30 min.','Stir in cream.'],video:'https://www.youtube.com/embed/x7uz5VKgf-M?si=SQsbAf43W4OP3reu'},
  'Chicken Curry': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/36264075/pexels-photo-36264075.jpeg',time:'45 min',difficulty:'Medium',servings:4,desc:'Rich South Indian chicken curry with coconut.',ingredients:['500g chicken','Onion','Tomato','Coconut milk','Chilli powder','Garam masala'],steps:['Fry onion golden.','Add spices and tomato.','Add chicken, cook.','Add coconut milk and simmer.'],video:'https://www.youtube.com/embed/qLeWrNdVmOk?si=j2SdOL86tlxS4cyv'},
  'Paneer Tikka Masala': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/30858402/pexels-photo-30858402.jpeg',time:'40 min',difficulty:'Medium',servings:3,desc:'Grilled paneer in vibrant spiced masala gravy.',ingredients:['250g paneer','Bell pepper','Tomatoes','Yogurt','Tikka masala','Cream'],steps:['Marinate paneer and veggies.','Grill until charred.','Cook masala gravy.','Add grilled paneer.','Finish with cream.'],video:'https://www.youtube.com/embed/no9JWejashU?si=pl4Kl-rteapVvjaa'},
  'Curd Rice': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/35175194/pexels-photo-35175194.jpeg',time:'15 min',difficulty:'Easy',servings:2,desc:'Cooling South Indian rice mixed with seasoned yogurt.',ingredients:['2 cups rice','Yogurt','Milk','Mustard seeds','Curry leaves','Ginger'],steps:['Mash warm rice.','Mix in yogurt and milk.','Temper mustard and curry leaves.','Combine, serve with pickle.'],video:'https://www.youtube.com/embed/CHytQlItYJQ?si=u2qeDQq9cSR8YXA9'},
  'Egg Curry': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/35071817/pexels-photo-35071817.jpeg',time:'25 min',difficulty:'Easy',servings:3,desc:'Spicy egg curry in rich onion-tomato gravy.',ingredients:['6 hard-boiled eggs','Onion','Tomato','Ginger-garlic','Chilli powder','Garam masala'],steps:['Fry eggs till golden.','Make onion-tomato masala.','Add eggs and simmer.'],video:'https://www.youtube.com/embed/8TadwJjbOW0?si=ZGpZ9e3rs9sQNWr7'},
  'Vegetable Khichdi': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/35071826/pexels-photo-35071826.jpeg',time:'25 min',difficulty:'Easy',servings:3,desc:'Comforting one-pot meal of rice and lentils.',ingredients:['Rice','Moong dal','Vegetables','Turmeric','Ghee','Cumin'],steps:['Combine rice, dal, vegetables.','Add spices and ghee.','Pressure cook 3 whistles.','Mash slightly, serve with ghee.'],video:'https://www.youtube.com/embed/WD6ek2Gc-lM?si=pTlK3LRU3PFTRmNW'},
  'Chapati Dal': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/35071826/pexels-photo-35071826.jpeg',time:'35 min',difficulty:'Easy',servings:3,desc:'Soft chapatis with comforting yellow dal.',ingredients:['Wheat flour','Moong dal','Onion','Tomato','Spices','Ghee'],steps:['Cook dal with tomato and spices.','Knead chapati dough.','Roll and cook on hot tawa.','Serve with dal and ghee.'],video:'https://www.youtube.com/embed/Kci5Bq-R-Ic?si=s8FumkWhY4OEfbpi'},
  'Roti Paneer Masala': {category:'dinner',badge:'dinner',img:'https://images.pexels.com/photos/5127316/pexels-photo-5127316.jpeg',time:'35 min',difficulty:'Medium',servings:3,desc:'Flaky rotis with rich paneer masala gravy.',ingredients:['250g paneer','Wheat flour','Onion','Tomato','Cream','Spices'],steps:['Make and roll rotis.','Fry paneer golden.','Cook spiced tomato gravy.','Add paneer and cream.'],video:'https://www.youtube.com/embed/th9Z60gWmVE?si=MesEz-7t8ySTvPH4'},
  // DESSERTS
  'Gulab Jamun': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/30577321/pexels-photo-30577321.jpeg',time:'45 min',difficulty:'Medium',servings:8,desc:'Soft melt-in-your-mouth milk solids in rose syrup.',ingredients:['Khoya','Maida','Baking soda','Sugar syrup','Cardamom','Rose water'],steps:['Make dough from khoya and maida.','Roll into smooth balls.','Fry slowly until deep golden.','Soak in warm rose syrup 2 hrs.'],video:'https://www.youtube.com/embed/chDb5UaD-ZI?si=h03VbkLWEWhenfct'},
  'Kheer': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/31109623/pexels-photo-31109623.jpeg',time:'45 min',difficulty:'Easy',servings:6,desc:'Silky rice pudding simmered in full-fat milk.',ingredients:['1 liter milk','Rice','Sugar','Cardamom','Cashews','Saffron'],steps:['Boil milk and add rice.','Stir 30 min on low heat.','Add sugar, cardamom, saffron.','Garnish with nuts.'],video:'https://www.youtube.com/embed/9xPNoQKJMmg?si=iII8Z1PsUZqrrabo'},
  'Chocolate Brownie': {category:'desserts',badge:'desserts',img:'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600',time:'40 min',difficulty:'Easy',servings:9,desc:'Dense fudgy homemade brownies with gooey center.',ingredients:['Dark chocolate','Butter','Sugar','Eggs','Vanilla','Flour','Cocoa'],steps:['Melt chocolate and butter.','Beat eggs and sugar fluffy.','Combine and fold in flour.','Bake 175°C for 20 min.'],video:'https://www.youtube.com/embed/U4tlA-XEp8A?si=z6J3Jaxfkons0Ozw'},
  'Payasam': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/30707039/pexels-photo-30707039.jpeg',time:'30 min',difficulty:'Easy',servings:6,desc:'Traditional South Indian sweet vermicelli milk dessert.',ingredients:['Vermicelli','Milk','Sugar','Ghee','Cashews','Raisins','Cardamom'],steps:['Roast vermicelli in ghee.','Boil milk and add vermicelli.','Add sugar and cardamom.','Garnish with nuts.'],video:'https://www.youtube.com/embed/UEziBBKCBwo?si=hnqxBP4UhRUDi50i'},
  'Mango Lassi': {category:'desserts',badge:'desserts',img:'https://images.unsplash.com/photo-1546173159-315724a31696?w=600',time:'5 min',difficulty:'Easy',servings:2,desc:'Refreshing creamy yogurt drink with sweet mango.',ingredients:['Mango pulp','Yogurt','Milk','Sugar','Cardamom','Ice'],steps:['Blend mango with yogurt and milk.','Add sugar and cardamom.','Blend till frothy.','Serve chilled.'],video:'https://www.youtube.com/embed/fIoOhRydc4I?si=wxzhv3hJ38_lSVYx'},
  'Halwa': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/35532835/pexels-photo-35532835.jpeg',time:'20 min',difficulty:'Easy',servings:4,desc:'Rich semolina pudding with ghee and dry fruits.',ingredients:['Semolina','Sugar','Water','Ghee','Cashews','Raisins','Cardamom'],steps:['Roast semolina in ghee.','Prepare sugar syrup.','Add syrup to semolina.','Cook till thick, garnish.'],video:'https://www.youtube.com/embed/2RK2S4c5HeQ?si=z1tQunoxUX9n8BgB'},
  'Jalebi': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/8887054/pexels-photo-8887054.jpeg',time:'35 min',difficulty:'Hard',servings:10,desc:'Crispy syrup-soaked spirals — a festive Indian sweet.',ingredients:['Maida','Yogurt','Baking soda','Oil','Sugar syrup','Saffron'],steps:['Make batter, ferment 2 hrs.','Pipe spirals into hot oil.','Fry crispy.','Soak in warm syrup.'],video:'https://www.youtube.com/embed/dKDI5LtPWP8?si=zAhqwpmEZlZhanYr'},
  'Kulfi': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/27680854/pexels-photo-27680854.jpeg',time:'7+ hrs',difficulty:'Easy',servings:8,desc:"India's dense frozen dessert, richer than ice cream.",ingredients:['Full-fat milk','Condensed milk','Cardamom','Pistachios','Saffron'],steps:['Reduce milk to half.','Add condensed milk and spices.','Pour into molds.','Freeze 6-8 hrs.'],video:'https://www.youtube.com/embed/9dpsNhLtfLc?si=S0994nrMWkR7KXxv'},
  'Rasgulla': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/35921862/pexels-photo-35921862.jpeg',time:'40 min',difficulty:'Medium',servings:8,desc:'Spongy Bengali cottage cheese balls in light syrup.',ingredients:['Full-fat milk','Vinegar','Maida','Sugar','Water','Cardamom'],steps:['Curdle milk and strain.','Knead chhena smooth.','Roll balls.','Cook in boiling syrup 15 min.'],video:'https://www.youtube.com/embed/pvilIb7VMLE?si=5FkKI7fXCnT9YvuT'},
  'Panna Cotta': {category:'desserts',badge:'desserts',img:'https://images.pexels.com/photos/15359109/pexels-photo-15359109.jpeg',time:'20 min + 4 hr chill',difficulty:'Medium',servings:4,desc:'Silky Italian chilled cream dessert with vanilla.',ingredients:['Heavy cream','Milk','Sugar','Gelatin','Vanilla','Rose water','Berries'],steps:['Bloom gelatin.','Heat cream and sugar.','Add gelatin and flavors.','Pour in glasses, chill 4 hrs.'],video:'https://www.youtube.com/embed/wnmBPtfeLjo?si=3XAaOo6KV7-N4ODn'},
  // VEG (recipes page)
  'Fresh Greek Salad': {category:'veg',badge:'veg',img:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600',time:'15 min',difficulty:'Easy',servings:4,desc:'Refreshing Mediterranean salad.',ingredients:['Tomatoes','Cucumber','Red onion','Feta','Olives','Olive oil','Lemon'],steps:['Chop vegetables.','Add feta and olives.','Dress with oil and lemon.','Toss and serve.'],video:'https://www.youtube.com/embed/T6-sIofa_4E?si=INqV1vah5Mlz0a4x'},
  'Classic Veggie Pizza': {category:'veg',badge:'veg',img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',time:'30 min',difficulty:'Medium',servings:2,desc:'Wood-fired pizza with fresh vegetables.',ingredients:['Pizza dough','Tomato sauce','Mozzarella','Bell peppers','Olives','Basil'],steps:['Preheat oven 475°F.','Roll dough, spread sauce.','Top with cheese and veggies.','Bake 10-12 min.'],video:'https://www.youtube.com/embed/aQRb9GcFk68?si=cDTrDA5C-_Txg3kj'},
  'Spicy Paneer Tikka': {category:'veg',badge:'veg',img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600',time:'25 min',difficulty:'Medium',servings:3,desc:'Grilled cottage cheese in aromatic spices.',ingredients:['250g paneer','Yogurt','Tikka masala','Oil','Lemon'],steps:['Mix marinade.','Coat paneer, marinate 30 min.','Skewer and grill.','Serve with lemon.'],video:'https://www.youtube.com/embed/8A5_hw1eZbg?si=tCfCI5kmgqrfUxaO'},
  'Healthy Buddha Bowl': {category:'veg',badge:'veg',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',time:'20 min',difficulty:'Easy',servings:2,desc:'Nutritious bowl with quinoa and avocado.',ingredients:['Quinoa','Avocado','Roasted veggies','Greens','Tahini'],steps:['Assemble quinoa.','Add roasted vegetables.','Top with avocado.','Drizzle dressing.'],video:'https://www.youtube.com/embed/5grQyHO2-jw?si=8M4b0k7WrTQb6hRx'},
  // NON-VEG (recipes page)
  'Grilled Chicken Breast': {category:'non-veg',badge:'non-veg',img:'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600',time:'35 min',difficulty:'Easy',servings:4,desc:'Tender herb-marinated chicken breast.',ingredients:['Chicken','Olive oil','Garlic','Herbs','Salt & pepper'],steps:['Marinate 1 hr.','Grill 6-7 min each side.','Rest before slicing.'],video:'https://www.youtube.com/embed/oWXlmAeqoUE?si=McJ3tNFrmfCLS3qS'},
  'Creamy Butter Chicken': {category:'non-veg',badge:'non-veg',img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',time:'45 min',difficulty:'Medium',servings:4,desc:'Rich and creamy North Indian delicacy.',ingredients:['Chicken','Tomato puree','Cream','Butter','Spices','Kasuri methi'],steps:['Grill marinated chicken.','Cook tomato-butter sauce.','Add chicken and cream.','Simmer and serve.'],video:'https://www.youtube.com/embed/LoJTGfzxC-Y?si=v7HuTrW2miqhx6W5'},
  'Crispy Fish Fry': {category:'non-veg',badge:'non-veg',img:'https://images.pexels.com/photos/35267272/pexels-photo-35267272.jpeg',time:'30 min',difficulty:'Easy',servings:3,desc:'Golden fried fish with tangy spices.',ingredients:['Fish fillets','Breadcrumbs','Spices','Oil'],steps:['Season fish.','Coat with breadcrumbs.','Fry until golden.','Serve hot.'],video:'https://www.youtube.com/embed/9X8Ha30FOuA?si=pnp0J_Eu9KhtSje3'},
  'Mutton Rogan Josh': {category:'non-veg',badge:'non-veg',img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600',time:'90 min',difficulty:'Hard',servings:5,desc:'Slow-cooked aromatic Kashmiri lamb curry.',ingredients:['1kg mutton','Yogurt','Kashmiri chilli','Fennel powder','Whole spices'],steps:['Marinate mutton.','Brown onions and spices.','Add mutton, pressure cook.','Serve garnished.'],video:'https://www.youtube.com/embed/816sJdloEW8?si=bxo34GEMggdotcQ_'},
  // STARTERS (recipes page)
  'Crispy Spring Rolls': {category:'starters',badge:'starters',img:'https://images.pexels.com/photos/17748108/pexels-photo-17748108.jpeg',time:'25 min',difficulty:'Easy',servings:6,desc:'Crunchy rolls filled with fresh vegetables.',ingredients:['Spring roll wrappers','Shredded veggies','Soy sauce','Oil'],steps:['Prepare filling.','Roll wrappers.','Fry until golden.','Serve with dip.'],video:'https://www.youtube.com/embed/wNB05Zc4TqA?si=pXZl4Qn1_nqUJvkR'},
  'Golden Samosa': {category:'starters',badge:'starters',img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',time:'40 min',difficulty:'Medium',servings:8,desc:'Classic Indian snack with spiced potato.',ingredients:['Samosa dough','Potatoes','Peas','Spices','Oil'],steps:['Season mashed potatoes.','Fill and shape samosas.','Deep fry golden.','Serve with chutney.'],video:'https://www.youtube.com/embed/XOqtaF3d71c?si=TwfqE0eply_6FlFg'},
  'Spicy Buffalo Wings': {category:'starters',badge:'starters',img:'https://images.pexels.com/photos/29908653/pexels-photo-29908653.jpeg',time:'35 min',difficulty:'Easy',servings:4,desc:'Crispy chicken wings with tangy sauce.',ingredients:['Chicken wings','Buffalo sauce','Butter','Celery'],steps:['Bake wings.','Toss in sauce.','Serve with celery dip.'],video:'https://www.youtube.com/embed/B2ftUXn0JxA?si=KhwTJHp1TDGdVHyM'},
  'Steamed Momos': {category:'starters',badge:'starters',img:'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600',time:'30 min',difficulty:'Medium',servings:6,desc:'Himalayan dumplings with savory filling.',ingredients:['Momo wrappers','Minced filling','Soy sauce','Vinegar'],steps:['Fill wrappers.','Seal and pleat.','Steam 10-12 min.','Serve with spicy dip.'],video:'https://www.youtube.com/embed/8iRWxmGa3sY?si=izUExPalzMwJicob'},
};

const CUISINE_MAP = {
  indian: ['Idli','Masala Dosa','Chicken Biryani','Butter Chicken','Palak Paneer','Gulab Jamun','Golden Samosa','Dal Makhani','Sambar Rice','Mutton Biryani'],
  italian: ['Classic Veggie Pizza','Pasta Salad','Panna Cotta','Crispy Spring Rolls'],
  chinese: ['Pasta Salad','Crispy Spring Rolls','Steamed Momos','Spicy Buffalo Wings'],
  mexican: ['Healthy Buddha Bowl','Fresh Greek Salad','Pasta Salad']
};

const HERO_SLIDES = [
  {name:'Chicken Biryani',tag:'🏆 Most Popular',img:'https://images.pexels.com/photos/4439740/pexels-photo-4439740.jpeg'},
  {name:'Butter Chicken',tag:'❤️ Fan Favourite',img:'https://images.pexels.com/photos/29685054/pexels-photo-29685054.jpeg'},
  {name:'Masala Dosa',tag:'🌅 Breakfast Special',img:'https://images.pexels.com/photos/28107046/pexels-photo-28107046.jpeg'},
  {name:'Gulab Jamun',tag:'🍯 Sweet Delight',img:'https://images.pexels.com/photos/15014919/pexels-photo-15014919.jpeg'},
  {name:'Palak Paneer',tag:'🥗 Vegetarian Star',img:'https://images.pexels.com/photos/31249589/pexels-photo-31249589.jpeg'},
  {name:'Dal Makhani',tag:'🌙 Dinner Choice',img:'https://images.pexels.com/photos/17200447/pexels-photo-17200447.jpeg'},
];

// ── STATE ────────────────────────────────────────────────────
let currentUser = null;
let userFavorites = [];
let heroIndex = 0;
let heroTimer = null;

// ── USER SESSION ─────────────────────────────────────────────
async function loadUserSession() {
  try {
    const res = await fetch('/api/me');
    if (res.ok) {
      const data = await res.json();
      currentUser = data.user;
      await loadFavorites();
      updateNavForUser();
    }
  } catch(e) {}
}

async function loadFavorites() {
  if (!currentUser) { userFavorites = []; return; }
  try {
    const res = await fetch('/api/favorites');
    if (res.ok) {
      const data = await res.json();
      userFavorites = data.favorites || [];
    }
  } catch(e) {}
}

function updateNavForUser() {
  const profileLink = document.querySelector('.profile-link');
  if (profileLink && currentUser) {
    profileLink.innerHTML = `<span>${currentUser.name.split(' ')[0]}</span>`;
  }
}

function isFavorite(name) { return userFavorites.includes(name); }

async function toggleFavorite(name) {
  if (!currentUser) { showLoginGate('favorite this recipe'); return false; }
  try {
    const res = await fetch('/api/favorites/toggle', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({recipe_name: name})
    });
    const data = await res.json();
    if (data.success) {
      if (data.action === 'added') {
        userFavorites.push(name);
        showToast('❤️ Added to favorites!');
      } else {
        userFavorites = userFavorites.filter(f => f !== name);
        showToast('💔 Removed from favorites');
      }
      return data.action === 'added';
    }
  } catch(e) { showToast('❌ Failed to update favorites'); }
  return false;
}

// ── LOGIN GATE ───────────────────────────────────────────────
function showLoginGate(action = 'do that') {
  let gate = document.getElementById('loginGateModal');
  if (!gate) {
    gate = document.createElement('div');
    gate.id = 'loginGateModal';
    gate.className = 'login-gate-modal';
    gate.innerHTML = `
      <div class="login-gate-overlay" id="loginGateOverlay"></div>
      <div class="login-gate-box">
        <span class="login-gate-icon">🔐</span>
        <h2 class="login-gate-title">Login Required</h2>
        <p class="login-gate-msg" id="loginGateMsg">Please login first to browse the recipes!</p>
        <div class="login-gate-btns">
          <a href="/login" class="btn-login-gate">Login / Register</a>
          <button class="btn-cancel-gate" id="loginGateCancel">Maybe later</button>
        </div>
      </div>`;
    document.body.appendChild(gate);
    document.getElementById('loginGateOverlay').onclick = () => gate.classList.remove('active');
    document.getElementById('loginGateCancel').onclick = () => gate.classList.remove('active');
  }
  document.getElementById('loginGateMsg').textContent = `Please login first to ${action}!`;
  gate.classList.add('active');
}

// ── TOAST ────────────────────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div'); toast.id = 'globalToast'; toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── BADGE COLORS ─────────────────────────────────────────────
const BADGE_COLORS = {veg:'#16a34a','non-veg':'#dc2626',starters:'#7c3aed',breakfast:'#ea580c',lunch:'#0ea5e9',dinner:'#6d28d9',dessert:'#db2777',desserts:'#db2777'};
function getBadgeColor(badge) { return BADGE_COLORS[badge] || '#ff9500'; }

// ── MAKE RECIPE CARD ─────────────────────────────────────────
function makeRecipeCard(name, data) {
  if (!data) return '';
  const safe = name.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  return `
    <div class="recipe-card" onclick="openRecipeModal('${safe}')">
      <div class="recipe-image-wrapper">
        <img src="${data.img}" alt="${name}" loading="lazy">
        <span class="recipe-badge" style="background:${getBadgeColor(data.badge)}">${(data.badge||'').toUpperCase()}</span>
        <div class="recipe-overlay"><button class="view-recipe-btn">View Recipe</button></div>
      </div>
      <div class="recipe-info">
        <h3 class="recipe-title">${name}</h3>
        <p class="recipe-description">${data.desc||''}</p>
        <div class="recipe-meta">
          <span class="meta-item">⏱️ ${data.time||'N/A'}</span>
          <span class="meta-item">👥 ${data.servings||'N/A'}</span>
          <span class="meta-item">📊 ${data.difficulty||'N/A'}</span>
        </div>
      </div>
    </div>`;
}

// ── RECIPE MODAL ─────────────────────────────────────────────
let activeModalName = null;

function buildModal() {
  if (document.getElementById('globalRecipeModal')) return;
  const modal = document.createElement('div');
  modal.id = 'globalRecipeModal'; modal.className = 'recipe-modal';
  modal.innerHTML = `
    <div class="recipe-modal-overlay" id="modalOverlay"></div>
    <div class="recipe-modal-content" id="modalContent">
      <div class="modal-hero">
        <img id="modalHeroImg" src="" alt="" loading="lazy">
        <div class="modal-hero-overlay"></div>
        <div class="modal-hero-badges"><span id="modalBadge" class="recipe-badge"></span></div>
        <button class="modal-close" id="modalClose">✕</button>
      </div>
      <div class="modal-body-wrap">
        <div class="modal-title-row">
          <h2 class="modal-recipe-name" id="modalTitle"></h2>
          <button class="fav-btn" id="modalFavBtn"><span class="heart">🤍</span><span id="favBtnText">Save</span></button>
        </div>
        <p class="modal-desc" id="modalDesc"></p>
        <div class="modal-meta" id="modalMeta"></div>
        <div class="modal-cols">
          <div>
            <h3 class="modal-section-title">🥄 Ingredients</h3>
            <ul class="modal-ingredients-list" id="modalIngredients"></ul>
          </div>
          <div>
            <h3 class="modal-section-title">📋 Steps</h3>
            <ol class="modal-steps-list" id="modalSteps"></ol>
          </div>
        </div>
        <div class="modal-video-wrap">
          <h3 class="modal-video-title">🎬 Watch Recipe</h3>
          <iframe id="modalVideo" src="" frameborder="0" allowfullscreen allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture"></iframe>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);
  document.getElementById('modalClose').onclick = closeModal;
  document.getElementById('modalOverlay').onclick = closeModal;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  document.getElementById('modalFavBtn').onclick = async () => {
    if (!activeModalName) return;
    if (!currentUser) { showLoginGate('favorite this recipe'); return; }
    const added = await toggleFavorite(activeModalName);
    updateFavBtn(activeModalName);
    if (typeof renderFavorites === 'function') setTimeout(renderFavorites, 300);
  };
}

function updateFavBtn(name) {
  const btn = document.getElementById('modalFavBtn');
  const heart = btn?.querySelector('.heart');
  const text = document.getElementById('favBtnText');
  if (!btn) return;
  if (isFavorite(name)) {
    btn.classList.add('active');
    if (heart) heart.textContent = '❤️';
    if (text) text.textContent = 'Saved!';
  } else {
    btn.classList.remove('active');
    if (heart) heart.textContent = '🤍';
    if (text) text.textContent = 'Save';
  }
}

function openRecipeModal(name) {
  if (!currentUser) { showLoginGate('view this recipe'); return; }
  buildModal();
  const data = RECIPES_DB[name];
  if (!data) { showToast('Recipe not found'); return; }
  activeModalName = name;
  document.getElementById('modalHeroImg').src = data.img;
  document.getElementById('modalHeroImg').alt = name;
  const badge = document.getElementById('modalBadge');
  badge.textContent = (data.badge||'').toUpperCase();
  badge.style.background = getBadgeColor(data.badge);
  document.getElementById('modalTitle').textContent = name;
  document.getElementById('modalDesc').textContent = data.desc || '';
  document.getElementById('modalMeta').innerHTML = `
    <span class="modal-meta-item"><span>⏱️</span>${data.time||'N/A'}</span>
    <span class="modal-meta-item"><span>👥</span>${data.servings||'N/A'} servings</span>
    <span class="modal-meta-item"><span>📊</span>${data.difficulty||'N/A'}</span>`;
  document.getElementById('modalIngredients').innerHTML = (data.ingredients||[]).map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalSteps').innerHTML = (data.steps||[]).map(s => `<li>${s}</li>`).join('');
  document.getElementById('modalVideo').src = data.video || '';
  updateFavBtn(name);
  const modal = document.getElementById('globalRecipeModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('globalRecipeModal');
  if (modal) {
    modal.classList.remove('active');
    const vid = document.getElementById('modalVideo');
    if (vid) vid.src = '';
    document.body.style.overflow = '';
    activeModalName = null;
  }
}

// ── LOADING SCREEN ────────────────────────────────────────────
window.addEventListener('load', async () => {
  await loadUserSession();
  setTimeout(() => {
    const ls = document.getElementById('loadingScreen');
    if (ls) ls.classList.add('hidden');
    setTimeout(() => { if (ls) ls.style.display = 'none'; }, 600);
  }, 1600);
  initPage();
});

// ── NAVBAR SCROLL ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop')?.classList.toggle('visible', window.scrollY > 400);
});
document.getElementById('backToTop')?.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// Mobile menu
const mobileToggle = document.getElementById('mobileMenuToggle');
const navRight = document.querySelector('.nav-right');
if (mobileToggle && navRight) {
  mobileToggle.addEventListener('click', () => {
    navRight.classList.toggle('open');
    mobileToggle.classList.toggle('open');
  });
}

// ── HERO SLIDER ───────────────────────────────────────────────
function buildHeroSlider() {
  const container = document.getElementById('heroSlider');
  if (!container) return;

  const slidesWrap = document.getElementById('heroSlidesWrap');
  const dotsWrap = document.getElementById('heroDots');
  if (!slidesWrap || !dotsWrap) return;

  // Build slides
  slidesWrap.innerHTML = HERO_SLIDES.map((s, i) => {
    const d = RECIPES_DB[s.name];
    if (!d) return '';
    return `
      <div class="hero-slide ${i===0?'active':''}" data-recipe="${s.name}">
        <div class="hero-slide-bg"><img src="${s.img}" alt="${s.name}" loading="${i===0?'eager':'lazy'}"></div>
        <div class="hero-slide-overlay"></div>
        <div class="hero-slide-content">
          <span class="hero-tag">${s.tag}</span>
          <h1 class="hero-title">${s.name}</h1>
          <p class="hero-desc">${d.desc}</p>
          <div class="hero-meta">
            <span class="hero-meta-item"><span>⏱️</span>${d.time}</span>
            <span class="hero-meta-item"><span>📊</span>${d.difficulty}</span>
            <span class="hero-meta-item"><span>👥</span>${d.servings} servings</span>
          </div>
          <div class="hero-actions">
            <button class="btn-primary" onclick="openRecipeModal('${s.name.replace(/'/g,"\\'")}')">
              <span>View Recipe</span><span class="btn-arrow">→</span>
            </button>
            <button class="btn-ghost" onclick="window.location.href='/recipes'">Browse All</button>
          </div>
        </div>
        <button class="hero-fav-btn" title="Add to favorites" onclick="event.stopPropagation(); heroFav('${s.name.replace(/'/g,"\\'")}')" id="heroFav_${i}">🤍</button>
      </div>`;
  }).join('');

  // Dots
  dotsWrap.innerHTML = HERO_SLIDES.map((_, i) => `<span class="hero-dot ${i===0?'active':''}" data-idx="${i}"></span>`).join('');
  dotsWrap.querySelectorAll('.hero-dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx)));
  });

  // Update fav icons
  updateHeroFavIcons();

  startHeroTimer();
}

async function heroFav(name) {
  if (!currentUser) { showLoginGate('favorite this recipe'); return; }
  await toggleFavorite(name);
  updateHeroFavIcons();
}

function updateHeroFavIcons() {
  HERO_SLIDES.forEach((s, i) => {
    const btn = document.getElementById(`heroFav_${i}`);
    if (btn) btn.textContent = isFavorite(s.name) ? '❤️' : '🤍';
  });
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  slides[heroIndex]?.classList.remove('active');
  dots[heroIndex]?.classList.remove('active');
  heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  slides[heroIndex]?.classList.add('active');
  dots[heroIndex]?.classList.add('active');
  const wrap = document.getElementById('heroSlidesWrap');
  if (wrap) wrap.style.transform = `translateX(-${heroIndex * 100}%)`;
  resetHeroTimer();
}

function startHeroTimer() {
  heroTimer = setInterval(() => goToSlide(heroIndex + 1), 5500);
}
function resetHeroTimer() {
  clearInterval(heroTimer); startHeroTimer();
}

document.getElementById('heroPrev')?.addEventListener('click', () => goToSlide(heroIndex - 1));
document.getElementById('heroNext')?.addEventListener('click', () => goToSlide(heroIndex + 1));

// ── SEARCH WITH AUTOCOMPLETE ──────────────────────────────────
function initSearch() {
  const input = document.getElementById('navSearch');
  if (!input) return;

  // Create suggestions dropdown
  const searchWrap = input.closest('.search-container');
  let suggestBox = document.getElementById('searchSuggestBox');
  if (!suggestBox && searchWrap) {
    suggestBox = document.createElement('div');
    suggestBox.id = 'searchSuggestBox';
    suggestBox.className = 'search-suggest-box';
    searchWrap.appendChild(suggestBox);
  }

  let panel = document.getElementById('searchResultsPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'searchResultsPanel'; panel.className = 'search-results-panel';
    panel.innerHTML = `
      <div class="search-results-header">
        <h2 id="searchResultsTitle">Search Results</h2>
        <button class="panel-close" id="searchClose">✕</button>
      </div>
      <div class="search-results-grid" id="searchGrid"></div>`;
    document.body.appendChild(panel);
    document.getElementById('searchClose').onclick = () => { panel.classList.remove('active'); input.value=''; };
  }

  function hideSuggestions() {
    if (suggestBox) suggestBox.innerHTML = '';
    suggestBox?.classList.remove('active');
  }

  function runFullSearch(q) {
    if (!q) { panel.classList.remove('active'); return; }
    if (!currentUser) { showLoginGate('search recipes'); input.value=''; return; }
    const results = Object.entries(RECIPES_DB).filter(([n,d]) =>
      n.toLowerCase().includes(q.toLowerCase()) || (d.desc||'').toLowerCase().includes(q.toLowerCase()) ||
      (d.category||'').toLowerCase().includes(q.toLowerCase()) || (d.ingredients||[]).some(i=>i.toLowerCase().includes(q.toLowerCase()))
    );
    const grid = document.getElementById('searchGrid');
    document.getElementById('searchResultsTitle').textContent = `Results for "${q}" (${results.length})`;
    grid.innerHTML = results.length ? results.map(([n,d]) => makeRecipeCard(n,d)).join('') :
      '<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:60px">No recipes found.</p>';
    panel.classList.add('active');
    hideSuggestions();
  }

  let debounceTmr, suggestTmr;
  input.addEventListener('input', () => {
    const q = input.value.trim();

    // Autocomplete suggestions
    clearTimeout(suggestTmr);
    if (q.length >= 2) {
      suggestTmr = setTimeout(async () => {
        try {
          // First: local DB suggestions
          const localMatches = Object.keys(RECIPES_DB).filter(n =>
            n.toLowerCase().includes(q.toLowerCase())
          ).slice(0, 6);

          // Also try server suggestions (includes south indian recipes added to DB)
          let serverMatches = [];
          try {
            const res = await fetch(`/api/suggest?q=${encodeURIComponent(q)}`);
            const data = await res.json();
            serverMatches = (data.suggestions || []).filter(s => !localMatches.includes(s));
          } catch(e) {}

          const allSuggestions = [...new Set([...localMatches, ...serverMatches])].slice(0, 8);

          if (!allSuggestions.length) { hideSuggestions(); return; }

          suggestBox.innerHTML = allSuggestions.map(name => {
            const d = RECIPES_DB[name];
            const emoji = d ? (d.category === 'breakfast' ? '🌅' : d.category === 'lunch' ? '☀️' : d.category === 'dinner' ? '🌙' : d.category === 'desserts' ? '🍰' : '🍽️') : '🍽️';
            const highlighted = name.replace(new RegExp(`(${q})`, 'gi'), '<mark>$1</mark>');
            return `<div class="suggest-item" data-name="${name}">${emoji} ${highlighted}</div>`;
          }).join('');
          suggestBox.classList.add('active');

          suggestBox.querySelectorAll('.suggest-item').forEach(item => {
            item.addEventListener('click', () => {
              input.value = item.dataset.name;
              hideSuggestions();
              runFullSearch(item.dataset.name);
            });
          });
        } catch(e) { hideSuggestions(); }
      }, 200);
    } else {
      hideSuggestions();
    }

    // Full search with debounce
    clearTimeout(debounceTmr);
    debounceTmr = setTimeout(() => {
      if (!q) { panel.classList.remove('active'); return; }
      runFullSearch(q);
    }, 400);
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { panel.classList.remove('active'); input.value=''; hideSuggestions(); }
    if (e.key === 'Enter') { runFullSearch(input.value.trim()); hideSuggestions(); }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-container')) hideSuggestions();
  });
}

// ── CATEGORIES PAGE ───────────────────────────────────────────
function initCategoriesPage() {
  const grid = document.querySelector('.categories-grid');
  if (!grid) return;
  let panel = document.getElementById('categoryPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'categoryPanel'; panel.className = 'recipe-list-panel';
    panel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title" id="catPanelTitle"></h2>
        <button class="panel-close" id="catPanelClose">✕</button>
      </div>
      <div class="panel-grid" id="catPanelGrid"></div>`;
    const section = document.querySelector('.categories-section');
    if (section) section.appendChild(panel);
    document.getElementById('catPanelClose').onclick = () => panel.classList.remove('active');
  }
  grid.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      if (!currentUser) { showLoginGate('browse categories'); return; }
      const cat = card.dataset.category;
      const names = {breakfast:'🌅 Breakfast',lunch:'☀️ Lunch',dinner:'🌙 Dinner',desserts:'🍰 Desserts'};
      const recipes = Object.entries(RECIPES_DB).filter(([,d]) => d.category === cat);
      document.getElementById('catPanelTitle').textContent = names[cat] || cat;
      document.getElementById('catPanelGrid').innerHTML = recipes.length ?
        recipes.map(([n,d]) => makeRecipeCard(n,d)).join('') :
        '<p style="color:var(--muted);text-align:center;padding:60px">No recipes yet!</p>';
      panel.classList.add('active');
      panel.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

// ── RECIPES PAGE ──────────────────────────────────────────────
function initRecipesPage() {
  if (!document.querySelector('.recipes-hero')) return;
  document.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.recipe-title')?.textContent?.trim();
      if (title) openRecipeModal(title);
    });
  });
  document.querySelectorAll('.view-recipe-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const title = btn.closest('.recipe-card')?.querySelector('.recipe-title')?.textContent?.trim();
      if (title) openRecipeModal(title);
    });
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.recipe-category').forEach(cat => {
        if (filter === 'all') { cat.style.display = ''; return; }
        const cards = cat.querySelectorAll('.recipe-card');
        let any = false;
        cards.forEach(c => {
          const match = c.dataset.category === filter;
          c.style.display = match ? '' : 'none';
          if (match) any = true;
        });
        cat.style.display = any ? '' : 'none';
      });
    });
  });
}

// ── CUISINES PAGE ─────────────────────────────────────────────
function initCuisinesPage() {
  const section = document.querySelector('.cuisines-section');
  if (!section) return;
  let panel = document.getElementById('cuisinePanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'cuisinePanel'; panel.className = 'recipe-list-panel';
    panel.innerHTML = `
      <div class="panel-header">
        <h2 class="panel-title" id="cuisinePanelTitle"></h2>
        <button class="panel-close" id="cuisinePanelClose">✕</button>
      </div>
      <div class="panel-grid" id="cuisinePanelGrid"></div>`;
    section.appendChild(panel);
    document.getElementById('cuisinePanelClose').onclick = () => panel.classList.remove('active');
  }
  section.querySelectorAll('.cuisine-card').forEach(card => {
    card.addEventListener('click', () => {
      if (!currentUser) { showLoginGate('browse cuisines'); return; }
      const cuisine = card.dataset.cuisine;
      const names = CUISINE_MAP[cuisine] || [];
      const titleEl = card.querySelector('.cuisine-name');
      document.getElementById('cuisinePanelTitle').textContent = titleEl?.textContent || cuisine;
      document.getElementById('cuisinePanelGrid').innerHTML = names.map(n => {
        const d = RECIPES_DB[n]; return d ? makeRecipeCard(n,d) : '';
      }).join('') || '<p style="color:var(--muted);text-align:center;padding:60px">No recipes yet!</p>';
      panel.classList.add('active');
      panel.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

// ── PROFILE PAGE ──────────────────────────────────────────────
async function renderFavorites() {
  const grid = document.getElementById('favoritesGrid');
  if (!grid) return;
  await loadFavorites();
  const stat = document.getElementById('favCount');
  if (stat) stat.textContent = userFavorites.length;
  if (!userFavorites.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <span class="empty-icon">💔</span>
        <p>No favorites yet! Explore recipes and tap the ❤️ heart button.</p>
        <a href="/recipes" class="go-explore">Explore Recipes →</a>
      </div>`;
    return;
  }
  grid.innerHTML = userFavorites.map(n => { const d = RECIPES_DB[n]; return d ? makeRecipeCard(n,d) : ''; }).join('');
}

function initProfilePage() {
  const profilePage = document.getElementById('profileHero');
  if (!profilePage) return;

  if (!currentUser) {
    // Redirect to login
    window.location.href = '/login';
    return;
  }

  // Fill user info
  document.getElementById('profileName').textContent = currentUser.name || 'FoodieBot User';
  document.getElementById('profileEmail').textContent = currentUser.email || '';

  // Profile photo
  const avatarEl = document.getElementById('profileAvatarContent');
  if (avatarEl) {
    if (currentUser.profile_photo) {
      avatarEl.innerHTML = `<img src="${currentUser.profile_photo}" alt="Profile">`;
    } else {
      avatarEl.textContent = currentUser.name ? currentUser.name[0].toUpperCase() : '👤';
    }
  }

  // Avatar upload
  const avatarInput = document.getElementById('avatarInput');
  document.getElementById('profileAvatarWrap')?.addEventListener('click', () => avatarInput?.click());
  avatarInput?.addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async ev => {
      const base64 = ev.target.result;
      try {
        const res = await fetch('/api/profile/photo', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({photo: base64})
        });
        if (res.ok) {
          if (avatarEl) avatarEl.innerHTML = `<img src="${base64}" alt="Profile">`;
          showToast('✅ Profile photo updated!');
          currentUser.profile_photo = base64;
        }
      } catch(e) { showToast('❌ Failed to update photo'); }
    };
    reader.readAsDataURL(file);
  });

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await fetch('/api/logout', {method:'POST'});
    window.location.href = '/login';
  });

  renderFavorites();
}

// ── HOME PAGE ─────────────────────────────────────────────────
function initHomePage() {
  buildHeroSlider();
  document.querySelectorAll('.quick-reply-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.dataset.message;
      const input = document.getElementById('userInput');
      if (input) { input.value = msg; sendChatMessage(msg); }
    });
  });
}

// ── CHATBOT ───────────────────────────────────────────────────
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotPopup  = document.getElementById('chatbotPopup');
const closeChatbot  = document.getElementById('closeChatbot');
const userInput     = document.getElementById('userInput');
const sendBtn       = document.getElementById('sendBtn');
const chatContainer = document.getElementById('chatContainer');
const notifBadge    = document.getElementById('notificationBadge');

chatbotToggle?.addEventListener('click', () => {
  chatbotPopup?.classList.add('active');
  if (notifBadge) notifBadge.style.display = 'none';
  setTimeout(() => userInput?.focus(), 300);
});
closeChatbot?.addEventListener('click', () => chatbotPopup?.classList.remove('active'));
userInput?.addEventListener('input', () => { if (sendBtn) sendBtn.disabled = !userInput.value.trim(); });
userInput?.addEventListener('keypress', e => { if (e.key==='Enter' && userInput.value.trim()) sendChatMessage(userInput.value.trim()); });
sendBtn?.addEventListener('click', () => { if (userInput?.value.trim()) sendChatMessage(userInput.value.trim()); });

function addMessage(text, isBot) {
  if (!chatContainer) return;
  const div = document.createElement('div');
  div.className = `message ${isBot?'bot':'user'}-message`;
  const now = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  div.innerHTML = `<div class="message-content"><p>${text}</p><span class="time">${now}</span></div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showTyping() {
  if (!chatContainer) return null;
  const div = document.createElement('div');
  div.className='message bot-message'; div.id='typingIndicator';
  div.innerHTML=`<div class="message-content"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop = chatContainer.scrollHeight;
  return div;
}

async function sendChatMessage(text) {
  if (!chatContainer) return;
  document.getElementById('quickReplies')?.remove();
  document.getElementById('typingIndicator')?.remove();
  addMessage(text, false);
  if (userInput) { userInput.value = ''; if (sendBtn) sendBtn.disabled = true; }
  const typing = showTyping();

  // Check local DB first
  const lower = text.toLowerCase();
  const localMatch = Object.entries(RECIPES_DB).find(([name]) => lower.includes(name.toLowerCase()));
  if (localMatch) {
    const [name] = localMatch;
    typing?.remove();
    addMessage(`I found a great recipe for <strong>${name}</strong>! Opening it now... 🍽️`, true);
    setTimeout(() => openRecipeModal(name), 600);
    return;
  }

  // Try Gemini AI
  if (GEMINI_KEY && GEMINI_KEY !== 'AIzaSyD_PLACEHOLDER_REPLACE_ME') {
    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({contents:[{parts:[{text:`You are FoodieBot, a friendly cooking assistant. Answer concisely in 2-3 sentences about food and cooking. Question: ${text}`}]}]})
      });
      const data = await resp.json();
      typing?.remove();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) { addMessage(reply, true); return; }
    } catch(e) {}
  }
  typing?.remove();
  fallbackResponse(text);
}

function fallbackResponse(text) {
  const lower = text.toLowerCase();
  const kws = {
    pasta:    '🍝 Try Pasta Salad — light, fresh and delicious in 20 minutes!',
    rice:     '🍚 Chicken Biryani or Sambar Rice are absolute crowd-pleasers!',
    chicken:  '🍗 Butter Chicken or Chicken Curry are top picks tonight!',
    dessert:  '🍰 Chocolate Brownie or Gulab Jamun for a sweet fix!',
    breakfast:'🌅 Try Masala Dosa or Idli for a perfect South Indian morning!',
    lunch:    '☀️ Chicken Biryani or Paneer Butter Masala for lunch!',
    dinner:   '🌙 Butter Chicken or Dal Makhani for a cozy dinner!',
    veg:      '🥗 Palak Paneer, Paneer Tikka Masala or Greek Salad!',
    spicy:    '🌶️ Try Mutton Rogan Josh or Chilli Chicken for that heat!',
    sweet:    '🍬 Gulab Jamun, Kheer or Mango Lassi are heavenly!',
    indian:   '🇮🇳 Biryani, Dal Makhani and Butter Chicken are classics!',
    italian:  '🇮🇹 Classic Veggie Pizza or Pasta for Italian vibes!',
    easy:     '⚡ Idli, Mango Lassi, Curd Rice or Lemon Rice are super easy!',
  };
  for (const [kw, resp] of Object.entries(kws)) {
    if (lower.includes(kw)) { addMessage(resp, true); return; }
  }
  addMessage("🤖 I'd love to help! Try typing a dish name like 'biryani' or ask about 'breakfast ideas'. You can also use the search bar at the top!", true);
}

// ── SOUTH INDIAN RECIPES (added for search) ───────────────────
const SOUTH_INDIAN_EXTRAS = {
  'Chicken Biryani Hyderabadi': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',time:'90 min',difficulty:'Hard',servings:6,desc:'Dum-cooked Hyderabadi style chicken biryani with saffron and fried onions.',ingredients:['1 kg basmati rice','1 kg chicken','1 cup yogurt','Saffron','Fried onions (birista)','Mint leaves','2 tbsp ginger-garlic paste','Whole spices (bay leaf, cinnamon, cloves)','Biryani masala','Ghee','Rose water'],steps:['Marinate chicken in yogurt, spices and ginger-garlic paste for 2 hours.','Fry onions till golden brown and crispy; set aside.','Parboil basmati rice till 70% done; drain.','Spread chicken in a heavy pot, layer rice on top.','Sprinkle saffron water, rose water, mint and fried onions.','Seal pot with dough or foil and dum cook on low flame for 35 minutes.','Open gently and mix from edges. Serve hot.'],video:'https://www.youtube.com/embed/ZfmqHFNABG4'},
  'Prawn Masala': {category:'dinner',badge:'dinner',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600',time:'35 min',difficulty:'Medium',servings:4,desc:'Spicy South Indian prawn curry with coconut and tangy tomatoes.',ingredients:['500g prawns (cleaned)','2 onions','2 tomatoes','1/2 cup coconut milk','Red chilli powder','Coriander powder','Turmeric','Curry leaves','Mustard seeds','Oil','Salt'],steps:['Heat oil, splutter mustard seeds and curry leaves.','Fry onions till golden, add ginger-garlic paste.','Add tomatoes and cook till oil separates.','Add chilli powder, coriander powder, turmeric; mix well.','Add prawns and cook 8 minutes on medium heat.','Pour in coconut milk and simmer 5 minutes.','Garnish with coriander and serve with rice.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Chettinad Chicken Curry': {category:'dinner',badge:'dinner',img:'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600',time:'55 min',difficulty:'Hard',servings:4,desc:'Bold and aromatic Tamil Nadu Chettinad-style chicken with freshly ground spices.',ingredients:['750g chicken','Kalpasi (stone flower)','Marathi mokku','Star anise','Fennel seeds','Black pepper','Red chillies','Coconut (grated)','Onion','Tomato','Oil'],steps:['Dry roast and grind kalpasi, marathi mokku, star anise, fennel, pepper and chillies to a fine powder.','Fry onions deep golden.','Add tomatoes and cook 5 minutes.','Add ground spice paste and sauté 3 minutes.','Add chicken pieces and coat well with masala.','Add water and simmer 30 minutes till chicken is tender.','Finish with grated coconut paste and simmer 5 more minutes.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Rava Idli': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600',time:'25 min',difficulty:'Easy',servings:4,desc:'Quick semolina idlis that need no fermentation — perfect for busy mornings.',ingredients:['2 cups semolina (rava)','1 cup sour curd','Water as needed','Salt','Mustard seeds','Curry leaves','Cashews','Ghee','Carrot (grated)','Baking soda'],steps:['Heat ghee, splutter mustard seeds, curry leaves and cashews.','Add semolina and roast 3 minutes.','Cool, mix with curd, salt and a pinch of baking soda.','Add grated carrot; adjust batter with water.','Rest batter 10 minutes.','Pour into greased idli molds.','Steam 12 minutes. Serve with coconut chutney.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Pesarattu': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600',time:'20 min',difficulty:'Easy',servings:3,desc:'Andhra green moong dal crepes — healthy, protein-rich and crispy.',ingredients:['1 cup whole green moong dal','Green chillies','Ginger','Cumin seeds','Onion (chopped)','Salt','Oil'],steps:['Soak moong dal overnight or 6 hours.','Drain and grind with green chilli and ginger to a coarse batter.','Add cumin seeds, salt and mix.','Heat a non-stick tawa and spread batter thin.','Top with chopped onions, press gently.','Drizzle oil on edges and cook crisp.','Serve with ginger chutney.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Murukku': {category:'starters',badge:'starters',img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',time:'45 min',difficulty:'Medium',servings:8,desc:'Crunchy spiral rice flour savory snack — a South Indian festive classic.',ingredients:['2 cups rice flour','1/2 cup urad dal flour','Sesame seeds','Cumin seeds','Red chilli powder','Asafoetida','Butter','Salt','Oil for frying','Water'],steps:['Mix rice flour, urad dal flour, sesame seeds, cumin, chilli powder and asafoetida.','Add butter and mix till crumbly.','Add water gradually to form a firm dough.','Fill murukku press and press spirals directly into hot oil.','Fry on medium flame till golden and crisp.','Drain on paper. Cool before storing.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Appam': {category:'breakfast',badge:'breakfast',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600',time:'30 min',difficulty:'Medium',servings:4,desc:'Lacy Kerala rice hoppers with soft center and crispy edges.',ingredients:['2 cups raw rice (soaked 4 hrs)','1/2 cup cooked rice','1/4 cup coconut milk','Yeast','Sugar','Salt'],steps:['Grind soaked raw rice and cooked rice together finely.','Add dissolved yeast and sugar; mix and ferment overnight.','Next morning add coconut milk and salt.','Heat appam pan, pour one ladle of batter.','Swirl to spread thin on edges.','Cover and cook 2 minutes till center is soft and edges are crisp.','Serve with coconut stew or egg curry.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Chicken 65': {category:'starters',badge:'starters',img:'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600',time:'30 min',difficulty:'Medium',servings:4,desc:'Fiery deep-fried chicken starter from Chennai — restaurant-style.',ingredients:['500g boneless chicken','Red chilli powder','Garam masala','Ginger-garlic paste','Cornflour','Egg','Curry leaves','Red food color (optional)','Lemon juice','Oil'],steps:['Mix chicken with chilli powder, garam masala, ginger-garlic, cornflour, egg, lemon juice and marinate 30 min.','Deep fry in hot oil till crispy and golden.','Heat 1 tbsp oil in another pan.','Add curry leaves and fried chicken.','Toss on high flame for 1 minute.','Serve hot with onion and lemon wedges.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Kothu Parotta': {category:'dinner',badge:'dinner',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600',time:'30 min',difficulty:'Medium',servings:3,desc:'Street-style shredded parotta tossed with spicy egg and vegetable masala.',ingredients:['4 flaky parottas','2 eggs','Onion','Tomato','Green chilli','Curry leaves','Salna (thin curry) or water','Garam masala','Oil','Salt','Coriander'],steps:['Tear parottas into small pieces.','Heat oil, sauté onion, green chilli and curry leaves.','Add tomato and cook 3 minutes.','Add garam masala and a splash of salna.','Add eggs and scramble into masala.','Add parotta pieces and toss vigorously on high flame.','Cook till masala coats everything well. Serve hot.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
  'Avial': {category:'lunch',badge:'lunch',img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600',time:'35 min',difficulty:'Medium',servings:5,desc:'Kerala mixed vegetable coconut curry — a festival staple.',ingredients:['Mixed vegetables (raw banana, drum stick, yam, carrot, beans)','1 cup grated coconut','Green chillies','Cumin seeds','Curd (yogurt)','Curry leaves','Coconut oil','Salt','Turmeric'],steps:['Cut all vegetables in 2-inch batons.','Cook vegetables with salt and turmeric till just tender.','Grind coconut, green chilli and cumin to a coarse paste.','Add coconut paste to vegetables and mix.','Cook 3 minutes on low flame.','Remove from heat, stir in beaten curd.','Finish with coconut oil and curry leaves. Do not boil after adding curd.'],video:'https://www.youtube.com/embed/aqz-KE-bpKQ'},
};
// Merge into main DB
Object.assign(RECIPES_DB, SOUTH_INDIAN_EXTRAS);

// ── REVIEWS SYSTEM ────────────────────────────────────────────
const DEFAULT_REVIEWS = {
  'Chicken Biryani': [
    {user_name:'Priya S.',rating:5,comment:'This biryani recipe is absolutely amazing! The layers are perfect and the aroma fills the whole house. My family loved it!',created_at:'2026-02-15'},
    {user_name:'Rajan M.',rating:4,comment:'Great recipe! I used a little less chilli and it was still full of flavour. Will definitely make again.',created_at:'2026-02-20'},
    {user_name:'Aisha K.',rating:5,comment:'Best biryani I have ever made at home. The dum cooking trick makes all the difference.',created_at:'2026-03-01'},
  ],
  'Masala Dosa': [
    {user_name:'Kavitha R.',rating:5,comment:'Perfectly crispy on the outside and soft inside. The potato filling is spot on!',created_at:'2026-01-28'},
    {user_name:'Dev P.',rating:4,comment:'Took me a few tries to get the batter right but once I did, it was restaurant quality!',created_at:'2026-02-10'},
  ],
  'Butter Chicken': [
    {user_name:'Mehul T.',rating:5,comment:'Creamy, rich and absolutely delicious. This is my go-to dinner party recipe now.',created_at:'2026-02-05'},
    {user_name:'Sara L.',rating:4,comment:'The sauce is incredible! I added a bit more cream and it was perfect.',created_at:'2026-02-18'},
  ],
  'Gulab Jamun': [
    {user_name:'Ananya B.',rating:5,comment:'Melt in your mouth perfection! I made these for Diwali and everyone was asking for the recipe.',created_at:'2026-02-22'},
    {user_name:'Kiran J.',rating:5,comment:'The rose water syrup makes these so special. Better than any sweet shop!',created_at:'2026-03-05'},
  ],
};

async function loadReviews(recipeName) {
  // Load from server
  let reviews = [];
  try {
    const res = await fetch(`/api/reviews?recipe=${encodeURIComponent(recipeName)}`);
    const data = await res.json();
    if (data.success) reviews = data.reviews;
  } catch(e) {}

  // Merge with default reviews for well-known recipes
  const defaults = DEFAULT_REVIEWS[recipeName] || [];
  return [...defaults, ...reviews];
}

function renderStars(rating, interactive = false, onRate = null) {
  if (interactive) {
    return [1,2,3,4,5].map(i => `<span class="star-interactive" data-val="${i}" style="cursor:pointer;font-size:1.3rem;color:${i<=rating?'#f59e0b':'#d1d5db'}">★</span>`).join('');
  }
  const filled = Math.round(rating);
  return [1,2,3,4,5].map(i => `<span style="color:${i<=filled?'#f59e0b':'#d1d5db'};font-size:1rem">★</span>`).join('');
}

function getAverageRating(reviews) {
  if (!reviews.length) return 0;
  return reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
}

async function buildReviewsSection(recipeName) {
  const reviews = await loadReviews(recipeName);
  const avg = getAverageRating(reviews);
  const avgStr = reviews.length ? avg.toFixed(1) : '—';

  const html = `
    <div class="reviews-section" id="reviewsSection">
      <div class="reviews-header">
        <h3 class="modal-section-title">⭐ Reviews & Ratings</h3>
        <div class="reviews-summary">
          <span class="avg-rating">${avgStr}</span>
          <span class="avg-stars">${reviews.length ? renderStars(avg) : ''}</span>
          <span class="review-count">${reviews.length} review${reviews.length!==1?'s':''}</span>
        </div>
      </div>
      <div class="reviews-list" id="reviewsList">
        ${reviews.length ? reviews.map(r => `
          <div class="review-card">
            <div class="review-top">
              <span class="reviewer-avatar">${r.user_name[0].toUpperCase()}</span>
              <div class="reviewer-info">
                <span class="reviewer-name">${r.user_name}</span>
                <span class="reviewer-date">${typeof r.created_at === 'string' ? r.created_at.split('T')[0] : r.created_at}</span>
              </div>
              <div class="reviewer-stars">${renderStars(r.rating)}</div>
            </div>
            <p class="review-comment">${r.comment}</p>
          </div>`).join('') : '<p class="no-reviews">No reviews yet. Be the first to review!</p>'}
      </div>
      <div class="add-review-box" id="addReviewBox">
        <h4>Write a Review</h4>
        <div class="star-picker" id="starPicker">
          ${renderStars(0, true)}
        </div>
        <p class="star-hint" id="starHint">Click a star to rate</p>
        <textarea id="reviewText" placeholder="Share your experience with this recipe..." rows="3"></textarea>
        ${!currentUser ? '<input type="text" id="reviewGuestName" placeholder="Your name (optional)" class="review-name-input">' : ''}
        <button class="submit-review-btn" id="submitReviewBtn">Submit Review</button>
        <div class="review-msg" id="reviewMsg"></div>
      </div>
    </div>`;
  return html;
}

let selectedRating = 0;

async function injectReviews(recipeName) {
  const existing = document.getElementById('reviewsSection');
  if (existing) existing.remove();
  const modalBody = document.querySelector('#globalRecipeModal .modal-body-wrap');
  if (!modalBody) return;
  const html = await buildReviewsSection(recipeName);
  modalBody.insertAdjacentHTML('beforeend', html);

  // Star picker interaction
  selectedRating = 0;
  const starPicker = document.getElementById('starPicker');
  if (starPicker) {
    starPicker.querySelectorAll('.star-interactive').forEach(star => {
      star.addEventListener('mouseover', () => {
        const val = parseInt(star.dataset.val);
        starPicker.querySelectorAll('.star-interactive').forEach((s,i) => {
          s.style.color = i < val ? '#f59e0b' : '#d1d5db';
        });
      });
      star.addEventListener('mouseleave', () => {
        starPicker.querySelectorAll('.star-interactive').forEach((s,i) => {
          s.style.color = i < selectedRating ? '#f59e0b' : '#d1d5db';
        });
      });
      star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.val);
        document.getElementById('starHint').textContent = ['','Poor','Fair','Good','Very Good','Excellent'][selectedRating] + ' (' + selectedRating + '/5)';
        starPicker.querySelectorAll('.star-interactive').forEach((s,i) => {
          s.style.color = i < selectedRating ? '#f59e0b' : '#d1d5db';
        });
      });
    });
  }

  document.getElementById('submitReviewBtn')?.addEventListener('click', async () => {
    const comment = document.getElementById('reviewText')?.value.trim();
    const guestName = document.getElementById('reviewGuestName')?.value.trim();
    const msg = document.getElementById('reviewMsg');
    if (!selectedRating) { msg.textContent = '⭐ Please select a rating first!'; return; }
    if (!comment || comment.length < 5) { msg.textContent = '✍️ Please write at least a short review.'; return; }
    msg.textContent = 'Submitting...';
    try {
      const res = await fetch('/api/reviews/add', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({recipe_name: recipeName, comment, rating: selectedRating, user_name: guestName || ''})
      });
      const data = await res.json();
      if (data.success) {
        msg.textContent = '✅ Thank you for your review!';
        msg.style.color = '#16a34a';
        document.getElementById('reviewText').value = '';
        if (document.getElementById('reviewGuestName')) document.getElementById('reviewGuestName').value = '';
        selectedRating = 0;
        // Refresh reviews
        setTimeout(() => injectReviews(recipeName), 800);
      } else {
        msg.textContent = '❌ ' + (data.error || 'Failed to submit');
      }
    } catch(e) { msg.textContent = '❌ Connection error'; }
  });
}

// Patch openRecipeModal to inject reviews
const _origOpen = openRecipeModal;
window.openRecipeModal = function(name) {
  _origOpen(name);
  setTimeout(() => injectReviews(name), 200);
};

// ── ANIMATIONS ────────────────────────────────────────────────
function initAnimations() {
  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feature-card, .category-card, .cuisine-card, .recipe-card, .footer-brand, .footer-links, .footer-contact').forEach(el => {
    el.classList.add('animate-ready');
    observer.observe(el);
  });

  // Stagger animations for grid items
  document.querySelectorAll('.features-grid .feature-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
  });
  document.querySelectorAll('.categories-grid .category-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 60}ms`;
  });
  document.querySelectorAll('.recipes-grid .recipe-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 50}ms`;
  });
}

// ── INIT ──────────────────────────────────────────────────────
function initPage() {
  initSearch();
  initHomePage();
  initCategoriesPage();
  initRecipesPage();
  initCuisinesPage();
  initProfilePage();
  initAnimations();
}