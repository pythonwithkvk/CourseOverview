from flask import Flask, render_template, request, jsonify
from flask_mail import Mail, Message
from dotenv import load_dotenv
import os, re

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)

# ======================
# CONFIG FROM .env ONLY
# ======================
app.secret_key = os.getenv("FLASK_SECRET", "fallback-secret")

app.config["MAIL_SERVER"] = os.getenv("SMTP_SERVER")
app.config["MAIL_PORT"] = int(os.getenv("SMTP_PORT", 587))
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USERNAME"] = os.getenv("SMTP_EMAIL")
app.config["MAIL_PASSWORD"] = os.getenv("SMTP_PASSWORD")
app.config["MAIL_DEFAULT_SENDER"] = os.getenv("SMTP_EMAIL")

mail = Mail(app)

# ======================
# VALIDATIONS
# ======================
NAME_RE = re.compile(r"^[A-Za-z\s]{2,}$")
EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
PHONE_RE = re.compile(r"^\+?[0-9\s\-]{7,15}$")


# ======================
# ROUTES
# ======================
@app.route("/")
def index():
    return render_template("index.html")


@app.route("/send_email", methods=["POST"])
def send_email():
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    phone = request.form.get("phone", "").strip()
    message = request.form.get("message", "").strip()

    if not NAME_RE.match(name):
        return jsonify({"success": False, "message": "Invalid name"}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"success": False, "message": "Invalid email"}), 400
    if not PHONE_RE.match(phone):
        return jsonify({"success": False, "message": "Invalid phone"}), 400
    if len(message) < 6:
        return jsonify({"success": False, "message": "Message too short"}), 400

    email_body = f"""
Name: {name}
Email: {email}
Phone: {phone}

Message:
{message}
"""

    try:
        msg = Message(
            subject=f"New Contact — {name}",
            recipients=[app.config["MAIL_USERNAME"]],
            body=email_body
        )
        mail.send(msg)
        return jsonify({"success": True, "message": "Message sent successfully"})
    except Exception as e:
        print("Email error:", e)
        return jsonify({"success": False, "message": "Email sending failed"}), 500


if __name__ == "__main__":
    app.run(debug=True)
