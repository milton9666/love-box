from flask import Flask, request, jsonify, session, send_from_directory
from flask_cors import CORS
import sqlite3
import datetime
import os
import hashlib
import secrets

# Initialize Flask application
app = Flask(__name__)

# Secret key for sessions - use environment variable for production
app.secret_key = os.environ.get('SECRET_KEY', secrets.token_hex(32))

# Enable CORS for frontend integration
CORS(app, origins=['*'], supports_credentials=True)

# Database configuration - use absolute path for deployment
DB_NAME = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'proposal.db')

# Static files configuration
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../frontend')

# Serve static files from frontend directory
@app.route('/', defaults={'filename': 'index.html'})
@app.route('/<path:filename>')
def serve_frontend(filename):
    """Serve frontend static files"""
    if filename == '':
        filename = 'index.html'
    try:
        return send_from_directory(FRONTEND_DIR, filename)
    except FileNotFoundError:
        # Fallback to index.html for SPA routing
        return send_from_directory(FRONTEND_DIR, 'index.html')

# Admin credentials - use environment variables for production
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD_HASH = os.environ.get('ADMIN_PASSWORD_HASH', hashlib.sha256('mohona123'.encode()).hexdigest())

# Create database directory if it doesn't exist
os.makedirs(os.path.dirname(os.path.abspath(__file__)), exist_ok=True)

# Initialize database
def init_db():
    # Create database directory if it doesn't exist (though DB is in current directory)
    os.makedirs(os.path.dirname(DB_NAME), exist_ok=True)
    
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Create decisions table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS decisions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        decision_type TEXT NOT NULL,
        timestamp DATETIME NOT NULL,
        user_identifier TEXT,
        additional_info TEXT,
        message TEXT,
        ip_address TEXT,
        user_agent TEXT
    )
    ''')
    
    # Add missing columns if they don't exist (for backward compatibility)
    try:
        cursor.execute('ALTER TABLE decisions ADD COLUMN ip_address TEXT')
    except sqlite3.OperationalError:
        pass
    
    try:
        cursor.execute('ALTER TABLE decisions ADD COLUMN user_agent TEXT')
    except sqlite3.OperationalError:
        pass
    
    # Create admin sessions table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS admin_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_token TEXT UNIQUE NOT NULL,
        created_at DATETIME NOT NULL,
        expires_at DATETIME NOT NULL
    )
    ''')
    
    conn.commit()
    conn.close()

# Initialize database when app starts
init_db()

# Helper functions
def get_db_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def validate_admin_session(request):
    session_token = request.headers.get('Authorization', '').replace('Bearer ', '')
    if not session_token:
        session_token = request.cookies.get('admin_session')
    
    if not session_token:
        return False, None
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM admin_sessions WHERE session_token = ? AND expires_at > datetime('now')",
        (session_token,)
    )
    session_data = cursor.fetchone()
    conn.close()
    
    if session_data:
        return True, session_data
    return False, None

# API endpoints

@app.route('/api/decisions', methods=['POST'])
def record_decision():
    """Record a user decision with IP and device information"""
    try:
        data = request.get_json()
        
        if not data or 'decision_type' not in data:
            return jsonify({'error': 'Decision type is required'}), 400
        
        decision_type = data['decision_type']
        user_identifier = data.get('user_identifier')
        additional_info = data.get('additional_info')
        message = data.get('message', '')
        timestamp = datetime.datetime.now()
        
        # Capture additional metadata
        ip_address = request.remote_addr
        user_agent = request.headers.get('User-Agent', '')
        
        valid_decision_types = ['yes', 'no', 'think']
        if decision_type not in valid_decision_types:
            return jsonify({'error': f'Invalid decision type. Must be one of: {valid_decision_types}'}), 400
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO decisions (decision_type, timestamp, user_identifier, additional_info, message, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (decision_type, timestamp, user_identifier, additional_info, message, ip_address, user_agent)
        )
        conn.commit()
        conn.close()
        
        return jsonify({
            'message': 'Decision recorded successfully',
            'decision': {
                'id': cursor.lastrowid,
                'decision_type': decision_type,
                'timestamp': timestamp.isoformat(),
                'user_identifier': user_identifier,
                'additional_info': additional_info,
                'message': message,
                'ip_address': ip_address,
                'user_agent': user_agent
            }
        }), 201
        
    except Exception as e:
        print(f"Error recording decision: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/decisions', methods=['GET'])
def get_decisions():
    """Get all recorded decisions"""
    try:
        is_admin, _ = validate_admin_session(request)
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM decisions ORDER BY timestamp DESC")
        decisions = cursor.fetchall()
        conn.close()
        
        formatted_decisions = []
        for decision in decisions:
            formatted_decisions.append({
                'id': decision[0],
                'decision_type': decision[1],
                'timestamp': decision[2],
                'user_identifier': decision[3],
                'additional_info': decision[4],
                'message': decision[5],
                'ip_address': decision[6],
                'user_agent': decision[7]
            })
        
        return jsonify({
            'decisions': formatted_decisions,
            'count': len(formatted_decisions),
            'is_admin': is_admin
        }), 200
        
    except Exception as e:
        print(f"Error fetching decisions: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/decisions/<int:decision_id>', methods=['GET'])
def get_decision(decision_id):
    """Get a specific decision by ID"""
    try:
        is_admin, _ = validate_admin_session(request)
        if not is_admin:
            return jsonify({'error': 'Unauthorized'}), 401
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM decisions WHERE id = ?", (decision_id,))
        decision = cursor.fetchone()
        conn.close()
        
        if not decision:
            return jsonify({'error': 'Decision not found'}), 404
        
        formatted_decision = {
            'id': decision[0],
            'decision_type': decision[1],
            'timestamp': decision[2],
            'user_identifier': decision[3],
            'additional_info': decision[4],
            'message': decision[5],
            'ip_address': decision[6],
            'user_agent': decision[7]
        }
        
        return jsonify(formatted_decision), 200
        
    except Exception as e:
        print(f"Error fetching decision: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/decisions/<int:decision_id>', methods=['DELETE'])
def delete_decision(decision_id):
    """Delete a specific decision (admin only)"""
    try:
        is_admin, _ = validate_admin_session(request)
        if not is_admin:
            return jsonify({'error': 'Unauthorized'}), 401
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM decisions WHERE id = ?", (decision_id,))
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Decision deleted successfully'}), 200
        
    except Exception as e:
        print(f"Error deleting decision: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    """Admin login endpoint"""
    try:
        data = request.get_json()
        
        if not data or 'username' not in data or 'password' not in data:
            return jsonify({'error': 'Username and password are required'}), 400
        
        username = data['username']
        password = data['password']
        password_hash = hashlib.sha256(password.encode()).hexdigest()
        
        if username == ADMIN_USERNAME and password_hash == ADMIN_PASSWORD_HASH:
            # Create session token
            session_token = secrets.token_hex(32)
            created_at = datetime.datetime.now()
            expires_at = created_at + datetime.timedelta(hours=24)
            
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO admin_sessions (session_token, created_at, expires_at) VALUES (?, ?, ?)",
                (session_token, created_at, expires_at)
            )
            conn.commit()
            conn.close()
            
            response = jsonify({
                'message': 'Login successful',
                'admin': {
                    'username': username,
                    'token': session_token
                }
            })
            
            response.set_cookie('admin_session', session_token, httponly=True, samesite='Lax')
            return response, 200
        else:
            return jsonify({'error': 'Invalid credentials'}), 401
            
    except Exception as e:
        print(f"Error during admin login: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/admin/logout', methods=['POST'])
def admin_logout():
    """Admin logout endpoint"""
    try:
        session_token = request.headers.get('Authorization', '').replace('Bearer ', '')
        if not session_token:
            session_token = request.cookies.get('admin_session')
        
        if session_token:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute("DELETE FROM admin_sessions WHERE session_token = ?", (session_token,))
            conn.commit()
            conn.close()
        
        response = jsonify({'message': 'Logout successful'})
        response.set_cookie('admin_session', '', expires=0)
        return response, 200
        
    except Exception as e:
        print(f"Error during admin logout: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/admin/verify', methods=['GET'])
def verify_admin():
    """Verify if admin is logged in"""
    try:
        is_admin, session_data = validate_admin_session(request)
        
        if is_admin:
            return jsonify({
                'is_admin': True,
                'session': {
                    'created_at': session_data['created_at'],
                    'expires_at': session_data['expires_at']
                }
            }), 200
        else:
            return jsonify({'is_admin': False}), 200
            
    except Exception as e:
        print(f"Error verifying admin session: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/admin/stats', methods=['GET'])
def get_admin_stats():
    """Get statistics for admin dashboard"""
    try:
        is_admin, _ = validate_admin_session(request)
        if not is_admin:
            return jsonify({'error': 'Unauthorized'}), 401
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Total decisions
        cursor.execute("SELECT COUNT(*) FROM decisions")
        total_decisions = cursor.fetchone()[0]
        
        # Decisions by type
        cursor.execute("SELECT decision_type, COUNT(*) FROM decisions GROUP BY decision_type")
        decisions_by_type = {row[0]: row[1] for row in cursor.fetchall()}
        
        # Recent decisions (last 7 days)
        cursor.execute("SELECT COUNT(*) FROM decisions WHERE timestamp >= datetime('now', '-7 days')")
        recent_decisions = cursor.fetchone()[0]
        
        # Latest decision
        cursor.execute("SELECT * FROM decisions ORDER BY timestamp DESC LIMIT 1")
        latest = cursor.fetchone()
        latest_decision = {
            'id': latest[0],
            'decision_type': latest[1],
            'timestamp': latest[2]
        } if latest else None
        
        conn.close()
        
        return jsonify({
            'total_decisions': total_decisions,
            'decisions_by_type': decisions_by_type,
            'recent_decisions': recent_decisions,
            'latest_decision': latest_decision,
            'is_admin': True
        }), 200
        
    except Exception as e:
        print(f"Error fetching admin stats: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/admin/clear-test-data', methods=['DELETE'])
def clear_test_data():
    """Clear test data from the database (admin only)"""
    try:
        is_admin, _ = validate_admin_session(request)
        if not is_admin:
            return jsonify({'error': 'Unauthorized'}), 401
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM decisions WHERE user_identifier != 'fatema_tuzzohora_mohona'")
        deleted_count = cursor.rowcount
        conn.commit()
        conn.close()
        
        return jsonify({
            'message': f'Successfully deleted {deleted_count} test records',
            'deleted_count': deleted_count
        }), 200
        
    except Exception as e:
        print(f"Error clearing test data: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.datetime.now().isoformat(),
        'service': 'Proposal API'
    }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
