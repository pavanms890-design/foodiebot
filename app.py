import sqlite3, os, hashlib, secrets
from flask import Flask, jsonify, request, g, render_template, session
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'foodiebot-secret-2026-xKj9')
CORS(app)
DATABASE = os.getenv('DATABASE_PATH', 'foodie.db')

@app.route('/')
def home(): return render_template('index.html')
@app.route('/categories')
def categories(): return render_template('categories.html')
@app.route('/recipes')
def recipes(): return render_template('recipes.html')
@app.route('/cuisines')
def cuisines(): return render_template('cuisines.html')
@app.route('/profile')
def profile(): return render_template('profile.html')
@app.route('/login')
def login(): return render_template('login.html')

def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
        g.db.execute('PRAGMA foreign_keys = ON')
    return g.db

@app.teardown_appcontext
def close_db(error):
    db = g.pop('db', None)
    if db: db.close()

def ensure_users_table():
    db = get_db()
    db.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE,
        phone TEXT UNIQUE,
        password_hash TEXT NOT NULL,
        profile_photo TEXT DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')
    db.execute('''CREATE TABLE IF NOT EXISTS user_favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        recipe_name TEXT NOT NULL,
        FOREIGN KEY(user_id) REFERENCES users(id),
        UNIQUE(user_id, recipe_name)
    )''')
    db.commit()

def hash_password(pwd):
    return hashlib.sha256(pwd.encode()).hexdigest()

@app.route('/api/register', methods=['POST'])
def register():
    ensure_users_table()
    data = request.json
    name  = (data.get('name', '') or '').strip()
    email = (data.get('email', '') or '').strip().lower() or None
    phone = (data.get('phone', '') or '').strip() or None
    pwd   = data.get('password', '')

    if not name or not pwd:
        return jsonify({'error': 'Name and password are required'}), 400
    if not email:
        return jsonify({'error': 'Email is required'}), 400
    if not phone:
        return jsonify({'error': 'Phone number is required'}), 400
    if phone and (not phone.isdigit() or len(phone) != 10):
        return jsonify({'error': 'Phone number must be exactly 10 digits'}), 400
    if len(pwd) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    db = get_db()
    if email and db.execute('SELECT id FROM users WHERE email=?', (email,)).fetchone():
        return jsonify({'error': 'Email already registered'}), 409
    if phone and db.execute('SELECT id FROM users WHERE phone=?', (phone,)).fetchone():
        return jsonify({'error': 'Phone number already registered'}), 409

    db.execute('INSERT INTO users (name, email, phone, password_hash) VALUES (?,?,?,?)',
               (name, email, phone, hash_password(pwd)))
    db.commit()

    if email:
        user = db.execute('SELECT id,name,email,phone FROM users WHERE email=?', (email,)).fetchone()
    else:
        user = db.execute('SELECT id,name,email,phone FROM users WHERE phone=?', (phone,)).fetchone()

    session['user_id'] = user['id']
    return jsonify({'success': True, 'user': {'id': user['id'], 'name': user['name'],
                                               'email': user['email'], 'phone': user['phone']}})

@app.route('/api/login', methods=['POST'])
def do_login():
    ensure_users_table()
    data  = request.json
    email = (data.get('email', '') or '').strip().lower() or None
    phone = (data.get('phone', '') or '').strip() or None
    pwd   = data.get('password', '')

    if not email and not phone:
        return jsonify({'error': 'Provide email or phone number'}), 400
    if phone and (not phone.isdigit() or len(phone) != 10):
        return jsonify({'error': 'Phone number must be exactly 10 digits'}), 400

    db = get_db()
    if email:
        user = db.execute('SELECT * FROM users WHERE email=? AND password_hash=?',
                          (email, hash_password(pwd))).fetchone()
    else:
        user = db.execute('SELECT * FROM users WHERE phone=? AND password_hash=?',
                          (phone, hash_password(pwd))).fetchone()

    if not user:
        return jsonify({'error': 'Invalid credentials. Please check and try again.'}), 401

    session['user_id'] = user['id']
    return jsonify({'success': True, 'user': {'id': user['id'], 'name': user['name'],
                                               'email': user['email'], 'phone': user['phone'],
                                               'photo': user['profile_photo']}})

@app.route('/api/logout', methods=['POST'])
def logout():
    session.pop('user_id', None)
    return jsonify({'success': True})

@app.route('/api/me')
def me():
    ensure_users_table()
    uid = session.get('user_id')
    if not uid:
        return jsonify({'error': 'Not logged in'}), 401
    user = get_db().execute('SELECT id,name,email,profile_photo FROM users WHERE id=?', (uid,)).fetchone()
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'user': dict(user)})

@app.route('/api/profile/photo', methods=['POST'])
def update_photo():
    ensure_users_table()
    uid = session.get('user_id')
    if not uid: return jsonify({'error': 'Not logged in'}), 401
    data = request.json
    photo = data.get('photo', '')
    get_db().execute('UPDATE users SET profile_photo=? WHERE id=?', (photo, uid))
    get_db().commit()
    return jsonify({'success': True})

@app.route('/api/favorites')
def get_favorites():
    ensure_users_table()
    uid = session.get('user_id')
    if not uid: return jsonify({'error': 'Not logged in'}), 401
    rows = get_db().execute('SELECT recipe_name FROM user_favorites WHERE user_id=?', (uid,)).fetchall()
    return jsonify({'favorites': [r['recipe_name'] for r in rows]})

@app.route('/api/favorites/toggle', methods=['POST'])
def toggle_favorite():
    ensure_users_table()
    uid = session.get('user_id')
    if not uid: return jsonify({'error': 'Not logged in'}), 401
    name = (request.json.get('recipe_name', '') or '').strip()
    if not name: return jsonify({'error': 'Recipe name required'}), 400
    db = get_db()
    existing = db.execute('SELECT id FROM user_favorites WHERE user_id=? AND recipe_name=?', (uid, name)).fetchone()
    if existing:
        db.execute('DELETE FROM user_favorites WHERE user_id=? AND recipe_name=?', (uid, name))
        db.commit()
        return jsonify({'success': True, 'action': 'removed'})
    else:
        db.execute('INSERT INTO user_favorites (user_id,recipe_name) VALUES (?,?)', (uid, name))
        db.commit()
        return jsonify({'success': True, 'action': 'added'})

def ensure_reviews_table():
    db = get_db()
    db.execute('''CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        recipe_name TEXT NOT NULL,
        user_name TEXT NOT NULL,
        rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
        comment TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')
    db.commit()

@app.route('/api/reviews')
def get_reviews():
    ensure_reviews_table()
    recipe_name = request.args.get('recipe', '').strip()
    if not recipe_name:
        return jsonify({'error': 'Recipe name required'}), 400
    rows = get_db().execute(
        'SELECT id, recipe_name, user_name, rating, comment, created_at FROM reviews WHERE recipe_name=? ORDER BY created_at DESC',
        (recipe_name,)
    ).fetchall()
    return jsonify({'success': True, 'reviews': [dict(r) for r in rows]})

@app.route('/api/reviews/add', methods=['POST'])
def add_review():
    ensure_reviews_table()
    data = request.json
    recipe_name = (data.get('recipe_name', '') or '').strip()
    comment = (data.get('comment', '') or '').strip()
    rating = data.get('rating', 0)
    # Get user name from session or allow guest name
    uid = session.get('user_id')
    if uid:
        user = get_db().execute('SELECT name FROM users WHERE id=?', (uid,)).fetchone()
        user_name = user['name'] if user else 'Anonymous'
    else:
        user_name = (data.get('user_name', '') or '').strip() or 'Guest'
    if not recipe_name or not comment:
        return jsonify({'error': 'Recipe name and comment required'}), 400
    try:
        rating = int(rating)
        if not 1 <= rating <= 5:
            raise ValueError
    except (ValueError, TypeError):
        return jsonify({'error': 'Rating must be 1-5'}), 400
    db = get_db()
    db.execute('INSERT INTO reviews (recipe_name, user_name, rating, comment) VALUES (?,?,?,?)',
               (recipe_name, user_name, rating, comment))
    db.commit()
    return jsonify({'success': True, 'user_name': user_name})

@app.route('/api/suggest')
def suggest():
    q = request.args.get('q', '').strip()
    if len(q) < 2:
        return jsonify({'suggestions': []})
    db = get_db()
    pat = f'%{q}%'
    rows = db.execute(
        'SELECT name FROM recipes WHERE name LIKE ? COLLATE NOCASE ORDER BY name LIMIT 8',
        (pat,)
    ).fetchall()
    return jsonify({'suggestions': [r['name'] for r in rows]})

@app.route('/api/health')
def health():
    try:
        count = get_db().execute('SELECT COUNT(*) FROM recipes').fetchone()[0]
        return jsonify({'status': 'running', 'total_recipes': count})
    except Exception as e:
        return jsonify({'status': 'running (no db)', 'error': str(e)})

@app.route('/api/recipe')
def get_recipe():
    name = request.args.get('name', '').strip()
    if not name: return jsonify({'error': 'Name required'}), 400
    db = get_db()
    recipe = db.execute('SELECT * FROM recipes WHERE name = ? COLLATE NOCASE', (name,)).fetchone()
    if not recipe: return jsonify({'error': f'Not found: {name}'}), 404
    ings = db.execute('SELECT ingredient FROM ingredients WHERE recipe_id=? ORDER BY order_num', (recipe['id'],)).fetchall()
    steps = db.execute('SELECT instruction FROM steps WHERE recipe_id=? ORDER BY step_number', (recipe['id'],)).fetchall()
    return jsonify({'success': True, 'name': recipe['name'], 'recipe': {
        'description': recipe['description'], 'thumbnail': recipe['thumbnail'],
        'cook_time': recipe['cook_time'], 'difficulty': recipe['difficulty'],
        'servings': recipe['servings'], 'video': recipe['video_url'],
        'ingredients': [r['ingredient'] for r in ings],
        'steps': [r['instruction'] for r in steps]}})

@app.route('/api/search')
def search():
    q = request.args.get('q', '').strip()
    if not q: return jsonify({'error': 'Query required'}), 400
    db = get_db(); pat = f'%{q}%'
    nr = db.execute('SELECT r.name,r.thumbnail,r.description,c.name AS category FROM recipes r JOIN categories c ON r.category_id=c.id WHERE r.name LIKE ? COLLATE NOCASE', (pat,)).fetchall()
    ir = db.execute('SELECT DISTINCT r.name,r.thumbnail,r.description,c.name AS category FROM ingredients i JOIN recipes r ON i.recipe_id=r.id JOIN categories c ON r.category_id=c.id WHERE i.ingredient LIKE ? COLLATE NOCASE', (pat,)).fetchall()
    seen, final = set(), []
    for row in list(nr)+list(ir):
        if row['name'] not in seen:
            seen.add(row['name']); final.append(dict(row))
    return jsonify({'success': True, 'query': q, 'count': len(final), 'results': final})

@app.route('/api/categories')
def all_categories():
    rows = get_db().execute('SELECT c.name, COUNT(r.id) AS total FROM categories c LEFT JOIN recipes r ON c.id=r.category_id GROUP BY c.name').fetchall()
    return jsonify({'success': True, 'categories': {r['name']: r['total'] for r in rows}})

if __name__ == '__main__':
    print('FoodieBot Server - http://localhost:5000')
    app.run(debug=True, port=5000)