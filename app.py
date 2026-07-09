from backend import create_app

app = create_app()


# Vue Frontend Entry
@app.route("/")
def index():

    return app.send_static_file("index.html")


if __name__ == "__main__":

    app.run(debug=True)