function generateCard() {

    document.getElementById("cardName").innerText =
        document.getElementById("name").value;

    document.getElementById("cardPosition").innerText =
        document.getElementById("position").value;

    document.getElementById("cardRating").innerText =
        document.getElementById("rating").value;

    document.getElementById("pac").innerText =
        document.getElementById("pace").value;

    document.getElementById("sho").innerText =
        document.getElementById("shooting").value;

    document.getElementById("pas").innerText =
        document.getElementById("passing").value;

    document.getElementById("dri").innerText =
        document.getElementById("dribbling").value;

    document.getElementById("def").innerText =
        document.getElementById("defending").value;

    document.getElementById("phy").innerText =
        document.getElementById("physical").value;

    const file =
        document.getElementById("playerImage").files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
            document.getElementById("cardImage").src =
                e.target.result;
        }

        reader.readAsDataURL(file);
    }
}