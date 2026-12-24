let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const storageKey = "tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);

  if (savedTasks === null) {
    return items;
  }

  try {
    const tasks = JSON.parse(savedTasks);

    if (Array.isArray(tasks) && tasks.every(function (task) {
      return typeof task === "string";
    })) {
      return tasks;
    }
  } catch {
    // Если данные повреждены, восстановим исходные задачи.
  }

  saveTasks(items);
  return items;
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  let taskText = item;

  textElement.textContent = taskText;

  deleteButton.addEventListener("click", function () {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", function () {
    const newItem = createItem(textElement.textContent);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener("click", function () {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", function () {
    const editedText = textElement.innerText.trim();

    if (editedText) {
      taskText = editedText;
    }

    textElement.textContent = taskText;
    textElement.setAttribute("contenteditable", "false");
    saveTasks(getTasksFromDOM());
  });

  return clone;
}

function getTasksFromDOM() {
  const textElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  textElements.forEach(function (textElement) {
    tasks.push(textElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

formElement.addEventListener("submit", function (event) {
  event.preventDefault();

  const task = inputElement.value.trim();
  if (!task) {
    return;
  }

  const newItem = createItem(task);
  listElement.prepend(newItem);
  saveTasks(getTasksFromDOM());
  inputElement.value = "";
});

items = loadTasks();
items.forEach(function (item) {
  listElement.append(createItem(item));
});
