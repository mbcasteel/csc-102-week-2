var trueOrfalse = false;

function boolOFF()
{
    trueOrfalse = false;

    document.getElementById("showBool").innerHTML = "you chose false - bool =" + trueOrfalse;
    
}

function boolOn()
{
     document.getElementById("showBool").innerHTML = "you chose true - bool =" + trueOrfalse;
    
}

function checkStatus()
{
    document.getElementById("showBool").innerHTML = "Check value of bool " + trueOrfalse;
}

function deltawidth()
{
    var buttonBig = document.getElementById("delta");
    buttonBig.style.width = 500 + "px";
    buttonBig.style.color = "purple";
    buttonBig.style.backgroundColor = "teal";
}