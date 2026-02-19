function copyCode() {
    const code = document.getElementById("promoCode").innerText;
    navigator.clipboard.writeText(code);

    const message = document.getElementById("copiedMessage");
    message.innerText = "✅ 프로모션 코드가 복사되었습니다!";
}
