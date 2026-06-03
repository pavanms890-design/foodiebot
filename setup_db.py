# ============================================================
# setup_db.py  —  FoodieBot Database Setup Script
# Run this ONCE to create the database and insert all recipes.
# Command:  python setup_db.py
#
# After running this, you will have foodie.db in your project
# folder. Then run:  python app.py
# ============================================================

import sqlite3
import os

DB_PATH = 'foodie.db'


def create_tables(conn):
    """Creates all 4 tables if they don't already exist."""
    cur = conn.cursor()
    cur.execute('PRAGMA foreign_keys = ON')

    # ---- TABLE 1: categories ----
    cur.execute('''
        CREATE TABLE IF NOT EXISTS categories (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            name        TEXT    NOT NULL UNIQUE,
            description TEXT,
            image_url   TEXT
        )
    ''')

    # ---- TABLE 2: recipes ----
    cur.execute('''
        CREATE TABLE IF NOT EXISTS recipes (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            name        TEXT    NOT NULL UNIQUE,
            category_id INTEGER NOT NULL,
            description TEXT,
            thumbnail   TEXT,
            cook_time   TEXT,
            difficulty  TEXT    CHECK(difficulty IN ('Easy', 'Medium', 'Hard')),
            servings    INTEGER DEFAULT 4,
            video_url   TEXT,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        )
    ''')

    # ---- TABLE 3: ingredients ----
    cur.execute('''
        CREATE TABLE IF NOT EXISTS ingredients (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            recipe_id   INTEGER NOT NULL,
            ingredient  TEXT    NOT NULL,
            order_num   INTEGER DEFAULT 0,
            FOREIGN KEY (recipe_id) REFERENCES recipes(id)
        )
    ''')

    # ---- TABLE 4: steps ----
    cur.execute('''
        CREATE TABLE IF NOT EXISTS steps (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            recipe_id   INTEGER NOT NULL,
            step_number INTEGER NOT NULL,
            instruction TEXT    NOT NULL,
            FOREIGN KEY (recipe_id) REFERENCES recipes(id)
        )
    ''')

    conn.commit()
    print('✅ All 4 tables created successfully')


def insert_all_recipes(conn):
    """Inserts categories and all 40 recipes from the original app.py."""
    cur = conn.cursor()

    # ---- Step 1: Insert the 4 categories ----
    categories = [
        ('breakfast', 'Morning meals to start your day',
         'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800'),
        ('lunch',     'Perfect midday meals to keep you energized',
         'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'),
        ('dinner',    'End your day with satisfying evening dishes',
         'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800'),
        ('desserts',  'Sweet treats and delightful desserts',
         'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800'),
    ]
    cur.executemany(
        'INSERT OR IGNORE INTO categories (name, description, image_url) VALUES (?,?,?)',
        categories
    )
    conn.commit()
    print('✅ Categories inserted')

    # ---- Step 2: Build a category-name → id map ----
    cur.execute('SELECT id, name FROM categories')
    cat_map = {row[1]: row[0] for row in cur.fetchall()}

    # ---- Step 3: Helper function to insert one recipe ----
    def add_recipe(name, category, desc, thumb, cook_time, diff, servings, video,
                   ingredients, steps):
        cur.execute('''
            INSERT OR IGNORE INTO recipes
            (name, category_id, description, thumbnail, cook_time,
             difficulty, servings, video_url)
            VALUES (?,?,?,?,?,?,?,?)
        ''', (name, cat_map[category], desc, thumb, cook_time, diff, servings, video))

        cur.execute('SELECT id FROM recipes WHERE name = ?', (name,))
        row = cur.fetchone()
        if not row:
            return   # already existed, skip
        rid = row[0]

        cur.executemany(
            'INSERT OR IGNORE INTO ingredients (recipe_id, ingredient, order_num) VALUES (?,?,?)',
            [(rid, ing, i + 1) for i, ing in enumerate(ingredients)]
        )
        cur.executemany(
            'INSERT OR IGNORE INTO steps (recipe_id, step_number, instruction) VALUES (?,?,?)',
            [(rid, i + 1, s) for i, s in enumerate(steps)]
        )

    # ============================================================
    # ALL 40 RECIPES
    # ============================================================

    # ---------- BREAKFAST (10) ----------
    add_recipe(
        name='Masala Dosa', category='breakfast',
        desc='A crispy South Indian crepe made from fermented rice and lentil batter, filled with spiced potato masala.',
        thumb='https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80',
        cook_time='30 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/cC-7x8dT3qM',
        ingredients=[
            '2 cups Dosa batter (rice + urad dal, fermented overnight)',
            '3 medium Potatoes (boiled and mashed)', '2 tbsp Oil or ghee',
            '1 tsp Mustard seeds', '10-12 Curry leaves', '1 Onion (finely chopped)',
            '1 tsp Turmeric powder', 'Salt to taste',
        ],
        steps=[
            'Heat a non-stick pan on medium heat and grease lightly with oil',
            'Pour a ladle of dosa batter and spread in a thin circular motion',
            'Drizzle oil around the edges and let it cook until golden and crispy',
            'In a separate pan, heat oil and splutter mustard seeds, add curry leaves and onions',
            'Add turmeric and mashed potatoes, mix well to make the masala',
            'Place 2 spoonfuls of potato masala in the center of the dosa',
            'Fold the dosa over the masala and serve hot with coconut chutney and sambar',
        ]
    )

    add_recipe(
        name='Idli', category='breakfast',
        desc='Soft, fluffy steamed rice cakes — a healthy South Indian breakfast loved by all ages.',
        thumb='https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=4,
        video='https://www.youtube.com/embed/iHh1k0n_gus',
        ingredients=[
            '2 cups Idli batter (parboiled rice + urad dal, fermented)',
            '1/2 tsp Salt', 'Water as needed', 'Oil for greasing',
        ],
        steps=[
            'Grease each idli plate mold lightly with oil',
            'Pour fermented batter into each mold filling 3/4 full',
            'Add water to the steamer and bring to a boil',
            'Place idli stand in the steamer and close the lid',
            'Steam for 10-12 minutes until a toothpick comes out clean',
            'Let cool for 2 minutes, then scoop out gently',
            'Serve hot with coconut chutney and sambar',
        ]
    )

    add_recipe(
        name='Pongal', category='breakfast',
        desc='A comforting South Indian dish of rice and lentils cooked together and tempered with ghee, pepper and cashews.',
        thumb='https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
        cook_time='25 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/pPfQjHnxe5E',
        ingredients=[
            '1 cup Rice', '1/2 cup Moong dal (yellow lentils)', '3 tbsp Ghee',
            '1 tsp Black pepper (crushed)', '1 tsp Cumin seeds', '10 Cashews',
            '1 inch Ginger (grated)', 'Salt to taste', '3 cups Water',
        ],
        steps=[
            'Dry roast moong dal until light golden and aromatic',
            'Pressure cook rice and moong dal together with 3 cups water for 3 whistles',
            'Mash the cooked rice-dal mixture well with a spatula',
            'In a pan, heat ghee until hot',
            'Add cumin seeds, crushed pepper, ginger, and cashews — fry until cashews turn golden',
            'Pour this tempering over the rice-dal mixture',
            'Mix well, adjust salt, and serve hot with coconut chutney and sambar',
        ]
    )

    add_recipe(
        name='Upma', category='breakfast',
        desc='A savory South Indian semolina porridge tempered with mustard seeds, curry leaves and colorful vegetables.',
        thumb='https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/RLvvlKHy8u4',
        ingredients=[
            '1 cup Semolina (rava/sooji)', '1 tsp Mustard seeds', '10 Curry leaves',
            '1 Onion (chopped)', '2 Green chillies (slit)',
            '1/2 cup Mixed vegetables (carrot, peas)', '2 cups Water',
            '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Dry roast semolina in a pan on medium heat until light golden and aromatic — set aside',
            'In the same pan, heat oil and add mustard seeds; let them splutter',
            'Add curry leaves, green chillies, and onions — sauté until onions are translucent',
            'Add vegetables and cook for 3 minutes',
            'Pour 2 cups of water, add salt, and bring to a boil',
            'Gradually add roasted semolina while stirring continuously to avoid lumps',
            'Cover and cook on low heat for 2-3 minutes until fluffy; serve hot',
        ]
    )

    add_recipe(
        name='Puri', category='breakfast',
        desc='Deep-fried fluffy Indian bread made from whole wheat flour — best enjoyed with potato curry or halwa.',
        thumb='https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
        cook_time='30 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/dMaOU8iRLnQ',
        ingredients=[
            '2 cups Whole wheat flour (atta)', '1/2 tsp Salt', '1 tsp Oil',
            'Water as needed (approx 3/4 cup)', 'Oil for deep frying',
        ],
        steps=[
            'Combine wheat flour, salt, and 1 tsp oil in a bowl',
            'Add water gradually and knead into a firm, smooth dough',
            'Rest the dough covered for 15-20 minutes',
            'Divide into small equal-sized balls',
            'Roll each ball into a thin circle (3-4 inches diameter)',
            'Heat oil in a deep pan to 180°C (350°F)',
            'Slide one puri into oil; press gently with a slotted spoon until it puffs up golden',
        ]
    )

    add_recipe(
        name='Maggi', category='breakfast',
        desc="India's beloved 2-minute instant noodles — a quick comfort meal made even better with vegetables.",
        thumb='https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&q=80',
        cook_time='5 minutes', diff='Easy', servings=1,
        video='https://www.youtube.com/embed/LwscrUbV3Nc',
        ingredients=[
            '1 packet Maggi noodles', '2 cups Water',
            '1/2 cup Mixed vegetables (carrot, peas — optional)',
            '1 Maggi masala sachet (included in pack)', '1 tsp Butter (optional)', '1 tsp Oil',
        ],
        steps=[
            'Bring 2 cups of water to a boil in a pan',
            'Add 1 tsp oil and the chopped vegetables if using',
            'Cook vegetables for 2 minutes',
            'Add Maggi noodles (break them if preferred)',
            'Add the masala sachet and stir well',
            'Cook for exactly 2 minutes on medium heat, stirring occasionally',
            'Add butter if desired and serve immediately while hot',
        ]
    )

    add_recipe(
        name='Akki Rotti', category='breakfast',
        desc='A crispy Karnataka rice flour flatbread packed with coconut, onions, and spices — a traditional breakfast favorite.',
        thumb='https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
        cook_time='25 minutes', diff='Medium', servings=2,
        video='https://www.youtube.com/embed/6O5rTeMGFGI',
        ingredients=[
            '2 cups Rice flour', '1 Onion (finely chopped)', '3 tbsp Grated coconut',
            '2 tbsp Coriander leaves (chopped)', '2 Green chillies (finely chopped)',
            'Salt to taste', 'Water as needed', 'Oil for cooking',
        ],
        steps=[
            'Mix rice flour, onion, coconut, coriander, green chillies, and salt in a bowl',
            'Add water gradually and knead into a soft, pliable dough',
            'Divide into lemon-sized balls',
            'Grease a tawa (griddle) and spread a dough ball thin using wet fingers',
            'Cook on medium heat with oil around the edges until one side is golden',
            'Flip and cook the other side until crispy',
            'Serve hot with coconut chutney or butter',
        ]
    )

    add_recipe(
        name='Banana Oatmeal', category='breakfast',
        desc='A nutritious and filling oatmeal bowl topped with banana slices, honey, and nuts for a healthy start.',
        thumb='https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=800&q=80',
        cook_time='10 minutes', diff='Easy', servings=1,
        video='https://www.youtube.com/embed/vNXd9gWKCNc',
        ingredients=[
            '1 cup Rolled oats', '1.5 cups Milk or water', '1 Banana (sliced)',
            '1 tbsp Honey', '1 tbsp Chopped nuts (almonds, walnuts)',
            '1/4 tsp Cinnamon powder', 'A pinch of Salt',
        ],
        steps=[
            'Bring milk or water to a gentle boil in a saucepan',
            'Add oats and a pinch of salt; stir well',
            'Cook on medium heat for 5 minutes, stirring occasionally, until thick and creamy',
            'Pour into a bowl and top with banana slices',
            'Drizzle honey over the top',
            'Sprinkle chopped nuts and cinnamon',
            'Serve warm immediately',
        ]
    )

    add_recipe(
        name='Bisibele Bath', category='breakfast',
        desc='A hearty Karnataka one-pot dish of rice, lentils, and vegetables cooked together with aromatic spices.',
        thumb='https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
        cook_time='45 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/HRu4GRnYJrI',
        ingredients=[
            '1 cup Rice', '1/2 cup Toor dal (pigeon peas)', '1 cup Mixed vegetables',
            '2 tbsp Bisibele bath powder', '1 small ball Tamarind (soaked)',
            '3 tbsp Ghee', '10 Cashews', '1 tsp Mustard seeds', 'Salt to taste',
        ],
        steps=[
            'Pressure cook rice and dal together with 4 cups water for 4 whistles',
            'Cook vegetables separately until soft',
            'Extract tamarind juice and simmer with bisibele bath powder for 10 minutes',
            'Combine cooked rice-dal, vegetables, and tamarind mixture in a large pot',
            'Mix well and cook on low heat for 10 minutes, adding water if too thick',
            'In a pan, heat ghee and fry mustard seeds and cashews until golden',
            'Pour tempering over bisibele bath and serve hot with papad and raita',
        ]
    )

    add_recipe(
        name='Lemon Rice', category='breakfast',
        desc='A tangy South Indian rice dish flavored with lemon juice, mustard seeds, and turmeric — quick and delicious.',
        thumb='https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
        cook_time='15 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/5-aCn9KKxIc',
        ingredients=[
            '2 cups Cooked rice (cooled)', '2 tbsp Lemon juice', '1 tsp Mustard seeds',
            '1 tsp Chana dal', '10 Curry leaves', '2 Dried red chillies',
            '1/2 tsp Turmeric powder', '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Heat oil in a pan and splutter mustard seeds',
            'Add chana dal and fry until light golden',
            'Add curry leaves and dried red chillies; fry for 30 seconds',
            'Add turmeric and stir for a few seconds',
            'Add the cooked rice and mix gently until evenly coated with the tempering',
            'Squeeze lemon juice over the rice and add salt',
            'Mix well and serve warm or at room temperature',
        ]
    )

    # ---------- LUNCH (10) ----------
    add_recipe(
        name='Sambar Rice', category='lunch',
        desc='A classic South Indian comfort meal — fluffy rice mixed with tangy, vegetable-laden sambar.',
        thumb='https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=800&q=80',
        cook_time='40 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/AYpBplMIxgM',
        ingredients=[
            '2 cups Rice (cooked)', '1 cup Toor dal', '1 cup Mixed vegetables (drumstick, brinjal, tomato)',
            '2 tbsp Sambar powder', '1 small ball Tamarind', '1 tsp Mustard seeds',
            '10 Curry leaves', '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Cook toor dal with 2 cups water until soft; mash well',
            'Soak tamarind in warm water and extract juice',
            'Cook vegetables in tamarind juice for 10 minutes',
            'Add mashed dal and sambar powder; mix well',
            'Simmer for 15 minutes until sambar thickens',
            'Temper with mustard seeds and curry leaves in hot oil',
            'Pour sambar over hot cooked rice and serve with papad',
        ]
    )

    add_recipe(
        name='Chicken Biryani', category='lunch',
        desc='A fragrant and flavorful one-pot rice dish with marinated chicken, aromatic spices, and caramelized onions.',
        thumb='https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
        cook_time='60 minutes', diff='Hard', servings=4,
        video='https://www.youtube.com/embed/fd6TuRUhOWo',
        ingredients=[
            '500g Chicken pieces', '2 cups Basmati rice (soaked 30 min)', '2 Onions (sliced thin)',
            '1/2 cup Yogurt', '2 tsp Biryani masala', '1 tsp Garam masala',
            '1 tsp Red chilli powder', '1/2 tsp Turmeric', '4 tbsp Oil',
            'Whole spices: bay leaf, cardamom, cloves, cinnamon', 'Salt to taste',
        ],
        steps=[
            'Marinate chicken in yogurt, biryani masala, red chilli, turmeric for 30 minutes',
            'Fry sliced onions in oil until golden brown and crispy; remove half for garnish',
            'In the same oil, add whole spices and fry for 1 minute',
            'Add marinated chicken and cook on high heat for 10 minutes',
            'Meanwhile, parboil rice until 70% cooked; drain and set aside',
            'Layer half the rice over the chicken, then remaining rice on top',
            'Cover tightly and dum cook on low heat for 20 minutes; serve garnished with fried onions',
        ]
    )

    add_recipe(
        name='Rasam Rice', category='lunch',
        desc='A soothing South Indian soup-like dish — thin, tangy, and peppery rasam served over steamed rice.',
        thumb='https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
        cook_time='25 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/ZeE6MyTUJZ8',
        ingredients=[
            '2 cups Cooked rice', '2 Tomatoes (chopped)', '1 tsp Black pepper (crushed)',
            '1 tsp Cumin seeds', '1/2 tsp Turmeric', '2 tbsp Tamarind juice',
            '1 tsp Rasam powder', '10 Curry leaves', '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Heat oil in a pan, add cumin seeds and let them splutter',
            'Add curry leaves and tomatoes; cook until tomatoes are mushy',
            'Add tamarind juice and 3 cups of water; bring to a boil',
            'Add rasam powder, pepper, turmeric, and salt',
            'Simmer on low heat for 15 minutes until rasam is thin and aromatic',
            'Adjust sourness and salt',
            'Serve hot rasam poured over steamed rice with a side of papad',
        ]
    )

    add_recipe(
        name='Mutton Biryani', category='lunch',
        desc='A slow-cooked royal biryani with tender mutton pieces, saffron, and fragrant basmati rice.',
        thumb='https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
        cook_time='90 minutes', diff='Hard', servings=6,
        video='https://www.youtube.com/embed/OiG0dn73338',
        ingredients=[
            '750g Mutton pieces', '3 cups Basmati rice', '3 Onions (sliced)',
            '1 cup Yogurt', '3 tsp Biryani masala', 'A few Saffron strands',
            '4 tbsp Ghee', '2 tbsp Oil', 'Whole spices', 'Salt to taste',
        ],
        steps=[
            'Marinate mutton in yogurt, biryani masala, and salt for at least 1 hour',
            'Fry onions in ghee + oil until deep golden brown',
            'Add mutton and cook on high heat for 15 minutes',
            'Add 1 cup water, cover and cook on low heat for 45 minutes until mutton is tender',
            'Parboil rice until 70% cooked, drain',
            'Layer rice over mutton; sprinkle saffron milk over top layer',
            'Seal the pot with dough or foil and dum cook for 30 minutes on lowest flame',
        ]
    )

    add_recipe(
        name='Ragi Ball', category='lunch',
        desc='A nutritious Karnataka staple — dense finger millet balls eaten with sambar or spicy chutney.',
        thumb='https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/Wx3YJbQdMIY',
        ingredients=[
            '2 cups Ragi (finger millet) flour', '2.5 cups Water', 'Salt to taste',
        ],
        steps=[
            'Bring water to a rolling boil in a pan and add salt',
            'Gradually add ragi flour while stirring vigorously to avoid lumps',
            'Reduce heat to low and keep stirring for 5-7 minutes until the mixture thickens',
            'The dough is ready when it leaves the sides of the pan cleanly',
            'Remove from heat and let cool slightly for 2 minutes',
            'Wet your hands with water and shape into smooth round balls',
            'Serve hot with sambar, rasam, or green chutney',
        ]
    )

    add_recipe(
        name='Veggie Bowl Salad', category='lunch',
        desc='A fresh and colorful bowl loaded with roasted vegetables, greens, chickpeas, and a tangy dressing.',
        thumb='https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/6LSf2drj5as',
        ingredients=[
            '1 cup Chickpeas (cooked or canned)', '1 cup Mixed greens',
            '1 Bell pepper (roasted)', '1 Zucchini (roasted)', '1 Carrot (grated)',
            '2 tbsp Olive oil', '1 tbsp Lemon juice', '1 tsp Cumin powder',
            'Salt and pepper to taste',
        ],
        steps=[
            'Roast bell pepper and zucchini with 1 tbsp olive oil at 200°C for 15 minutes',
            'In a large bowl, arrange mixed greens as the base',
            'Add chickpeas, roasted vegetables, and grated carrot',
            'In a small bowl whisk remaining olive oil, lemon juice, cumin, salt and pepper',
            'Drizzle dressing over the salad',
            'Toss gently to coat everything evenly',
            'Serve immediately for maximum freshness',
        ]
    )

    add_recipe(
        name='Fish Curry', category='lunch',
        desc='A spicy and tangy South Indian fish curry simmered in coconut and tamarind gravy.',
        thumb='https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
        cook_time='35 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/4fhiMwOMBNI',
        ingredients=[
            '500g Fish fillets (cut into pieces)', '1 Onion (finely chopped)',
            '2 Tomatoes (chopped)', '1/2 cup Coconut milk', '2 tbsp Tamarind juice',
            '2 tsp Chilli powder', '1 tsp Turmeric', '2 tsp Coriander powder',
            '10 Curry leaves', '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Heat oil in a pan and sauté onions until golden brown',
            'Add curry leaves, tomatoes, and cook until tomatoes break down',
            'Add chilli powder, turmeric, coriander powder and fry for 2 minutes',
            'Add tamarind juice and 1 cup water; bring to a boil',
            'Add fish pieces gently and cook on medium heat for 10 minutes',
            'Pour in coconut milk and simmer on low heat for 5 more minutes',
            'Adjust salt and serve with steamed rice',
        ]
    )

    add_recipe(
        name='Mutton Sambar', category='lunch',
        desc='A rich and flavorful Karnataka-style mutton sambar with tender meat and aromatic spices.',
        thumb='https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
        cook_time='60 minutes', diff='Hard', servings=4,
        video='https://www.youtube.com/embed/k9RtGDHjklc',
        ingredients=[
            '300g Mutton (small pieces)', '1 cup Toor dal', '2 Onions', '2 Tomatoes',
            '2 tbsp Sambar powder', '1 tbsp Tamarind juice', '1 tsp Garam masala',
            '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Pressure cook mutton with salt and turmeric for 4-5 whistles until tender',
            'Cook toor dal until mushy; mash well',
            'Sauté onions and tomatoes in oil until soft',
            'Add sambar powder, garam masala and fry for 2 minutes',
            'Add mashed dal, cooked mutton with its stock, and tamarind juice',
            'Simmer for 20 minutes until sambar thickens and flavors meld',
            'Serve hot with rice or idli',
        ]
    )

    add_recipe(
        name='Vegetable Pulao', category='lunch',
        desc='A fragrant one-pot rice dish cooked with colorful vegetables and whole spices.',
        thumb='https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
        cook_time='30 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/bDMRzrdEJvA',
        ingredients=[
            '1.5 cups Basmati rice (soaked)', '1 cup Mixed vegetables (carrot, beans, peas)',
            '1 Onion (sliced)', '1 tsp Ginger-garlic paste', 'Whole spices (bay leaf, cardamom, cloves)',
            '2 tbsp Ghee', 'Salt to taste', '3 cups Water',
        ],
        steps=[
            'Heat ghee in a pressure cooker and add whole spices',
            'Add sliced onion and fry until translucent',
            'Add ginger-garlic paste and cook for 1 minute',
            'Add mixed vegetables and stir for 3 minutes',
            'Add drained rice and stir gently to coat with ghee',
            'Add 3 cups water and salt; close the cooker',
            'Pressure cook for 2 whistles; let steam release naturally; fluff and serve',
        ]
    )

    add_recipe(
        name='Jeera Rice', category='lunch',
        desc='Simple and aromatic cumin-flavored steamed rice — a classic Indian side dish.',
        thumb='https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/AYpBplMIxgM0',
        ingredients=[
            '1 cup Basmati rice (soaked 20 min)', '1 tsp Cumin seeds (jeera)',
            '1 tbsp Ghee', '2 cups Water', 'Salt to taste',
        ],
        steps=[
            'Heat ghee in a pan and add cumin seeds; let them splutter',
            'Add drained rice and stir gently for 2 minutes',
            'Add 2 cups water and salt; bring to a boil',
            'Cover and cook on lowest flame for 12-15 minutes',
            'Turn off heat and let steam for 5 more minutes',
            'Fluff with a fork and serve with any dal or curry',
        ]
    )

    # ---------- DINNER (10) ----------
    add_recipe(
        name='Chapati Dal', category='dinner',
        desc='Soft whole wheat flatbreads served with a comforting yellow dal — a classic Indian dinner.',
        thumb='https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
        cook_time='35 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/3fMkn5pMtaQ',
        ingredients=[
            '2 cups Whole wheat flour', '1 cup Yellow dal (moong or toor)', '1 Onion (chopped)',
            '2 Tomatoes (chopped)', '1 tsp Turmeric', '1 tsp Cumin seeds',
            '1 tsp Garam masala', '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Cook dal with 3 cups water and turmeric until very soft; mash partially',
            'Sauté onions and tomatoes in oil until mushy',
            'Add cumin, garam masala and cook for 2 minutes; add to dal',
            'Simmer dal for 10 minutes; adjust salt',
            'Knead wheat flour with water into a smooth dough; rest 15 minutes',
            'Roll into thin circles and cook on a hot tawa until brown spots appear on both sides',
            'Serve hot chapatis with the dal and a dollop of ghee',
        ]
    )

    add_recipe(
        name='Palak Paneer', category='dinner',
        desc='A creamy North Indian curry made with fresh spinach purée and soft paneer cubes.',
        thumb='https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
        cook_time='30 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/5Isn6bPCTyM',
        ingredients=[
            '300g Fresh spinach (blanched and pureed)', '200g Paneer (cubed)', '1 Onion',
            '2 Tomatoes', '1 tsp Ginger-garlic paste', '1 tsp Cumin seeds',
            '1 tsp Garam masala', '2 tbsp Cream', '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Blanch spinach in boiling water for 2 minutes, then blend into smooth puree',
            'Sauté onions in oil until golden; add ginger-garlic paste',
            'Add tomatoes and cook until oil separates',
            'Add cumin, garam masala and fry for 1 minute',
            'Add spinach puree and cook on medium heat for 5 minutes',
            'Add paneer cubes and cream; simmer for 5 more minutes',
            'Serve hot with roti or naan',
        ]
    )

    add_recipe(
        name='Chicken Curry', category='dinner',
        desc='A rich and spicy South Indian chicken curry with coconut and aromatic spices.',
        thumb='https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80',
        cook_time='45 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/T5JcRFsVN1Q',
        ingredients=[
            '500g Chicken pieces', '2 Onions (sliced)', '3 Tomatoes',
            '1/2 cup Coconut milk', '2 tsp Red chilli powder', '1.5 tsp Coriander powder',
            '1 tsp Turmeric', '1 tsp Garam masala', '4 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Heat oil and fry onions until deep golden',
            'Add ginger-garlic paste and fry 2 minutes',
            'Add tomatoes and cook until very soft',
            'Add all dry spices and fry 2 minutes until fragrant',
            'Add chicken pieces and sear on high heat for 5 minutes',
            'Add 1 cup water, cover and cook on medium heat for 25 minutes',
            'Stir in coconut milk and simmer 5 minutes; serve with rice or roti',
        ]
    )

    add_recipe(
        name='Roti Paneer Masala', category='dinner',
        desc='Flaky whole wheat rotis served with a rich, tangy paneer masala gravy.',
        thumb='https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=800&q=80',
        cook_time='35 minutes', diff='Medium', servings=3,
        video='https://www.youtube.com/embed/SHqTsVIJhzs',
        ingredients=[
            '250g Paneer (cubed)', '2 cups Whole wheat flour', '1 Onion', '2 Tomatoes',
            '1 tsp Kashmiri chilli', '1 tsp Coriander powder', '1/2 tsp Turmeric',
            '2 tbsp Cream', '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Make roti dough: knead wheat flour with water; rest 15 min',
            'Sauté onions until golden; add tomatoes and cook until mushy',
            'Add all dry spices and fry 2 minutes',
            'Add 1/2 cup water and simmer 5 minutes',
            'Lightly fry paneer cubes in 1 tbsp oil until golden; add to gravy',
            'Stir in cream and simmer 5 more minutes',
            'Roll and cook rotis on hot tawa; serve with paneer masala',
        ]
    )

    add_recipe(
        name='Curd Rice', category='dinner',
        desc='A cooling South Indian dish of soft rice mixed with seasoned yogurt — perfect for hot evenings.',
        thumb='https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80',
        cook_time='15 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/O5FtJlWbMqg',
        ingredients=[
            '2 cups Cooked rice (slightly overcooked)', '1 cup Thick yogurt',
            '1/4 cup Milk', '1 tsp Mustard seeds', '10 Curry leaves',
            '1 Green chilli (finely chopped)', '2 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Mash cooked rice slightly while still warm',
            'Add yogurt and milk; mix until creamy and smooth',
            'Add salt and mix well',
            'Heat oil in a small pan; add mustard seeds and let them splutter',
            'Add curry leaves and green chilli; fry for 30 seconds',
            'Pour tempering over the curd rice; mix gently',
            'Serve at room temperature or slightly chilled with pickle',
        ]
    )

    add_recipe(
        name='Dal Makhani', category='dinner',
        desc='A slow-cooked, buttery North Indian lentil dish with rich cream and tomato gravy.',
        thumb='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
        cook_time='60 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/uqtLcRqFRoI',
        ingredients=[
            '1 cup Whole black lentils (urad dal)', '1/4 cup Kidney beans (rajma)',
            '2 Tomatoes (pureed)', '1 Onion', '2 tsp Ginger-garlic paste',
            '2 tbsp Butter', '3 tbsp Cream', '1 tsp Garam masala', 'Salt to taste',
        ],
        steps=[
            'Soak lentils and kidney beans overnight; drain',
            'Pressure cook with salt and water for 6-8 whistles until very soft',
            'Mash about 1/4 of the dal for creaminess',
            'Sauté onion in butter; add ginger-garlic paste',
            'Add tomato puree and cook until butter separates',
            'Add cooked dal and simmer on low heat for 30 minutes, stirring occasionally',
            'Stir in cream and garam masala; serve with naan or rice',
        ]
    )

    add_recipe(
        name='Butter Chicken', category='dinner',
        desc='The iconic creamy, mildly spiced North Indian chicken curry in a rich tomato-butter sauce.',
        thumb='https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80',
        cook_time='50 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/a03U45jFxOI',
        ingredients=[
            '500g Chicken (boneless, cubed)', '1 cup Tomato puree', '1/2 cup Cream',
            '2 tbsp Butter', '1 tsp Kashmiri chilli powder', '1 tsp Garam masala',
            '1 tsp Fenugreek leaves (kasuri methi)', '1 tsp Sugar', 'Salt to taste',
            'For marinade: yogurt, chilli, ginger-garlic, salt',
        ],
        steps=[
            'Marinate chicken in yogurt, chilli, ginger-garlic, salt for 30 minutes',
            'Grill or pan-fry chicken until slightly charred; set aside',
            'Melt butter in a pan; add tomato puree and cook 10 minutes',
            'Add kashmiri chilli, garam masala, and 1/2 cup water; simmer 10 minutes',
            'Blend the sauce smooth (optional) and return to pan',
            'Add cooked chicken, cream, sugar, and kasuri methi',
            'Simmer 10 more minutes; serve with butter naan or rice',
        ]
    )

    add_recipe(
        name='Paneer Tikka Masala', category='dinner',
        desc='Grilled paneer cubes in a vibrant, spiced tomato-onion masala gravy.',
        thumb='https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=800&q=80',
        cook_time='40 minutes', diff='Medium', servings=3,
        video='https://www.youtube.com/embed/FSFY72BJOSE',
        ingredients=[
            '250g Paneer (cubed)', '1 Bell pepper', '1 Onion (cubed)', '2 Tomatoes (pureed)',
            '1/2 cup Yogurt', '1 tsp Tikka masala', '1 tsp Chilli powder', '2 tbsp Cream',
            '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Marinate paneer, bell pepper, onion in yogurt, tikka masala, salt for 20 minutes',
            'Grill on a pan or oven at 200°C for 15 minutes until charred',
            'For gravy: sauté onion; add tomato puree and spices; cook 10 minutes',
            'Add 1/2 cup water and simmer 5 minutes',
            'Add grilled paneer and vegetables to the gravy',
            'Stir in cream and cook 5 more minutes',
            'Serve with naan or paratha',
        ]
    )

    add_recipe(
        name='Vegetable Khichdi', category='dinner',
        desc='A comforting, nourishing one-pot meal of rice and lentils with soft vegetables.',
        thumb='https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
        cook_time='25 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/wSpJBPcxJ3s',
        ingredients=[
            '1 cup Rice', '1/2 cup Moong dal', '1 cup Mixed vegetables (carrot, peas, beans)',
            '1 tsp Turmeric', '1 tsp Cumin seeds', '1 tsp Ginger (grated)',
            '2 tbsp Ghee', 'Salt to taste', '4 cups Water',
        ],
        steps=[
            'Wash rice and moong dal together; set aside',
            'Heat ghee in a pressure cooker; add cumin seeds',
            'Add ginger and vegetables; stir for 2 minutes',
            'Add rice, dal, turmeric, salt, and 4 cups water',
            'Pressure cook for 3 whistles',
            'Let steam release; mash slightly for a porridge-like consistency',
            'Drizzle extra ghee on top; serve hot with papad and pickle',
        ]
    )

    add_recipe(
        name='Egg Curry', category='dinner',
        desc='A spicy and flavorful egg curry in a rich onion-tomato gravy — quick and satisfying.',
        thumb='https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
        cook_time='25 minutes', diff='Easy', servings=3,
        video='https://www.youtube.com/embed/3fMkn5pMtaQ0',
        ingredients=[
            '6 Eggs (hard boiled)', '2 Onions (sliced)', '2 Tomatoes (pureed)',
            '1 tsp Ginger-garlic paste', '1.5 tsp Red chilli powder', '1 tsp Coriander powder',
            '1 tsp Garam masala', '3 tbsp Oil', 'Salt to taste',
        ],
        steps=[
            'Peel boiled eggs; make shallow slits and shallow-fry in oil until golden; set aside',
            'In remaining oil, fry onions until deep brown',
            'Add ginger-garlic paste and fry 1 minute',
            'Add tomato puree and all dry spices; cook until oil separates',
            'Add 1 cup water and simmer 10 minutes',
            'Add fried eggs and cook 5 more minutes on low heat',
            'Garnish with coriander leaves and serve with rice or roti',
        ]
    )

    # ---------- DESSERTS (10) ----------
    add_recipe(
        name='Gulab Jamun', category='desserts',
        desc='Soft, melt-in-your-mouth milk solids balls soaked in rose-flavored sugar syrup.',
        thumb='https://images.unsplash.com/photo-1571197119722-814a8d4be87e?w=800&q=80',
        cook_time='45 minutes', diff='Medium', servings=8,
        video='https://www.youtube.com/embed/ixuCWBmfGHo',
        ingredients=[
            '1 cup Khoya (milk solids)', '2 tbsp Maida (all-purpose flour)', '1/4 tsp Baking soda',
            '2 tbsp Warm milk', 'Oil/ghee for deep frying',
            'For syrup: 1.5 cups Sugar, 1.5 cups Water, 2 cardamoms, 1 tsp rose water',
        ],
        steps=[
            'Make syrup: boil sugar and water until slightly sticky; add cardamom and rose water',
            'Mix khoya, maida, and baking soda; add warm milk and knead gently into soft dough',
            'Roll into small smooth balls without any cracks',
            'Heat oil/ghee on low-medium heat (NOT high — gulab jamuns must fry slowly)',
            'Fry balls slowly for 8-10 minutes, turning gently, until deep golden brown',
            'Immediately transfer hot balls into warm sugar syrup',
            'Let soak for at least 2 hours before serving; serve warm or at room temperature',
        ]
    )

    add_recipe(
        name='Kheer', category='desserts',
        desc='A silky South Asian rice pudding simmered in full-fat milk with cardamom and garnished with nuts.',
        thumb='https://images.unsplash.com/photo-1590080875897-25e8d72e6757?w=800&q=80',
        cook_time='45 minutes', diff='Easy', servings=6,
        video='https://www.youtube.com/embed/lVs5rAb9wJ8',
        ingredients=[
            '1 liter Full-fat milk', '1/4 cup Basmati rice', '1/2 cup Sugar',
            '1/2 tsp Cardamom powder', '2 tbsp Cashews and raisins', 'A few Saffron strands',
        ],
        steps=[
            'Wash rice and soak for 20 minutes; drain',
            'Bring milk to boil in a heavy-bottomed pan on medium heat',
            'Add rice and stir constantly to prevent sticking',
            'Simmer on low heat for 30 minutes, stirring every 5 minutes, until milk thickens',
            'Add sugar, cardamom, and saffron; stir until sugar dissolves',
            'Cook for 5 more minutes until creamy',
            'Garnish with cashews and raisins; serve warm or chilled',
        ]
    )

    add_recipe(
        name='Rasgulla', category='desserts',
        desc='Spongy, light Bengali cottage cheese balls soaked in light sugar syrup.',
        thumb='https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
        cook_time='40 minutes', diff='Medium', servings=8,
        video='https://www.youtube.com/embed/LZcVtHF1QBw',
        ingredients=[
            '1 liter Full-fat milk', '2 tbsp Vinegar or lemon juice',
            '1 tbsp Maida (all-purpose flour)',
            'For syrup: 2 cups Sugar, 4 cups Water',
        ],
        steps=[
            'Boil milk, add vinegar/lemon juice slowly while stirring until it curdles',
            'Strain through muslin cloth; rinse chhena with cold water to remove sourness',
            'Squeeze out all whey; hang for 30 minutes',
            'Knead chhena with 1 tbsp maida for 10 minutes into smooth soft dough',
            'Roll into smooth balls (they will expand, so keep small)',
            'Boil sugar and water; add chhena balls and cover; cook on high for 15 minutes',
            'Cool in syrup; refrigerate and serve chilled',
        ]
    )

    add_recipe(
        name='Chocolate Brownie', category='desserts',
        desc='Dense, fudgy homemade chocolate brownies with a crinkly top and gooey center.',
        thumb='https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=800&q=80',
        cook_time='40 minutes', diff='Easy', servings=9,
        video='https://www.youtube.com/embed/Tgap6oOzOlk',
        ingredients=[
            '100g Dark chocolate', '100g Butter', '3/4 cup Sugar', '2 Eggs',
            '1 tsp Vanilla extract', '1/2 cup All-purpose flour', '1/4 cup Cocoa powder',
            '1/2 tsp Salt',
        ],
        steps=[
            'Preheat oven to 175°C; grease and line an 8-inch square pan',
            'Melt chocolate and butter together over hot water (double boiler); cool slightly',
            'Whisk sugar and eggs until pale and fluffy',
            'Add melted chocolate mixture and vanilla; stir to combine',
            'Fold in flour, cocoa powder, and salt until just combined (do not overmix)',
            'Pour into pan and bake for 20-22 minutes (center should still be slightly wobbly)',
            'Cool completely before cutting into squares',
        ]
    )

    add_recipe(
        name='Payasam', category='desserts',
        desc='A traditional South Indian sweet milk dessert made with vermicelli or rice, perfect for festivals.',
        thumb='https://images.unsplash.com/photo-1590080875897-25e8d72e6757?w=800&q=80',
        cook_time='30 minutes', diff='Easy', servings=6,
        video='https://www.youtube.com/embed/XFqDPeHlhvA',
        ingredients=[
            '1/2 cup Vermicelli (semiya)', '1 liter Milk', '1/2 cup Sugar',
            '2 tbsp Ghee', '10 Cashews', '2 tbsp Raisins', '1/4 tsp Cardamom powder',
        ],
        steps=[
            'Heat ghee in a pan and roast cashews until golden; add raisins and fry until plump',
            'Remove nuts and raisins; in the same ghee, roast vermicelli until golden brown',
            'Bring milk to boil in a separate pot',
            'Add roasted vermicelli to the milk and cook on medium heat for 10 minutes',
            'Add sugar and stir until dissolved; cook 5 more minutes',
            'Add cardamom powder and mix well',
            'Garnish with roasted cashews and raisins; serve hot or cold',
        ]
    )

    add_recipe(
        name='Mango Lassi', category='desserts',
        desc='A refreshing, creamy Indian yogurt drink blended with sweet Alphonso mango and cardamom.',
        thumb='https://images.unsplash.com/photo-1546173159-315724a31696?w=800&q=80',
        cook_time='5 minutes', diff='Easy', servings=2,
        video='https://www.youtube.com/embed/ym8AuvHis4s',
        ingredients=[
            '1 cup Ripe mango pulp (or 2 fresh mangoes)', '1 cup Chilled thick yogurt',
            '1/2 cup Chilled milk', '2 tbsp Sugar (adjust to taste)',
            '1/4 tsp Cardamom powder', 'Ice cubes',
        ],
        steps=[
            'If using fresh mangoes: peel and chop; blend until smooth',
            'Add yogurt, milk, sugar, and cardamom to the mango pulp',
            'Blend everything together until frothy and smooth',
            'Taste and adjust sweetness',
            'Add ice cubes and blend once more briefly',
            'Pour into tall glasses',
            'Garnish with a small mango slice or a sprinkle of cardamom; serve immediately',
        ]
    )

    add_recipe(
        name='Halwa', category='desserts',
        desc='A rich, sweet semolina pudding made with ghee, sugar, and garnished with dry fruits.',
        thumb='https://images.unsplash.com/photo-1571197119722-814a8d4be87e?w=800&q=80',
        cook_time='20 minutes', diff='Easy', servings=4,
        video='https://www.youtube.com/embed/GY-9GFKJXSE',
        ingredients=[
            '1 cup Semolina (rava)', '1 cup Sugar', '3 cups Water',
            '4 tbsp Ghee', '10 Cashews', '2 tbsp Raisins',
            '1/4 tsp Cardamom powder', 'A few Saffron strands',
        ],
        steps=[
            'Heat ghee in a heavy pan and roast cashews and raisins; remove and set aside',
            'Add semolina to the same ghee and roast on medium heat, stirring constantly, until golden',
            'Boil water with sugar and saffron in another pan until sugar dissolves',
            'Carefully add hot sugar water to the roasted semolina while stirring',
            'Stir vigorously to avoid lumps; the mixture will splutter initially',
            'Cook on low heat until halwa thickens and leaves sides of pan',
            'Add cardamom, garnish with nuts and raisins; serve warm',
        ]
    )

    add_recipe(
        name='Panna Cotta', category='desserts',
        desc='A silky smooth Italian-style chilled cream dessert with a vanilla and rose flavor.',
        thumb='https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
        cook_time='20 minutes', diff='Medium', servings=4,
        video='https://www.youtube.com/embed/x6hzMaMJa4k',
        ingredients=[
            '400ml Heavy cream', '200ml Milk', '1/2 cup Sugar',
            '2 tsp Gelatin powder', '1 tsp Vanilla extract', '2 tbsp Rose water',
            'For topping: fresh berries or fruit coulis',
        ],
        steps=[
            'Sprinkle gelatin over 3 tbsp cold milk and let bloom for 5 minutes',
            'Heat cream, milk, and sugar in a pan over medium heat until sugar dissolves',
            'Do NOT boil; remove from heat at first simmer',
            'Add bloomed gelatin and stir until completely dissolved',
            'Add vanilla extract and rose water; mix well',
            'Pour into serving glasses or molds; refrigerate for at least 4 hours',
            'Unmold if desired; top with fresh berries or fruit coulis and serve',
        ]
    )

    add_recipe(
        name='Jalebi', category='desserts',
        desc='Crispy, syrup-soaked spiral sweets made from fermented batter — a festive Indian favorite.',
        thumb='https://images.unsplash.com/photo-1571197119722-814a8d4be87e?w=800&q=80',
        cook_time='35 minutes', diff='Hard', servings=10,
        video='https://www.youtube.com/embed/I9oo6JgBDCE',
        ingredients=[
            '1 cup All-purpose flour (maida)', '1/4 cup Yogurt', 'Pinch of baking soda',
            'Water as needed', 'Oil for deep frying',
            'For syrup: 1 cup Sugar, 1/2 cup Water, 4 cardamoms, few saffron strands',
        ],
        steps=[
            'Mix flour, yogurt, baking soda, and water into a smooth lump-free batter',
            'Let ferment for at least 2 hours (or overnight for better taste)',
            'Make sugar syrup: boil sugar and water until one-string consistency; add cardamom and saffron',
            'Heat oil in a flat pan to medium-high heat',
            'Fill batter into a squeeze bottle or piping bag',
            'Squeeze batter into oil in spiral/pretzel shapes; fry 1-2 minutes until crispy',
            'Immediately dip in warm sugar syrup for 30 seconds; serve hot and crispy',
        ]
    )

    add_recipe(
        name='Kulfi', category='desserts',
        desc="India's traditional dense, creamy frozen dessert — richer than ice cream, flavored with cardamom.",
        thumb='https://images.unsplash.com/photo-1534706936160-d5ee67737249?w=800&q=80',
        cook_time='7+ hours', diff='Easy', servings=8,
        video='https://www.youtube.com/embed/ixuCWBmfGHo0',
        ingredients=[
            '1 liter Full-fat milk', '1/2 cup Condensed milk', '2 tbsp Sugar',
            '1/2 tsp Cardamom powder', '2 tbsp Chopped pistachios',
            'A few Saffron strands (soaked in 1 tbsp warm milk)',
            '1 tbsp Cornstarch (dissolved in 2 tbsp milk)',
        ],
        steps=[
            'Boil milk in a heavy pan and reduce it to half its volume on medium heat, stirring often',
            'Add condensed milk and sugar; stir and cook for 5 more minutes',
            'Add cornstarch mixture and cook until slightly thickened',
            'Remove from heat and add cardamom, pistachios, and saffron milk',
            'Cool the mixture completely to room temperature',
            'Pour into kulfi molds or small cups, cover with foil',
            'Freeze for 6-8 hours or overnight; unmold and serve garnished with extra pistachios',
        ]
    )

    conn.commit()
    print('✅ All 40 recipes inserted successfully!')


def verify_data(conn):
    """Prints a summary to confirm everything is in the database."""
    cur = conn.cursor()

    print('\n📋 CATEGORIES:')
    for row in cur.execute('SELECT id, name FROM categories'):
        print(f'  {row[0]}. {row[1]}')

    print('\n🍽️  RECIPE COUNT PER CATEGORY:')
    for row in cur.execute('''
        SELECT c.name, COUNT(r.id) AS total
        FROM categories c
        LEFT JOIN recipes r ON c.id = r.category_id
        GROUP BY c.name
    '''):
        print(f'  {row[0]}: {row[1]} recipes')

    total = cur.execute('SELECT COUNT(*) FROM recipes').fetchone()[0]
    print(f'\n✅ TOTAL RECIPES IN DATABASE: {total}')

    print('\n🥗 Sample — Ingredients for Idli:')
    for row in cur.execute('''
        SELECT i.ingredient FROM ingredients i
        JOIN recipes r ON i.recipe_id = r.id
        WHERE r.name = 'Idli' ORDER BY i.order_num
    '''):
        print(f'  - {row[0]}')


if __name__ == '__main__':
    print('🚀 FoodieBot Database Setup Starting...')

    conn = sqlite3.connect(DB_PATH)
    create_tables(conn)
    insert_all_recipes(conn)
    verify_data(conn)
    conn.close()

    print(f'\n✅ Done! Database saved to: {DB_PATH}')
    print('👉 Now run:  python app.py')