const successA = document.querySelector('#successA')
const errorA = document.querySelector('#errorA')
const confirmA = document.querySelector('#confirmA')

successA.addEventListener('click', function() {
    Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'hi kontol!!',
        timer: 2000
    })
})

errorA.addEventListener('click', function() {
    Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'tolol kontol!!',
        timer: 2000
    })
})

confirmA.addEventListener('click', function() {
    Swal.fire({
        icon: 'question',
        title: 'apa kau suka kontol?',
        text: 'hi kontol!!',
        showCancelButton: true
    })
})