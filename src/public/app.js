document.addEventListener('DOMContentLoaded', () => {
  const formatBtn = document.getElementById('formatBtn');
  const rawJsonInput = document.getElementById('rawJsonInput');
  const mockDataCheckbox = document.getElementById('mockDataCheckbox');
  const treeContainer = document.getElementById('treeContainer');
  const copyBtn = document.getElementById('copyBtn');
  const statusBadge = document.getElementById('statusBadge');
  const btnText = document.querySelector('.btn-text');
  const loader = document.querySelector('.loader');
  const toast = document.getElementById('toast');

  let currentParsedJson = null;

  formatBtn.addEventListener('click', async () => {
    const rawJson = rawJsonInput.value.trim();
    const mockData = mockDataCheckbox.checked;

    if (!rawJson) return;

    setLoading(true);
    treeContainer.innerHTML = '';
    statusBadge.classList.add('hidden');
    copyBtn.disabled = true;
    currentParsedJson = null;

    try {
      const response = await fetch('/api/format-json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawJson, mockData })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process JSON');
      }

      currentParsedJson = data.result;
      
      // Update badge
      statusBadge.classList.remove('hidden');
      if (data.mocked) {
        statusBadge.textContent = 'MOCKED';
        statusBadge.className = 'badge healed';
      } else if (data.healed) {
        statusBadge.textContent = 'HEALED';
        statusBadge.className = 'badge healed';
      } else {
        statusBadge.textContent = 'VALID';
        statusBadge.className = 'badge';
      }

      // Render tree
      treeContainer.appendChild(createTree(currentParsedJson));
      copyBtn.disabled = false;

    } catch (err) {
      treeContainer.innerHTML = `<div style="color: var(--type-null);">${escapeHtml(err.message)}</div>`;
    } finally {
      setLoading(false);
    }
  });

  copyBtn.addEventListener('click', () => {
    if (currentParsedJson !== null) {
      navigator.clipboard.writeText(JSON.stringify(currentParsedJson, null, 2));
      showToast();
    }
  });

  // --- XSS Prevention (Strict Escaping) ---
  function escapeHtml(unsafe) {
    if (unsafe === null || unsafe === undefined) return '';
    return String(unsafe)
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
  }

  // --- Tree View Rendering ---
  function createTree(data, isLast = true) {
    const wrapper = document.createElement('div');
    
    if (typeof data === 'string') {
      wrapper.innerHTML = `<span class="json-string">"${escapeHtml(data)}"</span>${isLast ? '' : ','}`;
      return wrapper;
    }
    if (typeof data === 'number') {
      wrapper.innerHTML = `<span class="json-number">${escapeHtml(data)}</span>${isLast ? '' : ','}`;
      return wrapper;
    }
    if (typeof data === 'boolean') {
      wrapper.innerHTML = `<span class="json-boolean">${escapeHtml(data)}</span>${isLast ? '' : ','}`;
      return wrapper;
    }
    if (data === null) {
      wrapper.innerHTML = `<span class="json-null">null</span>${isLast ? '' : ','}`;
      return wrapper;
    }
    
    if (Array.isArray(data)) {
      if (data.length === 0) {
        wrapper.innerHTML = `[]${isLast ? '' : ','}`;
        return wrapper;
      }
      return buildComplexTree(data, true, isLast);
    }
    
    if (typeof data === 'object') {
      const keys = Object.keys(data);
      if (keys.length === 0) {
        wrapper.innerHTML = `{}${isLast ? '' : ','}`;
        return wrapper;
      }
      return buildComplexTree(data, false, isLast);
    }

    return wrapper;
  }

  function buildComplexTree(data, isArray, isLast) {
    const container = document.createElement('div');
    const toggle = document.createElement('span');
    toggle.className = 'json-toggle';
    toggle.textContent = '▼';
    
    const openBrace = document.createElement('span');
    openBrace.textContent = isArray ? '[' : '{';
    
    const closeBrace = document.createElement('div');
    closeBrace.textContent = (isArray ? ']' : '}') + (isLast ? '' : ',');

    const content = document.createElement('div');
    content.className = isArray ? 'json-array' : 'json-dict';

    const keys = isArray ? data : Object.keys(data);
    
    keys.forEach((key, index) => {
      const isLastItem = index === keys.length - 1;
      const itemWrapper = document.createElement('div');
      
      if (!isArray) {
        const keySpan = document.createElement('span');
        keySpan.className = 'json-key';
        keySpan.innerHTML = `"${escapeHtml(key)}": `;
        itemWrapper.appendChild(keySpan);
      }
      
      const val = isArray ? key : data[key];
      const valTree = createTree(val, isLastItem);
      valTree.style.display = 'inline-block';
      valTree.style.verticalAlign = 'top';
      itemWrapper.appendChild(valTree);
      
      content.appendChild(itemWrapper);
    });

    toggle.addEventListener('click', () => {
      if (content.style.display === 'none') {
        content.style.display = 'block';
        toggle.classList.remove('collapsed');
      } else {
        content.style.display = 'none';
        toggle.classList.add('collapsed');
      }
    });

    container.appendChild(toggle);
    container.appendChild(openBrace);
    container.appendChild(content);
    container.appendChild(closeBrace);
    return container;
  }

  function setLoading(isLoading) {
    if (isLoading) {
      formatBtn.disabled = true;
      btnText.classList.add('hidden');
      loader.classList.remove('hidden');
    } else {
      formatBtn.disabled = false;
      btnText.classList.remove('hidden');
      loader.classList.add('hidden');
    }
  }

  let toastTimeout;
  function showToast() {
    clearTimeout(toastTimeout);
    toast.classList.remove('hidden');
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2000);
  }
});
