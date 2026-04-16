let boxs = document.querySelectorAll('.btn');
let reset = document.querySelector('.reset-btn');
let messContainer = document.querySelector('.msg-container');
let winnerText = document.querySelector('.winner-text');
let newGamebtn = document.querySelector('.new-btn');
let paragraph = document.querySelector('.para');
let turnO = true;//plyerO and plyerx
let winPetterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];


const resetGame = () => {
    turnO = true
    boxs.forEach((box) => {
        box.innerText = '';
        box.disabled = false;
        messContainer.classList.add('hide')
    });

}


const disebleBoxes = () => {
    for (let box of boxs) {
        box.disabled = true;
    }
}

boxs.forEach((box) =>
    box.addEventListener('click', () => {
        if (turnO) {
            box.innerText = 'o';
            turnO = false;
        } else {
            box.innerText = 'x';
            turnO = true;
        }
        box.disabled = true;
        winnerGame()
    }));

const winnerSms = (result) => {
    winnerText.innerHTML = `Congratulations Winner is <span>(${result})</span>`
    messContainer.classList.remove('hide')
    console.log("winnersms")
    disebleBoxes()
}
const winnerGame = () => {
    for (let pettern of winPetterns) {
        let valu1 = boxs[pettern[0]].innerText
        let valu2 = boxs[pettern[1]].innerText
        let valu3 = boxs[pettern[2]].innerText
        if (valu1 != "" && valu2 != "" && valu3 != "") {
            if (valu1 === valu2 && valu2 === valu3) {
                winnerSms(valu1)
            }
        }
    }
}
reset.addEventListener('click', resetGame)
newGamebtn.addEventListener('click', resetGame)