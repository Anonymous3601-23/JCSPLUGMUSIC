const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
const generateBtn = document.getElementById('generateLinkBtn');
const modal = document.getElementById('linkModal');
const closeModal = document.querySelector('.close');
const generatedLink = document.getElementById('generatedLink');
const copyLinkBtn = document.getElementById('copyLinkBtn');

let filesToUpload = [];

// Display selected files with editable names
fileInput.addEventListener('change', (e) => {
  filesToUpload = Array.from(e.target.files);
  fileList.innerHTML = '';
  filesToUpload.forEach((file, index) => {
    const div = document.createElement('div');
    div.className = 'file-item';
    div.innerHTML = `<input type="text" value="${file.name}" data-index="${index}" />
                     <span>${(file.size/1024/1024).toFixed(2)} MB</span>`;
    fileList.appendChild(div);
  });
});

// Generate unique link after upload
generateBtn.addEventListener('click', async () => {
  if (filesToUpload.length === 0) {
    alert('Please select files first!');
    return;
  }
  const collectionId = 'col-' + Date.now();
  for (let i=0; i<filesToUpload.length; i++) {
    const input = document.querySelector(`input[data-index='${i}']`);
    const customName = input.value;
    const { data, error } = await supabase.storage
      .from('uploads')
      .upload(`collections/${collectionId}/${customName}`, filesToUpload[i]);
    if (error) {
      console.error('Upload error:', error);
    }
  }
  const link = window.location.origin + '/share.html?id=' + collectionId;
  generatedLink.value = link;
  modal.style.display = 'block';
});

// Modal controls
closeModal.onclick = () => modal.style.display = 'none';
copyLinkBtn.onclick = () => {
  generatedLink.select();
  document.execCommand('copy');
  alert('Link copied to clipboard!');
};

// Snowflakes
function createSnowflake() {
  const snowflake = document.createElement('div');
  snowflake.className = 'snowflake';
  snowflake.textContent = '❄';
  snowflake.style.left = Math.random() * window.innerWidth + 'px';
  snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
  snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
  document.body.appendChild(snowflake);
  setTimeout(() => snowflake.remove(), 5000);
}
setInterval(createSnowflake, 200);
