/*
            *     ,MMM8&&88&.            *
                  MMMM88&&&&&    .
                 MMMM88&&&&&&&
     *           MMM88&&&&&&&&
                 MMM88&&&&&&&&
                 'MMM88&&&&&&'
                   'MMM8&&&'      *
          |\___/|
         =) ^Y^ (=            .              '
          \  ^  /
           )=*=(       *
          /     \
          |     |.   -wwwsehnsucht
         /| | | |\
         \| | |_|/\
  jgs_/\_//_// ___/\_/\_/\_/\_/\_/\_/\_/\_/\_
  |  |  |  | \_) |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 
  
  */
  
  document.getElementById('dataForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    let isValid = true;

    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';

    const email = document.getElementById('email').value;
    const emailPattern = /^[^\s@]+@(gmail\.com|mail\.ru|yandex\.ru|ya\.ru|rambler\.ru)$/i;
    
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Введите существующий дмоен электронной почты (gmail.com, mail.ru, yandex.ru, etc.)';
        isValid = false;
    }

    const phone = document.getElementById('phone').value;
    const phonePattern = /^\+7\d{10}$/;
    
    if (!phonePattern.test(phone)) {
        document.getElementById('phoneError').textContent = 'Номер телефона должен начинаться с +7 и иметь 11 цифр';
        isValid = false;
    }

    const requiredFields = ['lastName', 'firstName', 'country', 'city'];
    requiredFields.forEach(field => {
        const input = document.getElementById(field);
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        alert('отправлено успешно!');
        this.reset();
    }
});

document.getElementById('phone').addEventListener('focus', function() {
    if (!this.value.startsWith('+7')) {
        this.value = '+7';
    }
});

document.getElementById('phone').addEventListener('input', function() {
    if (this.value.startsWith('+7')) {
        const numbers = this.value.substring(2).replace(/\D/g, '');
        this.value = '+7' + numbers.substring(0, 10);
    }
});