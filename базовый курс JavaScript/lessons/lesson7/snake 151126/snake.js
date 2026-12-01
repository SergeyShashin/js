'use strict';

const settings = {
  colsCount: 10,
  rowsCount: 10,
  speedSnake: 3,
  amountFoodNeededFeelFull: 3,
  idGameEl: 'snake-game',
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
  }

};

const map = {
  gameEl: null,
  cels: null,
  usedCels: null,

  init(idGameEl, colsCount, rowsCount) {
    this.gameEl = document.getElementById(idGameEl);
    this.cels = {};
    this.usedCels = [];
    for (let row = 0; row < rowsCount; row++) {
      let trEl = document.createElement('tr');
      for (let col = 0; col < colsCount; col++) {
        let tdEl = document.createElement('td');
        trEl.appendChild(tdEl);
        this.cels[`x${col}_y${row}`] = tdEl;
      }
      this.gameEl.appendChild(trEl);
    }
  }
};

const snake = {
  body: null,
  direction: null,
  lastStepDirection: null,
  init(startPosition, direction) {
    this.body = [];
    this.body.push(startPosition);
    this.setDirection(direction)
  },
  setDirection(direction) {
    this.lastStepDirection = this.direction;
    this.direction = direction;
  },
};

const food = {};

const game = {
  config,
  map,
  snake,
  food,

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

  }
};

window.onload = () => game.init({ speedSnake: 5 })