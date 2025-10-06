let preele=document.getElementById("pre-ele")

let countel=document.getElementById("count-el")

let count=0

console.log(preele)

function increment()

{
    count+=1

    countel.textContent=count
}

function save()

{
    console.log(count)

    let num=count +"-"
    // preele.textContent=num
    
    preele.textContent+=num

    countel.textContent=0
      
    count=0
    
}





