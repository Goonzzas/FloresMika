onload = () => {
    document.body.classList.remove("container");
    
    // Iniciar animaciones cuando se quite la clase container
    setTimeout(() => {
        const stylesheets = document.styleSheets;
        for (let sheet of stylesheets) {
            try {
                const rules = sheet.cssRules || sheet.rules;
                for (let rule of rules) {
                    if (rule.animationName) {
                        // Reactivar animaciones
                    }
                }
            } catch (e) {
                // Ignorar errores de CORS
            }
        }
    }, 100);
};