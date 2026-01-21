import sqlite3
from datetime import datetime
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'proposal.db')

def view_decisions():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM decisions ORDER BY timestamp DESC')
    rows = cursor.fetchall()
    
    print('\n' + '='*80)
    print('PROPOSAL DECISIONS DATABASE')
    print('='*80)
    print(f'Total decisions: {len(rows)}')
    print('-'*80)
    
    for row in rows:
        decision_type = row[1].upper()
        timestamp = row[2]
        user = row[3] or 'Anonymous'
        
        # Color code based on decision
        if decision_type == 'YES':
            status = '✅ ACCEPTED'
        elif decision_type == 'THINK':
            status = '⏳ WAITING'
        else:
            status = '❌ DECLINED'
        
        print(f'ID: {row[0]:3} | {status} | {timestamp} | User: {user}')
    
    print('-'*80)
    conn.close()

def get_summary():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute("SELECT decision_type, COUNT(*) FROM decisions GROUP BY decision_type")
    stats = cursor.fetchall()
    
    print('\nSUMMARY:')
    for stat in stats:
        print(f'  {stat[0].upper()}: {stat[1]}')
    
    conn.close()

if __name__ == '__main__':
    view_decisions()
    get_summary()
