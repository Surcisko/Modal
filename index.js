openBtn=document.getElementById("button-id")
modalContainerBox=document.getElementById("modal-container")
closeBtn=document.getElementById("close-btn")

openBtn.addEventListener('click', function(){
    modalContainerBox.style.display='block'
})

closeBtn.addEventListener('click', function(){
    modalContainerBox.style.display='none'
})

window.addEventListener('click', function(e){
    if(e.target === modalContainerBox)
    modalContainerBox.style.display='none'
})