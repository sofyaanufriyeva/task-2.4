const resources = [
  {
    "id": "html-basics",
    "title": "Структура HTML-документа",
    "category": "HTML",
    "url": "https://example.com/html",
    "free": true,
    "duration": 30
  },
  {
    "id": "semantic-html",
    "title": "Семантика и формы",
    "category": "HTML",
    "url": "https://example.com/forms",
    "free": true,
    "duration": 45
  },
  {
    "id": "css-grid",
    "title": "CSS Grid и адаптивность",
    "category": "CSS",
    "url": "https://example.com/grid",
    "free": false,
    "duration": 50
  },
  {
    "id": "js-arrays",
    "title": "Массивы JavaScript",
    "category": "JavaScript",
    "url": "https://example.com/arrays",
    "free": true,
    "duration": 40
  },
  {
    "id": "js-async",
    "title": "Асинхронный JavaScript",
    "category": "JavaScript",
    "url": "https://example.com/async",
    "free": false,
    "duration": 60
  },
  {
    "id": "react-ui",
    "title": "React-компоненты",
    "category": "React",
    "url": "https://example.com/react",
    "free": true,
    "duration": 55
  }
]

function getFreeResources(items) {
    return items.filter(item => item.free)
}

console.log(getFreeResources(resources))

function getNames(items) {
    return items.map(item => item.title)
}

console.log(getNames(resources))

function getById(items, id) {
    return items.find(item => item.id === id)
}

console.log(getById(resources, 'js-arrays'))

function calculateCategory(items, category) {
    return items.filter(item => item.category === category).length
}

console.log(calculateCategory(resources, 'HTML'))
console.log(calculateCategory(resources, 'CSS'))
console.log(calculateCategory(resources, 'JavaScript'))