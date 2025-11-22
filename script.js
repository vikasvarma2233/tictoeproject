let boxes=document.querySelectorAll("#box");
let butt=document.getElementById("reset");
let show=document.getElementById("ans");
let val=true;

let winners=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [3,4,5],
    [6,7,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
];




boxes.forEach((box)=>{
   box.addEventListener("click",()=>{
    if(val){
        box.innerHTML="0";
        val=false;
    }else{
        box.innerHTML="*",
        val=true;
    }
    checked();
    box.disabled=true;
   });
});


function erase(){
       boxes.forEach((e)=>{
          e.innerText="";
       })

}

butt.addEventListener("click",erase);


const checked = () =>{
       for(let win of winners){
           
        // console.log(boxes[win[0]],boxes[win[1]],boxes[win[2]]);
        // console.log(boxes[0],boxes[1],boxes[2]);
         
       let pattern1=boxes[win[0]].innerText;
       let pattern2=boxes[win[1]].innerText;
       let pattern3=boxes[win[2]].innerText;


       if(pattern1 !="" && pattern2 !="" && pattern3 !=""){
           
              if(pattern1 === pattern2 && pattern2 ===pattern3){
                // alert("winner");
                let final = `${pattern1} is winner !`;
                show.innerText=final;
              }

       }

       function erase(){
        boxes.forEach((e)=>{
           e.innerText="";
          e.disabled=false;
          show.innerText="";
        })
 
 }
 
 butt.addEventListener("click",erase);

    //    console.log(pattern1,pattern2,pattern3)
        }
        };










