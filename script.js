const cleanBtn = document.getElementById('clean-btn');
const doneBtn = document.getElementById('done-btn');
const message = document.getElementById('message');
const loader = document.getElementById('loader');

cleanBtn.addEventListener('click', () => {
  // Step 1: Hide button, start loading
  cleanBtn.classList.add('hidden');
  message.textContent = 'Cleaning...';
  message.classList.remove('done');
  loader.classList.remove('hidden');

  // Step 2: Simulate cleaning process
  setTimeout(() => {
    loader.classList.add('hidden');
    message.textContent = 'Cleaning Complete!';
    message.classList.add('done');
    doneBtn.classList.remove('hidden');
  }, 3000);
});

// Reset everything when Done is pressed
doneBtn.addEventListener('click', () => {
  doneBtn.classList.add('hidden');
  cleanBtn.classList.remove('hidden');
  message.textContent = 'Ready to Clean';
  message.classList.remove('done');
});
