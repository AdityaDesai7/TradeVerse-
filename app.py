"""
TradeVerse - AI-Powered Social Trading Platform
Flask Application Server
"""

from flask import Flask, render_template, jsonify

app = Flask(__name__)

# ============================================================
#  ROUTES — Page Serving
# ============================================================

@app.route('/')
def dashboard():
    """The Command Center — Main dashboard with stats, charts, and quick actions."""
    return render_template('dashboard.html', page='dashboard')

@app.route('/strategy-builder')
def strategy_builder():
    """The Brain — AI chatbot strategy builder with three-panel layout."""
    return render_template('strategy-builder.html', page='strategy-builder')

@app.route('/trade')
def trade():
    """The Arena — Trade execution with signals and position management."""
    return render_template('trade.html', page='trade')

@app.route('/wizards')
def wizards():
    """Arena of Legends — Social feed with leaderboard and strategy sharing."""
    return render_template('wizards.html', page='wizards')

@app.route('/profile')
def profile():
    """Your Trading Identity — Performance analytics and achievements."""
    return render_template('profile.html', page='profile')

@app.route('/admin')
def admin():
    """Intelligence Command — Admin-only analytics and AI insights."""
    return render_template('admin.html', page='admin')


# ============================================================
#  API ROUTES — For future Phase 2 integration
# ============================================================

@app.route('/api/health')
def health():
    """Health check endpoint."""
    return jsonify({'status': 'ok', 'platform': 'TradeVerse'})


# ============================================================
#  RUN SERVER
# ============================================================

if __name__ == '__main__':
    print("\n" + "="*50)
    print("  TradeVerse is running!")
    print("  Open: http://localhost:5000")
    print("="*50 + "\n")
    app.run(debug=True, port=5000)
