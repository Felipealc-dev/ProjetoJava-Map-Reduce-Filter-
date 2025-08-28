const list = document.querySelector('ul')
let myLi = ''
const buttonShowall = document.querySelector('.show-all')
const buttonmapAll = document.querySelector('.map-All')
const buttonsumAll = document.querySelector('.sumAll')
const filteritens = document.querySelector('.filtrer')

function formatvalue(value) {
    const newValue = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
    return newValue
}
function showAll(productsArray) {
    myLi = ''
    productsArray.forEach(product => {
        myLi +=
            ` <li>
            <img src=${product.src}>
                <p>${product.name}</p>1
                <p class="item-price">R$${formatvalue(product.price)}</p>
        </li>
`

    });
    list.innerHTML = myLi
}


function mapAll() {
    const newPrice = menuOptions.map(product => ({
        ...product,
        price: product.price * 0.9

    }))
    showAll(newPrice)
}

function sumAll() {
    const sum = menuOptions.reduce((acc, value) => acc + value.price, 0)

    list.innerHTML = ` <li>
                <p> O valor total dos itens é R$${formatvalue(sum)}</p>
        </li>
`
}

function filter() {
    const filt = menuOptions.filter(vegan => vegan.vegan)
    showAll(filt)
}



buttonShowall.addEventListener('click', () => showAll(menuOptions))
buttonsumAll.addEventListener('click', sumAll)
buttonmapAll.addEventListener('click', mapAll)
filteritens.addEventListener('click', filter)