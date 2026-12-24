document.querySelectorAll('.area-row').forEach((row,i)=>{
 const head=document.createElement('button'),detail=document.createElement('div')
 head.type='button';head.className='areaHeader';detail.className='areaDetail';detail.id='practice'+i
 head.setAttribute('aria-controls',detail.id);head.setAttribute('aria-expanded','false')
 head.append(row.querySelector('.an'))
 const label=document.createElement('strong')
 label.textContent=row.querySelector('h3').textContent
 head.append(label);head.insertAdjacentHTML('beforeend','<i aria-hidden="true">+</i>')
 detail.append(row.querySelector('p'),row.querySelector('.itens'),row.querySelector('.go'))
 detail.hidden=true;row.replaceChildren(head,detail)
 head.onclick=()=>{
  detail.hidden=!detail.hidden;head.setAttribute('aria-expanded',!detail.hidden)
  if(!detail.hidden&&!matchMedia('(prefers-reduced-motion:reduce)').matches)detail.animate([{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:270})
 }
})
