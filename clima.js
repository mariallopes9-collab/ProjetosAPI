async function getWeather () {

    //criar um variável para pegar o valor do input cidade
    var cidade = document.getElementById('city').value

    //conecta com api
    var resposta = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&units=metric&appid=64ed82577ced7f69cb1687f0ce536131`)

    //variável para consumir o JSON
    var tempCelsius = resposta.data.main.temp

    //imprimir no front end
    document.getElementById('temperatura').innerHTML = `A temperatura atual da idade de ${cidade} é de ${tempCelsius.toFixed(0)} °C`;

}

    //chamar a função
    getWeather();