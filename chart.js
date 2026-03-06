const ctx = document.getElementById('chart')

new Chart(ctx, {

type: 'bar',

data: {

labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],

datasets: [{

label: 'Productivity',

data: [3,4,2,5,4,6,3],

backgroundColor: '#6366f1'

}]

}

})