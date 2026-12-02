(() => {
 const trigger=document.querySelector('.island-character-button');
 if(!trigger)return;
 trigger.setAttribute('aria-label','和AI分身聊聊');
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls','ai-persona-dialog');
 const hint=document.createElement('span');hint.className='ai-chat-hint';hint.textContent='和AI分身聊聊';hint.setAttribute('aria-hidden','true');trigger.append(hint);
 const dialog=document.createElement('dialog');dialog.id='ai-persona-dialog';dialog.className='ai-persona-dialog';dialog.setAttribute('aria-labelledby','ai-persona-title');
 const header=document.createElement('header');const title=document.createElement('h2');title.id='ai-persona-title';title.textContent='和AI分身聊聊';
 const close=document.createElement('button');close.type='button';close.className='ai-persona-close';close.setAttribute('aria-label','关闭聊天，返回小岛');close.textContent='×';
 const frame=document.createElement('iframe');frame.title='与 Lydia 的 AI 分身聊天';frame.className='ai-persona-frame';
 header.append(title,close);dialog.append(header,frame);document.body.append(dialog);
 trigger.addEventListener('click',()=>{if(!frame.getAttribute('src'))frame.src='chat.html';dialog.showModal();close.focus();document.body.classList.add('ai-chat-open')});
 close.onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{document.body.classList.remove('ai-chat-open');trigger.focus({preventScroll:true})});
})();
