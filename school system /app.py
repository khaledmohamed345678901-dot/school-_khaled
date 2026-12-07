
from flask import Flask, render_template, send_from_directory
import os

app = Flask(
    __name__,
    static_folder="static",
    static_url_path="/school system /static"
)

# الصفحة الرئيسية
@app.route("/")
def home():
    return render_template("index.html")


# فتح صفحات المشروع
@app.route("/school system /templates/<path:page>")
def open_page(page):
    return render_template(page)


# عرض الصور
@app.route("/school system /static/photo /<path:filename>")
def school_photos(filename):
    photo_folder = os.path.join(app.root_path, "static", "photo")
    return send_from_directory(photo_folder, filename)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
