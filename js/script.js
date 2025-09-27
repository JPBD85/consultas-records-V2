
function buscarDocumento(){
  let v=document.getElementById("campo").value.toLowerCase().trim();
  if(v.includes("conyuge")){window.open("docs/proceso_inclusion_conyuge.pdf","_blank");return false}
  if(v.includes("pareja")){window.open("docs/proceso_inclusion_pareja_de_vida.pdf","_blank");return false}
  if(v.includes("regla")){window.open("docs/regla_10_cs.pdf","_blank");return false}
  alert("No se encontró un documento con esa palabra. Intenta con conyuge, pareja o regla.");return false;
}
