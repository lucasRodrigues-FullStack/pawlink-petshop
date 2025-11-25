document.addEventListener("DOMContentLoaded", () => {
    const forms = document.querySelectorAll("form");

    forms.forEach((form) => {
        form.addEventListener("submit", (event) => {
            const requiredFields = form.querySelectorAll("[required]");
            let valid = true;

            requiredFields.forEach(field => {
                if (field.value.trim() === "") {
                    field.style.border = "2px solid red";
                    valid = false;
                } else {
                    field.style.border = "1px solid #ccc";
                }
            });

            if (!valid) {
                event.preventDefault();
                alert("Por favor, preencha todos os campos obrigatórios.");
                return;
            }

            alert("Formulário enviado com sucesso!");

            setTimeout(() => {
                form.reset();
            }, 300);
        });
    });
});