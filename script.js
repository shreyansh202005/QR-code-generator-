function generateQR() {
    let text = document.getElementById("qrText").value;
    let qrImage = document.getElementById("qrImage");

    if (text.trim().length === 0) {
        alert("Please enter text or URL!");
        return;
    }

    QRCode.toDataURL(text, { width: 200 }, function (err, url) {
        qrImage.src = url;
    });
}
