
function sendToWhatsApp() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let people = document.getElementById("people").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    if (!name || !phone || !people || !date || !time) {
        alert("من فضلك املأ كل البيانات");
        return;
    }

    let message = `☕ حجز جديد في Six Litters Cafe:

👤 الاسم: ${name}
📞 الهاتف: ${phone}
👥 عدد الأفراد: ${people}
📅 التاريخ: ${date}
⏰ الوقت: ${time}`;

    let url = `https://wa.me/201558572206?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}