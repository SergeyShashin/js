'use strict';

// Убрать границы поля. Т.е. при пересечении границы поля змейка появляется с противоположной стороны.

const settings = {
  colsCount: 10,
  rowsCount: 10,
  speedSnake: 3,
  amountFoodNeededFeelFull: 3,
  idGameEl: 'snake-game',
  classForSnakeHead: 'snake-head',
  classForSnakeBody: 'snake-body',
  classForFood: 'food',
  classForButtonFinish: 'finish',
  idPlayOrStopButton: 'playOrStopButton',
  idNewGameButton: 'newGameButton',
  idCounter: 'counter',
};

const config = {
  settings,

  init(userSettings) {
    Object.assign(this.settings, userSettings);
  },

  getColsCount() {
    return this.settings.colsCount;
  },

  getRowsCount() {
    return this.settings.rowsCount;
  },

  getSpeedSnake() {
    return this.settings.speedSnake;
  },

  getAmountFoodsNeededFeelFull() {
    return this.settings.amountFoodNeededFeelFull;
  },

  getIDGameEl() {
    return this.settings.idGameEl;
  },

  getClassForSnakeHead() {
    return this.settings.classForSnakeHead;
  },

  getClassForSnakeBody() {
    return this.settings.classForSnakeBody;
  },

  getClassForFood() {
    return this.settings.classForFood;
  },

  getIdPlayOrStopButton() {
    return this.settings.idPlayOrStopButton;
  },

  getIdNewGameButton() {
    return this.settings.idNewGameButton;
  },

  getClassForButtonFinish() {
    return this.settings.classForButtonFinish;
  },

  getIdCounter() {
    return this.settings.idCounter;
  },

  validation() {
    let isValid = true;
    let errors = [];

    for (let key in this.settings) {

      let value = this.settings[key];
      switch (key) {
        case 'colsCount':
          if (value < 5 || value > 20) {
            isValid = false;
            errors.push('Задумали количество колонок от 5 до 20');
          }
          break;
        case 'rowsCount':
          if (value < 5 || value > 20) {
            errors.push('Задумали количество сторок от 5 до 20');
            isValid = false;
          }
          break;
        case 'speedSnake':
          if (value < 1 || value > 10) {
            isValid = false;
            errors.push('Задумали скорость змейки от 1 до 10');
          }
          break;
        case 'amountFoodNeededFeelFull':
          if (value < 1 && value > 10) {
            isValid = false;
            errors.push('Задумали количество еды для змейки от 1 до 10');
          }
          break;
      }
    }

    return { isValid: isValid, errors: errors };
  },

};

const map = {
  gameEl: null,
  cels: null,
  usedCels: null,

  init(idGameEl, colsCount, rowsCount) {
    this.gameEl = document.getElementById(idGameEl);
    this.cels = {};
    this.usedCels = [];
    for (let row = 0; row < rowsCount + 1; row++) {
      let trEl = document.createElement('tr');
      for (let col = 0; col < colsCount + 1; col++) {
        let tdEl = document.createElement('td');
        trEl.appendChild(tdEl);
        this.cels[`x${col}_y${row}`] = tdEl;
      }
      this.gameEl.appendChild(trEl);
    }
  },

  render(snakeBody, foodPoint, classSnakeHead, classSnakeBody, classFood) {
    this.usedCels = [];
    Object.values(this.cels).map(el => el.className = '');

    Object.values(snakeBody).map((el, idx) => {
      let cel = this.cels[`x${el.x}_y${el.y}`];
      cel.classList.add(idx === 0 ? classSnakeHead : classSnakeBody);
      this.usedCels.push(cel);
    });

    let foodCel = this.cels[`x${foodPoint.x}_y${foodPoint.y}`];
    foodCel.classList.add(classFood);
    this.usedCels.push(foodCel);
  }
};

const snake = {
  body: null,
  direction: null,
  lastStepDirection: null,

  init(startPosition, direction) {
    this.body = [];
    this.body.push(startPosition);
    this.setDirection(direction);
  },

  setDirection(direction) {
    this.direction = direction;
    this.lastStepDirection = this.direction;
  },

  canSetDirection(direction) {
    switch (direction) {
      case 'up':
        return this.lastStepDirection !== 'down';
      case 'down':
        return this.lastStepDirection !== 'up';
      case 'left':
        return this.lastStepDirection !== 'right';
      case 'right':
        return this.lastStepDirection !== 'left';
    }
  },

  getBody() {
    return this.body;
  },

  getDirection() {
    return this.direction;
  },

  getNextHeadPoint(borderX, borderY) {
    const headPoint = {
      x: this.body[0].x,
      y: this.body[0].y,
    };

    switch (this.direction) {
      case 'up':
        headPoint.y === 0 ? headPoint.y = borderY : headPoint.y--;
        break;
      case 'down':
        headPoint.y === borderY ? headPoint.y = 0 : headPoint.y++;
        break;
      case 'left':
        headPoint.x === 0 ? headPoint.x = borderX : headPoint.x--;
        break;
      case 'right':
        headPoint.x === borderX ? headPoint.x = 0 : headPoint.x++;
        break;
    }

    return headPoint
  },

  makeStep(nextHeadPoint) {
    this.body.unshift(nextHeadPoint);
    this.body.pop();
  },

  growUp(nextHeadPoint) {
    // this.body.unshift(nextHeadPoint);
    this.body.push(this.body[this.body.length - 1]);

  }
};

const food = {
  position: { x: null, y: null },

  init(startPosition) {
    this.setFoodPosition(startPosition);
  },
  setFoodPosition(position) {
    this.position.x = position.x;
    this.position.y = position.y;
  },
  getFoodPosition() {
    return this.position;
  }
};

const status = {
  condition: null,

  setStop() {
    this.condition = 'stop';
  },

  setPlay() {
    this.condition = 'play';
  },

  setFinish() {
    this.condition = 'finish';
  },

  isStatusStop() {
    return this.condition === 'stop';
  },

  isStatusPlay() {
    return this.condition === 'play';
  },

  isStatusFinish() {
    return this.condition === 'finish';
  },
};

const counter = {
  counter: null,
  counterEl: null,
  init(idCounter, number) {
    this.counterEl = document.getElementById(idCounter);
    this.counter = number;
    this.render();
  },
  reset() {
    this.counter = 0;
    this.render();
  },
  up() {
    this.counter++;
    this.render();
  },
  render() {
    this.counterEl.textContent = this.counter;
  }
};

const game = {
  config,
  map,
  snake,
  food,
  status,
  counter,
  counterInterval: null,

  init(userSettings) {
    this.config.init(userSettings);
    let validationConfig = this.config.validation();
    if (!validationConfig.isValid) {
      for (let error of validationConfig.errors) {
        console.error(error);
      }
      return alert('Переданные настройки отличаются от задуманных. Результат можно посмотреть в консоли разработчика браузера.');
    }
    this.map.init(this.config.getIDGameEl(), this.config.getColsCount(), this.config.getRowsCount());
    this.counter.init(this.config.getIdCounter(), 8);
    this.reset();
    this.setEventHandlers();
  },

  setEventHandlers() {
    window.addEventListener('keydown', e => this.keydownHandler(e));
    window.addEventListener('click', e => this.clickHandler(e));
  },

  clickHandler(e) {
    switch (e.target.id) {
      case this.config.getIdPlayOrStopButton():
        switch (this.status.condition) {
          case 'play':
            this.stop();
            break;
          case 'stop':
            this.play();
            break;
          case 'finish':
            return
        }
        break;
      case this.config.getIdNewGameButton():
        this.reset();
        break;
    }
  },

  keydownHandler(e) {
    let direction;
    switch (e.key) {
      case 'ArrowLeft':
        direction = 'left';
        break;
      case 'ArrowRight':
        direction = 'right';
        break;
      case 'ArrowDown':
        direction = 'down';
        break;
      case 'ArrowUp':
        direction = 'up';
        break;
    }

    if (this.snake.canSetDirection(direction)) {
      this.snake.setDirection(direction);
    }


  },

  reset() {
    document.getElementById(this.config.getIdPlayOrStopButton()).classList.remove('finish');
    this.stop();
    this.snake.init(this.getStartPositionForSnake(), 'up');
    this.food.init(this.getRandomFreeCoordinate());
    this.render();
    this.counter.reset();
  },

  play() {
    this.status.setPlay();
    this.changeContentButton('stop');
    this.counterInterval = setInterval(() => {
      this.tickHandler();
    }, 1000 / this.config.getSpeedSnake());
  },

  stop() {
    this.status.setStop();
    this.changeContentButton('play', false);
    clearInterval(this.counterInterval);
  },

  finish() {
    this.status.setFinish();
    this.changeContentButton('finish', true);
  },

  render() {
    this.map.render(this.snake.getBody(), this.food.getFoodPosition(),
      this.config.getClassForSnakeHead(), this.config.getClassForSnakeBody(), this.config.getClassForFood());
  },

  getStartPositionForSnake() {
    return {
      x: Math.round(this.config.getColsCount() / 2),
      y: Math.round(this.config.getRowsCount() / 2)
    }
  },

  getRandomFreeCoordinate() {
    let usedPoints = [...this.snake.getBody(), this.food.getFoodPosition()];
    while (true) {
      let randomPoint = {
        x: Math.round(Math.random() * this.config.getColsCount()),
        y: Math.round(Math.random() * this.config.getRowsCount())
      };
      if (!usedPoints.some(point => randomPoint.x === point.x && randomPoint.y === point.y)) {
        return randomPoint
      }
    }
  },

  changeContentButton(text, disabled = false) {
    let playOrStopBtnEl = document.getElementById(this.config.getIdPlayOrStopButton());
    if (disabled) {
      playOrStopBtnEl.classList.add(this.config.getClassForButtonFinish());
    }
    playOrStopBtnEl.textContent = text;
  },

  tickHandler() {
    let nextHeadPoint = this.snake.getNextHeadPoint(this.config.getColsCount(), this.config.getRowsCount());
    // if (this.canStep(nextHeadPoint) && !this.status.isStatusFinish() && !this.atePlannedAmountFood()) {
    if (!this.status.isStatusFinish() && !this.atePlannedAmountFood()) {
      if (this.nextStepOnFood(nextHeadPoint)) {
        this.snake.growUp(nextHeadPoint);
        this.counter.up();
        this.food.setFoodPosition(this.getRandomFreeCoordinate());
      }
      this.snake.makeStep(nextHeadPoint);
      this.render();
    } else {
      this.finish();
    }
  },

  atePlannedAmountFood() {
    return this.snake.getBody().length - 1 === this.config.getAmountFoodsNeededFeelFull();
  },

  nextStepOnFood(nextHeadPoint) {
    let foodPosition = this.food.getFoodPosition();
    return nextHeadPoint.x === foodPosition.x && nextHeadPoint.y === foodPosition.y
  },

  canStep(nextHeadPoint) {
    return nextHeadPoint.x > -1 && nextHeadPoint.x < this.config.getColsCount() + 1
      && nextHeadPoint.y > -1 && nextHeadPoint.y < this.config.getRowsCount() + 1
  }



};

window.onload = () => game.init({ speedSnake: 5, amountFoodNeededFeelFull: 8 });