const drawingName = document.querySelector("#drawingName");
const drawingCategory = document.querySelector("#drawingCategory");
const drawingNumber = document.querySelector("#drawingNumber");
const addButton = document.querySelector("#addButton");
const message = document.querySelector("#message");
const registrationDate = document.querySelector("#registrationDate");
const drafter = document.querySelector("#drafter");
const revision = document.querySelector("#revision");
 

addButton.addEventListener("click",function(){
    const name = drawingName.value ;
    const category = drawingCategory.value ;
    const number = drawingNumber.value.trim().toUpperCase() ;
    const date = registrationDate.value ;
    const person = drafter.value;
    const revisionNumber = revision.value ;

    if(
        name.trim() === ""||
        category.trim() ===""||
        registrationDate.value.trim() ==="" ||
        drawingNumber.value.trim() === "" ||
        drafter.value.trim() ==="" ||
        revision.value.trim() ===""
    ){
        message.textContent = "すべての項目を記入してください";
        return;
    }

    if(!/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(number)){
        message.textContent = "図面番号は英数字とハイフンで入力してください";
        return ;
    }

    const savedDrawings = JSON.parse(localStorage.getItem("drawings")) || [];
    const duplicateDrawing = savedDrawings.find(function(drawing){
        return drawing.number === number ;
    });

    if(duplicateDrawing){
        message.textContent = "この図面番号は既に使用されています";
        return;
    }
    
    drawings = savedDrawings;
    
    const newDrawing = {
            name : name,
            category : category,
            number : number,
            registrationDate:date,
            drafter : person,
            revision : revisionNumber

    };

    drawings.push(newDrawing);
    localStorage.setItem("drawings",JSON.stringify(drawings));


    console.log(drawings);
    message.textContent = "図面を登録しました!";
   
})