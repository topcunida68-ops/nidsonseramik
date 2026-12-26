document.addEventListener("DOMContentLoaded", function () {
    // 1. Büyütme ekranını (Modal) otomatik oluştur ve sayfaya ekle
    const modalHTML = `
        <div id="resimModal" class="modal-kapsayici">
            <span class="modal-kapat">&times;</span>
            <img class="modal-resim" id="buyukResim" alt="Büyük Görsel">
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modal = document.getElementById("resimModal");
    const buyukResim = document.getElementById("buyukResim");
    const kapatBtn = document.querySelector(".modal-kapat");

    // 2. Sayfadaki tüm resimlere tıklama özelliği ver
    document.querySelectorAll("img").forEach(resim => {
        resim.addEventListener("click", function () {
            if (this.id !== "buyukResim") {
                modal.style.display = "flex";
                buyukResim.src = this.src;
            }
        });
    });

    // 3. Kapatma işlemleri (Çarpıya veya boş alana tıklayınca)
    kapatBtn.addEventListener("click", () => modal.style.display = "none");
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
});
