let count = document.querySelector("#count");

let incr = document.querySelector("#incr");
let decr = document.querySelector("#decr");

let save = document.querySelector("#save");
let load = document.querySelector("#load");

incr.onclick = add ;
decr.onclick = sub ;
save.onclick = sv ;
load.onclick = ld ;

let saved = null ;

function add() {
    let ct = parseInt( count.innerHTML ) ;
    ct += 1;
    count.innerHTML = ct;
}
function sub() {
    let ct = parseInt( count.innerHTML ) ;
    ct -= 1;
    count.innerHTML = ct;
}
function sv(){
    saved = count.innerHTML;
}
function ld(){
    if ( saved != null )
    {
    count.innerHTML = saved;
    }
}