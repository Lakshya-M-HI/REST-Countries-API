const ALLcountries = document.querySelector('.Allcountries')
const search = document.querySelector('#search')
const dropDownBox = document.querySelector('.dropDownBox')
const selectRegion = document.querySelector('.selectRegion')
const upArrow = document.querySelector('.upArrow')
const downArrow = document.querySelector('.downArrow')
const dropDown = document.querySelector('.dropDown')
const modeText = document.querySelector('.modeText')
const moonIcon = document.querySelector('.moonIcon')
const sunIcon = document.querySelector('.sunIcon')

const mode = localStorage.getItem('mode')

if (mode && mode === 'light') {
    document.body.classList.remove('dark')
    moonIcon.classList.remove('hide')
    sunIcon.classList.add('hide')
    modeText.innerText = 'Dark Mode'
    localStorage.setItem('mode', 'light')
}

async function getCountries_name() {

    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital')

    const data = await res.json()

    // console.log(data[0].name.common)
    // console.log(data)

    data.forEach((ct) => {

        const ancher = document.createElement('a')
        ancher.classList.add('country')
        ancher.href = `/country.html?name=${ct.name.official}`

        ancher.innerHTML = `<div class="imgBox"><img src=${ct?.flags?.svg} alt=${ct?.flags?.alt}></div>

                            <div class="countryText">
                                <h3 class="countryName">${ct.name.common}</h3>
        
                                <div>
                                    <div>
                                        <b>Population: </b>
                                        <span>${ct.population.toLocaleString()}</span>
                                    </div>
        
                                    <div>
                                        <b>Region: </b>
                                        <span class='countryRegion'>${ct.region}</span>
                                    </div>
        
                                    <div>
                                        <b>Capital: </b>
                                        <span>${ct?.capital ? ct.capital[0] : 'N/A'}</span>
                                    </div>
        
                                </div>
                            </div>`

        ALLcountries.appendChild(ancher)

        // console.log(ct)
    })

}

getCountries_name()

let interval
search.addEventListener('input', (e) => {

    clearInterval(interval)
    interval = setInterval(() => {
        const value = search.value.trim().toLowerCase()

        const filtered_Countries = [...ALLcountries.children].filter((ele) => {
            const country_name = ele.querySelector('.countryName').innerText.toLowerCase()

            if (!country_name.includes(value)) {
                ele.classList.add('hide')
            } else {
                ele.classList.remove('hide')
            }
        })


    }, 250);

})


document.addEventListener('click', (e) => {

    if (e.target.closest('.selectRegion')) {
        dropDown.classList.toggle('closed')
        downArrow.classList.toggle('hide')
        upArrow.classList.toggle('hide')
    }

    if (e.target.closest('.region')) {
        const value = e.target.closest('.region').innerText.trim().toLowerCase()
        dropDown.classList.toggle('closed')
        downArrow.classList.toggle('hide')
        upArrow.classList.toggle('hide')


        const filtered_Countries = [...ALLcountries.children].filter((ele) => {

            const country_Region = ele.querySelector('.countryRegion').innerText.toLowerCase()

            if (value === 'all') {
                ele.classList.remove('hide')
            } else if (!country_Region.includes(value)) {
                ele.classList.add('hide')
            } else {
                ele.classList.remove('hide')
            }
        })

    }

    if (!e.target.closest('.dropDownBox')) {
        dropDown.classList.add('closed')
        downArrow.classList.add('hide')
        upArrow.classList.remove('hide')
    }

    if (e.target.closest('.mode')) {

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
    }
})