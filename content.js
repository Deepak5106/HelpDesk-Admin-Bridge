function injectButton() {
  
  const parentContainers = document.querySelectorAll('.zd_v2-ticketcontactinfo-email');

  parentContainers.forEach(parentContainer => {
    if (parentContainer.querySelector('.myhq-custom-admin-btn')) return;

    const emailElement = parentContainer.querySelector('a.zd_v2-dcemailwrapper-email');
    if (!emailElement) return;

    const btn = document.createElement('button');
    btn.className = 'myhq-custom-admin-btn';
    btn.innerText = 'Open myHQ Admin';
    
    btn.style.marginLeft = '12px';
    btn.style.padding = '4px 8px';
    btn.style.cursor = 'pointer';
    btn.style.backgroundColor = '#007bff';
    btn.style.color = '#ffffff';
    btn.style.border = 'none';
    btn.style.borderRadius = '4px';
    btn.style.fontSize = '12px';
    btn.style.fontWeight = 'bold';

    btn.addEventListener('click', (e) => {
      e.preventDefault(); 
      
      const liveEmailElement = parentContainer.querySelector('a[href^="mailto:"]');
      
      if (liveEmailElement) {
        const currentEmail = liveEmailElement.innerText.trim();
        const targetUrl = `companyurl...${currentEmail}..`;
        window.open(targetUrl, '_blank');
      } else {
        console.error("myHQ Linker: Could not find live email element on click.");
      }
    });

    parentContainer.style.display = 'flex'; 
    parentContainer.style.alignItems = 'center';
    parentContainer.appendChild(btn);
  });

  
  const commentEmailSelectors = [
    '[data-id="CommentContentWrapper"] .myhq-extracted-email',
    '[data-id="CommentContentWrapper"] a[href^="mailto:"]'
  ].join(', ');

  const commentEmails = document.querySelectorAll(commentEmailSelectors);

  commentEmails.forEach(emailTarget => {
    // Skip if button already exists right next to it
    if (emailTarget.nextElementSibling && emailTarget.nextElementSibling.classList.contains('myhq-custom-admin-btn')) {
      return; 
    }

    const commentBtn = document.createElement('button');
    commentBtn.className = 'myhq-custom-admin-btn';
    commentBtn.innerText = 'myHQ Admin';
    
    commentBtn.style.marginLeft = '18px';
    commentBtn.style.padding = '2px 6px';
    commentBtn.style.cursor = 'pointer';
    commentBtn.style.backgroundColor = '#007bff';
    commentBtn.style.color = '#ffffff';
    commentBtn.style.border = 'none';
    commentBtn.style.borderRadius = '4px';
    commentBtn.style.fontSize = '11px';
    commentBtn.style.fontWeight = 'bold';
    commentBtn.style.verticalAlign = 'middle';

    commentBtn.addEventListener('click', function(e) {
      e.preventDefault(); 
      e.stopPropagation(); 
      
      const liveTarget = this.previousElementSibling;
      
      if (liveTarget) {
        
        let liveEmail = liveTarget.innerText.trim();
        
        
        if (liveTarget.tagName === 'A' && !liveEmail.includes('@')) {
           liveEmail = liveTarget.href.replace('mailto:', '').split('?')[0];
        }
        
        const targetUrl = `companyurl...${liveEmail}..`;
        
        window.open(targetUrl, '_blank');
      }
    });

    emailTarget.insertAdjacentElement('afterend', commentBtn);
  });
}

setTimeout(injectButton, 1500);

const observer = new MutationObserver(() => {
  injectButton();
});

observer.observe(document.body, { childList: true, subtree: true });




