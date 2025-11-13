function revealOnScroll() {
    document.querySelectorAll('.reveal').forEach(function(el) {
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

document.addEventListener('DOMContentLoaded', function(){
    const botoes = document.querySelectorAll('.botao-nivel');
    const conteudos = document.querySelectorAll('.conteudo');
    const backButton = document.getElementById('backButton');
    const aboutUsBtn = document.querySelector('.aboutUs');
    const sobreNos = document.querySelector('.sobreNos');
    const corpoBotoes = document.querySelector('.corpo-botoes');
    const corpoConceitos = document.querySelector('.corpo_conceitos');

    botoes.forEach(botao =>{
        botao.addEventListener('click', function(){
            conteudos.forEach(c => c.classList.remove('visivel'));
            botoes.forEach(b => b.classList.remove('ativo'));

            this.classList.add('ativo');
            const targetId = this.dataset.target;
            const conteudoAlvo = document.getElementById(targetId);
            if (conteudoAlvo){
                conteudoAlvo.classList.add('visivel');
                backButton.style.display = 'inline-block';
            }
            if (corpoConceitos) corpoConceitos.style.display = 'none';
        })
    });

    backButton.addEventListener('click', function(){
        conteudos.forEach(c => c.classList.remove('visivel'));
        botoes.forEach(b => b.classList.remove('ativo'));
        corpoBotoes.style.display = 'block';
        sobreNos.classList.remove('visivel');
        backButton.style.display = 'none';
        if (corpoConceitos) corpoConceitos.style.display = 'block';
    });

    

    if (aboutUsBtn && sobreNos && corpoBotoes) {
        aboutUsBtn.addEventListener('click', function() {
            if (corpoConceitos) corpoConceitos.style.display = 'none';
            
            corpoBotoes.style.display = 'none';
            document.querySelectorAll('.conteudo').forEach(c => c.classList.remove('visivel'));
            sobreNos.classList.add('visivel');
            backButton.style.display = 'inline-block';
        });
    }
});


// INÍCIO - Lógica do Seletor de Cores


const img = document.getElementById('imagem');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const corDiv = document.getElementById('cor');
const text = document.getElementById('ds_cor_text'); 


const conceptTitles = document.querySelectorAll('.titulo-conceito');

const colorDescriptions = {
    'Roxo': 'Associado à criatividade, realeza e mistério.',
    'Azul': 'Transmite confiança, calma e segurança. Usado por bancos e empresas de tecnologia.',
    'Verde': 'Relacionado à natureza, saúde e tranquilidade. Usado para produtos orgânicos ou finanças.',
    'Laranja': 'Cor vibrante que sugere energia, entusiasmo e diversão. Ótimo para "call-to-actions" (chamadas para ação).',
    'Amarelo': 'Representa otimismo, alegria e clareza. Chama a atenção.',
    'Vermelho': 'Significa paixão, urgência e energia. Usado em promoções e alertas.'
};

img.onload = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};

if (img.complete) {
  img.onload();
}


function getLuminance(r, g, b) {
  return (0.299 * r + 0.587 * g + 0.114 * b);
}


canvas.addEventListener('mouseout', () => {
 
  conceptTitles.forEach(title => {
    
    title.style.color = ''; 
  });
});


canvas.addEventListener('mousemove', (e) => {  
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((e.clientX - rect.left) * (canvas.width / rect.width));
  const y = Math.floor((e.clientY - rect.top) * (canvas.height / rect.height));

  const pixel = ctx.getImageData(x, y, 1, 1).data;
  const [r, g, b, a] = pixel;

  const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;

  let mensagem = ''; 


  if (r >= 70 && r <= 190 && g >= 0 && g <= 80 && b >= 80 && b <= 180) {
    mensagem = 'Roxo';
  } else if (r >= 0 && r <= 80 && g >= 80 && g <= 180 && b >= 150 && b <= 255) {
    mensagem = 'Azul';
  } else if (r >= 0 && r <= 190 && g >= 120 && g <= 255 && b >= 0 && b <= 160) {
    mensagem = 'Verde';
  } else if (r >= 200 && r <= 255 && g >= 75 && g <= 200 && b >= 0 && b <= 100) {
    mensagem = 'Laranja';
  } else if (r >= 190 && r <= 255 && g >= 150 && g <= 255 && b >= 0 && b <= 120) {
    mensagem = 'Amarelo';
  } else if (r >= 160 && r <= 225 && g >= 0 && g <= 80 && b >= 0 && b <= 100) {
    mensagem = 'Vermelho';
  }


  const luminance = getLuminance(r, g, b);

  if (hex === "#000000") {
    corDiv.textContent = 'Cor:';
    corDiv.style.color = 'var(--cor-texto)'; 
    text.textContent = ''; 


    conceptTitles.forEach(title => {
      title.style.color = '';
    });

  } else if (mensagem && colorDescriptions[mensagem]) {
    corDiv.textContent = `Cor: ${hex}`;
    corDiv.style.color = hex;
    text.textContent = `${mensagem}: ${colorDescriptions[mensagem]}`; 
    
    
    if (luminance > 100) {
      conceptTitles.forEach(title => {
        title.style.color = hex;
      });
    } else {

      conceptTitles.forEach(title => {
        title.style.color = '';
      });
    }

  } else {
    corDiv.textContent = `Cor: ${hex}`;
    corDiv.style.color = hex;
    text.textContent = ''; 


    if (luminance > 100) {
      conceptTitles.forEach(title => {
        title.style.color = hex;
      });
    } else {
      conceptTitles.forEach(title => {
        title.style.color = '';
      });
    }
  }
});