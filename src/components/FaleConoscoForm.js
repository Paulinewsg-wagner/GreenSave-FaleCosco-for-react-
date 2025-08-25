import React, { useState, useEffect } from 'react';
import formImage from '../images/form-contato.jpg.jpeg';

function FaleConoscoForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [selectedType, setSelectedType] = useState('');
  
  const [nameTouched, setNameTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [messageTouched, setMessageTouched] = useState(false);
  const [typeTouched, setTypeTouched] = useState(false);

  const [selectedButton, setSelectedButton] = useState(null);

 
  const validateName = () => {
    return fullName.trim().split(/\s+/).length >= 2;
  };

  
  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  
  const validateDescription = () => {
    const descValue = message.trim();
    if (descValue === '') return false;
    if (descValue.length < 30 || descValue.length > 500) return false;
    return true;
  };

  
  const validateTipo = () => {
    return selectedType !== '';
  };

 
  const handleTypeSelect = (type, buttonElement) => {
    setSelectedType(type);
    setSelectedButton(buttonElement);
    setTypeTouched(true);
    
   
    document.querySelectorAll('.btn-type').forEach(btn => {
      btn.classList.remove('active', 'btn-purple');
      btn.classList.add('btn-outline-purple');
    });
    
    if (buttonElement) {
      buttonElement.classList.remove('btn-outline-purple');
      buttonElement.classList.add('active', 'btn-purple');
    }
  };

  
  const handleReset = () => {
    setFullName('');
    setEmail('');
    setMessage('');
    setSelectedType('');
    setNameTouched(false);
    setEmailTouched(false);
    setMessageTouched(false);
    setTypeTouched(false);
    setSelectedButton(null);
    
    
    document.querySelectorAll('.btn-type').forEach(btn => {
      btn.classList.remove('active', 'btn-purple');
      btn.classList.add('btn-outline-purple');
    });
  };

  // Função para lidar com o envio do formulário
  const handleSubmit = (event) => {
    event.preventDefault();
    
    
    setNameTouched(true);
    setEmailTouched(true);
    setMessageTouched(true);
    setTypeTouched(true);
    
    
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateDescription();
    const isTypeValid = validateTipo();
    
    if (isNameValid && isEmailValid && isMessageValid && isTypeValid) {
     
      console.log({
        fullName,
        email,
        message,
        tipoComentario: selectedType
      });
      
     
      alert('A GreenSave agradece seu contato! Acompanhe seu email para acompanhar sua solicitação.');
      
      // Limpa o formulário
      handleReset();
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12">
        <div className="card-body p-3 p-md-5">
          <form 
            id="contactForm" 
            noValidate 
            onSubmit={handleSubmit}
          >
            <div className="row">
              {/* Conteúdo à ESQUERDA */}
              <div className="col-md-6 order-2 order-md-1">
                <h2 className="mb-4 poppins-text">Fale conosco</h2>
                
                {/* Campo Nome completo */}
                <div className="mb-4">
                  <label className="form-label" htmlFor="fullName">Nome completo</label>
                  <input 
                    type="text" 
                    id="fullName" 
                    className={`form-control form-control-sm ${nameTouched && !validateName() ? 'is-invalid' : ''}`}
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() => setNameTouched(true)}
                    placeholder="Digite seu nome completo..."
                  />
                  {nameTouched && !validateName() && (
                    <div className="invalid-feedback">
                      Por favor, insira nome e sobrenome.
                    </div>
                  )}
                </div>

                {/* Campo Email */}
                <div className="mb-4">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className={`form-control form-control-sm ${emailTouched && !validateEmail() ? 'is-invalid' : ''}`}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="Digite seu e-mail..."
                  />
                  {emailTouched && !validateEmail() && (
                    <div className="invalid-feedback">
                      Por favor, insira um e-mail válido.
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <h8 className="mb-2 title">Tipo de comentário</h8>
                  {typeTouched && !validateTipo() && (
                    <div className="text-danger small mt-1">Por favor, selecione um tipo</div>
                  )}
                </div>

                {/* Botões de tipo de comentário */}
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  <button 
                    type="button" 
                    className="btn btn-outline-purple btn-sm px-3 btn-type"
                    onClick={(e) => handleTypeSelect('tecnico', e.currentTarget)}
                  >
                    Técnico
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-purple btn-sm px-3 btn-type"
                    onClick={(e) => handleTypeSelect('reclamacao', e.currentTarget)}
                  >
                    Reclamação
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-purple btn-sm px-3 btn-type"
                    onClick={(e) => handleTypeSelect('informacao', e.currentTarget)}
                  >
                    Informação
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-purple btn-sm px-3 btn-type"
                    onClick={(e) => handleTypeSelect('outro', e.currentTarget)}
                  >
                    Outro
                  </button>
                </div>
                
                <input type="hidden" id="tipoSelecionado" name="tipoComentario" value={selectedType} />

                {/* Textarea */}
                <div className="mb-4 mt-4">
                  <label className="form-label" htmlFor="message">Descrição</label>
                  <textarea 
                    id="message" 
                    className={`form-control form-control-sm ${messageTouched && !validateDescription() ? 'is-invalid' : ''}`}
                    rows="4"
                    required
                    minLength="30"
                    maxLength="500"
                    style={{ resize: 'vertical' }}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onBlur={() => setMessageTouched(true)}
                    placeholder="Descreva aqui sua dúvida, solicitação ou feedback..."
                  ></textarea>
                  <small className="form-text text-muted">Mínimo 30 e máximo 500 caracteres</small>
                  {messageTouched && !validateDescription() && (
                    <div className="invalid-feedback">
                      A descrição deve ter entre 30 e 500 caracteres.
                    </div>
                  )}
                </div>

                {/* Botões principais */}
                <div className="d-flex flex-wrap gap-2 mt-4">
                  <button type="submit" className="btn bg-button btn-sm flex-grow-1">Enviar</button>
                  <button type="button" className="btn bg-button2 btn-sm flex-grow-1" onClick={handleReset}>Cancelar</button>
                </div>
              </div>

              {/* Foto à DIREITA - COM IMAGEM IMPORTADA */}
              <div className="col-md-6 order-1 order-md-2 mb-4 mb-md-0">
                <div className="text-center h-100">
                  <img 
                    src={formImage} 
                    className="img-fluid rounded"
                    style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
                    alt="Imagem de contato"
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FaleConoscoForm;