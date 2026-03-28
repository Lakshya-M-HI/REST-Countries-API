const params = new URLSearchParams(window.location.search)
const countryName = params.get('name')

const subContainer = document.querySelector('.sub-container')
const modeText = document.querySelector('.modeText')
const moonIcon = document.querySelector('.moonIcon')
const sunIcon = document.querySelector('.sunIcon')
const mode = document.querySelector('.mode')

const modeLocal = localStorage.getItem('mode')

if (modeLocal && modeLocal === 'light') {
    document.body.classList.remove('dark')
    moonIcon.classList.remove('hide')
    sunIcon.classList.add('hide')
    modeText.innerText = 'Dark Mode'
    localStorage.setItem('mode', 'light')
}

async function getCountry() {
    let res = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)

    if (!res.ok) {
        res = await fetch(`https://restcountries.com/v3.1/alpha/${countryName}`)
    }

    const data = await res.json()

    // console.log(data[0].currencies)
    // console.log(data[0])

    const div = document.createElement('div')
    div.classList.add('countryBox')


    div.innerHTML = `<div class="imgBox"><img src=${data[0]?.flags?.svg} alt=${data[0]?.flags.alt}></div>

                <div class="textBox">
                    <div class="text-content">
                        <div class="main-text">
                            <h1>${data[0].name?.common}</h1>

                            <div class="text">
                                <div class='native'>
                                    <b>Native Name: </b>
                                </div>

                                <div>
                                    <b>Population: </b>
                                    <span>${data[0]?.population.toLocaleString()}</span>
                                </div>

                                <div>
                                    <b>Region: </b>
                                    <span>${data[0]?.region}</span>
                                </div>

                                <div>
                                    <b>Sub Region: </b>
                                    <span>${data[0]?.subregion}</span>
                                </div>

                                <div>
                                    <b>Capital: </b>
                                    <span>${data[0]?.capital ? data[0]?.capital : 'N/A'}</span>
                                </div>

                            </div>
                        </div>

                        <div class="text">
                            <div>
                                <b>Top Level Domain: </b>
                                <span>1500,000,000</span>
                            </div>

                            <div class='currency'>
                                <b>Currencies: </b>
                            </div>

                            <div class=allLang>
                                <b>Languages: </b>
                            </div>

                        </div>
                    </div>

                    
                </div>`

    for (const key in data[0]?.name?.nativeName) {
        const span = document.createElement('span')
        span.innerText = data[0]?.name?.nativeName[key]?.common
        div.querySelector('.native').appendChild(span)
    }

    for (const key in data[0]?.currencies) {
        const span = document.createElement('span')
        // console.log(data[0]?.currencies[key])
        span.innerText = `${data[0]?.currencies[key]?.symbol} ${data[0]?.currencies[key]?.name}`
        div.querySelector('.currency').appendChild(span)
    }

    for (const key in data[0]?.languages) {
        const span = document.createElement('span')
        span.innerText = data[0].languages[key]

        div.querySelector('.allLang').appendChild(span)
    }

    // console.log(data[0].languages)


    const border = document.createElement('div')
    border.classList.add('border-countries')
    border.innerHTML = ` <b>Border Countries: </b>`

    // console.log(border)

    data[0]?.borders?.forEach(ele => {
        const ancher = document.createElement('a')
        ancher.classList.add('country-btn')
        ancher.href = `/country.html?name=${ele}`
        ancher.innerHTML = ele

        border.appendChild(ancher)
    });

    if (border.querySelector('.country-btn')) {
        div.querySelector('.textBox').appendChild(border)
    }


    // console.log(subContainer)

    subContainer.appendChild(div)

}

getCountry()


mode.addEventListener('click', () => {
    if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark')
        moonIcon.classList.remove('hide')
        sunIcon.classList.add('hide')
        modeText.innerText = 'Dark Mode'
        localStorage.setItem('mode', 'light')
    } else {
        modeText.innerText = 'Light Mode'
        document.body.classList.add('dark')
        moonIcon.classList.add('hide')
        sunIcon.classList.remove('hide')
        localStorage.setItem('mode', 'dark')
    }
})