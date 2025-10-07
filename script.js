function solve(){
    const dicenum = document.getElementById('dicenum');
    const diceResult= document.getElementById('diceResult');
    const diceImages = document.getElementById('diceImages');
    const values =[];
    const images=[];
    
    const temp = dicenum.value;
    for(let i=0;i<temp;i++){
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="dice_image/${value}.png" alt="dice ${value}">`);
    }

    diceResult.textContent = `dice: ${values}`;
    diceImages.innerHTML = images.join(' ');



}