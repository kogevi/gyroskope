/*--Scroll suau--*/

//index

$(".josefin").on("click", function(d){
    d.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec1").offset().top}, 1000);
});


$(".table").on("click", function(d){
    d.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec2").offset().top}, 1000);
});


$(".u1").on("click", function(e){
    e.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec3").offset().top}, 1000);
});


$(".list-weights").on("click", function(g){
    g.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec4").offset().top}, 1000);
});

$(".zigzag").on("click", function(h){
    h.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec5").offset().top}, 1000);
});

$(".list-glyphs").on("click", function(k){
    k.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec6").offset().top}, 1000);
});

$(".u2").on("click", function(m){
    m.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec7").offset().top}, 1000);
});

$(".vectors").on("click", function(m){
    m.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec8").offset().top}, 1000);
});

$(".family-tester").on("click", function(m){
    m.preventDefault();
    $("html, body").animate({
        scrollTop: $("#sec9").offset().top}, 1000);
});


/*-- Tween Max Set --*/

var titulos = $("h2");


// TweenMax.set(
//     titulos, {    
//     opacity: 0,
//     y: '-100px'    
// });



/*-Scroll magic-*/



function pathPrepare ($el) {
        var lineLength = $el[0].getTotalLength();
        $el.css("stroke-dasharray", lineLength);
        $el.css("stroke-dashoffset", lineLength);
    }

//var anatomy_glyphs = $('#anatomy_glyphs');
var L1_anatomy = $('path#line_1');
var L2_anatomy = $('path#line_2');
var L3_anatomy = $('path#line_3');
var L4_anatomy = $('path#line_4');
var L5_anatomy = $('path#line_5');
var L6_anatomy = $('path#line_6');
var L7_anatomy = $('path#line_7');
var L8_anatomy = $('path#line_8');

var C1_anatomy = $('circle#circle_1');
var C2_anatomy = $('circle#circle_2');

var lt_E = $('path#E');
var lt_p = $('path#p');
var lt_o = $('path#o');
var lt_x = $('path#x');
var lt_i1 = $('path#i1');
var lt_d1 = $('path#d1');
var lt_i2 = $('path#i2');
var lt_z = $('path#z');
var lt_e = $('path#e');
var lt_d2 = $('path#d2');


// prepare SVG
pathPrepare(L1_anatomy);
pathPrepare(L2_anatomy);
pathPrepare(L3_anatomy);
pathPrepare(L4_anatomy);
pathPrepare(L5_anatomy);
pathPrepare(L6_anatomy);
pathPrepare(L7_anatomy);
pathPrepare(L8_anatomy);

pathPrepare(C1_anatomy);
pathPrepare(C2_anatomy);

pathPrepare(lt_E);
pathPrepare(lt_p);
pathPrepare(lt_o);
pathPrepare(lt_x);
pathPrepare(lt_i1);
pathPrepare(lt_d1);
pathPrepare(lt_i2);
pathPrepare(lt_z);
pathPrepare(lt_e);
pathPrepare(lt_d2);    


var controller = new ScrollMagic.Controller();

var animationFallTitle1 = TweenMax.fromTo('#title1', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle2 = TweenMax.fromTo('#title2', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle3 = TweenMax.fromTo('#title3', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle4 = TweenMax.fromTo('#title4', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle5 = TweenMax.fromTo('#title5', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle6 = TweenMax.fromTo('#title6', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle7 = TweenMax.fromTo('#title7', 1, { top: '-=100' }, { top: '+=100', opacity: 1});

var animationVectors = new TimelineMax();

    var title8 = TweenMax.fromTo('#title8', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
    var line_1 = TweenMax.to(L1_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_2 = TweenMax.to(L2_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_3 = TweenMax.to(L3_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_4 = TweenMax.to(L4_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_5 = TweenMax.to(L5_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_6 = TweenMax.to(L6_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_7 = TweenMax.to(L7_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var line_8 = TweenMax.to(L8_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});

    var circle_1 = TweenMax.to(C1_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});
    var circle_2 = TweenMax.to(C2_anatomy, 0.9, {strokeDashoffset: 0, ease:Linear.easeNone});

    var letter_E = TweenMax.to(lt_E, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});    
    var letter_p = TweenMax.to(lt_p, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_o = TweenMax.to(lt_o, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_x = TweenMax.to(lt_x, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_i1 = TweenMax.to(lt_i1, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_d1 = TweenMax.to(lt_d1, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_i2 = TweenMax.to(lt_i2, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_z = TweenMax.to(lt_z, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_e = TweenMax.to(lt_e, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});
    var letter_d2 = TweenMax.to(lt_d2, 1.5, {strokeDashoffset: 0, ease:Linear.easeNone});


    //var path = TweenMax.to("path", 1, {stroke: "#33629c", ease:Linear.easeNone});

    animationVectors.add(title8, 0);
    animationVectors.add(line_1, 0.2);
    animationVectors.add(line_2, 0.4);
    animationVectors.add(line_3, 0.6);
    animationVectors.add(line_4, 0.8);
    animationVectors.add(line_5, 1);
    animationVectors.add(line_6, 1.2);
    animationVectors.add(line_7, 1.4);
    animationVectors.add(line_8, 1.6);
    
    animationVectors.add(letter_E, 1.8);
    animationVectors.add(letter_p, 2);
    animationVectors.add(letter_o, 2.2);
    animationVectors.add(letter_x, 2.4);
    animationVectors.add(letter_i1, 2.6);
    animationVectors.add(letter_d1, 2.8);
    animationVectors.add(letter_i2, 3);
    animationVectors.add(letter_z, 3.2);
    animationVectors.add(letter_e, 3.4);
    animationVectors.add(letter_d2, 3.6);

    animationVectors.add(circle_1, 3.8);
    animationVectors.add(circle_2, 4);

    //animationVectors.add(path, 0); // change color during the whole thing




var animationFallTitle9 = TweenMax.fromTo('#title9', 1, { top: '-=100' }, { top: '+=100', opacity: 1});
var animationFallTitle10 = TweenMax.fromTo('#title10', 1, { top: '-=100' }, { top: '+=100', opacity: 1});



/*--Escena #1--*/


var scene1 = new ScrollMagic.Scene( //dispara la escena
        {
            triggerElement: '#sec1', //elemento donde comienza la animación
            duration: '25%'           //duración
        }
    )

.setTween(animationFallTitle1)
.addTo(controller);

/*--Escena #2--*/

var scene2 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec2',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle2)
.addTo(controller);

/*--Escena #3--*/

var scene3 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec3',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle3)
.addTo(controller);

/*--Escena #4--*/

var scene4 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec4',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle4)
.addTo(controller);

/*--Escena #5--*/


var scene5 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec5',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle5)
.addTo(controller);

/*--Escena #6--*/


var scene6 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec6',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle6)
.addTo(controller);

/*--Escena #7--*/


var scene7 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec7',
            duration: '25%'     
        }
    )
.setTween(animationFallTitle7)
.addTo(controller);

/*--Escena #8--*/


var scene8 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec8',
            triggerHook: 0,
            duration: '650%', 
            tweenChanges: true     
        }
    )

.setPin('#sec8')
.setTween(animationVectors)
//.addIndicators({name: 'vectores'})
.addTo(controller);

/*--Escena #9--*/


var scene9 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec9',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle9)
.addTo(controller);

/*--Escena #10--*/


var scene10 = new ScrollMagic.Scene(
        {
            triggerElement: '#sec10',
            duration: '25%'     
        }
    )

.setTween(animationFallTitle10)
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

/*--Aplicació de Slab Text en text--*/

$(".sl").slabText();


/*
  1.josefin
  2.table with diferent font weights
  3.use of typeface. posters
  4.list of font weights
  5.zigzag wall. gyroscopy
  6.list of glyphs. latin alphabet
  7.use of typeface. other objects
  8.vectors of glyphs
  9.family tester
*/

//2.table with diferent font weights
/*--Aplicació de Masonry--*/

$('.gm').masonry({
  
  itemSelector: '.m-item',
  columnWidth: '.col',
  percentPosition: true

});


//3.use of typeface. posters
/*--Obtenir data--*/

var fecha = new Date();
horas = fecha.getHours();
minutos = fecha.getMinutes();
segundos = fecha.getSeconds();


function obtenirData() {
    
    var fecha = new Date();
    horas = fecha.getHours();
    minutos = fecha.getMinutes();
    segundos = fecha.getSeconds();
    segundosDelDia = horas*3600+minutos*60+segundos;
    
    tren_cada__m = 5;
    rest = minutos%tren_cada__m;
    
    
    $('.hora').html(''+horas+':'+minutos+':'+segundos+'');
    $('.sdd').html(''+segundosDelDia+'');
    //$('#rest').html(rest);

    setTimeout('obtenirData()',1000);
}


/*--Color de cielo--*/


function colorCielo() {

    var segundosDelDia = horas * 3600 + minutos * 60 + segundos;
    maxSegundosDelDia = 86400;
    mediodia = maxSegundosDelDia / 2;
    
    //hs_L_Noche = 0; //210°, 90, 0    #040608
    hs_L_Dia = 80; //210°, 90, 80     #8fb0d1

    if (segundosDelDia <= mediodia) {
       
        hs_L = (hs_L_Dia / mediodia) * segundosDelDia;
        
    } else {
        
        hs_L = (((segundosDelDia / mediodia)-2) * (-80));
        
    }

    hs_L = Math.floor(hs_L);
    hsl = 'hsl(210, 90%, ' + hs_L + '%)';

    $('.poster-street').css('background-color', hsl);
    
    
}
        
setInterval(colorCielo, 10000);

document.getElementById("posters_1").addEventListener("load", function colorCielo2(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    
    var las3 = 3600 * 3;
    var las7 = 3600 * 7;
    var las19 = 3600 * 19;
    var las21 = 3600 * 21;
    
    var windowS = docSvg.getElementById("windows");
    var buildingS = docSvg.getElementById("buildings");
    var lightStreeT = docSvg.getElementById("light_x5F_street");
    
    //wall
    var brickS = docSvg.getElementsByClassName("bricks");
    var cemenT = docSvg.getElementsByClassName("cement");
    var grasS = docSvg.getElementsByClassName("st22");
    
    //poster#1
    var background_poster = docSvg.getElementById("XMLID_22174_");
    var stockinG = docSvg.getElementById("XMLID_22180_");
    var stars_poster = docSvg.getElementsByClassName("stars_poster");
    var white_words = docSvg.getElementsByClassName("st35");
    //var whitE = docSvg_2.getElementsByClassName("white");
    
    var w_st18 = windowS.getElementsByClassName("st18");
    var l_st18 = lightStreeT.getElementsByClassName("st18");
    
    var gradienteInitial = buildingS.getElementsByTagName("stop");
    var grad_1=[];
    var grad_0=[];

    for(var i=0;i<gradienteInitial.length;i++)
        if (gradienteInitial[i].getAttribute("offset")=="1")
            grad_1.push(gradienteInitial[i]);
        
    for(var j=0;j<gradienteInitial.length;j++)
        if (gradienteInitial[j].getAttribute("offset")=="0")
            grad_0.push(gradienteInitial[j]);
    
    //light street
    
    var gradienteLightStreet = lightStreeT.getElementsByTagName("stop");
    var grad_ls1=[];
    var grad_ls0=[];

    for(var k=0;k<gradienteLightStreet.length;k++)
        if (gradienteLightStreet[k].getAttribute("offset")=="1")
            grad_ls1.push(gradienteLightStreet[k]);
        
    for(var l=0;l<gradienteLightStreet.length;l++)
        if (gradienteLightStreet[l].getAttribute("offset")=="0")
            grad_ls0.push(gradienteLightStreet[l]);
    
    
    function posters1_day(){
    
        var segundosDelDia = horas * 3600 + minutos * 60 + segundos;
        maxSegundosDelDia = 86400;
        mediodia = maxSegundosDelDia / 2;
        
        hs_L_max_brickS = 35.9;
        hs_L_max_cemenT = hs_L_max_grad_ls0 = 76.9;
        hs_L_max_grasS = 39.8;
        hs_L_max_background_poster = 43;
        hs_L_max_stockinG = 40;
        hs_L_max_stars_poster = hs_L_max_grad_0 = hs_L_max_wob = 80;
        hs_L_max_white_words = 100;
        //hs_L_max_whitE = 100;
        hs_L_max_grad_1 = 76.1;
        hs_L_max_grad_ls1 = 49;

        yellow = "hsl(46.2,88.6%,52%)";
        lightBlue1 = "hsl(222, 48%, ";
        lightBlue2 = "%)";

        hs_L_brickS = calculate_street(hs_L_max_brickS);
            hs_L_cemenT = calculate_street(hs_L_max_cemenT);
            hs_L_grasS = calculate_street(hs_L_max_grasS);
            hs_L_background_poster = calculate_street(hs_L_max_background_poster);
            hs_L_stockinG = calculate_street(hs_L_max_stockinG);
            hs_L_stars_poster = calculate_street(hs_L_max_stars_poster);
            hs_L_white_words = calculate_street(hs_L_max_white_words);
            hs_L_grad_1 = calculate1(hs_L_max_grad_1);
            hs_L_grad_0 = calculate1(hs_L_max_grad_0);
            hs_L_grad_ls1 = calculate_street(hs_L_max_grad_ls1);
            hs_L_grad_ls0 = calculate_street(hs_L_max_grad_ls0);

            wob2 = ls2 = '';
            wob1 = calculate_windows(hs_L_max_wob);
            ls1 = calculate_lightStreet(hs_L_max_wob);


        function calculate1(x){
           if (segundosDelDia <= mediodia){ 
                return Math.floor((x / mediodia) * segundosDelDia);
           }else{
                return Math.floor(((segundosDelDia / mediodia)-2) * (0-x));
           }     

        }

        function calculate_street(y){
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //faroles engegades
                return y; 

            }else if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y / mediodia) * segundosDelDia);

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y));

            }
        }

        function calculate_windows(y1){
            
            if ((segundosDelDia >= las3)&&(segundosDelDia < mediodia)){ //de 3:00 a 12:00

                return Math.floor((y1 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las21)){ //de 12:00 a 21:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y1));

            }
        
        }

        
            if ((segundosDelDia < las3)||(segundosDelDia > las21)){ //finestres engegades
                
                var wob2 = yellow; 

            }else{
    
                var wob2 = lightBlue1 + wob1 + lightBlue2;

            }
          

        function calculate_lightStreet(y2){
            if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y2 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y2));

            }
        }

            
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //finestres engegades
                
                var ls2 = yellow; 

            }else{
    
                var ls2 = lightBlue1 + ls1 + lightBlue2;

            }


       
        TweenMax.set(w_st18, {attr:{fill: wob2}});
        TweenMax.set(l_st18, {attr:{fill: ls2}});
        
        TweenMax.set(brickS, {attr:{fill: "hsl(13.4, 76%, "+ hs_L_brickS +"%)"}});
        TweenMax.set(cemenT, {attr:{fill: "hsl(0,0%,"+ hs_L_cemenT +"%)"}});
        TweenMax.set(grasS, {attr:{fill: "hsl(112.6, 47.8%, "+ hs_L_grasS +"%)"}});
        
        TweenMax.set(background_poster, {attr:{fill: "hsl(218, 43%, "+ hs_L_background_poster +"%)"}});
        TweenMax.set(stockinG, {attr:{fill: "hsl(350, 74%, "+ hs_L_stockinG +"%)"}});
        TweenMax.set(stars_poster, {attr:{fill: "hsl(222, 48%, "+ hs_L_stars_poster +"%)"}});
        TweenMax.set(white_words, {attr:{fill: "hsl(0, 0%, "+ hs_L_white_words +"%)"}});

        TweenMax.set(grad_1, {attr:{"stop-color": "hsl(27.7, 42.6%, "+ hs_L_grad_1 +"%)"}});
        TweenMax.set(grad_0, {attr:{"stop-color": "hsl(222, 48%, "+ hs_L_grad_0 +"%)"}});
        
        TweenMax.set(grad_ls1, {attr:{"stop-color": "hsl(225, 9.6%, "+ hs_L_grad_ls1 +"%)"}});
        TweenMax.set(grad_ls0, {attr:{"stop-color": "hsl(0, 0%, "+ hs_L_grad_ls0 +"%)"}});
    }
    
    setInterval(posters1_day, 10000);
    
        
})

//Poster#2

/*var w_st21 = windowS.getElementsByClassName("st21");
    var l_st21 = lightStreeT.getElementsByClassName("st21");*/


document.getElementById("posters_2").addEventListener("load", function colorCielo3(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    
    var las3 = 3600 * 3;
    var las7 = 3600 * 7;
    var las19 = 3600 * 19;
    var las21 = 3600 * 21;
    
    var windowS = docSvg.getElementById("windows");
    var buildingS = docSvg.getElementById("buildings");
    var lightStreeT = docSvg.getElementById("light_x5F_street");
    
    //wall
    var brickS = docSvg.getElementsByClassName("bricks");
    var cemenT = docSvg.getElementsByClassName("cement");
    var grasS = docSvg.getElementsByClassName("grass");
    
    //poster#1
    var background_poster = docSvg.getElementById("XMLID_22174_");
    var stockinG = docSvg.getElementById("XMLID_22180_");
    var stars_poster = docSvg.getElementsByClassName("stars_poster");
    
    var whitE = docSvg.getElementsByClassName("white");
    var lightBluE = docSvg.getElementsByClassName("light-blue");
    var orangE = docSvg.getElementsByClassName("orange");
    var greeN = docSvg.getElementsByClassName("green_poster");
    
    var w_st21 = windowS.getElementsByClassName("st21");
    var l_st21 = lightStreeT.getElementsByClassName("st21");
    
    var gradienteInitial = buildingS.getElementsByTagName("stop");
    var grad_1=[];
    var grad_0=[];

    for(var i=0;i<gradienteInitial.length;i++)
        if (gradienteInitial[i].getAttribute("offset")=="1")
            grad_1.push(gradienteInitial[i]);
        
    for(var j=0;j<gradienteInitial.length;j++)
        if (gradienteInitial[j].getAttribute("offset")=="0")
            grad_0.push(gradienteInitial[j]);
    
    //light street
    
    var gradienteLightStreet = lightStreeT.getElementsByTagName("stop");
    var grad_ls1=[];
    var grad_ls0=[];

    for(var k=0;k<gradienteLightStreet.length;k++)
        if (gradienteLightStreet[k].getAttribute("offset")=="1")
            grad_ls1.push(gradienteLightStreet[k]);
        
    for(var l=0;l<gradienteLightStreet.length;l++)
        if (gradienteLightStreet[l].getAttribute("offset")=="0")
            grad_ls0.push(gradienteLightStreet[l]);
    
    
    function posters2_day(){
    
        var segundosDelDia = horas * 3600 + minutos * 60 + segundos;
        maxSegundosDelDia = 86400;
        mediodia = maxSegundosDelDia / 2;
        
        hs_L_max_brickS = 35.9;
        hs_L_max_cemenT = hs_L_max_grad_ls0 = 76.9;
        hs_L_max_grasS = 39.8;
        hs_L_max_background_poster = 43;
        hs_L_max_stockinG = 40;
        hs_L_max_stars_poster = hs_L_max_grad_0 = hs_L_max_wob = 80;
        
        hs_L_max_whitE = 100;
        hs_L_max_orangE = 49.2;
        hs_L_max_greeN = 39.8;
        
        hs_L_max_grad_1 = 76.1;
        hs_L_max_grad_ls1 = 49;

        yellow = "hsl(46.2,88.6%,52%)";
        lightBlue1 = "hsl(222, 48%, ";
        lightBlue2 = "%)";

        hs_L_brickS = calculate_street(hs_L_max_brickS);
            hs_L_cemenT = calculate_street(hs_L_max_cemenT);
            hs_L_grasS = calculate_street(hs_L_max_grasS);
            hs_L_background_poster = calculate_street(hs_L_max_background_poster);
            hs_L_stockinG = calculate_street(hs_L_max_stockinG);
            hs_L_stars_poster = calculate_street(hs_L_max_stars_poster);
            hs_L_whitE = calculate_street(hs_L_max_whitE);
            hs_L_lightBluE = calculate_street(hs_L_max_wob);
            hs_L_orangE = calculate_street(hs_L_max_orangE);
            hs_L_greeN = calculate_street(hs_L_max_greeN);
            hs_L_grad_1 = calculate1(hs_L_max_grad_1);
            hs_L_grad_0 = calculate1(hs_L_max_grad_0);
            hs_L_grad_ls1 = calculate_street(hs_L_max_grad_ls1);
            hs_L_grad_ls0 = calculate_street(hs_L_max_grad_ls0);

            wob2 = ls2 = '';
            wob1 = calculate_windows(hs_L_max_wob);
            ls1 = calculate_lightStreet(hs_L_max_wob);


        function calculate1(x){
           if (segundosDelDia <= mediodia){ 
                return Math.floor((x / mediodia) * segundosDelDia);
           }else{
                return Math.floor(((segundosDelDia / mediodia)-2) * (0-x));
           }     

        }

        function calculate_street(y){
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //faroles engegades
                return y; 

            }else if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y / mediodia) * segundosDelDia);

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y));

            }
        }

        function calculate_windows(y1){
            
            if ((segundosDelDia >= las3)&&(segundosDelDia < mediodia)){ //de 3:00 a 12:00

                return Math.floor((y1 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las21)){ //de 12:00 a 21:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y1));

            }
        
        }

        
            if ((segundosDelDia < las3)||(segundosDelDia > las21)){ //finestres engegades
                
                var wob2 = yellow; 

            }else{
    
                var wob2 = lightBlue1 + wob1 + lightBlue2;

            }
          

        function calculate_lightStreet(y2){
            if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y2 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y2));

            }
        }

            
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //finestres engegades
                
                var ls2 = yellow; 

            }else{
    
                var ls2 = lightBlue1 + ls1 + lightBlue2;

            }


       
        TweenMax.set(w_st21, {attr:{fill: wob2}});
        TweenMax.set(l_st21, {attr:{fill: ls2}});
        
        TweenMax.set(brickS, {attr:{fill: "hsl(13.4, 76%, "+ hs_L_brickS +"%)"}});
        TweenMax.set(cemenT, {attr:{fill: "hsl(0,0%,"+ hs_L_cemenT +"%)"}});
        TweenMax.set(grasS, {attr:{fill: "hsl(112.6, 47.8%, "+ hs_L_grasS +"%)"}});
        
        TweenMax.set(whitE, {attr:{fill: "hsl(0, 0%, "+ hs_L_whitE +"%)"}});
        TweenMax.set(lightBluE, {attr:{fill: "hsl(222, 48%, "+ hs_L_lightBluE +"%)"}});
        TweenMax.set(orangE, {attr:{fill: "hsl(15.8, 81.7%, "+ hs_L_orangE +"%)"}});
        TweenMax.set(greeN, {attr:{fill: "hsl(112.6, 47.8%, "+ hs_L_greeN +"%)"}});

        TweenMax.set(grad_1, {attr:{"stop-color": "hsl(27.7, 42.6%, "+ hs_L_grad_1 +"%)"}});
        TweenMax.set(grad_0, {attr:{"stop-color": "hsl(222, 48%, "+ hs_L_grad_0 +"%)"}});
        
        TweenMax.set(grad_ls1, {attr:{"stop-color": "hsl(225, 9.6%, "+ hs_L_grad_ls1 +"%)"}});
        TweenMax.set(grad_ls0, {attr:{"stop-color": "hsl(0, 0%, "+ hs_L_grad_ls0 +"%)"}});
    }
    
    setInterval(posters2_day, 10000);
    
        
})

//Poster#3

/*var w_st38 = windowS.getElementsByClassName("st38");
    var l_st38 = lightStreeT.getElementsByClassName("st38");*/


document.getElementById("posters_3").addEventListener("load", function colorCielo4(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    
    var las3 = 3600 * 3;
    var las7 = 3600 * 7;
    var las19 = 3600 * 19;
    var las21 = 3600 * 21;
    
    var windowS = docSvg.getElementById("windows");
    var buildingS = docSvg.getElementById("buildings");
    var lightStreeT = docSvg.getElementById("light_x5F_street");
    
    //wall
    var brickS = docSvg.getElementsByClassName("bricks");
    var cemenT = docSvg.getElementsByClassName("cement");
    var grasS = docSvg.getElementsByClassName("grass");
    
    //poster#1
    var background_poster = docSvg.getElementById("XMLID_22174_");
    var stockinG = docSvg.getElementById("XMLID_22180_");
    var stars_poster = docSvg.getElementsByClassName("stars_poster");
    
    var whitE = docSvg.getElementsByClassName("white");
    
    var w_st38 = windowS.getElementsByClassName("st38");
    var l_st38 = lightStreeT.getElementsByClassName("st38");
    
    var gradienteInitial = buildingS.getElementsByTagName("stop");
    var grad_1=[];
    var grad_0=[];

    for(var i=0;i<gradienteInitial.length;i++)
        if (gradienteInitial[i].getAttribute("offset")=="1")
            grad_1.push(gradienteInitial[i]);
        
    for(var j=0;j<gradienteInitial.length;j++)
        if (gradienteInitial[j].getAttribute("offset")=="0")
            grad_0.push(gradienteInitial[j]);
    
    //light street
    
    var gradienteLightStreet = lightStreeT.getElementsByTagName("stop");
    var grad_ls1=[];
    var grad_ls0=[];

    for(var k=0;k<gradienteLightStreet.length;k++)
        if (gradienteLightStreet[k].getAttribute("offset")=="1")
            grad_ls1.push(gradienteLightStreet[k]);
        
    for(var l=0;l<gradienteLightStreet.length;l++)
        if (gradienteLightStreet[l].getAttribute("offset")=="0")
            grad_ls0.push(gradienteLightStreet[l]);
    
    
    function posters3_day(){
    
        var segundosDelDia = horas * 3600 + minutos * 60 + segundos;
        maxSegundosDelDia = 86400;
        mediodia = maxSegundosDelDia / 2;
        
        hs_L_max_brickS = 35.9;
        hs_L_max_cemenT = hs_L_max_grad_ls0 = 76.9;
        hs_L_max_grasS = 39.8;
        hs_L_max_background_poster = 43;
        hs_L_max_stockinG = 40;
        hs_L_max_stars_poster = hs_L_max_grad_0 = hs_L_max_wob = 80;
        
        hs_L_max_whitE = 100;
        hs_L_max_grad_1 = 76.1;
        hs_L_max_grad_ls1 = 49;

        yellow = "hsl(46.2,88.6%,52%)";
        lightBlue1 = "hsl(222, 48%, ";
        lightBlue2 = "%)";

        hs_L_brickS = calculate_street(hs_L_max_brickS);
            hs_L_cemenT = calculate_street(hs_L_max_cemenT);
            hs_L_grasS = calculate_street(hs_L_max_grasS);
            hs_L_background_poster = calculate_street(hs_L_max_background_poster);
            hs_L_stockinG = calculate_street(hs_L_max_stockinG);
            hs_L_stars_poster = calculate_street(hs_L_max_stars_poster);
            hs_L_whitE = calculate_street(hs_L_max_whitE);
            hs_L_grad_1 = calculate1(hs_L_max_grad_1);
            hs_L_grad_0 = calculate1(hs_L_max_grad_0);
            hs_L_grad_ls1 = calculate_street(hs_L_max_grad_ls1);
            hs_L_grad_ls0 = calculate_street(hs_L_max_grad_ls0);

            wob2 = ls2 = '';
            wob1 = calculate_windows(hs_L_max_wob);
            ls1 = calculate_lightStreet(hs_L_max_wob);


        function calculate1(x){
           if (segundosDelDia <= mediodia){ 
                return Math.floor((x / mediodia) * segundosDelDia);
           }else{
                return Math.floor(((segundosDelDia / mediodia)-2) * (0-x));
           }     

        }

        function calculate_street(y){
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //faroles engegades
                return y; 

            }else if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y / mediodia) * segundosDelDia);

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y));

            }
        }

        function calculate_windows(y1){
            
            if ((segundosDelDia >= las3)&&(segundosDelDia < mediodia)){ //de 3:00 a 12:00

                return Math.floor((y1 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las21)){ //de 12:00 a 21:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y1));

            }
        
        }

        
            if ((segundosDelDia < las3)||(segundosDelDia > las21)){ //finestres engegades
                
                var wob2 = yellow; 

            }else{
    
                var wob2 = lightBlue1 + wob1 + lightBlue2;

            }
          

        function calculate_lightStreet(y2){
            if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y2 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y2));

            }
        }

            
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //finestres engegades
                
                var ls2 = yellow; 

            }else{
    
                var ls2 = lightBlue1 + ls1 + lightBlue2;

            }


       
        TweenMax.set(w_st38, {attr:{fill: wob2}});
        TweenMax.set(l_st38, {attr:{fill: ls2}});
        
        TweenMax.set(brickS, {attr:{fill: "hsl(13.4, 76%, "+ hs_L_brickS +"%)"}});
        TweenMax.set(cemenT, {attr:{fill: "hsl(0,0%,"+ hs_L_cemenT +"%)"}});
        TweenMax.set(grasS, {attr:{fill: "hsl(112.6, 47.8%, "+ hs_L_grasS +"%)"}});
        
        TweenMax.set(whitE, {attr:{fill: "hsl(0, 0%, "+ hs_L_whitE +"%)"}});

        TweenMax.set(grad_1, {attr:{"stop-color": "hsl(27.7, 42.6%, "+ hs_L_grad_1 +"%)"}});
        TweenMax.set(grad_0, {attr:{"stop-color": "hsl(222, 48%, "+ hs_L_grad_0 +"%)"}});
        
        TweenMax.set(grad_ls1, {attr:{"stop-color": "hsl(225, 9.6%, "+ hs_L_grad_ls1 +"%)"}});
        TweenMax.set(grad_ls0, {attr:{"stop-color": "hsl(0, 0%, "+ hs_L_grad_ls0 +"%)"}});
    }
    
    setInterval(posters3_day, 10000);
    
        
})


//Poster#4

/*var w_st11 = windowS.getElementsByClassName("st11");
    var l_st11 = lightStreeT.getElementsByClassName("st11");*/

document.getElementById("posters_4").addEventListener("load", function colorCielo5(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    
    var las3 = 3600 * 3;
    var las7 = 3600 * 7;
    var las19 = 3600 * 19;
    var las21 = 3600 * 21;
    
    var windowS = docSvg.getElementById("windows");
    var buildingS = docSvg.getElementById("buildings");
    var lightStreeT = docSvg.getElementById("light_x5F_street");
    
    //wall
    var brickS = docSvg.getElementsByClassName("st0");
    var cemenT = docSvg.getElementsByClassName("st1");
    var grasS = docSvg.getElementsByClassName("st13");
    
    //poster#1
    var background_poster = docSvg.getElementById("XMLID_22174_");
    var stockinG = docSvg.getElementById("XMLID_22180_");
    var stars_poster = docSvg.getElementsByClassName("stars_poster");
    
    var whitE = docSvg.getElementsByClassName("white");
    
    var w_st11 = windowS.getElementsByClassName("st11");
    var l_st11 = lightStreeT.getElementsByClassName("st11");
    
    var gradienteInitial = buildingS.getElementsByTagName("stop");
    var grad_1=[];
    var grad_0=[];

    for(var i=0;i<gradienteInitial.length;i++)
        if (gradienteInitial[i].getAttribute("offset")=="1")
            grad_1.push(gradienteInitial[i]);
        
    for(var j=0;j<gradienteInitial.length;j++)
        if (gradienteInitial[j].getAttribute("offset")=="0")
            grad_0.push(gradienteInitial[j]);
    
    //light street
    
    var gradienteLightStreet = lightStreeT.getElementsByTagName("stop");
    var grad_ls1=[];
    var grad_ls0=[];

    for(var k=0;k<gradienteLightStreet.length;k++)
        if (gradienteLightStreet[k].getAttribute("offset")=="1")
            grad_ls1.push(gradienteLightStreet[k]);
        
    for(var l=0;l<gradienteLightStreet.length;l++)
        if (gradienteLightStreet[l].getAttribute("offset")=="0")
            grad_ls0.push(gradienteLightStreet[l]);
    
    
    function posters4_day(){
    
        var segundosDelDia = horas * 3600 + minutos * 60 + segundos;
        maxSegundosDelDia = 86400;
        mediodia = maxSegundosDelDia / 2;
        
        hs_L_max_brickS = 35.9;
        hs_L_max_cemenT = hs_L_max_grad_ls0 = 76.9;
        hs_L_max_grasS = 39.8;
        hs_L_max_background_poster = 43;
        hs_L_max_stockinG = 40;
        hs_L_max_stars_poster = hs_L_max_grad_0 = hs_L_max_wob = 80;
        
        hs_L_max_whitE = 100;
        hs_L_max_grad_1 = 76.1;
        hs_L_max_grad_ls1 = 49;

        yellow = "hsl(46.2,88.6%,52%)";
        lightBlue1 = "hsl(222, 48%, ";
        lightBlue2 = "%)";

        hs_L_brickS = calculate_street(hs_L_max_brickS);
            hs_L_cemenT = calculate_street(hs_L_max_cemenT);
            hs_L_grasS = calculate_street(hs_L_max_grasS);
            hs_L_background_poster = calculate_street(hs_L_max_background_poster);
            hs_L_stockinG = calculate_street(hs_L_max_stockinG);
            hs_L_stars_poster = calculate_street(hs_L_max_stars_poster);
            hs_L_whitE = calculate_street(hs_L_max_whitE);
            hs_L_grad_1 = calculate1(hs_L_max_grad_1);
            hs_L_grad_0 = calculate1(hs_L_max_grad_0);
            hs_L_grad_ls1 = calculate_street(hs_L_max_grad_ls1);
            hs_L_grad_ls0 = calculate_street(hs_L_max_grad_ls0);

            wob2 = ls2 = '';
            wob1 = calculate_windows(hs_L_max_wob);
            ls1 = calculate_lightStreet(hs_L_max_wob);


        function calculate1(x){
           if (segundosDelDia <= mediodia){ 
                return Math.floor((x / mediodia) * segundosDelDia);
           }else{
                return Math.floor(((segundosDelDia / mediodia)-2) * (0-x));
           }     

        }

        function calculate_street(y){
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //faroles engegades
                return y; 

            }else if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y / mediodia) * segundosDelDia);

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y));

            }
        }

        function calculate_windows(y1){
            
            if ((segundosDelDia >= las3)&&(segundosDelDia < mediodia)){ //de 3:00 a 12:00

                return Math.floor((y1 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las21)){ //de 12:00 a 21:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y1));

            }
        
        }

        
            if ((segundosDelDia < las3)||(segundosDelDia > las21)){ //finestres engegades
                
                var wob2 = yellow; 

            }else{
    
                var wob2 = lightBlue1 + wob1 + lightBlue2;

            }
          

        function calculate_lightStreet(y2){
            if((segundosDelDia >= las7)&&(segundosDelDia < mediodia)){ //de 7:00 a 12:00

                return Math.floor((y2 / mediodia) * segundosDelDia); 

            }else if((segundosDelDia > mediodia)&&(segundosDelDia <= las19)){ //de 12:00 a 19:00

                return Math.floor(((segundosDelDia / mediodia)-2) * (0-y2));

            }
        }

            
            if ((segundosDelDia < las7)||(segundosDelDia > las19)){ //finestres engegades
                
                var ls2 = yellow; 

            }else{
    
                var ls2 = lightBlue1 + ls1 + lightBlue2;

            }


       
        TweenMax.set(w_st11, {attr:{fill: wob2}});
        TweenMax.set(l_st11, {attr:{fill: ls2}});
        
        TweenMax.set(brickS, {attr:{fill: "hsl(13.4, 76%, "+ hs_L_brickS +"%)"}});
        TweenMax.set(cemenT, {attr:{fill: "hsl(0,0%,"+ hs_L_cemenT +"%)"}});
        TweenMax.set(grasS, {attr:{fill: "hsl(112.6, 47.8%, "+ hs_L_grasS +"%)"}});
        
        TweenMax.set(whitE, {attr:{fill: "hsl(0, 0%, "+ hs_L_whitE +"%)"}});

        TweenMax.set(grad_1, {attr:{"stop-color": "hsl(27.7, 42.6%, "+ hs_L_grad_1 +"%)"}});
        TweenMax.set(grad_0, {attr:{"stop-color": "hsl(222, 48%, "+ hs_L_grad_0 +"%)"}});
        
        TweenMax.set(grad_ls1, {attr:{"stop-color": "hsl(225, 9.6%, "+ hs_L_grad_ls1 +"%)"}});
        TweenMax.set(grad_ls0, {attr:{"stop-color": "hsl(0, 0%, "+ hs_L_grad_ls0 +"%)"}});
    }
    
    setInterval(posters4_day, 10000);
    
        
})



/*--Greensock--*/

/*--Reloj--*/

var hijo1 = $(".hijo1");
    hijo2 = $(".hijo2");
    hijo3 = $(".hijo3");
    secdeg = segundos * 6;
    mindeg = minutos * 6;
    hdeg = horas * 30;

function hijo() {
    
    secdeg = segundos * 6;
    mindeg = minutos * 6;
    hdeg = (horas * 30)+(minutos * 0.5);
    
    hijo1.css({
        "transform": "rotate(" + secdeg + "deg)"
    });
    
    hijo2.css({
        "transform": "rotate(" + mindeg + "deg)"
    });
    
    hijo3.css({
        "transform": "rotate(" + hdeg + "deg)"
    });
    
    setTimeout('hijo()', 1000);
}    

function hijos() {
    
    TweenMax.to(hijo1, 1,
	{
        transformOrigin:'50% 75%',
		transform: 'rotate(' + secdeg + 'deg)',
		repeat:-1,
        onComplete: hijo
	});
    
    
    TweenMax.to(hijo2, 5,
	{
        transformOrigin:'50% 75%',
		rotation:-360,
		repeat:-1,
		ease: Power0.easeNone

	});
    
    TweenMax.to(hijo3, 5,
	{
        transformOrigin:'50% 75%',
		rotation:360,
		repeat:-1,
		ease: Power0.easeNone

	});
}



//5.zigzag wall. gyroscopy


/*-- Relief wall --*/

var folded = new OriDomi('#relief', {
  touchEnabled: false, // oridomi intocable por raton
  vPanels: 8,
  speed: 5,  
  perspective: 1000,  // smaller values exaggerate 3D distortion
  maxAngle: 45 });

/*Gyroscopy*/
        
        var MAX_SMOOTH = 5;

        var deviceOrientationData = {
            alpha: new Array(MAX_SMOOTH),
            beta: new Array(MAX_SMOOTH),
            gamma: new Array(MAX_SMOOTH)
        };

        deviceOrientationData.alpha.fill(0);
        deviceOrientationData.beta.fill(0);
        deviceOrientationData.gamma.fill(0);

        if (window.DeviceOrientationEvent) { //
            window.addEventListener("deviceorientation", function(event) { //gyro
                processGyro(event.alpha, event.beta, event.gamma);//
            }, true);// -este codigo puede estar dentro de if($(window).width()>600...
        }

        function mean(valors) {
            var sum = 0;
            for (i = 0; i < valors.length; i++)
                sum += valors[i];

            return sum / valors.length;
        }

        function processGyro(alpha, beta, gamma) {
            deviceOrientationData.alpha.shift();
            deviceOrientationData.beta.shift();
            deviceOrientationData.gamma.shift();

            deviceOrientationData.alpha.push(alpha);
            deviceOrientationData.beta.push(beta);
            deviceOrientationData.gamma.push(gamma);

            alpha = mean(deviceOrientationData.alpha);
            beta = mean(deviceOrientationData.beta);
            gamma = mean(deviceOrientationData.gamma);

            //alpha = Math.floor(alpha);
            //beta = Math.floor(beta);
            //gamma = Math.floor(gamma);
            
            //$("#relief").css("transform", "rotateY(" + (-gamma) + "deg)");
            
            //$("#alpha").html(alpha);
            //$("#beta").html(beta);
            //$("#gamma").html(gamma);
            
            folded.accordion(beta);
        }

//7.


/*-- Underground station "Broadway" --*/

    document.getElementById("broadway-station").addEventListener("load", function train(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    var getSvgTag = docSvg.getElementsByTagName("svg")[0];
    var getCont_g = docSvg.getElementById("cont_g");
    var train = docSvg.getElementsByClassName("train");
    var leftDoors = docSvg.getElementsByClassName("door_left");
    var rightDoors = docSvg.getElementsByClassName("door_right");
    var gentleman = docSvg.getElementById("gentleman");
    var gentlemanOutside = docSvg.getElementById("gentleman_z_index");
    var handOfGentleman = docSvg.getElementById("hand");
    var leftLegOfGentleman = docSvg.getElementById("left_x5F_leg");
    var rightLegOfGentleman = docSvg.getElementById("right_x5F_leg");
    var trainAfterStation = docSvg.getElementsByClassName("tas");

    var tr = new TimelineMax();

    
    TweenMax.set(
        leftLegOfGentleman, {
        transformOrigin: 'top center',
        rotation: 30,
        ease: Power0.easeIn
    });

    TweenMax.set(
        rightLegOfGentleman, {
        transformOrigin: 'top center',
        rotation: -30,
        ease: Power0.easeIn
    });



    var arrivalOfTheTrain = TweenMax.from(train, 2,{
                x: -3000,
                ease: Power4.easeOut
           });

    var arrivalOfGentleman1 = TweenMax.from(gentleman, 3,{
                x: -500,
                ease: Power0.easeOut
           });

    var handAnimation1 = TweenMax.to(handOfGentleman, 0.75,{
                transformOrigin: 'top center',
                rotation: 15,
                ease: Power2.easeIn
           });

    var handAnimation2 = TweenMax.to(handOfGentleman, 0.75,{
                transformOrigin: 'top center',
                rotation: -15,
                ease: Power2.easeIn
           });

    var handAnimation3 = TweenMax.to(handOfGentleman, 0.75,{
                transformOrigin: 'top center',
                rotation: 0,
                ease: Power2.easeIn
           });


    var leftLegAnimation1 = TweenMax.to(leftLegOfGentleman, 1,{
                transformOrigin: 'top center',
                yoyo: true,
                repeat: 5,
                rotation: -30,
                ease: Power0.easeIn
           });

    var rightLegAnimation1 = TweenMax.to(rightLegOfGentleman, 1,{
                transformOrigin: 'top center',
                yoyo: true,
                repeat: 5,
                rotation: 30,
                ease: Power0.easeIn
           });


    /*var leftLegAnimation2 = TweenMax.to(leftLegOfGentleman, 1,{
                transformOrigin: 'top center',
                rotation: 30,
                ease: Power0.easeIn
           });

    var rightLegAnimation2 = TweenMax.to(rightLegOfGentleman, 1,{
                transformOrigin: 'top center',
                rotation: -30,
                ease: Power0.easeIn
           });*/


    var arrivalOfGentleman2 = TweenMax.to(gentleman, 0.25,{
                y: -15,
                ease: Power0.easeOut
           });

    var arrivalOfGentleman3 = TweenMax.to(gentleman, 2,{
                x: 250,
                ease: Power2.easeIn
           });
    
    var openLeftDoors = TweenMax.to(leftDoors, 0.7,{
                x: 70,
                ease: Power4.easeOut,
                onComplete: gentlemanInside
            });
    
    var openRightDoors = TweenMax.to(rightDoors, 0.7,{
                x: -70,
                ease: Power4.easeOut
            });

    var closeLeftDoors = TweenMax.to(leftDoors, 0.7,{
                x: 0,
                ease: Power4.easeOut
            });
    
    var closeRightDoors = TweenMax.to(rightDoors, 0.7,{
                x: 0,
                ease: Power4.easeOut
            });

    var departureOfTheTrain = TweenMax.to(trainAfterStation, 4,{
                x: '+=3000',
                ease: Power4.easeIn
           });

    var forRepeatingAnimation = TweenMax.set(trainAfterStation, {
                x: -3000
           });
    
            tr.add(arrivalOfTheTrain, 0);
            tr.add(arrivalOfGentleman1, 0);
            
            tr.add(leftLegAnimation1, 0);
            tr.add(rightLegAnimation1, 0);
            /*tr.add(leftLegAnimation2, 1);
            tr.add(rightLegAnimation2, 1);*/

            tr.add(handAnimation1, 1.5);

            /*tr.add(leftLegAnimation1, 2);
            tr.add(rightLegAnimation1, 2);*/
            tr.add(openLeftDoors, 2);
            tr.add(openRightDoors, 2);

            tr.add(handAnimation2, 2.25);
            tr.add(arrivalOfGentleman2, 3);
            tr.add(arrivalOfGentleman3, 3.3);


            /*tr.add(leftLegAnimation2, 3);
            tr.add(rightLegAnimation2, 3);*/
            
            tr.add(handAnimation3, 3);
            tr.add(handAnimation1, 3.75);
            tr.add(handAnimation2, 4.5);
            tr.add(handAnimation3, 5.25);
            
            
            tr.add(closeLeftDoors, 7);
            tr.add(closeRightDoors, 7);
            tr.add(departureOfTheTrain, 8);

    function timeTable(){

        var getCont_g = docSvg.getElementById("cont_g");

        var  svgns = "http://www.w3.org/2000/svg";
        var  xlinkns = "http://www.w3.org/1999/xlink";
        
        //<use class="gentleman gentleman_outside" id="gentleman_z_index" xlink:href="#gentleman"/>
        /*TweenMax.set(gentleman, {
            x: -500
        });*/
        // Create a <use> element
        var  use = document.createElementNS(svgns, "use");
        // Add an 'href' attribute (using the "xlink" namespace)
        use.setAttributeNS(xlinkns, "href", "#gentleman");
        // Offset the line down by 10
        use.setAttribute("id", "gentleman_z_index");
        use.setAttribute("class", "gentleman_outside gentleman");  // offset = y+10
        
        // Add the <use> to the <g>
        getCont_g.appendChild(use);
        //añadir etiqueta use ()    
        gentlemanOutside = docSvg.getElementById("gentleman_z_index");
        //gentleman = docSvg.getElementById("gentleman");
        tr.restart();
        
    }

    tr.stop();
    timeTable();
    setInterval(timeTable, 15000);


    function gentlemanInside(){

        getCont_g.removeChild(gentlemanOutside);

    }


    function arrivalOfTheTrain(){

        $('#rest').html(rest);

        /*--if(rest == 0 && segundos == 0){

            TweenMax.to(train, 5,{
                x:'300px',
                ease: Power0.easeNone
            });

        }--*/
    }

    
})


document.getElementById("magazine").addEventListener("load", function mazagine(){  //afegir una funció quan passa algo
    var docSvg = this.getSVGDocument();
    //var afr = docSvg.getElementById("africaan");
    var africaan = docSvg.getElementsByClassName("africaan");
    var leftHard = docSvg.getElementById("left_x5F_hand");
    var rightHard = docSvg.getElementById("right_x5F_hand");
    var leftLeg = docSvg.getElementById("left_x5F_leg");
    var rightLeg = docSvg.getElementById("right_x5F_leg");
    
    TweenMax.to(africaan, 8,{
                y: -300,
                x: 100,
                ease: Power4.easeOut
    });
})    
    
//9.family tester

/*- Select new style -*/

function selectNew(){
    
var x, i, j, selElmnt, a, b, c;
/*look for any elements with the class "custom-select":*/
x = document.getElementsByClassName("custom-select");    
    
for (i = 0; i < x.length; i++) {
  selElmnt = x[i].getElementsByTagName("select")[0];
  /*for each element, create a new DIV that will act as the selected item:*/
  a = document.createElement("DIV");
  a.setAttribute("class", "select-selected");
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

      ShowSelected(e.srcElement.innerHTML);
      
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

/*-- Family tester --*/




pang1 = document.getElementById("pangram1");
pang2 = document.getElementById("pangram2");
pang3 = document.getElementById("pangram3");
pang4 = document.getElementById("pangram4");
pang5 = document.getElementById("pangram5");
pang6 = document.getElementById("pangram6");
pang7 = document.getElementById("pangram7");
pang8 = document.getElementById("pangram8");
pang9 = document.getElementById("pangram9");
pang10 = document.getElementById("pangram10");
pang = $(".pangram");

text = "";

/* Mostrar pangramas */

function ShowSelected(elSel){

    /* Para obtener el valor */
    //var cod = lang.value;


    var lang = document.getElementById("languages");
    langCustom = document.getElementById("languagesCustom");


    l_selectSelected = langCustom.getElementsByClassName("select-selected");
    inner_l_SelectSelected = l_selectSelected.innerHTML;
    
    var list = [{language: "English", pangram: "Nymphs blitz quick vex dwarf jog"}, 
                {language: "Breton", pangram: "Yec’hed mat Jakez! Skarzhit ar gwerennoù-mañ, kavet e vo gwin betek fin ho puhez"}, 
                {language: "Catalan", pangram: "«Dóna amor que seràs feliç!». Això, il·lús company geniüt, ja és un lluït rètol blavís d’onze kWh"}, 
                {language: "Croatian", pangram: "Gojazni đačić s biciklom drži hmelj i finu vatu u džepu nošnje"}, 
                {language: "Czech", pangram: "Nechť již hříšné saxofony ďáblů rozezvučí síň úděsnými tóny waltzu, tanga a quickstepu"}, 
                {language: "Danish", pangram: "Høj bly gom vandt fræk sexquiz på wc"}, 
                {language: "Dutch", pangram: "Pechdag: sexy quizvrouw blijft mank"}, 
                {language: "Esperanto", pangram: "Laŭ Ludoviko Zamenhof bongustas freŝa ĉeĥa manĝaĵo kun spicoj"}, 
                {language: "Estonian", pangram: "Põdur Zagrebi tšellomängija-följetonist Ciqo külmetas kehvas garaažis"}, 
                {language: "Finnish", pangram: "Törkylempijävongahdus"},
                {language: "French", pangram: "Voix ambiguë d’un cœur qui au zéphyr préfère les jattes de kiwi"}, 
                {language: "Galician", pangram: "O verdugo do bolxevique tomou pasta, unha noz e café"}, 
                {language: "German", pangram: "Victor jagt zwölf Boxkämpfer quer über den großen Sylter Deich"}, 
                {language: "Hungarian", pangram: "Jó foxim és don Quijote húszwattos lámpánál ülve egy pár bűvös cipőt készít"}, 
                {language: "Icelandic", pangram: "Svo hölt, yxna kýr þegði jú um dóp í fé á bæ"}, 
                {language: "Irish", pangram: "D’fhuascail Íosa Úrmhac na hÓighe Beannaithe pór Éava agus Ádhaimh"}, 
                {language: "Italian", pangram: "Qualche notizia pavese mi fa sbadigliare"}, 
                {language: "Latin", pangram: "Sic fugiens, dux, zelotypos, quam Karus haberis"}, 
                {language: "Latvian", pangram: "Muļķa hipiji mēģina brīvi nogaršot celofāna žņaudzējčūsku"}, 
                {language: "Lithuanian", pangram: "Įlinkdama fechtuotojo špaga sublykčiojusi pragręžė apvalų arbūzą"},
                {language: "Norwegian", pangram: "Jeg begynte å fortære en sandwich mens jeg kjørte taxi på vei til quiz"}, 
                {language: "Polish", pangram: "Jeżu klątw, spłódź Finom część gry hańb!"}, 
                {language: "Portuguese", pangram: "Luís argüia à Júlia que «brações, fé, chá, óxido, pôr, zângão» eram palavras do português"}, 
                {language: "Romanian", pangram: "Înjurând pițigăiat, zoofobul comandă vexat whisky și tequila"}, 
                {language: "Scottish Gaelic", pangram: "Mus d’fhàg Cèit-Ùna ròp Ì le ob"}, 
                {language: "Slovak", pangram: "Kŕdeľ šťastných ďatľov učí pri ústí Váhu mĺkveho koňa obhrýzať kôru a žrať čerstvé mäso"}, 
                {language: "Slovenian", pangram: "Hišničin bratec vzgaja polže pod fikusom"}, 
                {language: "Spanish", pangram: "El pingüino Wenceslao hizo kilómetros bajo exhaustiva lluvia y frío; añoraba a su querido cachorro"}, 
                {language: "Swedish", pangram: "Yxskaftbud, ge vår WC-zonmö IQ-hjälp"},
                {language: "Turkish", pangram: "Pijamalı hasta yağız şoföre çabucak güvendi"}
    ];


    /* Para obtener el texto  */
    //inicialitzar les variables
    

    var valor=false

    for (var i = 0; i < list.length; i++) {
    //condició per trobar la pel·lícula en el recorregut del loop
    
    if (elSel==list[i].language) {

    pang1.innerHTML = pang2.innerHTML = pang3.innerHTML = pang4.innerHTML = pang5.innerHTML = pang6.innerHTML = pang7.innerHTML = pang8.innerHTML = pang9.innerHTML = pang10.innerHTML = list[i].pangram + "<br>";
        valor=true;
    }else {
        valor=valor||false;
    };

    }
    //acaba el loop

    if (valor==false) {
        pang1.innerHTML = pang2.innerHTML = pang3.innerHTML = pang4.innerHTML = pang5.innerHTML = pang6.innerHTML = pang7.innerHTML = pang8.innerHTML = pang9.innerHTML = pang10.innerHTML = "Choose your language, please!" + "<br>";
    }


    
}

/* Cambiar famílias tipográficas a través de ratón */
    /* Añadir clases*/

function mjs1(){
   pang.addClass("thin"); 
}

function mjs2(){
   pang.addClass("thin-i");
}    
    
function mjs3(){
   pang.addClass("light"); 
}
    
function mjs4(){
   pang.addClass("light-i"); 
}
    
function mjs5(){
   pang.addClass("regular"); 
}
    
function mjs6(){
   pang.addClass("italic"); 
}

function mjs7(){
   pang.addClass("semibold"); 
}

function mjs8(){
   pang.addClass("semibold-i");
}    
    
function mjs9(){
   pang.addClass("bold"); 
}
    
function mjs10(){
   pang.addClass("bold-i"); 
}
    
   /* Quitar clases*/ 

function removeMjs1(){
   pang.removeClass("thin"); 
}

function removeMjs2(){
   pang.removeClass("thin-i");
}    
    
function removeMjs3(){
   pang.removeClass("light"); 
}
    
function removeMjs4(){
   pang.removeClass("light-i"); 
}
    
function removeMjs5(){
   pang.removeClass("regular"); 
}
    
function removeMjs6(){
   pang.removeClass("italic"); 
}

function removeMjs7(){
   pang.removeClass("semibold"); 
}

function removeMjs8(){
   pang.removeClass("semibold-i");
}    
    
function removeMjs9(){
   pang.removeClass("bold"); 
}
    
function removeMjs10(){
   pang.removeClass("bold-i"); 
}







/* Loader */

function finalitzarLoader(){
    $(".q").fadeOut("slow");
}

function finalitzarLoader(){    
    
    var loader = $(".loader");

    TweenMax.to(loader, 2, {
        opacity: 0,
        onComplete: openWeb
	}

	);
    
}

function openWeb(){

	
    var fonsNegre2 = $(".fons-negre-2");

	

	TweenMax.to(fonsNegre2, 1, {
        x: '100%',
		ease: Power0.easeNone
	});

}

finalitzarLoader();

