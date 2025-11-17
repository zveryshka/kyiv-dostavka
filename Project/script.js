document.addEventListener('DOMContentLoaded', () => {

    const modalOverlay = document.getElementById('modal-form-overlay');
    const closeButton = document.querySelector('#modal-form-overlay .close-button');
    const modalImage = document.querySelector('#modal-form-overlay .modal-image');
    const modalTitle = document.querySelector('#modal-form-overlay .modal-title');
    const body = document.body;


    const openModalTriggers = document.querySelectorAll('.open-modal-trigger');


    const TRANSITION_DURATION = 300; 

    const updateModalContent = (imageSrc, titleText) => {
        if (modalImage) {
            modalImage.src = imageSrc;
        }
        if (modalTitle) {
            modalTitle.textContent = titleText;
        }
    };

    const openModal = () => {
        if (modalOverlay) {
            modalOverlay.classList.add('modal-visible'); 
            body.classList.add('no-scroll');
        }
    };

 
    const closeModal = () => {
        if (modalOverlay) {
            modalOverlay.classList.remove('modal-visible');
            
            setTimeout(() => {
                body.classList.remove('no-scroll');
            }, TRANSITION_DURATION); 
        }
    };

    openModalTriggers.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            

            const imageSrc = button.dataset.modalImage; 
            const titleText = button.dataset.modalTitle; 

            updateModalContent(imageSrc, titleText);
            

            openModal();
        });
    });

 
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }


    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }


    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('modal-visible')) {
            closeModal();
        }
    });


    const contactForm = document.getElementById('contact-modal-form'); 

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        const submitButton = this.querySelector('button[type="submit"]');
        submitButton.textContent = 'Отправка...';
        submitButton.disabled = true;

        fetch('send.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message); });
            }
            return response.json();
        })
        .then(data => {
            if (data.status === 'success') {
                alert('🎉 Дякуємо! Ваша заявка успішно відправлена.');
                this.reset(); 
                closeModal();
            } else {
                 alert(`❌ Ошибка отправки: ${data.message || 'Неизвестная ошибка.'}`);
            }
        })
        .catch(error => {
            alert(`⚠️ Произошла ошибка: ${error.message}`);
            console.error('Error:', error);
        })
        .finally(() => {
           
            submitButton.textContent = 'Оставить заявку';
            submitButton.disabled = false;
        });
    });
}


const bottomForm = document.querySelector('.form-overlay'); 

if (bottomForm) {
    bottomForm.action = "send.php";
    
    bottomForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        const submitButton = this.querySelector('button[type="submit"]');
        submitButton.textContent = 'Отправка...';
        submitButton.disabled = true;

        fetch('send.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                alert('🎉 Дякуємо! Ваша заявка успішно відправлена.');
                this.reset(); 
            } else {
                 alert(`❌ Ошибка отправки: ${data.message || 'Неизвестная ошибка.'}`);
            }
        })
        .catch(error => {
            alert(`⚠️ Произошла ошибка: ${error.message}`);
        })
        .finally(() => {
            submitButton.textContent = 'Залишити заявку';
            submitButton.disabled = false;
        });
    });
}
});