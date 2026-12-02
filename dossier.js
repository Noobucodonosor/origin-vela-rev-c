const inputs = document.getElementById('inputs');
for (const [id,label,value] of [['fs','Fs · Hz',36],['qts','Qts',0.31],['vas','Vas · litri',31.3],['vb','Vb netto · litri',9.08]]) {
 const box=document.createElement('label');box.className='card';box.textContent=label;
 const input=document.createElement('input');input.type='number';input.min='0.001';input.step='any';input.value=value;input.id=id;input.style='display:block;width:100%;padding:12px;font:inherit;margin-top:12px';input.addEventListener('input',calculate);box.append(input);inputs.append(box);
}
function calculate(){
 const [fs,qts,vas,vb]=['fs','qts','vas','vb'].map(id=>Number(document.getElementById(id).value));
 const result=document.getElementById('results');
 if (![fs,qts,vas,vb].every(v=>Number.isFinite(v)&&v>0)){result.textContent='Inserisci valori positivi per tutti i parametri.';return;}
 const factor=Math.sqrt(1+vas/vb),q=qts*factor,fc=fs*factor,a=1/(q*q)-2;
 const f3=fc*Math.sqrt((a+Math.sqrt(a*a+4))/2);
 result.textContent=`Qtc ${q.toFixed(3)} · Fc ${fc.toFixed(1)} Hz · f₃ ${f3.toFixed(1)} Hz`;
}
calculate();
fetch('audit.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(sheets=>{
 const select=document.getElementById('sheet');
 for(const [i,sheet] of sheets.entries()){const o=document.createElement('option');o.value=i;o.textContent=sheet.name;select.append(o);}
 function render(){const table=document.createElement('table');table.style='border-collapse:collapse;font-size:14px;min-width:100%';
 for(const [i,row] of sheets[Number(select.value)].rows.entries()){const tr=document.createElement('tr');for(const value of row){const cell=document.createElement(i===0?'th':'td');cell.textContent=value;cell.style='border:1px solid #cbd4ce;padding:12px;min-width:100px;max-width:480px;vertical-align:top';tr.append(cell);}table.append(tr);}document.getElementById('audit-table').replaceChildren(table);}
 select.addEventListener('change',render);render();
}).catch(()=>{document.getElementById('audit-table').textContent='Audit non caricato. Apri la pagina attraverso l’anteprima HTTP.';});
