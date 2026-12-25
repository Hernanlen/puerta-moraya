// Escribe index.html con los platos de aquí, la plantilla y los créditos. Uso: node diseno/herramientas/arma-html.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const RAIZ=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
// foto, ancho, alto, nombre, precio, descripción, picante, sin carne (1 = sí), texto alternativo
const CARTA=[
 {id:'entradas',t:'Entradas y sopas',l:[
  ['causa',880,658,'Causa de la casa',28,'Papa amarilla prensada con limón, rellena de pollo y palta. Con aceituna, mayonesa y huevo de codorniz.','No pica',0,'Causa en forma de torre con palta encima, en un plato blanco'],
  ['quinua',880,696,'Quinua del huerto',24,'Quinua tibia con pimiento rojo, cebollita verde y hierbas.','No pica',1,'Quinua con pimiento y hierbas en un plato hondo, con cuchara de madera'],
  ['sopa',880,660,'Sopa de la mañana',18,'Quinua en caldo de verduras, con zapallo y hierbas. Sale desde el desayuno.','No pica',1,'Sopa de quinua con verduras en un plato de barro'],
  ['chupe',880,660,'Chupe de camarones',46,'Sopa espesa de camarones con leche y verduras. Llena como un plato de fondo.','Pica poco',0,'Sopa anaranjada de camarones en una fuente blanca']]},
 {id:'fondos',t:'Platos de fondo',l:[
  ['trucha',1500,1013,'Trucha abierta',48,'Entera, abierta y frita hasta que cruje. Con choclo, cebolla, tomate, hierbas y limón.','No pica',0,'Trucha frita entera sobre choclo y ensalada de cebolla'],
  ['rocoto',1400,934,'Rocoto al horno',44,'Relleno de carne y gratinado con queso y papa. El rocoto es un ají redondo y pica en serio.','Pica mucho',0,'Rocoto relleno y gratinado en una fuente de horno'],
  ['lomo',880,656,'Lomo a fuego alto',52,'Res salteada con cebolla y tomate, papas doradas y arroz.','No pica',0,'Lomo salteado con cebolla, tomate, papas y arroz'],
  ['aji',880,660,'Ají de Justa',38,'Gallina deshilachada en crema de ají amarillo. Con arroz, aceituna y huevo.','Pica poco',0,'Gallina en crema amarilla con arroz'],
  ['tomate',880,647,'Tomate con sombrero',36,'Relleno de carne y queso, como el rocoto, pero sin picar.','No pica',0,'Tomate grande relleno de carne y queso, con su propia tapa'],
  ['locro',880,659,'Locro de zapallo',32,'Guiso de zapallo con papa, hierbas y queso fresco. Con arroz.','No pica',1,'Guiso amarillo de zapallo con queso fresco y arroz']]},
 {id:'postres',t:'Postres y bebidas',l:[
  ['mazamorra',1000,748,'Mazamorra de medianoche',16,'Crema espesa de maíz morado con canela, galletas y un crocante.','No pica',1,'Crema oscura de maíz morado en una taza blanca, con canela y galletas'],
  ['arroz',1000,750,'Mitad y mitad',16,'Arroz con leche y arroz zambito, que lleva chancaca, un azúcar de caña sin refinar.','No pica',1,'Tazón con arroz con leche en una mitad y arroz oscuro en la otra'],
  ['chicha',1000,758,'Chicha morada',10,'Maíz morado hervido con piña, manzana, canela y clavo. Fría, con limón y sin alcohol.','No pica',1,'Vaso con asa lleno de chicha morada y una rodaja de limón']]}];
// color, frase extra para la ficha y plato con el que va bien
const MAS={
 causa:['aguamarina','La papa se prensa a mano y se sirve fría.','chicha'],
 quinua:['durazno','La quinua se lava y se cocina cada mañana.','trucha'],
 sopa:['laguna','El caldo hierve despacio desde temprano.','causa'],
 chupe:['petroleo','Llega a la mesa muy caliente.','arroz'],
 trucha:['petroleo','Viene con espinas: come despacio.','quinua'],
 rocoto:['cobre','Lo hervimos tres veces para bajarle el picor, y aun así pica.','chicha'],
 lomo:['cobre','Se saltea en pocos minutos, con el fuego al máximo.','mazamorra'],
 aji:['oxido','Es la receta que Justa aprendió en su casa.','chicha'],
 tomate:['laguna','La tapa es el propio tomate.','quinua'],
 locro:['laguna','Se cocina a leña hasta que el zapallo se deshace.','sopa'],
 mazamorra:['aguamarina','Se espesa con harina de camote.','arroz'],
 arroz:['oxido','Llega sin mezclar. Mezclarlo es cosa tuya.','mazamorra'],
 chicha:['durazno','Se prepara cada mañana.','rocoto']};
const TODOS=Object.fromEntries(CARTA.flatMap(g=>g.l).map(x=>[x[0],x]));
// platos de la portada, en orden. giro = 1 si la foto es desde arriba y puede dar la vuelta
// tercer dato: alto dividido entre ancho, para la sombra
const MESA=[['lomo',1,1],['mazamorra',0,.99],['chupe',0,.83],['quinua',0,.86],['locro',1,1],['aji',1,.82]];
const mesa=MESA.map(([id,giro,k],i)=>`          <button class="fuente" type="button" data-id="${id}" data-tema="${MAS[id][0]}" data-lugar="${i}" data-giro="${giro}" style="--i:${i};--k:${k}" aria-label="${TODOS[id][3]}"${i?'':' aria-current="true"'}><span class="mano"><img src="assets/img/portada/${id}${i?'-m':''}.webp"${i?` data-grande="assets/img/portada/${id}.webp"`:' fetchpriority="high"'} width="1040" height="1040" alt="${i?'':TODOS[id][8]}" draggable="false"></span></button>`).join('\n');
const fichas=MESA.map(([id],i)=>`        <div class="ficha${i?'':' activa'}" data-id="${id}"><p class="ficha-nombre">${TODOS[id][3]} <span class="precio">S/&nbsp;${TODOS[id][4]}</span></p><p>${TODOS[id][5]}</p></div>`).join('\n');
const opcion=(grupo,id,i)=>`            <label class="opcion"><input type="radio" name="${grupo}" value="${id}" data-nombre="${TODOS[id][3]}" data-precio="${TODOS[id][4]}"${i?'':' checked'}><img src="assets/img/platos/${id}.webp" width="880" height="${TODOS[id][2]}" alt="" loading="lazy" decoding="async"><span>${TODOS[id][3]}</span></label>`;
const entradas=['causa','quinua','sopa'].map((x,i)=>opcion('entrada',x,i)).join('\n'), fondos=['aji','tomate','locro'].map((x,i)=>opcion('fondo',x,i)).join('\n');
const plato=([id,w,h,n,p,d,pica,sc,alt])=>`          <li class="plato" id="p-${id}" data-id="${id}" data-tema="${MAS[id][0]}" data-carne="${sc?'no':'si'}" data-pica="${pica==='No pica'?'no':'si'}" data-mas="${MAS[id][1]}" data-con="${MAS[id][2]}">
            <div class="plato-foto"><img src="assets/img/platos/${id}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></div>
            <div class="plato-texto">
              <h4><button type="button" class="plato-abre" aria-haspopup="dialog">${n}</button></h4><p class="precio">S/&nbsp;${p}</p>
              <p class="plato-desc">${d}</p>
              <p class="plato-nota">${pica}${sc?'. Sin carne':''}</p>
            </div>
          </li>`;
const TONO={entradas:'aguamarina',fondos:'petroleo',postres:'cobre'};
let k=0; const carta=CARTA.map(g=>`    <section class="grupo grupo-${g.id}" id="${g.id}" data-tono="${TONO[g.id]}" aria-labelledby="t-${g.id}">
      <div class="ancho">
        <h3 id="t-${g.id}">${g.t}</h3>
        <ul class="platos">
${g.l.map(x=>(k++,plato(x))).join('\n')}
        </ul>
      </div>
    </section>`).join('\n');
const cred=JSON.parse(fs.readFileSync(RAIZ+'/diseno/creditos.json'));
const creditos=cred.map(c=>`<li><a href="${c.page}" rel="noopener">${c.que}</a>, de ${c.autor}. ${c.lic}</li>`).join('\n          ');
let html=fs.readFileSync(RAIZ+'/diseno/plantilla.html','utf8');
for(const [c,v] of Object.entries({MESA:mesa,FICHAS:fichas,CARTA:carta,ENTRADAS:entradas,FONDOS:fondos,CREDITOS:creditos}))html=html.replace('{{'+c+'}}',()=>v);
fs.writeFileSync(RAIZ+'/index.html',html); console.log('index.html',html.length,'platos',k,'créditos',cred.length);
