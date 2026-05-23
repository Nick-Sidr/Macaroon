

document.getElementById('burger').onclick = function () {
    document.getElementById('menu').classList.add('open');
}

document.querySelectorAll('#menu *').forEach((item) => {
    item.onclick = () => {
        document.getElementById('menu').classList.remove('open');
    }
})

let loader = $(`.loader`)
$(`.order__btn`).click(function () {
    let choose = $(`.order__choose-input`);
    let name = $(`.order__contacts-input`);
    let phone = $(`.order__number-input`);
    let hasError = false;
    loader.css(`display`, `flex`);
    $(`.error__input`).hide();
    $(`.input`).css(`border`, `1px solid rgb(130, 19, 40)`);
    if (!choose.val()) {
        choose.next().show();
        choose.css("border", "3px solid red");
        hasError = true;
        loader.css(`display`, `none`)
    }
    if (!name.val()) {
        name.next().show();
        name.css("border", "3px solid red");
        hasError = true;
        loader.css(`display`, `none`)
    }
    if (!phone.val()) {
        phone.next().show();
        phone.css("border", "3px solid red");
        hasError = true;
        loader.css(`display`, `none`)
    }
    if (!hasError) {
        $.ajax({
            method: "POST",
            url: "https://testologia.ru/checkout",
            data: {product: choose.val(), name: name.val(), phone: phone.val()}
        })
            .done(function (msg) {
                loader.css(`display`, `none`)
                if (msg.success) {
                    $(`.order__form`).hide();
                    $(`.successful-send`).css(`display`, `flex`);
                } else {
                    alert(`Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ`);
                }
            });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.btn.main__btn');
    const targetElement = document.querySelector('#choose');

    if (button && targetElement) {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    } else {
        console.warn('Не найден элемент кнопки или целевой блок с id="choose"');
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.present');
    const targetElement = document.querySelector('.order');

    if (button && targetElement) {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    } else {
        console.warn('Не найден элемент кнопки или целевой блок с id="choose"');
    }
});









