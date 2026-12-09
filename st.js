let logo=document.getElementById('logo')
let btn=document.getElementById('btn')
let boxes=document.querySelectorAll('.box')
let kls=document.querySelectorAll('.kl')

logo.onclick=function() {
	window.location.href="index.html"
}
if (btn){
	btn.onclick=function(){
		window.location.href="menu.html"
	}
}
boxes.forEach (function(box){
	box.onclick =function(){
		window.location.href="menu.html"
	}
})
kls.forEach (function(kl){
	kl.onclick=function(){
		alert("Are you sure")
	}
}) 