
var item1 = document.getElementById('item1');
var btn1 = item1.querySelector('.question');

btn1.addEventListener('click', function() {
    item1.classList.toggle('open');
    var icon = item1.querySelector('.icon');
    if (item1.classList.contains('open')) {
        icon.src = 'assets/images/icon-minus.svg';
    } else {
        icon.src = 'assets/images/icon-plus.svg';
    }
});


var item2 = document.getElementById('item2');
var btn2 = item2.querySelector('.question');

btn2.addEventListener('click', function() {
    item2.classList.toggle('open');
    var icon = item2.querySelector('.icon');
    if (item2.classList.contains('open')) {
        icon.src = 'assets/images/icon-minus.svg';
    } else {
        icon.src = 'assets/images/icon-plus.svg';
    }
});


var item3 = document.getElementById('item3');
var btn3 = item3.querySelector('.question');

btn3.addEventListener('click', function() {
    item3.classList.toggle('open');
    var icon = item3.querySelector('.icon');
    if (item3.classList.contains('open')) {
        icon.src = 'assets/images/icon-minus.svg';
    } else {
        icon.src = 'assets/images/icon-plus.svg';
    }
});


var item4 = document.getElementById('item4');
var btn4 = item4.querySelector('.question');

btn4.addEventListener('click', function() {
    item4.classList.toggle('open');
    var icon = item4.querySelector('.icon');
    if (item4.classList.contains('open')) {
        icon.src = 'assets/images/icon-minus.svg';
    } else {
        icon.src = 'assets/images/icon-plus.svg';
    }
});