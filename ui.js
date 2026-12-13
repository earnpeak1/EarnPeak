// Support button header mein rehta hai taake content cover na ho
(function(){let f=null;
function dock(){f=f||document.getElementById('hfab');const h=document.querySelector('.top .hr');if(f&&h&&f.parentNode!==h)h.prepend(f)}
const g=go;go=function(t,q){f=f||document.getElementById('hfab');g(t,q);dock()};
const hi=helpInit;helpInit=function(){hi();dock()};
dock()})();
