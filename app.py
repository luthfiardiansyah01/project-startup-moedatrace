from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    interests = data.get("interests", [])
    talents = data.get("talents", [])

    # Simple rule-based recommendation
    if "AI" in interests:
        rec = ["Machine Learning Project", "Data Analysis Course"]
    elif "Web" in interests:
        rec = ["Fullstack Project", "Vue.js Workshop"]
    else:
        rec = ["Explore Basics", "Find Your Passion"]

    return jsonify({"recommendations": rec})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)