'use strict';
$$('[data-service]').forEach(el=>el.addEventListener('click',()=>{$('#service').value=el.dataset.service;if(el.tagName==='BUTTON')$('#appointment').scrollIntoView();}));
$('#appointment-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;setStatus('#status','Demo appointment '+uid('CARE')+' requested for '+$('#service').value+' on '+$('#date').value+' at '+$('#time').value+'. No clinic was contacted.');event.currentTarget.reset();});
