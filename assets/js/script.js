document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los inputs
    const cardNumberIn = document.getElementById('cardNumber');
    const cardNameIn = document.getElementById('cardName');
    const cardMonthIn = document.getElementById('cardMonth');
    const cardYearIn = document.getElementById('cardYear');
    const cardCvvIn = document.getElementById('cardCvv');

    // Referencias a la visualización en la tarjeta
    const cardNumberOut = document.getElementById('cardNumberDisplay');
    const cardNameOut = document.getElementById('cardNameDisplay');
    const cardMonthOut = document.getElementById('cardMonthDisplay');
    const cardYearOut = document.getElementById('cardYearDisplay');
    const cardCvvOut = document.getElementById('cardCvvDisplay');
    
    // Elementos para animación y lógica de marca
    const creditCard = document.getElementById('creditCard');
    const cardBrandLogo = document.getElementById('cardBrandLogo');
    const cardBrandLogoBack = document.getElementById('cardBrandLogoBack');
    const cardFrontGradient = document.getElementById('cardFrontGradient');

    // 1. Manejo del Número de Tarjeta y Detección de Franquicia
    cardNumberIn.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formattedValue = '';
        
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) formattedValue += ' ';
            formattedValue += value[i];
        }
        
        e.target.value = formattedValue;
        cardNumberOut.innerText = formattedValue || '#### #### #### ####';

        // Lógica de detección basada en el primer dígito
        cardFrontGradient.classList.remove('brand-mastercard', 'brand-amex');
        
        if (value.startsWith('4')) { 
            cardBrandLogo.innerText = 'VISA';
            cardBrandLogoBack.innerText = 'VISA';
        } else if (value.startsWith('5')) { 
            cardBrandLogo.innerText = 'MASTERCARD';
            cardBrandLogoBack.innerText = 'MASTERCARD';
            cardFrontGradient.classList.add('brand-mastercard');
        } else if (value.startsWith('3')) { 
            cardBrandLogo.innerText = 'AMEX';
            cardBrandLogoBack.innerText = 'AMEX';
            cardFrontGradient.classList.add('brand-amex');
        } else {
            cardBrandLogo.innerText = 'VISA';
            cardBrandLogoBack.innerText = 'VISA';
        }
    });

    // 2. Manejo del Nombre del Titular
    cardNameIn.addEventListener('input', (e) => {
        cardNameOut.innerText = e.target.value.toUpperCase() || 'NOMBRE TITULAR';
    });

    // 3. Manejo de la Expiración
    cardMonthIn.addEventListener('change', (e) => cardMonthOut.innerText = e.target.value);
    cardYearIn.addEventListener('change', (e) => cardYearOut.innerText = e.target.value);

    // 4. Manejo del CVV
    cardCvvIn.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
        cardCvvOut.innerText = e.target.value || '###';
    });

    // 5. Lógica de Giro 3D al enfocar el CVV
    cardCvvIn.addEventListener('focus', () => {
        creditCard.classList.add('is-flipped');
    });

    cardCvvIn.addEventListener('blur', () => {
        creditCard.classList.remove('is-flipped');
    });
});