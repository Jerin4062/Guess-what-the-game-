
var numofloss=0;
var numofwin=0;

for(i=1; i<=5; i=i+1){
var guess=parseInt(prompt("enter ant 0-5 digit"));
var mathoo=(Math.floor(Math.random() * 5 )+1);
    if(guess==mathoo)
    {document.write("win" + guess +"<br>");
        numofwin=numofwin+1;
     
    }
    else
    {
    document.write("lost" + guess);
    numofloss=numofloss+1;
    }
}
document.write("<br><strong>Total Wins: " + numofwin + "</strong><br>");
document.write("<strong>Total Losses: " + numofloss + "</strong>");
