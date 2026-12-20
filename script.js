

const searchName = document.querySelector("#searchName");
const searchCategory = document.querySelector("#searchCategory");
const searchNumber = document.querySelector("#searchNumber");
const searchDate = document.querySelector("#searchDate");
const searchDrafter = document.querySelector("#searchDrafter");
const searchButton = document.querySelector("#searchButton");
const list = document.querySelector("#list");
const resultCount = document.querySelector("#resultCount");



function startEditDrawing(number){
    location.href = "edit.html?number=" + encodeURIComponent(number);
}

function deleteDrawing(number){
    const savedDrawings = JSON.parse(localStorage.getItem("drawings")) || [];
    const updatedDrawings = savedDrawings.filter(function(drawing){
        return drawing.number !== number;

    });
    localStorage.setItem("drawings",JSON.stringify(updatedDrawings));
    searchDrawings();
}


function searchDrawings(){
    const drawings = JSON.parse(localStorage.getItem("drawings")) || [] ;

    const nameKeyword = searchName.value.trim().toLowerCase();
    const categoryKeyword = searchCategory.value.trim().toLowerCase();
    const numberKeyword = searchNumber.value.trim().toUpperCase();
    const dateKeyword = searchDate.value;
    const drafterKeyword = searchDrafter.value.trim().toLowerCase();

    const filterDrawings = drawings.filter(function(drawing){
    return (
        (nameKeyword === "" || drawing.name.toLowerCase().includes(nameKeyword)) &&
        (categoryKeyword === "" || drawing.category.toLowerCase().includes(categoryKeyword)) &&
        (numberKeyword === "" || drawing.number.toUpperCase().includes(numberKeyword)) &&
        (dateKeyword === "" || drawing.registrationDate === dateKeyword) &&
        (drafterKeyword === "" || drawing.drafter.toLowerCase().includes(drafterKeyword))
    );
});

    resultCount.textContent = "検索結果：" + filterDrawings.length + "件";

    list.textContent = "";

    if(filterDrawings.length === 0){
        const message = document.createElement("p");
        message.textContent = "検索結果がありません";
        list.append(message);
    }

    for(let i = 0 ; i < filterDrawings.length ; i++){
        const div = document.createElement("div");

        div.textContent = 
            filterDrawings[i].name + "-" +
            filterDrawings[i].category + "-" +
            filterDrawings[i].number + "-" +
            filterDrawings[i].revision + "-" +
            filterDrawings[i].drafter + "-" +
            filterDrawings[i].registrationDate ;

                const deleteButton = document.createElement("button");
            

                deleteButton.textContent = "削除";
                deleteButton.addEventListener("click",function(){

                deleteDrawing(filterDrawings[i].number);
                });

                div.append(deleteButton);
                list.append(div);

                const editButton = document.createElement("button");

                editButton.textContent = "編集";

                editButton.addEventListener("click", function() {
    console.log("編集ボタンが押されました");

    startEditDrawing(filterDrawings[i].number);
});

div.append(editButton);
    }
}
searchButton.addEventListener("click",searchDrawings);