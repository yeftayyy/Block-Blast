function checkkhodam() {
    const name = document.getElementById('nameinput').value.trim();
    const resultDiv = document.getElementById('result');

    if (name === "") {
        resultDiv.innerHTML = "<p style='color: red;'>Nama tidak boleh kosong!</p>";
        return;
    }

    const khodamNames = [
        "Khodam telor ayam",
        "khodam ekor cicak",
        "khodam naga bonar",
        "khodam kuntilanak ",
        "khodam estes solo lord",
        "khodam singa",
        "khodam buaya darat",
        "khodam buaya betina",
        "khodam gajah terbang",
        "khodam melayang"
    ];

    const khodamPresent = Math.random() > 0.5;

    if (khodamPresent) {
        const khodamName = khodamNames[Math.floor(Math.random() * khodamNames.length)];
        resultDiv.innerHTML = `<p style='color:green;'>${name}, Anda memiliki ${khodamName} yang melindungi anda!</p>`;
    } else {
        resultDiv.innerHTML = `<p style='color: red;'>${name}, maaf Anda tidak memiliki Khodam.</p>`;
    }
}