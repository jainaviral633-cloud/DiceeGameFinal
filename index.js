var dice = [ "./dice1.png", "./dice2.png" , "./dice3.png" , "./dice4.png" , "./dice5.png" , "./dice6.png" ];
var p1 = Math.floor(Math.random()*6);
var p2 = Math.floor(Math.random()*6);
document.querySelector(".image1").setAttribute("src" , dice[p1]);
document.querySelector(".image2").setAttribute("src" , dice[p2]);
if(p1>p2){
    document.querySelector("h1").textContent = "🚩Player 1 Wins!"
}
if(p1<p2){
    document.querySelector("h1").textContent = "Player 2 Wins!🚩"
}
if(p1===p2){
    document.querySelector("h1").textContent = "Draw!"
}
