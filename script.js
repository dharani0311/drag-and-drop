const list = document.getElementById('todo-list');
let dragSrcEl = null;

function handleDragStart(e) {
  dragSrcEl = this;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/html', this.innerHTML);
}


function handleDragOver(e) {
  e.preventDefault(); 
  e.dataTransfer.dropEffect = 'move';
  return false;
}


function handleDragEnter(e) {
  this.classList.add('over');
}


function handleDragLeave(e) {
  this.classList.remove('over');
}


function handleDrop(e) {
  e.stopPropagation(); 

  if (dragSrcEl !== this) {
    dragSrcEl.innerHTML = this.innerHTML;
    this.innerHTML = e.dataTransfer.getData('text/html');
  }
  return false;
}


function handleDragEnd(e) {
  this.classList.remove('dragging');
  const items = document.querySelectorAll('#todo-list li');
  items.forEach(item => item.classList.remove('over'));
}


const items = document.querySelectorAll('#todo-list li');
items.forEach(item => {
  item.addEventListener('dragstart', handleDragStart);
  item.addEventListener('dragover', handleDragOver);
  item.addEventListener('dragenter', handleDragEnter);
  item.addEventListener('dragleave', handleDragLeave);
  item.addEventListener('drop', handleDrop);
  item.addEventListener('dragend', handleDragEnd);
});
