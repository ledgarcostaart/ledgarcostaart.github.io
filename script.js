
fetch('https://api.jsonsilo.com/public/bd6e5254-549e-497f-b3b1-8c27bf1f45c2')
.then(response => response.json())
.then(data => {
document.getElementById('jsonsilo-content').innerHTML = data.content || '<p>Unable to load content.</p>';
})
.catch(error => {
document.getElementById('jsonsilo-content').innerHTML = '<p>Error loading content.</p>';
console.error(error);
});


