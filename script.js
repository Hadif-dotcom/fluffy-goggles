let btn = document.getElementById('generate')
let img = document.getElementById('img')

async function getImage(){
  let res = await fetch(`https://api.thecatapi.com/v1/images/search?limit=1`)

  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  let data = await res.json()
  img.src = data[0].url

}
btn.addEventListener('click',getImage)