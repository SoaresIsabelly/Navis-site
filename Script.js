// script.js (LÓGICA DE LOGIN E VALIDAÇÃO)

document.addEventListener('DOMContentLoaded', () => {
    
    
    const VALID_EMAIL = "teste@navis.com";
    const VALID_PASSWORD = "senha123";
    const REDIRECT_PAGE = "mapa.html"; // Redireciona para o arquivo do mapa
    
    
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const errorMessage = document.getElementById('error-message');
    const toggleBtn = document.querySelector('.password-toggle');
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');


    
    if (form) { // Verificação de segurança para garantir que o formulário existe
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const email = emailInput.value;
            const senha = senhaInput.value;

            errorMessage.style.display = 'none';

            if (email === VALID_EMAIL && senha === VALID_PASSWORD) {
                
                console.log("Login bem-sucedido. Redirecionando...");
                
                // Redireciona o usuário para a página do mapa
                setTimeout(() => {
                    window.location.href = REDIRECT_PAGE; 
                }, 500); 

            } else {
                // Login FALHOU
                errorMessage.textContent = "Email ou senha incorretos. Tente novamente.";
                errorMessage.style.display = 'block';
                console.error("Tentativa de login falhou.");
            }
        });
    }


    
    if (toggleBtn) {
         toggleBtn.addEventListener('click', () => {
            if (senhaInput.type === 'password') {
                senhaInput.type = 'text';
                toggleBtn.textContent = '🙈';
            } else {
                senhaInput.type = 'password';
                toggleBtn.textContent = '👁️';
            }
        });
    }
   
    // Lógica das abas
    if (loginTab && registerTab) {
        registerTab.addEventListener('click', () => {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            alert("A função de Registro ainda não está implementada.");
        });
        loginTab.addEventListener('click', () => {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
        });
    }
});