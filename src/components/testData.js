const testData = [
    {name: 'Батталoва Линара', phone: '89675431458', email: 'linara@mail.ru', product: 'Курс по JavaScript', productValue: 'course-js'},
    {name: 'Тюшляева Наталья', phone: '89675431458', email: 'nata@mail.ru', product: 'Курс по верстке', productValue: 'course-html'},
    {name: 'Ревенко Сергей', phone: '89436512486', email: 'sergei@gmail.com', product: 'Курс по JavaScript', productValue: 'course-js'},
    {name: 'Мартынова Юлия', phone: '89254723084', email: 'julia@yandex.ru', product: 'Курс по VUE JS', productValue: 'course-vue'},
    {name: 'Аглиуллина Диана', phone: '87289632154', email: 'diana@mail.ru', product: 'Курс по PHP', productValue: 'course-php'},
    {name: 'Тамарин Алексей', phone: '89421367463', email: 'tamarin87@gmail.com', product: 'Курс по WordPress', productValue: 'course-wordpress'},
    {name: 'Конюхов Дмитрий', phone: '89638527414', email: 'dima@yandex.ru', product: 'Курс по JavaScript', productValue: 'course-js'},    
]

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

export default function getRandomData(){
    const randomIndex = getRandomInt(testData.length);
    const randomData = testData[randomIndex];

    return randomData;
}

