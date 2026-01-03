document.addEventListener('click', function(e) {
    const btn = e.target.closest('#whatsappMessage');
    if(!btn) return

    e.preventDefault();

    // if (e.target && e.target.id === "whatsappMessage") {
        const name = document.querySelector('[name="name"]').value;
        const phone = document.querySelector('[name="phone"]').value;
        const age = document.querySelector('[name="age"]').value;
        const message = document.querySelector('[name="message"]').value;

        const phoneNumber = '4915141338263'
        const enqMessage = `Hello Janani! My name is ${name} aged ${age}. Message: ${message}`

        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(enqMessage)}`, "_blank");
    // }

    const modalElement = document.getElementById('contactForm');
    if (modalElement) {
        const modalInstance = bootstrap.Modal.getInstance(modalElement)
        || new bootstrap.Modal(modalElement);

        modalInstance.hide();
    }
})