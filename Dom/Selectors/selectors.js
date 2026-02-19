document.body.style.fontSize="22px"
console.log(document);

//getElementById
let idselector=document.getElementById('class1');
console.log(idselector);
idselector.style.color="pink";

//getElementByClassname
let classselector=document.getElementsByClassName('class');
console.log(classselector);
classselector[0].style.border='1px solid red';

//using loops
for(let i=0;i<classselector.length;i++)
{
    classselector[i].style.border='5px solid red'
}