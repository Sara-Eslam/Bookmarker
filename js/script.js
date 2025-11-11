var siteName=document.getElementById("name");
var siteUrl=document.getElementById("url");
var siteList=document.getElementById("siteList");
var validMessage=document.getElementById("messageBox");
var overlay=document.getElementById("overlay");
var storedSites=[];
if(localStorage.getItem("storedSites")!=null){
    storedSites=JSON.parse(localStorage.getItem("storedSites"));
    displaySites(storedSites);
}
var regex={
    nameReg:/^[A-Za-z0-9_][A-Za-z0-9\s_-]{2,}$/,
    urlReg:/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/
};
function addWebsite(){
    if(validateInputs(regex.nameReg,siteName) && validateInputs(regex.urlReg,siteUrl)){
        var site={
        websiteName:siteName.value,
        websiteUrl:siteUrl.value
    };
    storedSites.push(site);
    localStorage.setItem("storedSites",JSON.stringify(storedSites));
    displaySites(storedSites);
    clearInputs();

    }
    else{
        showValidMessage();
    }
}
function clearInputs(){
    siteName.value="";
    siteUrl.value="";
    siteName.classList.remove("is-valid");
    siteUrl.classList.remove("is-valid");
}
function displaySites(arr){
    var siteListContent="";
    for(var i=0;i<arr.length;i++){
        currentSite=arr[i];
        siteListContent+=`<tr>
                            <td>${i+1}</td>
                            <td>${currentSite.websiteName}</td>
                            <td><button class="btn v-btn px-3"><a href="${currentSite.websiteUrl}" target="_blank" class=" text-decoration-none text-white"><i class="fa-solid fa-eye"></i> Visit</a></button></td>
                            <td><button class="btn d-btn px-3 text-white" onclick="deleteWebsite(${i})"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
                        </tr>`
    }
    siteList.innerHTML=siteListContent;
}

function deleteWebsite(index){
    storedSites.splice(index,1);
    localStorage.setItem("storedSites",JSON.stringify(storedSites));
    displaySites(storedSites);
}

function validateInputs(regex,inputElement){
    if(regex.test(inputElement.value)){
        inputElement.classList.add("is-valid");
        inputElement.classList.remove("is-invalid");
        return true;
    }
    else{
        inputElement.classList.add("is-invalid");
        inputElement.classList.remove("is-valid");
        return false;
    }
}

function showValidMessage(){
    validMessage.classList.replace("d-none","d-block");
    overlay.classList.replace("d-none","d-block");

}
function hideValidMessage(){
    validMessage.classList.replace("d-block","d-none");
    overlay.classList.replace("d-block","d-none");

}
