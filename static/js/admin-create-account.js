function handleGenerateData() {
    const domain = "@hellospark.com.vn";
    const idInput = document.getElementById('employee-id-input');
    const emailInput = document.getElementById('work-email-input');
    const locationSelect = document.getElementById('work-location-select');
    const genderSelect = document.getElementById('gender-select');
    if (idInput && emailInput && locationSelect && genderSelect) {
        const prefixAAA = locationSelect.value;
        const genderVal = genderSelect.value;
        const middleXXXX = (genderVal === 'FEMALE') ? '0020' : '0010';
        const suffixYYYY = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        const fullID = prefixAAA + middleXXXX + suffixYYYY;
        idInput.value = fullID;
        emailInput.value = fullID.toLowerCase() + domain;
        console.log(`Generated: ${fullID} (Gender: ${genderVal}, Loc: ${prefixAAA})`);
    } else {
        console.error("System Error: Missing input fields.");
    }
}

const confirmCheck = document.getElementById('confirm-check');
const btnSubmit = document.getElementById('btn-submit');
btnSubmit.disabled = true;
confirmCheck.addEventListener('change', function() {
    btnSubmit.disabled = !this.checked;
});

document.addEventListener("DOMContentLoaded", () => {
    const paymentRadios = document.querySelectorAll('input[name="form-payment"]');
    if (!paymentRadios.length) return;
    const bankNameInput = Array.from(document.querySelectorAll('input.form-control'))
        .find((inp) => inp.placeholder?.trim().toLowerCase() === "bank name");
    if (!bankNameInput) return;
    const bankNameBlock = bankNameInput.closest(".mb-3") || bankNameInput;
    const syncBankNameVisibility = () => {
        const selected = document.querySelector('input[name="form-payment"]:checked')?.value;
        const show = selected === "visa" || selected === "mastercard";
        bankNameBlock.hidden = !show;
        if (!show) bankNameInput.value = "";
    };
    paymentRadios.forEach(r => r.addEventListener("change", syncBankNameVisibility));
    syncBankNameVisibility();
});


if (confirmCheck && btnSubmit) {
    btnSubmit.disabled = !confirmCheck.checked;

    confirmCheck.addEventListener('change', function() {
        btnSubmit.disabled = !this.checked;
    });
}

function handleCreateAndRedirect() {
    window.location.href = 'admin-employee-management.html';
}