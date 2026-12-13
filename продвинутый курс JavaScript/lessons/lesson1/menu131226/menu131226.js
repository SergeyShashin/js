function Container(myId, myClass) {
  this.myId = myId;
  this.myClass = myClass;
}

Container.prototype.render = function () {
  var divEl = document.createElement('div');
  divEl.id = this.myId;
  divEl.className = this.myClass;

  return divEl;
}

function Menu(myId, myClass, items) {
  Container.call(this, myId, myClass);
  this.items = items;
}

Menu.prototype = Object.create(Container.prototype);
Menu.prototype.render = function () {

  var ulEl = document.createElement('ul');
  ulEl.id = this.myId;
  ulEl.className = this.myClass;

  this.items.forEach(function (item) {
    ulEl.appendChild(item.render());
  });

  return ulEl;
}

function MenuItem(myHref, myLabel) {
  Container.call(this, '', 'itemClass');
  this.myHref = myHref;
  this.myLabel = myLabel;
}

MenuItem.prototype = Object.create(Container.prototype);
MenuItem.prototype.render = function () {
  var liEl = document.createElement('li');
  var aEl = document.createElement('a');

  liEl.id = this.myId;
  liEl.className = this.myClass;

  aEl.href = this.myHref;
  aEl.textContent = this.myLabel;

  liEl.appendChild(aEl);

  return liEl;
}