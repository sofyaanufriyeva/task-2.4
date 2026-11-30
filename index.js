const resources = [
    {
        id: 1,
        name: 'MDN',
        category: 'document',
        isFree: true
    },
    {
        id: 2,
        name: 'Udemy',
        category: 'course',
        isFree: false
    },
    {
        id: 3,
        name: 'CSS-Tricks',
        category: 'article',
        isFree: true
    },
    {
        id: 4,
        name: 'Coursera',
        category: 'course',
        isFree: false
    },
    {
        id: 5,
        name: 'Habr',
        category: 'article',
        isFree: true
    }
]

function getFreeResources(items) {
    return items.filter(item => item.isFree)
}

console.log(getFreeResources(resources))

function getNames(items) {
    return items.map(item => item.name)
}

console.log(getNames(resources))

function getById(items, id) {
    return items.find(item => item.id === id)
}

console.log(getById(resources, 3))

function calculateCategory(items, category) {
    return items.filter(item => item.category === category).length
}

console.log(calculateCategory(resources, 'course'))
console.log(calculateCategory(resources, 'document'))
console.log(calculateCategory(resources, 'article'))