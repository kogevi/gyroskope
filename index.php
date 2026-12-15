<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Forma & Spatium | JosefinSans - JosefinSlab</title>
  <meta name="viewport" content="width=device-width, user-scalable=no">
  <meta name="description" content="" />
  <meta name="keywords" content="typespecimen, typography, art deco, typography for short texts, decorative, Josefin Sans, Josefin Slab, typefaces, buy typefaces, mexican typographer, sans serif, Forma & Spatium, Forma and Spatium, google fonts" />
  <meta name="author" content="Typefaces by Santiago Ortiz. Website by Egor Kolodyazhnyy.">
  <meta name="copyright" content="2018. All right reserved." /> 
        
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Typespecimen. JosefinSans - JosefinSlab" />
  <meta property="og:title" content="Typespecimen. JosefinSans - JosefinSlab" />
  <meta property="og:description" content="Welcome, Forma & Spatium" />
    
  <link href="https://fonts.googleapis.com/css?family=Josefin+Sans:100,100i,300,300i,400,400i,600,600i,700,700i|Josefin+Slab:100,100i,300,300i,400,400i,600,600i,700,700i&amp;subset=latin-ext,vietnamese" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css?family=IBM+Plex+Sans:400,700" rel="stylesheet">
  <link rel="icon" type="png" href="svg/favicon.png">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/normalize/7.0.0/normalize.min.css">
  <link rel="stylesheet" type="text/css" href="css/style.css">
<!-- Gridlex--> 
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/gridlex/2.7.1/gridlex.min.css">
  <script src="https://cdn.jsdelivr.net/npm/oridomi@1.1.2/oridomi.min.js"></script>
    
    
</head>
<body class="slabtexted" onload="colorCielo(); hijo(); obtenirData(); mn(); ShowSelected();">
    <?php
        $vectors=require('php/vectors.php');
    ?>
    <nav>
        <div id="navbar-cont">	
            <div id="navbar" class="oc">menu</div>
            <ul id="list-cont">
                <li class="oc nav josefin">josefin</li>
                <li class="oc nav table">table with diferent font weights</li>
                <li class="oc nav u1">use of typeface. posters</li>
                <li class="oc nav list-weights">list of font weights</li>
                <li class="oc nav zigzag">zigzag wall. gyroscopy</li>
                <li class="oc nav list-glyphs">list of glyphs. latin alphabet</li>
                <li class="oc nav u2">use of typeface. other objects</li>
                <li class="oc nav vectors">vectors of glyphs</li>
                <li class="oc nav family-tester">family tester</li>
            </ul>
	      </div>
    </nav>
    
    <div class="all-loader">
        <!--div amb fons negre-->
        
        <div class="fons-negre-2"></div>

        <div class="loader">
            <div id="imago"><?php echo($vectors['logo']); ?></div>
        </div>
    </div>
    
    <main>
    <header>
        <!--<object id="logo" data="svg/fs.svg" type="image/svg+xml" style="background-position: right top;"></object>-->
        <?php echo($vectors['logo']); ?>
    </header>    
    <section class="pantalla-completa pad" id="sec1">
      <div>
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title1">Josefin family</h2>
            </div>
            <h1 class="sl">Josefin</h1>
            <h1 class="sl"><div class="sans">Sans</div> & <div class="slab">Slab</div></h1>
        </div>
        <p>The idea of this typeface is to be geometric, elegant, with a vintage feeling, for use at larger sizes. It is inspired by geometric sans serif designs from the 1920s. The x-height is half way from baseline to cap height, an unusual proportion. </p>
          
        <p class="slab">Josefin Slab was the first typeface–at least in my mind–I designed! But I decided to start simple with Josefin Sans. Following the 1930s trend for geometric typefaces, it just came to me that something between Kabel and Memphis with modern details will look great.</p>

        <p class="slab">I wanted to stick to the idea of Scandinavian style, so I put a lot of attention to the diacritics, especially to "æ" which has loops connecting in a continuous way, so the "e" slope was determined by this character. </p>  
      </div>   
    </section>
    <section class="pantalla-completa pad" id="sec2">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title2">Table with diferent font weights</h2>
            </div>
        </div>
        
        <div class="tables grid-5_sm-2-noGutter">
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;">
                         <h3>Josefin Sans<br>Thin</h3>
                </td>
                <td class="thin tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Thin Italic</h3></td>
                <td class="thin-i tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Light</h3></td>
                <td class="light tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Light Italic</h3></td>
                <td class="light-i tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Regular</h3></td>
                <td class="regular tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Italic</h3></td>
                <td class="italic tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Semibold</h3></td>
                <td class="semibold tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Semibold Italic</h3></td>
                <td class="semibold-i tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans<br> Bold</h3></td>
                <td class="bold tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        <div class="col outside-table m-item">
             <table style="width: 100%; border-collapse: collapse;">
             <tr>
                <td class="tableh3-l tab-dfw-2"
                    style="width: 50%;"><h3>Josefin Sans Bold Italic</h3></td>
                <td class="bold-i tab-dfw-1 non-border"
                    style="width: 50%;">
                         j
                </td>
              </tr>
            </table>
        </div>
        </div>
        
    </section>
    <section class="pantalla-completa" id="sec3">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title3" class="td-white">Use of typeface. Posters</h2>
            </div>
        </div>        
        
        <div class="col-12 posters-street">
        
        <div class="poster-street-outside"><object class="poster-street" id="posters_1" data="svg/posters_1.svg" type="image/svg+xml"></object></div>
        <div class="poster-street-outside"><object class="poster-street" id="posters_2" data="svg/posters_2.svg" type="image/svg+xml"></object></div>
        <div class="poster-street-outside"><object class="poster-street" id="posters_3" data="svg/posters_3.svg" type="image/svg+xml"></object></div>
        <div class="poster-street-outside"><object class="poster-street" id="posters_4" data="svg/posters_4.svg" type="image/svg+xml"></object></div>
            
        </div>    
        
    </section>
    <section class="pantalla-completa" id="sec4">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title4">List of font weights</h2>
            </div>
        </div>
        <p class="thin xxxii">Josefin Sans Thin</p>
        <p class="thin-i xxxii">Josefin Sans Thin Italic</p>
        <p class="light xxxii">Josefin Sans Light</p>
        <p class="light-i xxxii">Josefin Sans Light Italic</p>
        <p class="regular xxxii">Josefin Sans</p>
        <p class="italic xxxii">Josefin Sans Italic</p>
        <p class="semibold xxxii">Josefin Sans Semibold</p>
        <p class="semibold-i xxxii">Josefin Sans Semibold Italic</p>
        <p class="bold xxxii">Josefin Sans Bold</p>
        <p class="bold-i xxxii">Josefin Sans Bold Italic</p>
        
    </section>
    <section class="pantalla-completa pad" id="sec5">
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title5">Zigzag wall. Gyroscopy.</h2>
            </div>
            <object id="icon-m-gyroscopy" data="svg/icon-m-gyroscopy.svg" type="image/svg+xml"></object>
            <div id="relief"></div>
        </div>
    </section>
    
    <section class="pantalla-completa pad" id="sec6">
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title6">List of glyphs. Latin alphabet</h2>
            </div>
        </div>      
          <div class="tables grid-noGutter">
             <!--Uppercase-->
             <!--col-12_lg-6_md-6_sm-12_xs-12-->
             <div class="col-6_xs-12 outside-table">
             <table class="mayusculas" style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>a</td>
                <td>b</td>
                <td>c</td>
                <td>d</td>
                <td>e</td>
                <td>f</td>  
              </tr>
              <tr>
                <td rowspan="5" class="tableh3-l">
                    <div><h3>Uppercase</h3></div>
                </td>
                <td>g</td>
                <td>h</td>
                <td>i</td>
                <td>j</td>
                <td>k</td>  
              </tr>
              <tr>
                <td>l</td>
                <td>m</td>
                <td>n</td>
                <td>o</td>
                <td>p</td>
              </tr>
              <tr>
                <td>q</td>
                <td>r</td>
                <td>s</td>
                <td>t</td>
                <td>u</td>
              </tr>
              <tr>
                <td>v</td>
                <td>w</td>
                <td>x</td>
                <td>y</td>
                <td>z</td>
              </tr>  
            </table>
            </div>
              <!--Lowcase-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>a</td>
                <td>b</td>
                <td>c</td>
                <td>d</td>
                <td>e</td>
                <td>f</td>  
              </tr>
              <tr>
                <td rowspan="5" class="tableh3-l">
                    <div><h3>Lowcase</h3></div>
                </td>
                <td>g</td>
                <td>h</td>
                <td>i</td>
                <td>j</td>
                <td>k</td>  
              </tr>
              <tr>
                <td>l</td>
                <td>m</td>
                <td>n</td>
                <td>o</td>
                <td>p</td>
              </tr>
              <tr>
                <td>q</td>
                <td>r</td>
                <td>s</td>
                <td>t</td>
                <td>u</td>
              </tr>
              <tr>
                <td>v</td>
                <td>w</td>
                <td>x</td>
                <td>y</td>
                <td>z</td>
              </tr>  
            </table>
            </div>
              <!--Ligatures-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td class="c2 non-border"></td>
                <td>ff</td>
                <td>ffi</td>
                <td>ffl</td>
                <td>fi</td>   
              </tr>
              <tr>
                <td class="tableh3-l c2 non-border" colspan="2">
                  <div><h3>Ligatures</h3></div>
                </td>  
                <td>fl</td>
                <td>fij</td>
                <td>ffij</td> 
              </tr>    
            </table>
            </div>
                <!--Numbers-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td class="c3 non-border"></td>
                <td class="c1">0</td>
                <td class="c1">1</td>
                <td class="c1">2</td> 
              </tr>
              <tr>
                <td class="tableh3-l c4 non-border" rowspan="4" colspan="2"><h3>Numbers</h3></td>  
                <td>3</td>
                <td>4</td>
              </tr>
              <tr>
                <td>5</td>
                <td>6</td>
              </tr>
              <tr>
                <td>7</td>
                <td>8</td>
              </tr>  
              <tr>
                <td>9</td>
                <td>0</td>
              </tr>   
            </table>
            </div>
              <!--Diacritic-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td class="c1 non-border"></td>  
                <td>´</td>
                <td>`</td>
                <td>^</td>
                <td>¨</td>
                <td>~</td>
              </tr>
              <tr>
                <td rowspan="5" colspan="2" class="tableh3-l non-border c2">
                    <div><h3>Diacritic</h3></div>
                </td>
                <td>¸</td>
                <td>˛</td>
                <td>,</td>
                <td>˝</td>
              </tr>
              <tr>
                <td>ȁ</td>
                <td>ˇ</td>
                <td>˘</td>
                <td>ˉ</td>
              </tr>
              <tr>
                <td>˚</td>
                <td></td>
                <td></td>
                <td></td>
              </tr>  
            </table>
            </div>
              <!--Currency-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td class="c1 non-border"></td>  
                <td>¤</td>
                <td>¢</td>
                <td>₡</td>
                <td>$</td>
                <td>₫</td>
              </tr>
              <tr>
                <td rowspan="5" colspan="2" class="tableh3-l non-border c2"><h3>Currency</h3></td>
                <td>€</td>
                <td>ƒ</td>
                <td>₭</td>
                <td>₺</td>
              </tr>
              <tr>
                <td>₼</td>
                <td>₦</td>
                <td>₱</td>
                <td>£</td>
                
              </tr>
              <tr>
                <td>₽</td>
                <td>₹</td>
                <td>₩</td>
                <td>¥</td>
              </tr>  
            </table>
            </div>   
              <!--Puntuations, Containers & separators-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>.</td>  
                <td>,</td>
                <td>:</td>
                <td>;</td>
                <td>…</td>
                <td>'</td>
              </tr>
              <tr>
                <td class="non-border"></td>  
                <td>¿</td>
                <td>?</td>
                <td>¡</td>
                <td>!</td>
                <td>[</td>
              </tr>
              <tr>
                <td rowspan="5" colspan="2" class="tableh3-l c2 non-border"><h3>Puntuations,<br> Containers &<br> separators</h3></td>  
                <td>]</td>
                <td>(</td>
                <td>)</td>
                <td>{</td>
              </tr>
              <tr>
                <td>}</td>
                <td>/</td>
                <td>\</td>
                <td>|</td>
              </tr>  
            </table>
            </div>    
              <!--Fractions-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td rowspan="3" class="tableh3-l c3"><h3>Fractions</h3></td>  
                <td>¹</td>
                <td>²</td>
                <td>³</td>
              </tr>
              <tr>
                <td>⁴</td>
                <td>¼</td>
                <td>½</td>
              </tr>
              <tr>
                <td>¾</td>
                <td>ª</td>
                <td>º</td>
              </tr>
            </table>
            </div>
              <!--General sings-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td rowspan="2" class="tableh3-l c1"><h3>General sings</h3></td>  
                <td>*</td>
                <td>§</td>
                <td>@</td>
                <td>†</td>
                <td>‡</td>  
              </tr>
              <tr>
                <td>#</td>
                <td>№</td>
                <td>¶</td>
                <td>·</td>
                <td>•</td>  
              </tr>
            </table>
            </div>    
              <!--Mathemathic sings-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>+</td>  
                <td>-</td>
                <td>±</td>
                <td>×</td>
                <td>÷</td>
                <td>&#60;</td>  
              </tr>  
              <tr>
                <td>=</td>  
                <td>≠</td>
                <td>&#62;</td>
                <td>≤</td>
                <td>≥</td>
                <td>||</td>  
              </tr>  
              <tr>
                <td rowspan="4" class="tableh3-l"><h3>Mathemathic<br> sings</h3></td>  
                <td>°</td>
                <td>%</td>
                <td>‰</td>
                <td>∞</td>
                <td>Σ</td>  
              </tr>
              <tr>
                <td>Π</td>
                <td>∂</td>
                <td>µ</td>
                <td>π</td>
                <td>Ω</td>  
              </tr>
              <tr>
                <td>Δ</td>
                <td>¦</td>
                <td>_</td>
                <td>^</td>
                <td>Ø</td>  
              </tr>
              <tr>
                <td>≈</td>
                <td>√</td>
                <td>¬</td>
                <td>◊</td>
                <td>∫</td>  
              </tr>  
            </table>
            </div>
            <!--Latin modern-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Ă</td>  
                <td>Ā</td>
                <td>Æ</td>
                <td>Ĕ</td>
                <td>Ē</td>
                <td>Ĭ</td>  
              </tr>
              <tr>
                <td>Ī</td>  
                <td>Ŏ</td>
                <td>Ō</td>
                <td>Œ</td>
                <td>Ŭ</td>
                <td>Ū</td>  
              </tr>
              <tr>
                <td>ă</td>  
                <td>ā</td>
                <td>æ</td>
                <td>ĕ</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Latin<br> modern</h3></td>  
              </tr>
              <tr>
                <td>ē</td>  
                <td>ĭ</td>
                <td>ī</td>
                <td>ŏ</td>  
              </tr>
              <tr>
                <td>ō</td>  
                <td>œ</td>
                <td>ŭ</td>
                <td>ū</td>  
              </tr>  
            </table>
            </div>    
              <!--Africaans-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>È</td>
                <td>Ê</td>
                <td>Ë</td>
                <td>Í</td>  
              </tr>
              <tr>
                <td>Î</td>  
                <td>Ï</td>
                <td>ʼN</td>
                <td>Ó</td>
                <td>Ô</td>
                <td>Ú</td>  
              </tr>
              <tr>
                <td>Û</td>  
                <td>Ý</td>
                <td>á</td>
                <td>é</td>  
                <td rowspan="4" colspan="2" class="tableh3-l"><h3>Africaans</h3></td>  
              </tr>
              <tr>
                <td>è</td>
                <td>ê</td> 
                <td>ë</td>  
                <td>í</td>
              </tr>
              <tr>
                <td>î</td>
                <td>ï</td>  
                <td>ŉ</td>  
                <td>ó</td>
              </tr>
              <tr>
                <td>ô</td>
                <td>ú</td>  
                <td>û</td>
                <td>ý</td>  
              </tr>  
            </table>
            </div>  
              <!--Alemanico, bavaro-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Á</td>  
                <td>À</td>
                <td>Â</td>
                <td>Ä</td>
                <td>Å</td>
                <td>É</td>  
              </tr>
              <tr>
                <td>È</td>  
                <td>Ê</td>
                <td>Í</td>
                <td>Ì</td>
                <td>Î</td>
                <td>Ó</td>  
              </tr>
              <tr>
                <td>Ò</td>  
                <td>Ô</td>
                <td>Ö</td>
                <td>Ú</td>
                <td>Ù</td>
                <td>Û</td>  
              </tr>
              <tr>
                <td>Ü</td>  
                <td>á</td>
                <td>à</td>
                <td>â</td>
                <td>ä</td>
                <td>å</td>  
              </tr>
              <tr>
                <td>é</td>  
                <td>è</td>
                <td>ê</td>
                <td>í</td>
                <td>ì</td>
                <td>î</td>  
              </tr>  
              <tr>
                <td>ó</td>  
                <td>ò</td>
                <td>ô</td>
                <td>ö</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Bavar</h3></td>  
              </tr>
              <tr>
                <td>ú</td>  
                <td>ù</td>
                <td>û</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>
            <!--Belarus-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Ć</td>  
                <td>Č</td>
                <td>Ł</td>
                <td>Ń</td>
                <td>Ś</td>
                <td>Š</td>  
              </tr>
              <tr>
                <td>Ŭ</td>  
                <td>Ź</td>
                <td>Ž</td>
                <td>ć</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Belarus</h3></td>  
              </tr>
              <tr>
                <td>č</td>  
                <td>ł</td>
                <td>ń</td>
                <td>ś</td>  
              </tr>
              <tr>
                <td>š</td>  
                <td>ŭ</td>
                <td>ź</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
            <!--Breton-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Â</td>  
                <td>É</td>
                <td>Ê</td>
                <td>Î</td>
                <td>Ñ</td>
                <td>Ô</td>  
              </tr>
              <tr>
                <td>Ù</td>  
                <td>Û</td>
                <td>Ü</td>
                <td>â</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Breton</h3></td>  
              </tr>
              <tr>
                <td>é</td>  
                <td>ê</td>
                <td>î</td>
                <td>ñ</td>  
              </tr>
              <tr>
                <td>ô</td>  
                <td>ù</td>
                <td>û</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>
              <!--Catalan-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Á</td>  
                <td>À</td>
                <td>Ç</td>
                <td>É</td>
                <td>È</td>
                <td>Í</td>  
              </tr>
              <tr>
                <td>Ì</td>  
                <td>Ï</td>
                <td>Ó</td>
                <td>Ò</td>
                <td>Ú</td>
                <td>Ù</td>  
              </tr>
              <tr>
                <td>Ü</td>  
                <td>á</td>
                <td>à</td>
                <td>ç</td>
                <td>é</td>
                <td>è</td>  
              </tr>  
              <tr>
                <td>í</td>  
                <td>ì</td>
                <td>ï</td>
                <td>ó</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Catalan</h3></td>  
              </tr>
              <tr>
                <td>ò</td>  
                <td>ú</td>
                <td>ù</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>
            <!--Casubio-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Ã</td>  
                <td>Ą</td>
                <td>É</td>
                <td>Ë</td>
                <td>Ł</td>
                <td>Ń</td>  
              </tr>
              <tr>
                <td>Ó</td>  
                <td>Ò</td>
                <td>Ô</td>
                <td>Ù</td>  
                <td rowspan="4" colspan="2" class="tableh3-l"><h3>Casubio</h3></td>  
              </tr>
              <tr>
                <td>Ż</td>  
                <td>ã</td>
                <td>ą</td>
                <td>é</td>  
              </tr>
              <tr>
                <td>ë</td>  
                <td>ł</td>
                <td>ń</td>
                <td>ó</td>  
              </tr>
              <tr>
                <td>ò</td>  
                <td>ô</td>
                <td>ù</td>
                <td>ż</td>  
              </tr>  
            </table>
            </div>
             <!--Corsican-->
            <div class="col-6_xs-12 outside-table"> 
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>À</td>  
                <td>È</td>
                <td>Ì</td>
                <td>Ù</td>  
                <td rowspan="3" class="c2 tableh3-l"><h3>Corsican</h3></td>  
              </tr>
              <tr>
                <td>à</td>  
                <td>è</td>
                <td>ì</td>
                <td>ù</td>  
              </tr>  
            </table>
            </div>    
             <!--Croatian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px);">  
              <tr>
                <td>Č</td>  
                <td>Ć</td>
                <td>Đ</td>
                <td>Š</td>
                <td>Ž</td>  
                <td rowspan="2" class="tableh3-l"><h3>Croatian</h3></td>  
              </tr>
              <tr>
                <td>č</td>  
                <td>ć</td>
                <td>đ</td>
                <td>š</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
              <!--Czech-->
            <div class="col-6_xs-12 outside-table">  
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Č</td>  
                <td>Ď</td>
                <td>Ň</td>
                <td>Ř</td>
                <td>Š</td>
                <td>Ť</td>  
              </tr>  
              <tr>
                <td>Ž</td>  
                <td>č</td>
                <td>ď</td>
                <td>ň</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Czech</h3></td>  
              </tr>
              <tr>
                <td>ř</td>  
                <td>š</td>
                <td>ť</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>    
              <!--Dalecarliano-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ä</td>  
                <td>Å</td>
                <td>Ą</td>
                <td>Ð</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Dalecarliano</h3></td>  
              </tr>
              <tr>
                <td>Ę</td>  
                <td>Į</td>
                <td>Ö</td>
                <td>Ų</td>  
              </tr>
              <tr>
                <td>ä</td>  
                <td>å</td>
                <td>ą</td>
                <td>ð</td>  
              </tr>
              <tr>
                <td>ę</td>  
                <td>į</td>
                <td>ö</td>
                <td>ų</td>  
              </tr>  
            </table>
            </div>
             <!--Danish-->
            <div class="col-6_xs-12 outside-table"> 
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Å</td>  
                <td>Æ</td>
                <td>Ø</td>  
                <td rowspan="2" class="c3 tableh3-l"><h3>Danish & </br> Norwegian</h3></td>  
              </tr>
              <tr>  
                <td>å</td>
                <td>æ</td>
                <td>ø</td>  
              </tr>  
            </table>
            </div>
            <!--Dutch-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
            <tr>
              <td>Á</td>  
              <td>À</td>
              <td>Â</td>
              <td>Ä</td>
              <td>É</td>
              <td>È</td>  
            </tr>
            <tr>
              <td>Ê</td>  
              <td>Ë</td>
              <td>Í</td>
              <td>Ì</td>
              <td>Î</td>
              <td>Ï</td>  
            </tr>
            <tr>
              <td>Ó</td>  
              <td>Ò</td>
              <td>Ô</td>
              <td>Ö</td>
              <td>Ú</td>
              <td>Ù</td>  
            </tr>
            <tr>
              <td>Û</td>  
              <td>Ü</td>
              <td>á</td>
              <td>à</td>
              <td>â</td>
              <td>ä</td>  
            </tr>
            <tr>
              <td>é</td>  
              <td>è</td>
              <td>ê</td>
              <td>ë</td>
              <td>í</td>
              <td>ì</td>  
            </tr>
            <tr>
              <td>î</td>  
              <td>ï</td>
              <td>ó</td>
              <td>ò</td>
              <td>ô</td>  
              <td rowspan="2" class="tableh3-l"><h3>Dutch</h3></td>  
            </tr>
            <tr>
              <td>ö</td>  
              <td>ú</td>
              <td>ù</td>
              <td>û</td>
              <td>ü</td>  
            </tr>  
            </table>
            </div>
            <!--Esperanto-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Ĉ</td>  
                <td>Ĝ</td>
                <td>Ĥ</td>
                <td>Ĵ</td>  
                <td rowspan="3" colspan="2" class="c2 tableh3-l"><h3>Esperanto</h3></td>  
              </tr>
              <tr>
                <td>Ŝ</td>  
                <td>Ŭ</td>
                <td>ĉ</td>
                <td>ĝ</td>  
              </tr>
              <tr>
                <td>ĥ</td>  
                <td>ĵ</td>
                <td>ŝ</td>
                <td>ŭ</td>  
              </tr>  
            </table>
            </div>  
             <!--Estonian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px);">  
              <tr>
                <td>Ä</td>  
                <td>Ö</td>
                <td>Õ</td>
                <td>Ü</td>  
                <td rowspan="3" class="c2 tableh3-l"><h3>Estonian</h3></td>  
              </tr>
              <tr>
                <td>ä</td>  
                <td>ö</td>
                <td>õ</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>    
             <!--Faroese-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>Æ</td>
                <td>Ð</td>
                <td>Í</td>
                <td>Ó</td>
                <td>Ø</td>  
              </tr>  
              <tr>
                <td>Ú</td>  
                <td>á</td>
                <td>æ</td>
                <td>ð</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Faroese</h3></td>  
              </tr>
              <tr>
                <td>í</td>  
                <td>ó</td>
                <td>ø</td>
                <td>ú</td>  
              </tr>  
            </table>
            </div>  
             <!--Finnish-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Ä</td>  
                <td>Å</td>
                <td>Æ</td>
                <td>É</td>
                <td>Ö</td>
                <td>Õ</td>  
              </tr>
              <tr>
                <td>Ő</td>  
                <td>Ø</td>
                <td>Œ</td>
                <td>Š</td>
                <td>Ü</td>
                <td>Ű</td>  
              </tr>
              <tr>
                <td>Ž</td>  
                <td>ä</td>
                <td>å</td>
                <td>æ</td>
                <td>é</td>
                <td>ö</td>  
              </tr>  
              <tr>
                <td>õ</td>  
                <td>ő</td>
                <td>ø</td>
                <td>œ</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Finnish</h3></td>  
              </tr>
              <tr>
                <td>š</td>  
                <td>ü</td>
                <td>ű</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
            <!--French-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>À</td>  
                <td>Â</td>
                <td>Æ</td>
                <td>Ç</td>
                <td>É</td>
                <td>È</td>  
              </tr>
              <tr>
                <td>Ê</td>  
                <td>Ë</td>
                <td>Î</td>
                <td>Ï</td>
                <td>Ô</td>
                <td>Œ</td>  
              </tr>
              <tr>
                <td>Ù</td>  
                <td>Û</td>
                <td>Ü</td>
                <td>Ÿ</td>
                <td>à</td>
                <td>â</td>  
              </tr>  
              <tr>
                <td>æ</td>  
                <td>ç</td>
                <td>é</td>
                <td>è</td>  
                <td>ê</td>  
                <td>ë</td>  
              </tr>
              <tr>
                <td>î</td>
                <td>ï</td>
                <td>ô</td>  
                <td>œ</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>French</h3></td>  
              </tr>
              <tr>
                <td>ù</td>
                <td>û</td>
                <td>ü</td>
                <td>ÿ</td>  
              </tr>  
            </table>
            </div>
            <!--Friulian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>À</td>  
                <td>Â</td>
                <td>Ç</td>
                <td>È</td>
                <td>Ê</td>
                <td>Ì</td>  
              </tr>
              <tr>
                <td>Î</td>  
                <td>Ò</td>
                <td>Ô</td>
                <td>Ù</td>  
                <td rowspan="4" colspan="2" class="tableh3-l"><h3>Friulian</h3></td>  
              </tr>
              <tr>
                <td>Û</td>  
                <td>à</td>
                <td>â</td>
                <td>ç</td>  
              </tr>
              <tr>
                <td>è</td>  
                <td>ê</td>
                <td>ì</td>
                <td>î</td>  
              </tr>
              <tr>
                <td>ò</td>  
                <td>ô</td>
                <td>ù</td>
                <td>û</td>  
              </tr>  
            </table>
            </div>
             <!--Galician-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>Í</td>
                <td>Ï</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Galician</h3></td>  
              </tr>
              <tr>
                <td>Ó</td>  
                <td>Ñ</td>
                <td>Ú</td>
                <td>Ü</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>é</td>
                <td>í</td>
                <td>ï</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ñ</td>
                <td>ú</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>
             <!--Greenland-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Å</td>  
                <td>Æ</td>
                <td>ĸ</td>
                <td>Ø</td>  
                <td rowspan="3" class="c2 tableh3-l"><h3>Corsican</h3></td>  
              </tr>
              <tr>
                <td>å</td>  
                <td>æ</td>
                <td>ĸ</td>
                <td>ø</td>  
              </tr>  
            </table>
            </div>  
            <!--Hungarian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>Ó</td>
                <td>Ö</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Hungarian</h3></td>  
              </tr>
              <tr>
                <td>Ő</td>  
                <td>Ú</td>
                <td>Ü</td>
                <td>Ű</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>é</td>
                <td>ó</td>
                <td>ö</td>  
              </tr>
              <tr>
                <td>ő</td>  
                <td>ú</td>
                <td>ü</td>
                <td>ű</td>  
              </tr>  
            </table>
            </div>
             <!--Icelandic-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>Æ</td>
                <td>Ð</td>
                <td>É</td>
                <td>Í</td>  
                <td rowspan="4" class="tableh3-l"><h3>Icelandic</h3></td>  
              </tr>
              <tr>
                <td>Ó</td>  
                <td>Ö</td>
                <td>Þ</td>
                <td>Ú</td>
                <td>Ý</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>æ</td>
                <td>ð</td>
                <td>é</td>
                <td>í</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ö</td>
                <td>þ</td>
                <td>ú</td>
                <td>ý</td>  
              </tr>  
            </table>
            </div>
             <!--Irish-->
            <div class="col-6_xs-12 outside-table"> 
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>Í</td>
                <td>Ó</td>
                <td>Ú</td>  
                <td rowspan="4" class="tableh3-l"><h3>Irish</h3></td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>é</td>
                <td>í</td>
                <td>ó</td>
                <td>ú</td>  
              </tr>  
            </table>
            </div>
             <!--Italian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -0.5px;">
              <tr>
                <td>À</td>  
                <td>É</td>
                <td>È</td>
                <td>Ì</td>
                <td>Î</td>
                <td>Ò</td>  
              </tr>  
              <tr>
                <td>Ù</td>  
                <td>à</td>
                <td>é</td>
                <td>è</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Italian</h3></td>  
              </tr>
              <tr>
                <td>ì</td>  
                <td>î</td>
                <td>ò</td>
                <td>ù</td>  
              </tr>  
            </table>
            </div>
             <!--Kurdish-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ç</td>  
                <td>Ê</td>
                <td>Î</td>
                <td>Ş</td>
                <td>Û</td>  
                <td rowspan="2" class="tableh3-l"><h3>Kurdish</h3></td>  
              </tr>
              <tr>
                <td>ç</td>  
                <td>ê</td>
                <td>î</td>
                <td>ş</td>
                <td>û</td>  
              </tr>  
            </table>
            </div>
            <!--Latvian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Ā</td>  
                <td>Č</td>
                <td>Ē</td>
                <td>Ģ</td>
                <td>Ī</td>
                <td>Ķ</td>  
              </tr>
              <tr>
                <td>Ļ</td>  
                <td>Ņ</td>
                <td>Š</td>
                <td>Ū</td>  
                <td rowspan="4" colspan="2" class="tableh3-l"><h3>Latvian</h3></td>  
              </tr>
              <tr>
                <td>Ž</td>  
                <td>ā</td>
                <td>č</td>
                <td>ē</td>  
              </tr>
              <tr>
                <td>ģ</td>  
                <td>ī</td>
                <td>ķ</td>
                <td>ļ</td>  
              </tr>
              <tr>
                <td>ņ</td>  
                <td>š</td>
                <td>ū</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
            <!--Lithuanian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ą</td>  
                <td>Č</td>
                <td>Ė</td>
                <td>Ę</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Lithuanian</h3></td>  
              </tr>
              <tr>
                <td>Į</td>  
                <td>Š</td>
                <td>Ū</td>
                <td>Ž</td>  
              </tr>
              <tr>
                <td>ą</td>  
                <td>č</td>
                <td>ė</td>
                <td>ę</td>  
              </tr>
              <tr>
                <td>į</td>  
                <td>š</td>
                <td>ū</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
            <!--Luxembourgish-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ä</td>  
                <td>É</td>
                <td rowspan="3" class="c4 tableh3-l"><h3>Luxembourgish</h3></td>  
              </tr>
              <tr>
                <td>Ë</td>  
                <td>ä</td>  
              </tr>
              <tr>
                <td>é</td>
                <td>ë</td>
              </tr>  
            </table>
            </div>
            <!--Maltese-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -0.5px;">
              <tr>
                <td>À</td>  
                <td>Ċ</td>
                <td>È</td>
                <td>Ġ</td>
                <td>Ħ</td>
                <td>Ì</td>  
              </tr>
              <tr>
                <td>Ò</td>  
                <td>Ù</td>
                <td>Ż</td>
                <td>à</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Maltese</h3></td>  
              </tr>
              <tr>
                <td>ċ</td>  
                <td>è</td>
                <td>ġ</td>
                <td>ħ</td>  
              </tr>
              <tr>
                <td>ì</td>  
                <td>ò</td>
                <td>ù</td>
                <td>ż</td>  
              </tr>  
            </table>
            </div>
            <!--Maori-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ā</td>  
                <td>Ē</td>
                <td>Ī</td>
                <td>Ō</td>
                <td>Ū</td>  
                <td rowspan="2" class="tableh3-l"><h3>Maori</h3></td>  
              </tr>
              <tr>
                <td>ā</td>  
                <td>ē</td>
                <td>ī</td>
                <td>ō</td>
                <td>ū</td>  
              </tr>  
            </table>
            </div>
            <!--Mohawk-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>À</td>
                <td>É</td>
                <td>È</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Mohawk</h3></td>  
              </tr>
              <tr>
                <td>Í</td>  
                <td>Ì</td>
                <td>Ó</td>
                <td>Ò</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>à</td>
                <td>é</td>
                <td>è</td>  
              </tr>
              <tr>
                <td>í</td>  
                <td>ì</td>
                <td>ó</td>
                <td>ò</td>  
              </tr>  
            </table>
            </div>
            <!--Navajo-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -0.5px;">
              <tr>
                <td>Á</td>  
                <td>À</td>
                <td>Ą</td>
                <td>É</td>  
                <td rowspan="3" colspan="2" class="c2 tableh3-l"><h3>Navajo</h3></td>  
              </tr>
              <tr>
                <td>È</td>  
                <td>Ę</td>
                <td>á</td>
                <td>à</td>  
              </tr>
              <tr>
                <td>ą</td>  
                <td>é</td>
                <td>è</td>
                <td>ę</td>  
              </tr>  
            </table>
            </div>
            <!--Northern Sami-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -0.5px;">
              <tr>
                <td>Á</td>  
                <td>Č</td>
                <td>Đ</td>
                <td>Ŋ</td>
                <td>Š</td>
                <td>Ŧ</td>  
              </tr>  
              <tr>
                <td>Ž</td>  
                <td>á</td>
                <td>č</td>
                <td>đ</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Northern Sami</h3></td>  
              </tr>
              <tr>
                <td>ŋ</td>  
                <td>š</td>
                <td>ŧ</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>
            
            <!--Polish-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Ą</td>  
                <td>Ć</td>
                <td>Ę</td>
                <td>Ł</td>
                <td>Ń</td>
                <td>Ó</td>  
              </tr>
              <tr>
                <td>Ś</td>  
                <td>Ź</td>
                <td>Ż</td>
                <td>ą</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Polish</h3></td>  
              </tr>
              <tr>
                <td>ć</td>  
                <td>ę</td>
                <td>ł</td>
                <td>ń</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ś</td>
                <td>ź</td>
                <td>ż</td>  
              </tr>  
            </table>
            </div>  
            <!--Portuguese-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Á</td>  
                <td>À</td>
                <td>Â</td>
                <td>Ã</td>
                <td>Ç</td>
                <td>É</td>  
              </tr>
              <tr>
                <td>Ê</td>  
                <td>Í</td>
                <td>Ó</td>
                <td>Ô</td>
                <td>Õ</td>
                <td>Ú</td>  
              </tr>
              <tr>
                <td>Ü</td>  
                <td>á</td>
                <td>à</td>
                <td>â</td>
                <td>ã</td>
                <td>ç</td>  
              </tr>  
              <tr>
                <td>é</td>  
                <td>ê</td>
                <td>í</td>
                <td>ó</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Portuguese</h3></td>  
              </tr>
              <tr>
                <td>ô</td>  
                <td>õ</td>
                <td>ú</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>  
            <!--Romani-->  
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -0.5px;">  
              <tr>
                <td>Č</td>  
                <td>Š</td>
                <td rowspan="3" class="c4 tableh3-l"><h3>Romani</h3></td>  
              </tr>
              <tr>
                <td>Ž</td>  
                <td>č</td>  
              </tr>
              <tr>
                <td>š</td>
                <td>ž</td>
              </tr>  
            </table>
            </div>
            <!--Romanian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Â</td>  
                <td>Ă</td>
                <td>Î</td>
                <td>Ş</td>
                <td>Ţ</td>  
                <td rowspan="2" class="tableh3-l"><h3>Romanian</h3></td>  
              </tr>
              <tr>
                <td>â</td>  
                <td>ă</td>
                <td>î</td>
                <td>ş</td>
                <td>ţ</td>  
              </tr>  
            </table>
            </div>
            <!--Sardinian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>À</td>
                <td>È</td>
                <td>Í</td>  
                <td rowspan="4" class="c2 tableh3-l"><h3>Sardinian</h3></td>  
              </tr>
              <tr>
                <td>Ó</td>  
                <td>Ò</td>
                <td>Ú</td>
                <td>Ù</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>à</td>
                <td>è</td>
                <td>í</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ò</td>
                <td>ú</td>
                <td>ù</td>  
              </tr>  
            </table>
            </div>  
            <!--Sorbian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                <td>Ć</td>  
                <td>Č</td>
                <td>Ě</td>
                <td>Ł</td>
                <td>Ń</td>
                <td>Ó</td>  
              </tr>
              <tr>
                <td>Ŕ</td>  
                <td>Ř</td>
                <td>Ś</td>
                <td>Š</td>
                <td>Ź</td>
                <td>Ž</td>  
              </tr>
              <tr>
                <td>ć</td>  
                <td>č</td>
                <td>ě</td>
                <td>ł</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Sorbian</h3></td>  
              </tr>
              <tr>
                <td>ń</td>  
                <td>ó</td>
                <td>ŕ</td>
                <td>ř</td>  
              </tr>
              <tr>
                <td>ś</td>  
                <td>š</td>
                <td>ź</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>  
            <!--Scottish Gaelic-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>À</td>  
                <td>È</td>
                <td>Ì</td>
                <td>Ò</td>
                <td>Ù</td>  
                <td rowspan="2" class="tableh3-l"><h3>Scottish Gaelic</h3></td>  
              </tr>
              <tr>
                <td>à</td>  
                <td>è</td>
                <td>ì</td>
                <td>ò</td>
                <td>ù</td>  
              </tr>  
            </table>
            </div>  
            <!--Slovak-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Á</td>  
                <td>Ä</td>
                <td>Č</td>
                <td>Ď</td>
                <td>É</td>
                <td>Í</td>  
              </tr>
              <tr>
                <td>Ĺ</td>  
                <td>Ľ</td>
                <td>Ň</td>
                <td>Ó</td>
                <td>Ô</td>
                <td>Ŕ</td>  
              </tr>  
              <tr>
                <td>Š</td>  
                <td>Ť</td>
                <td>Ú</td>
                <td>Ý</td>
                <td>Ž</td>
                <td>á</td>  
              </tr>
              <tr>
                <td>ä</td>  
                <td>č</td>
                <td>ď</td>
                <td>é</td>  
                <td rowspan="4" colspan="2" class="tableh3-l"><h3>Slovak</h3></td>  
              </tr>
              <tr>
                <td>í</td>  
                <td>ĺ</td>
                <td>ľ</td>
                <td>ň</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ô</td>
                <td>ŕ</td>
                <td>š</td>  
              </tr>
              <tr>
                <td>ť</td>  
                <td>ú</td>
                <td>ý</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>  
            <!--Slovenian-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Č</td>  
                <td>Š</td>
                <td>Ž</td>  
                <td rowspan="2" class="c3 tableh3-l"><h3>Slovenian</h3></td>  
              </tr>
              <tr>  
                <td>č</td>
                <td>š</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>  
            <!--Spanish, Basque-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>Í</td>
                <td>Ó</td>
                <td>Ñ</td>
                <td>Ú</td>  
              </tr>  
              <tr>
                <td>Ü</td>  
                <td>á</td>
                <td>é</td>
                <td>í</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Spanish & Basque</h3></td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ñ</td>
                <td>ú</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>  
            <!--Swedish-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Á</td>  
                <td>Ä</td>
                <td>Å</td>
                <td>É</td>
                <td>È</td>
                <td>Ö</td>  
              </tr>  
              <tr>
                <td>Ü</td>  
                <td>á</td>
                <td>ä</td>
                <td>å</td>  
                <td rowspan="2" colspan="2" class="tableh3-l"><h3>Swedish</h3></td>  
              </tr>
              <tr>
                <td>é</td>  
                <td>è</td>
                <td>ö</td>
                <td>ü</td>  
              </tr>  
            </table>
            </div>  
            <!--Tetum-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
              <tr>
                <td>Á</td>  
                <td>É</td>
                <td>Í</td>
                <td>Ó</td>  
                <td rowspan="3" colspan="2" class="c2 tableh3-l"><h3>Tetum</h3></td>  
              </tr>
              <tr>
                <td>Ñ</td>  
                <td>Ú</td>
                <td>á</td>
                <td>é</td>  
              </tr>
              <tr>
                <td>í</td>  
                <td>ó</td>
                <td>ñ</td>
                <td>ú</td>  
              </tr>  
            </table>
            </div>  
            <!--Tongan-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Á</td>  
                <td>Ā</td>
                <td>É</td>
                <td>Ē</td>
                <td>Í</td>  
                <td rowspan="4" class="tableh3-l c1">
                  <div><h3>Tongan</h3></div>
                </td>  
              </tr>
              <tr>
                <td>Ī</td>  
                <td>Ó</td>
                <td>Ō</td>
                <td>Ú</td>
                <td>Ū</td>  
              </tr>
              <tr>
                <td>á</td>  
                <td>ā</td>
                <td>é</td>
                <td>ē</td>
                <td>í</td>  
              </tr>
              <tr>
                <td>ī</td>  
                <td>ó</td>
                <td>ō</td>
                <td>ú</td>
                <td>ū</td>  
              </tr>  
            </table>
            </div>  
            <!--Turkmen-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">  
              <tr>
                <td>Ä</td>  
                <td>Ç</td>
                <td>Ň</td>
                <td>Ö</td>  
                <td rowspan="4" class="c2 tableh3-l">
                  <div><h3>Turkmen</h3></div>
                </td>  
              </tr>
              <tr>
                <td>Ş</td>  
                <td>Ü</td>
                <td>Ý</td>
                <td>Ž</td>  
              </tr>
              <tr>
                <td>ä</td>  
                <td>ç</td>
                <td>ň</td>
                <td>ö</td>  
              </tr>
              <tr>
                <td>ş</td>  
                <td>ü</td>
                <td>ý</td>
                <td>ž</td>  
              </tr>  
            </table>
            </div>  
            <!--Vietnamese-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                 <td>Á</td>  
                 <td>À</td>
                 <td>Â</td>
                 <td>Ă</td>
                 <td>Ã</td>
                 <td>Đ</td>
               </tr>  
               <tr>
                 <td>É</td>  
                 <td>È</td>
                 <td>Ê</td>
                 <td>Ẹ</td>
                 <td>Í</td>
                 <td>Ì</td>  
               </tr>
               <tr>
                <td>Ĩ</td>  
                <td>Ị</td>
                <td>Ó</td>
                <td>Ò</td>
                <td>Ô</td>
                <td>Õ</td>  
              </tr>
              <tr>
                <td>Ọ</td>  
                <td>Ơ</td>
                <td>Ú</td>
                <td>Ù</td>
                <td>Ũ</td>
                <td>Ụ</td>  
              </tr>
              <tr>
                <td>Ư</td>  
                <td>Ý</td>
                <td>Ỳ</td>
                <td>Ỹ</td>
                <td>á</td>
                <td>à</td>  
              </tr> 
               <tr>
                <td>â</td>  
                <td>ă</td>
                <td>ã</td>
                <td>đ</td>
                <td>é</td>
                <td>è</td>  
              </tr>
              <tr>
                <td>ê</td>  
                <td>ẹ</td>
                <td>í</td>
                <td>ì</td>
                <td>ĩ</td>
                <td>ị</td>  
              </tr>
              <tr>
                <td>ó</td>  
                <td>ò</td>
                <td>ô</td>
                <td>õ</td>
                <td>ọ</td>
                <td>ơ</td>  
              </tr>  
              <tr>
                <td>ú</td>  
                <td>ù</td>
                <td>ũ</td>
                <td>ụ</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Vietnamese</h3></td>  
              </tr>
              <tr>
                <td>ư</td>  
                <td>ý</td>
                <td>ỳ</td>
                <td>ỹ</td>  
              </tr>  
            </table>
            </div>
            <!--Welsh-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px); margin-bottom: -1px;">
               <tr>
                 <td>Á</td>  
                 <td>À</td>
                 <td>Â</td>
                 <td>Ä</td>
                 <td>É</td>
                 <td>È</td>
               </tr>  
               <tr>
                 <td>Ê</td>  
                 <td>Ë</td>
                 <td>Í</td>
                 <td>Ì</td>
                 <td>Î</td>
                 <td>Ï</td>  
               </tr>
               <tr>
                <td>Ó</td>  
                <td>Ò</td>
                <td>Ô</td>
                <td>Ö</td>
                <td>Ú</td>
                <td>Ù</td>  
              </tr>
              <tr>
                <td>Û</td>  
                <td>Ü</td>
                <td>Ẃ</td>
                <td>Ẁ</td>
                <td>Ŵ</td>
                <td>Ẅ</td>  
              </tr>
              <tr>
                <td>Ý</td>  
                <td>Ỳ</td>
                <td>Ŷ</td>
                <td>Ÿ</td>
                <td>á</td>
                <td>à</td>  
              </tr> 
               <tr>
                <td>â</td>  
                <td>ä</td>
                <td>é</td>
                <td>è</td>
                <td>ê</td>
                <td>ë</td>  
              </tr>
              <tr>
                <td>í</td>  
                <td>ì</td>
                <td>î</td>
                <td>ï</td>
                <td>ó</td>
                <td>ò</td>  
              </tr>
              <tr>
                <td>ô</td>  
                <td>ö</td>
                <td>ú</td>
                <td>ù</td>
                <td>û</td>
                <td>ü</td>  
              </tr>  
              <tr>
                <td>ẃ</td>  
                <td>ẁ</td>
                <td>ŵ</td>
                <td>ẅ</td>  
                <td rowspan="3" colspan="2" class="tableh3-l"><h3>Welsh</h3></td>  
              </tr>
              <tr>
                <td>ý</td>  
                <td>ỳ</td>
                <td>ŷ</td>
                <td>ÿ</td>  
              </tr>  
            </table>
            </div>
            <!--Wolof-->
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px);">  
              <tr>
                <td>À</td>  
                <td>É</td>
                <td>Ë</td>
                <td>Ñ</td>
                <td>Ó</td>  
                <td rowspan="2" class="tableh3-l"><h3>Wolof</h3></td>  
              </tr>
              <tr>
                <td>à</td>  
                <td>é</td>
                <td>ë</td>
                <td>ñ</td>
                <td>ó</td>  
              </tr>  
            </table>
            </div>  
            <!--Xhosa--> 
            <div class="col-6_xs-12 outside-table">
            <table style="width: calc(100% + 1px);">
            <tr>
              <td>Á</td>  
              <td>À</td>
              <td>Â</td>
              <td>Ä</td>
              <td>É</td>
              <td>È</td>  
            </tr>
            <tr>
              <td>Ê</td>  
              <td>Ë</td>
              <td>Í</td>
              <td>Ì</td>
              <td>Î</td>
              <td>Ï</td>  
            </tr>
            <tr>
              <td>Ó</td>  
              <td>Ò</td>
              <td>Ô</td>
              <td>Ö</td>
              <td>Ú</td>
              <td>Ù</td>  
            </tr>
            <tr>
              <td>Û</td>  
              <td>Ü</td>
              <td>á</td>
              <td>à</td>
              <td>â</td>
              <td>ä</td>  
            </tr>
            <tr>
              <td>é</td>  
              <td>è</td>
              <td>ê</td>
              <td>ë</td>
              <td>í</td>
              <td>ì</td>  
            </tr>
            <tr>
              <td>î</td>  
              <td>ï</td>
              <td>ó</td>
              <td>ò</td>
              <td>ô</td>  
              <td rowspan="2" class="tableh3-l"><h3>Xhosa</h3></td>  
            </tr>
            <tr>
              <td>ö</td>  
              <td>ú</td>
              <td>ù</td>
              <td>û</td>
              <td>ü</td>  
            </tr>  
            </table>
            </div>  
          </div>             
    </section>
    <section class="pantalla-completa" id="sec7">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title7">Use of typeface. Other objects</h2>
            </div>
            <div class="col-12" id="clock">
               <div class="padre">
                    <div class="hijo1"></div>
                    <div class="hijo2"></div>
                    <div class="hijo3"></div>
                </div> 
            </div>
            <object id="broadway-station" data="svg/broadway.svg" type="image/svg+xml"></object>
            <object id="magazine" data="svg/magazine.svg" type="image/svg+xml"></object>
         
        </div>
        
    </section>
    
    <section class="pantalla-completa pad" id="sec8">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title8">Vectors of glyphs</h2>
            </div>
        </div>
        <div id="ep" class="col-12"><?php echo($vectors['epoxidized']); ?></div>
        
    </section>
    
    <section class="pantalla-completa" id="sec9">
        
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title9">Family tester</h2>
            </div>
        </div>
        
        <div id="languagesCustom" class="custom-select" onchange="ShowSelected();" >
          <select id="languages" name="languages">
              <option value="0" checked>English</option>
              <option value="1">Breton</option>
              <option value="2">Catalan</option>
              <option value="3">Croatian</option>
              <option value="4">Czech</option>
              <option value="5">Danish</option>
              <option value="6">Dutch</option>
              <option value="7">Esperanto</option>
              <option value="8">Estonian</option>
              <option value="9">Finnish</option>
              <option value="10">French</option>
              <option value="11">Galician</option>
              <option value="12">German</option>
              <option value="13">Hungarian</option>
              <option value="14">Icelandic</option>
              <option value="15">Irish</option>
              <option value="16">Italian</option>
              <option value="17">Latin</option>
              <option value="18">Latvian</option>
              <option value="19">Lithuanian</option>
              <option value="20">Norwegian</option>
              <option value="21">Polish</option>
              <option value="22">Portuguese</option>
              <option value="23">Romanian</option>
              <option value="24">Scottish Gaelic</option>
              <option value="25">Slovak</option>
              <option value="26">Slovenian</option>
              <option value="27">Spanish</option>
              <option value="28">Swedish</option>
              <option value="29">Turkish</option>
          </select>
        </div>
        <div class="pangrams">
          <div class="mjss">  
            <div class="mjs" onmouseover="mjs1()" onmouseout="removeMjs1()"></div>
            <div class="mjs" onmouseover="mjs2()" onmouseout="removeMjs2()"></div>
            <div class="mjs" onmouseover="mjs3()" onmouseout="removeMjs3()"></div>
            <div class="mjs" onmouseover="mjs4()" onmouseout="removeMjs4()"></div>
            <div class="mjs" onmouseover="mjs5()" onmouseout="removeMjs5()"></div>
            <div class="mjs" onmouseover="mjs6()" onmouseout="removeMjs6()"></div>
            <div class="mjs" onmouseover="mjs7()" onmouseout="removeMjs7()"></div>
            <div class="mjs" onmouseover="mjs8()" onmouseout="removeMjs8()"></div>
            <div class="mjs" onmouseover="mjs9()" onmouseout="removeMjs9()"></div>
            <div class="mjs" onmouseover="mjs10()" onmouseout="removeMjs10()"></div>
          </div>

            <div class="pangram" id="pangram1"></div>
            <span class="col-12 foot">14 px</span>
            <div class="pangram" id="pangram2"></div>
            <span class="col-12 foot">18 px</span>
            <div class="pangram" id="pangram3"></div>
            <span class="col-12 foot">24 px</span>
            <div class="pangram" id="pangram4"></div>
            <span class="col-12 foot">36 px</span>
            <div class="pangram" id="pangram5"></div>
            <span class="col-12 foot">48 px</span>
            <div class="pangram" id="pangram6"></div>
            <span class="col-12 foot">72 px</span>
            <div class="pangram" id="pangram7"></div>
            <span class="col-12 foot">112 px</span>
            <div class="pangram" id="pangram8"></div>
            <span class="col-12 foot">181 px</span>
            <div class="pangram" id="pangram9"></div>
            <span class="col-12 foot">233 px</span>
            <div class="pangram" id="pangram10"></div>
            <span class="col-12 foot">377 px</span>
        </div>
        
    </section>    
    
    <footer class="col-12 grid pad" id="sec10">
        <div class="col-12">
            <div class="titulbox">
                <h2 id="title10">Adress</h2>
            </div>
        </div>
        <div class="col-12 footer-father" style="display: flex; flex: 1; flex-direction: column;">
               <div class="col-12 buttons-outside">
                     <button><a href="html/buy.html">Buy</a></button>
                     <button><a href="pdf/especimenofjosefin-2.pdf">PDF</a></button>
               </div>
               <div class="col-12 footer-child" style="margin-top: auto; height: 60px;"> 
                    <p class="col-12">Josefin Sans & Josefin Slab was designed by Santiago Ortiz. Website, animations
               and  illustrations by Egor Kolodyazhnyy.
                    </p>
                    <p class="col-12">© Copyright 2018</p>
               </div>
        </div>
    </footer>
    
    </main>
  
    <!--1r Llibreria JQuery 3.3.1-->

    <script src="http://code.jquery.com/jquery-3.3.1.min.js" integrity="sha256-FgpCb/KJQlLNfOu91ta32o/NMZxltwRo8QtmkMRdAu8=" crossorigin="anonymous"></script>

    <!--2n Llibreria GreenSock-->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/1.20.3/TweenMax.min.js"></script>

    <!--3r Llibreria ScrollMagic-->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.5/ScrollMagic.min.js"></script>

    <!--4t Animacions ScrollMagic-->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.5/plugins/animation.gsap.js"></script>

    <!--5e Llibreria de indicadors de ScrollMagic-->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.5/plugins/debug.addIndicators.js"></script>

    <!--Llibreria SlabText 1.9.1-->
    
    <script src="https://cdnjs.cloudflare.com/ajax/libs/slabText/2.3/jquery.slabtext.min.js"></script>

    <!--Llibreria Masonry-->

    <script src="https://unpkg.com/masonry-layout@4/dist/masonry.pkgd.min.js"></script>

    <!--Full de JS ve després de la llibreria ScrollMagic y contingut de HTML-->

    <script type="text/javascript" src="js/behaviour.js"></script>

    <script type="text/javascript">

        var imago = $("#imago");

        TweenMax.from(imago, 1, {
            y: 100,
            scale: 0.75,
            repeat: -1,
            yoyo: true,
            ease: Elastic.easeUp

        });

        
        
    </script>    
</body>
</html>    