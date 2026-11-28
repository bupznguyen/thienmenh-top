'use strict';
const search=document.querySelector('#tipSearch');
if(search){
  const select=document.querySelector('#tipCategory'), cards=[...document.querySelectorAll('[data-tip]')];
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
  function filter(){
    const words=normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let count=0;
    for(const card of cards){
      const haystack=normalize(card.textContent);
      card.hidden=!!((select.value&&card.dataset.category!==select.value)||!words.every(word=>haystack.includes(word)));
      if(!card.hidden)count++;
    }
    document.querySelector('#tipCount').textContent=count+' bài viết';
    const empty=document.querySelector('#tipEmpty');
    empty.hidden=count!==0;
    empty.textContent=qEmpty(words,select.value);
    for(const topic of document.querySelectorAll('[data-topic]'))topic.setAttribute('aria-pressed',String(topic.dataset.topic===select.value));
  }
  function qEmpty(words,category){return !words.length&&category?'Chưa có bài trong mục “'+category+'”. Chọn mục khác để đọc tiếp.':'Không thấy bài phù hợp. Thử từ khóa khác hoặc chọn “Tất cả”.';}
  const topics=document.querySelector('.topics');
  if(topics){topics.hidden=false;topics.addEventListener('click',e=>{const topic=e.target.closest('[data-topic]');if(!topic)return;select.value=select.value===topic.dataset.topic?'':topic.dataset.topic;search.value='';filter();});}
  search.addEventListener('input',filter);select.addEventListener('change',filter);
  document.querySelector('.filters').hidden=false;filter();
}
const actions=document.querySelector('.actions');
if(actions){
  actions.hidden=false;
  for(const button of actions.querySelectorAll('[data-copy]'))button.addEventListener('click',async()=>{
    const isPrompt=button.dataset.copy==='prompt';
    const status=document.querySelector('#tipStatus');
    try{
      await navigator.clipboard.writeText(isPrompt?document.querySelector('#tipPrompt').textContent:location.origin+location.pathname);
      status.textContent=isPrompt?'Đã sao chép prompt.':'Đã sao chép link bài.';
    }catch{
      status.textContent=isPrompt?'Không sao chép tự động được. Anh/chị có thể chọn đoạn prompt để sao chép.':'Không sao chép tự động được. Hãy sao chép địa chỉ trên thanh trình duyệt.';
    }
  });
}
