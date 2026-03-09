// selecting popup box , popup overlay, button

var popoverlay= document.querySelector(".pop-overlay")
var popbox=document.querySelector(".pop-box")
var add=document.getElementById("add-pop")

add.addEventListener("click",function(){
    popoverlay.style.display="block"
    popbox.style.display="block"
})

//selecting cancel button

var cancelbook=document.getElementById("cancel-book")
cancelbook.addEventListener("click",function(event){
    event.preventDefault()
    popoverlay.style.display="none"
    popbox.style.display="none"
})
 
//selecting container, add-book, book-title, book-author, book-des

var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitle=document.getElementById("book-title")
var bookauthor=document.getElementById("book-author")
var bookdes=document.getElementById("book-des")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${bookdes.value}</p>
            <button onclick="dltbook(event)">Delete</button>`
    container.append(div)

    popoverlay.style.display="none"
    popbox.style.display="none"
})

function dltbook(event){
    event.target.parentElement.remove()
}