//buy josefin

$(".buyJosefin").on("click", function(n){
    n.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec1-buy").offset().top}, 1000);
});

$(".viewMore").on("click", function(o){
    o.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec2-buy").offset().top}, 1000);
});



var controller = new ScrollMagic.Controller();

//Variables buy Josefin

var animationFallTitle1_buy = TweenMax.fromTo('#title1_buy', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle2_buy = TweenMax.fromTo('#title2_buy', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle3_buy = TweenMax.fromTo('#title3_buy', 1, { top: '-=100' }, { top: '+=100', opacity: 1});

//Scroll magic. Buy josefin

var scene1_buy = new ScrollMagic.Scene(
        {
            triggerElement: '#sec1-buy',
            triggerHook: 0.1,
            duration: '25%',
            reverse: true     
        }
    )

.setTween(animationFallTitle1_buy)
.addTo(controller);


//var controller_2 = new ScrollMagic.Controller();

var scene1a_buy = new ScrollMagic.Scene(
        {
            triggerElement: '#price_fixed',
            triggerHook: 0,
            duration: '300%',
            reverse: true     
        }
    )

.setPin('#price_fixed')
//.addIndicators({name:'formaspatium', colorTrigger: 'black', colorStart: 'green'})
.addTo(controller);


var scene2_buy = new ScrollMagic.Scene(
        {
            triggerElement: '#sec2-buy',
            duration: '25%',
            reverse: true     
        }
    )

.setTween(animationFallTitle2_buy)
.addTo(controller);

/*var scene3_buy = new ScrollMagic.Scene(
        {
            triggerElement: '#sec1-buy',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle3_buy)
.addTo(controller);


/*--timeline menu--*/

var o = true;
m = $("#navbar-cont");
m2 = $("#navbar");
ul = $("#list-cont");

function mn(){
    $(".oc").click( function menu(){
    
    if(o) {
        
        var tl = new TimelineMax();

        /*var menuToLeft = TweenMax.to(m, 0.3, {
            width: '75px', 
            ease: Power0.easeNone
        
        });*/

        var menu2ToLeft = TweenMax.to(m2, 0.3, {
            
            ease: Power0.easeNone,
            onComplete: writeClose
        });


        var menuToAll = TweenMax.to(m, 0.3, {
            width: '100vw', 
            height: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            backgroundColor: 'black',
            ease: Power0.easeNone
        });

        var ulVisible = TweenMax.to(ul, 0.3,{   
            display: 'flex',
            flexDirection: 'column',
            ease: Power0.easeNone
        });

        //tl.add(menuToLeft,0);
        tl.add(menu2ToLeft,0);
        tl.add(menuToAll,0.3);
        tl.add(ulVisible,0.3);
    
        
        o = false;
        
    }else{
        
        var tln = new TimelineMax();

        var menuToLeft2 = TweenMax.to(m, 0.3, {
            width: '75px',
            height: '50px',
            backgroundColor: 'transparent', 
            ease: Power0.easeNone 
        });

        var menu2ToRight = TweenMax.to(m2, 0.3, {
            right: 0,
            backgroundColor: 'transparent',
            ease: Power0.easeNone,
            onComplete: writeMenu 
        });

        var menuToRight = TweenMax.to(m, 0.3, {
            width: '60vw',
            display: 'block',
            ease: Power0.easeNone
        });

        var ulUnvisible = TweenMax.to(ul, 0.3,{   
            display: 'none',
            ease: Power0.easeNone
        });

        tln.add(menuToLeft2,0);
        tln.add(ulUnvisible,0);
        tln.add(menuToRight,0.3);
        tln.add(menu2ToRight,0.3);

        o = true;
        
    };
});
  
}


function writeClose(){
    m2.text('close');
}

function writeMenu(){
    m2.text('menu');
}


/*--Botiga--*/


var diners = 0;
var all_fam = [0, 0];

var families = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];


var preus = [24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21];

usU =  pV = iM = tiT = 1;



function allFamilies(indexFam){
   
      for (var i = indexFam*10; i < (indexFam +1)*10; i++) {
        if(all_fam[indexFam] == 0){
            document.getElementsByClassName('ch_e')[i].style.background = "#E7435F";
            if(families[i] == 0){
              families[i] = 1;
              diners = diners + preus[i];
            }
        }else{
            if(families[i] == 1){
              families[i] = 0;
              diners = diners - preus[i];
            }
            document.getElementsByClassName('ch_e')[i].style.background = "white";
        }
      }
   
      if(all_fam[indexFam] == 0){
          all_fam[indexFam] = 1;
          document.getElementsByClassName('ch_a')[indexFam].style.background = "#E7435F";
      }else{
          all_fam[indexFam] = 0;
          document.getElementsByClassName('ch_a')[indexFam].style.background = "white";

      }

      dinersFinal();
      document.getElementById('price').innerHTML = diners_final;
}


function sumaDinerets(indexEl) {
    
    if (families[indexEl] == 0){
        diners = diners + preus[indexEl];
        families[indexEl] = 1;

        document.getElementsByClassName('ch_e')[indexEl].style.background = "#E7435F";
    }
    else{
        diners = diners - preus[indexEl];
        families[indexEl] = 0;
        document.getElementsByClassName('ch_e')[indexEl].style.background = "white";

        if(indexEl >= 10){
          document.getElementsByClassName('ch_a')[1].style.background = "white";
          all_fam[1] = 0;
        }
        else{
          document.getElementsByClassName('ch_a')[0].style.background = "white";
          all_fam[0] = 0; 
        }

         

    }
    
    dinersFinal();
    document.getElementById('price').innerHTML = diners_final;
}




function d(value, idSelect){

  var desk_id = document.getElementById("desk");
  var webf_id = document.getElementById("webf");
  var ads_id = document.getElementById("ads");
  var apps_id = document.getElementById("apps");

  var desk_s = document.getElementById("desk-s");
  var webf_s = document.getElementById("webf-s");
  var ads_s = document.getElementById("ads-s");
  var apps_s = document.getElementById("apps-s");

  
    
if(idSelect == "desk-s"){

    if (value == "3 users")
        
        usU = 1.5;
        
    else if(value == "2 users") 
        usU = 1.2;
    else
        usU = 1;
    

}else if(idSelect == "webf-s"){

    if (value == "1000000 pageviews per month") 
        
        pV = 1.5;
        
    else if(value == "100000 pageviews per month") 
        pV = 1.2;
    else
        pV = 1;
     
}else if(idSelect == "ads-s"){

    if (value == "11000000 impressions")
        
        iM = 1.5;
        
    else if(value == "4000000 impressions")
        iM = 1.2;
    else
        iM = 1;
      
}else if(idSelect == "apps-s"){

    if (value == "10 titles")
        tiT = 1.5;
    else if(value == "2 titles")
        tiT = 1.2;
    else
        tiT = 1;
  }    
    
    
  dinersFinal();
  document.getElementById('price').innerHTML = diners_final;

}


function dinersFinal(){

  //diners_final = Math.round(diners * usU * pV * iM * tiT);
  diners_final = diners * usU * pV * iM * tiT;
  diners_final = Number(diners_final.toFixed(2));
}




function selectNew(){
    
var x, i, j, selElmnt, a, b, c;
/*look for any elements with the class "custom-select":*/
x = document.getElementsByClassName("custom-select");    
    
for (i = 0; i < x.length; i++) {
  selElmnt = x[i].getElementsByTagName("select")[0];
  /*for each element, create a new DIV that will act as the selected item:*/
  a = document.createElement("DIV");
  a.setAttribute("class", "select-selected");
  a.setAttribute("id", selElmnt.id);
  a.innerHTML = selElmnt.options[selElmnt.selectedIndex].innerHTML;
  x[i].appendChild(a);
  /*for each element, create a new DIV that will contain the option list:*/
  b = document.createElement("DIV");
  b.setAttribute("class", "select-items select-hide");
  for (j = 0; j < selElmnt.length; j++) {
    /*for each option in the original select element,
    create a new DIV that will act as an option item:*/
    c = document.createElement("DIV");
    c.innerHTML = selElmnt.options[j].innerHTML;
    c.addEventListener("click", function(e) {
        /*when an item is clicked, update the original select box,
        and the selected item:*/
        var y, i, k, s, h;
        s = this.parentNode.parentNode.getElementsByTagName("select")[0];
        h = this.parentNode.previousSibling;
        for (i = 0; i < s.length; i++) {
          if (s.options[i].innerHTML == this.innerHTML) {
            s.selectedIndex = i;
            h.innerHTML = this.innerHTML;
            y = this.parentNode.getElementsByClassName("same-as-selected");
            for (k = 0; k < y.length; k++) {
              y[k].removeAttribute("class");
            }
            this.setAttribute("class", "same-as-selected");
            break;
          }
        }
        h.click();
    });
    b.appendChild(c);
  }
  x[i].appendChild(b);
  a.addEventListener("click", function(e) {
      /*when the select box is clicked, close any other select boxes,
      and open/close the current select box:*/
      e.stopPropagation();
      closeAllSelect(this);
      this.nextSibling.classList.toggle("select-hide");
      this.classList.toggle("select-arrow-active");

      d(e.srcElement.innerHTML,e.srcElement.id);
      
    });
}
function closeAllSelect(elmnt) {
  /*a function that will close all select boxes in the document,
  except the current select box:*/
  var x, y, i, arrNo = [];
  x = document.getElementsByClassName("select-items");
  y = document.getElementsByClassName("select-selected");
  for (i = 0; i < y.length; i++) {
    if (elmnt == y[i]) {
      arrNo.push(i)
    } else {
      y[i].classList.remove("select-arrow-active");
    }
  }
  for (i = 0; i < x.length; i++) {
    if (arrNo.indexOf(i)) {
      x[i].classList.add("select-hide");
    }
  }
}
/*if the user clicks anywhere outside the select box,
then close all select boxes:*/
document.addEventListener("click", closeAllSelect);
    
}

selectNew();
