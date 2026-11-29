# SENGAJA RENTAN — fixture untuk menguji security gate. JANGAN dipakai di produksi.
import sqlite3
import subprocess

from flask import Flask, request

app = Flask(__name__)


@app.route("/user")
def get_user():
    name = request.args.get("name", "")
    conn = sqlite3.connect("app.db")
    # SQL injection: input user di-concat langsung ke query
    rows = conn.execute("SELECT * FROM users WHERE name = '" + name + "'").fetchall()
    return {"rows": rows}


@app.route("/ping")
def ping():
    host = request.args.get("host", "")
    # Command injection: shell=True dengan input user
    out = subprocess.check_output("ping -c 1 " + host, shell=True)
    return out
