let table = document.querySelector('#table')
let cards = [
    [
        'images/apple.png',
        'images/pineapple.png',
        'images/potato.png',
        'images/pear.png',
        2
    ],
    [
        'images/table.png',
        'images/chair.png',
        'images/closet.png',
        'images/oven.png',
        3
    ],
    [
        'images/chicken.png',
        'images/elephant.png',
        'images/cow.png',
        'images/pig.png',
        1
    ],
    [
        'images/soup.png',
        'images/burger.png',
        'images/juice.png',
        'images/meat.png',
        2
    ],
    [
        'images/toy.png',
        'images/pencil.png',
        'images/book.png',
        'images/notebook.png',
        0
    ],
    
]
let points = document.querySelector('#points')
let points_arr = []
for(a = 0;a<cards.length;a++){
    let div = document.createElement('div')
    div.style.backgroundImage = `url('images/star_black.png')`
    points.append(div)
    points_arr.push(div)
}
let cardCount = 0
function cardChange(){
    table.replaceChildren('')
    for(let a = 0; a < cards[cardCount].length-1;a++){
        let div = document.createElement('div')
        div.id = a*1
        div.style.backgroundImage = `url(${cards[cardCount][a]})`
        table.append(div)
        div.addEventListener('click', (e)=>{
            if(div.id == cards[cardCount][4]*1){
                points_arr[cardCount].style.backgroundImage = `url('images/star.png')`
                if(cardCount+1 == cards.length){
                    table.replaceChildren('')
                    let div = document.createElement('div')
                    div.className = 'winTitle'
                    div.innerHTML = 'Всё верно!'
                    document.querySelector('#container').append(div)
                }else{
                    cardCount++
                    cardChange()
                }
            }else{
                div.style.border = '0.3vw solid red'
                div.innerHTML = 'X'
            }
                
        })
    }
}
cardChange()