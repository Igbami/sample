let paragraph = document.querySelector(".about-p")
let tickets = document.querySelectorAll(".ticket-content")

let beast = document.querySelector(".beast")
let tick = document.querySelector(".tick")
let desc = document.querySelector(".desc-header")

window.onscroll = ()=>{
	let triggerBottom = window.innerHeight / 5 * 4

	let parTop = paragraph.getBoundingClientRect().top

	if(parTop < triggerBottom){
		
		paragraph.classList.add("p-active")
	}
	else{
		
		paragraph.classList.remove("p-active")
	}

	tickets.forEach(val=>{
		ticketTop = val.getBoundingClientRect().top
		
		if(ticketTop < triggerBottom){
			
			val.classList.add("ticket-active")
		}
		else{
			
			val.classList.remove("ticket-active")
		}
		
	})

	let value = window.scrollY
	beast.style.left = -value * 0.8 + "px"
	tick.style.left = -value * 0.6 + "px"
	desc.style.left = -value * 0.4 + "px"
	
}

let list = document.querySelector(".list")

let imageList = ["images/USATSI_25660196.jpg.webp","images/money.webp"]
let imageCount = imageList.length
let count = 0;


function slide(){
	
	list.innerHTML = ""

	list.innerHTML = `<div class="item active">
					  <img src=${imageList[count]}>
				  </div>
						  `
	if(count == 1){
		count = 0
	}
	else{
		count++
	}

	setTimeout(slide, 2000)
}