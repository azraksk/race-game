const gameArea = document.getElementById('gameArea');
const car = document.getElementById('car');
let carX = 0;
window.onload = () => {
  carX = parseInt(window.getComputedStyle(car).left) || 175;
};
const carWidth = 50;
const carHeight = 80;
const obstacleWidth = 30;
const obstacleHeight = 50;
const roadLeft = 150;
const roadRight = 420;
let obstacles = [];
let score = 0;
let coins = [];
let distance = 0;



document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    const newX = carX - 20;
    if (newX >= roadLeft) {
      carX = newX;
      car.style.left = `${carX}px`;
    }
  } else if (e.key === 'ArrowRight') {
    const newX = carX + 20;
    if (newX + carWidth <= roadRight) {
      carX = newX;
      car.style.left = `${carX}px`;
    }
  }
});

function createObstacle() {
  const obstacle = document.createElement('img');
  obstacle.src = 'assets/obstacle.png';
  obstacle.classList.add('obstacle');

  const roadWidth = roadRight - roadLeft; // doğru genişlik: 224px

  const obstacleX = Math.floor(Math.random() * (roadWidth - obstacleWidth));
  obstacle.style.left = `${roadLeft + obstacleX}px`;

  obstacle.style.top = '10px';
  gameArea.appendChild(obstacle);
  obstacles.push(obstacle);
}

function moveObstacles() {
  for (let i = 0; i < obstacles.length; i++) {
    const obs = obstacles[i];
    let top = parseInt(obs.style.top);
    obs.style.top = `${top + 5}px`;

    const obsX = parseInt(obs.style.left);
    const obsY = top;

    const carY = 700 - carHeight - 50; // gameArea yüksekliği - araba yüksekliği - bottom mesafesi

    // 🚨 Gerçek çarpışma kontrolü (dikdörtgenler çakışıyor mu?)
    const isCollision =
    carX <= obsX + obstacleWidth &&
    carX + carWidth >= obsX &&
    carY <= obsY + obstacleHeight &&
    carY + carHeight >= obsY;

    if (isCollision) {
      alert("💥 Çarpışma! Oyun Bitti!");
      window.location.reload();
    }

    if (top > 700) {
      obs.remove();
      obstacles.splice(i, 1);
      i--;
    }
  }
}

function createCoin() {
  const coin = document.createElement('img');
  coin.src = 'assets/coin.png';
  coin.classList.add('coin');

  const coinWidth = 40;
  const roadWidth = roadRight - roadLeft;
  const minLeft = roadLeft;
  const maxLeft = roadRight - coinWidth;
  const coinX = Math.floor(Math.random() * (maxLeft - minLeft + 1)) + minLeft;
  coin.style.left = `${coinX}px`;

  coin.style.top = '0px';

  coin.style.position = 'absolute';
  coin.style.width = `${coinWidth}px`;

  gameArea.appendChild(coin);
  coins.push(coin);
}

function moveCoins() {
  for (let i = 0; i < coins.length; i++) {
    const coin = coins[i];
    let top = parseInt(coin.style.top);
    coin.style.top = `${top + 5}px`;

    const coinX = parseInt(coin.style.left);
    const coinY = top;

    const carY = 700 - carHeight - 20;

    const isCollected =
      carX < coinX + 40 &&
      carX + carWidth > coinX &&
      carY < coinY + 40 &&
      carY + carHeight > coinY;


      if (isCollected) {
        score += 1;
        document.getElementById("score").innerText = score;  
        coin.remove();
        coins.splice(i, 1);
        i--;
        continue;
    }


    if (top > 700) {
      coin.remove();
      coins.splice(i, 1);
      i--;
    }
  }
}

function updateDistance() {
  distance += 1;
  const distElem = document.getElementById("distance");
  if (distElem) {
    distElem.innerText = distance;
  } else {
    console.warn("Mesafe elementi bulunamadı!");
  }
  console.log("Distance:", distance);
}


setInterval(createObstacle, 2500); // 2.5 saniyede bir
setInterval(moveObstacles, 50);
setInterval(createCoin, 2000);
setInterval(moveCoins, 50);
setInterval(updateDistance, 300); // her 200ms'de 1 km (hızlı gidiyor gibi)

clearInterval(distanceInterval);
clearInterval(obstacleInterval);
clearInterval(coinInterval);


