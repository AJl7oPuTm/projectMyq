const TOKEN = '8448811203:AAFk7tDhv5YPhnkW4-tHNi7OGjZ403ph47U';
const CHAT_ID = '-4904966868';
const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

const succes = document.querySelector('.succes');

document.getElementById('form').addEventListener('submit', function(e){
    

    e.preventDefault();

    let message = 'заявка с сайта\n' + 'Имя: ' + this.name.value + '\n' + 
    'Номер телефона :' + this.phone.value + '\n' + 'Кол-во людей: '+ this.kolvo.value + '\n' + ' морзянка: .--. .- .--. -.- .-  ..--- ' ;

    axios.post(URL_API,{
        chat_id: CHAT_ID,
        parse_mode: 'html',
        text: message,
    })
    .then((res) => {
        succes.classList.remove('disp');
    })
    .catch((err)=>{
        console.warn(err);
    })
    .finally(()=>{
        console.log('Скрипт выполнен')
    })

})

