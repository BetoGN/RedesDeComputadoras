// ============================================
// SPA Functionality for Redes de Computadoras
// ============================================

// Quiz answers key - Unit 1
const quizAnswers = {
    q1: 'b',
    q2: 'b',
    q3: 'b',
    q4: 'b',
    q5: 'b',
    q6: 'b',
    q7: 'b',
    q8: 'b'
};

// Quiz answers key - Unit 2
const quizAnswers2 = {
    q2_1: 'b',
    q2_2: 'b',
    q2_3: 'b',
    q2_4: 'b',
    q2_5: 'b',
    q2_6: 'c',
    q2_7: 'b',
    q2_8: 'c'
};

// Quiz answers key - Unit 3
const quizAnswers3 = {
    q3_1: 'c',
    q3_2: 'b',
    q3_3: 'c',
    q3_4: 'b',
    q3_5: 'b',
    q3_6: 'c',
    q3_7: 'b',
    q3_8: 'b'
};

// Quiz answers key - Unit 4
const quizAnswers4 = {
    q4_1: 'c',  // 2^32 addresses, /24
    q4_2: 'b',  // IHL indicates length in 32-bit words
    q4_3: 'b',  // Fixed 40 byte header, next header processed at destination
    q4_4: 'b',  // Distance Vector vs Link State comparison
    q4_5: 'b',  // ARP maps IP to MAC, broadcast FF:FF:FF:FF:FF:FF
    q4_6: 'c',  // Type 11 Time Exceeded for traceroute
    q4_7: 'b',  // PIM-SM pull model vs DVMRP flood/prune
    q4_8: 'b'   // IGMP Snooping limits flooding
};

// Quiz answers key - Unit 5
const quizAnswers5 = {
    q5_1: 'b',  // Sequence and Acknowledgment numbers
    q5_2: 'c',  // 20 octets, varies with options
    q5_3: 'c',  // 4-tuple uniquely identifies connection
    q5_4: 'b',  // SYN, SYN-ACK, ACK handshake
    q5_5: 'a',  // Window field implements flow control
    q5_6: 'b',  // UDP overhead smaller (8 vs 20+ bytes)
    q5_7: 'b',  // Sliding window allows multiple segments in flight
    q5_8: 'b'   // UDP for real-time with acceptable loss
};

// Initialize the SPA
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTabSystem();
    initializeQuiz();
    initializeQuiz2();
    initializeQuiz3();
    initializeQuiz4();
    initializeQuiz5();
});

// ============================================
// NAVIGATION SYSTEM
// ============================================

function initializeNavigation() {
    const unitItems = document.querySelectorAll('.unit-item');
    
    unitItems.forEach(item => {
        item.addEventListener('click', function() {
            const unitId = this.getAttribute('data-unit');
            switchUnit(unitId);
        });
    });
}

function switchUnit(unitId) {
    // Hide all units
    const allUnits = document.querySelectorAll('.unit-content');
    allUnits.forEach(unit => unit.classList.remove('active'));
    
    // Remove active class from all unit items
    const allItems = document.querySelectorAll('.unit-item');
    allItems.forEach(item => item.classList.remove('active'));
    
    // Show selected unit
    const selectedUnit = document.getElementById(unitId);
    if (selectedUnit) {
        selectedUnit.classList.add('active');
    }
    
    // Mark corresponding nav item as active
    const activeItem = document.querySelector(`[data-unit="${unitId}"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
    
    // Reset to theory tab when switching units
    resetUnitTabs(unitId);
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// TAB SYSTEM
// ============================================

function initializeTabSystem() {
    // Support both .tab-btn (Units 1-3) and .tab-button (Units 4-5)
    const tabButtons = document.querySelectorAll('.tab-btn, .tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            const tabContainer = this.closest('.unit-content');
            switchTab(tabId, tabContainer);
        });
    });
}

function switchTab(tabId, container) {
    // Hide all tab contents in this unit
    const tabContents = container.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all buttons (.tab-btn and .tab-button)
    const tabButtons = container.querySelectorAll('.tab-btn, .tab-button');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = container.querySelector(`#${tabId}`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Mark button as active
    const activeButton = container.querySelector(`[data-tab="${tabId}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function resetUnitTabs(unitId) {
    const unit = document.getElementById(unitId);
    if (unit) {
        const tabs = unit.querySelectorAll('.tab-content');
        tabs.forEach(tab => tab.classList.remove('active'));
        
        const buttons = unit.querySelectorAll('.tab-btn, .tab-button');
        buttons.forEach(btn => btn.classList.remove('active'));
        
        // Activate first tab and button
        const firstTab = unit.querySelector('.tab-content');
        const firstButton = unit.querySelector('.tab-btn');
        
        if (firstTab) firstTab.classList.add('active');
        if (firstButton) firstButton.classList.add('active');
    }
}

// ============================================
// QUIZ SYSTEM
// ============================================

function initializeQuiz() {
    const quizForm = document.getElementById('quizForm');
    
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            evaluateQuiz();
        });
    }
}

function evaluateQuiz() {
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizAnswers).length;
    const results = [];
    
    // Check each answer
    for (let question in quizAnswers) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const isCorrect = selected && selected.value === quizAnswers[question];
        
        if (isCorrect) {
            correctAnswers++;
        }
        
        results.push({
            question: question,
            correct: quizAnswers[question],
            selected: selected ? selected.value : null,
            isCorrect: isCorrect
        });
    }
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Display results
    displayQuizResults(percentage, correctAnswers, totalQuestions, results);
}

function displayQuizResults(percentage, correctCount, totalCount, results) {
    // Hide form
    const form = document.getElementById('quizForm');
    const resultsDiv = document.getElementById('quizResults');
    
    form.style.display = 'none';
    
    // Update score
    document.getElementById('scoreValue').textContent = percentage;
    
    // Update message based on score
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = '¡Excelente! Dominas perfectamente este tema.';
        messageClass = 'excellent';
    } else if (percentage >= 80) {
        message = '¡Muy bien! Tienes un buen entendimiento del tema.';
        messageClass = 'good';
    } else if (percentage >= 60) {
        message = 'Bien, pero necesitas estudiar más algunos conceptos.';
        messageClass = 'fair';
    } else {
        message = 'Necesitas revisar el material y intentar de nuevo.';
        messageClass = 'poor';
    }
    
    document.getElementById('scoreMessage').textContent = `${message} (${correctCount}/${totalCount} correctas)`;
    document.getElementById('scoreMessage').className = messageClass;
    
    // Display detailed results
    displayDetailedResults(results);
    
    // Show results
    resultsDiv.style.display = 'block';
    
    // Track quiz completion
    trackQuizCompletion(1);
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayDetailedResults(results) {
    const detailDiv = document.getElementById('resultsDetail');
    let html = '<h5 style="margin-bottom: 1rem; text-align: left;">Detalles de tus respuestas:</h5>';
    
    results.forEach((result, index) => {
        const questionNum = index + 1;
        const isCorrect = result.isCorrect;
        const className = isCorrect ? 'correct' : 'incorrect';
        const icon = isCorrect ? '[OK]' : '[X]';
        
        const questionText = getQuestionText(result.question);
        const correctLabel = getOptionLabel(result.question, result.correct);
        const selectedLabel = result.selected ? getOptionLabel(result.question, result.selected) : 'No respondida';
        
        html += `
            <div class="result-item">
                <div class="result-question">${questionNum}. ${questionText}</div>
                <div class="result-answer ${className}">
                    <span>${icon}</span>
                    <div>
                        <strong>Tu respuesta:</strong> ${selectedLabel}
                        ${!isCorrect ? `<br><strong>Respuesta correcta:</strong> ${correctLabel}` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    detailDiv.innerHTML = html;
}

function getQuestionText(questionId) {
    const questions = {
        q1: '¿Cuál es la característica definitoria de las redes de computadoras modernas?',
        q2: '¿Cuáles son los tres elementos principales de un protocolo?',
        q3: '¿Cuál es el rango de distancia de una Red de Área Local (LAN)?',
        q4: '¿Cuál es la principal ventaja de la conmutación de paquetes sobre la conmutación de circuitos?',
        q5: '¿Qué es la "cintura estrecha" (narrow waist) en la arquitectura TCP/IP?',
        q6: '¿Cuáles son los dos planos en que SDN separa las funciones de red?',
        q7: '¿Cuál de los siguientes es una ventaja de la topología de malla?',
        q8: '¿Qué es el encapsulamiento en protocolos de red?'
    };
    return questions[questionId] || '';
}

function getOptionLabel(questionId, optionValue) {
    const options = {
        q1: {
            a: 'Están optimizadas para una única aplicación',
            b: 'Son sistemas construidos con hardware de propósito general, capaces de transportar múltiples tipos de datos',
            c: 'Solo conectan mainframes a terminales',
            d: 'Utilizan exclusivamente conmutación de circuitos'
        },
        q2: {
            a: 'Formato, transmisión y recepción',
            b: 'Sintaxis, semántica y temporización',
            c: 'Hardware, software e interfaces',
            d: 'Nodos, enlaces y routers'
        },
        q3: {
            a: 'Menos de 10 metros',
            b: 'Menos de 1 kilómetro',
            c: '10 a 50 kilómetros',
            d: 'Más de 50 kilómetros'
        },
        q4: {
            a: 'Retardo más bajo y constante',
            b: 'Mayor utilización de ancho de banda mediante multiplexación estadística',
            c: 'No requiere protocolos de enrutamiento',
            d: 'Es más simple de implementar'
        },
        q5: {
            a: 'Un tipo especial de protocolo de transporte',
            b: 'El protocolo IP que actúa como conversor único entre múltiples tecnologías de enlace y aplicaciones',
            c: 'La ruta más corta en una red malla',
            d: 'Un tipo de topología de red'
        },
        q6: {
            a: 'Plano físico y plano lógico',
            b: 'Plano de control y plano de datos',
            c: 'Plano centralizado y plano distribuido',
            d: 'Plano de entrada y plano de salida'
        },
        q7: {
            a: 'Bajo costo y simplicidad',
            b: 'Alta redundancia y tolerancia a fallos',
            c: 'Fácil administración y aislamiento de fallos',
            d: 'Ausencia de colisiones de datos'
        },
        q8: {
            a: 'Proteger datos con criptografía',
            b: 'El mecanismo por el cual una capa superior entrega datos a una inferior, añadiendo una cabecera de control',
            c: 'La compresión de datos antes de transmitir',
            d: 'El proceso de dividir un mensaje en paquetes'
        }
    };
    
    return options[questionId] && options[questionId][optionValue] 
        ? options[questionId][optionValue] 
        : 'Opción no encontrada';
}

function resetQuiz() {
    // Reset form
    const form = document.getElementById('quizForm');
    form.reset();
    
    // Show form
    form.style.display = 'flex';
    
    // Hide results
    const resultsDiv = document.getElementById('quizResults');
    resultsDiv.style.display = 'none';
    
    // Smooth scroll back to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// QUIZ SYSTEM - UNIT 2
// ============================================

function initializeQuiz2() {
    const quizForm = document.getElementById('quizForm2');
    
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            evaluateQuiz2();
        });
    }
}

function evaluateQuiz2() {
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizAnswers2).length;
    const results = [];
    
    // Check each answer
    for (let question in quizAnswers2) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const isCorrect = selected && selected.value === quizAnswers2[question];
        
        if (isCorrect) {
            correctAnswers++;
        }
        
        results.push({
            question: question,
            correct: quizAnswers2[question],
            selected: selected ? selected.value : null,
            isCorrect: isCorrect
        });
    }
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Display results
    displayQuizResults2(percentage, correctAnswers, totalQuestions, results);
}

function displayQuizResults2(percentage, correctCount, totalCount, results) {
    // Hide form
    const form = document.getElementById('quizForm2');
    const resultsDiv = document.getElementById('quizResults2');
    
    form.style.display = 'none';
    
    // Update score
    document.getElementById('scoreValue2').textContent = percentage;
    
    // Update message based on score
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = '¡Excelente! Dominas perfectamente este tema.';
        messageClass = 'excellent';
    } else if (percentage >= 80) {
        message = '¡Muy bien! Tienes un buen entendimiento del tema.';
        messageClass = 'good';
    } else if (percentage >= 60) {
        message = 'Bien, pero necesitas estudiar más algunos conceptos.';
        messageClass = 'fair';
    } else {
        message = 'Necesitas revisar el material y intentar de nuevo.';
        messageClass = 'poor';
    }
    
    document.getElementById('scoreMessage2').textContent = `${message} (${correctCount}/${totalCount} correctas)`;
    document.getElementById('scoreMessage2').className = messageClass;
    
    // Display detailed results
    displayDetailedResults2(results);
    
    // Show results
    resultsDiv.style.display = 'block';
    
    // Track quiz completion
    trackQuizCompletion(2);
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayDetailedResults2(results) {
    const detailDiv = document.getElementById('resultsDetail2');
    let html = '<h5 style="margin-bottom: 1rem; text-align: left;">Detalles de tus respuestas:</h5>';
    
    results.forEach((result, index) => {
        const questionNum = index + 1;
        const isCorrect = result.isCorrect;
        const className = isCorrect ? 'correct' : 'incorrect';
        const icon = isCorrect ? '[OK]' : '[X]';
        
        const questionText = getQuestionText2(result.question);
        const correctLabel = getOptionLabel2(result.question, result.correct);
        const selectedLabel = result.selected ? getOptionLabel2(result.question, result.selected) : 'No respondida';
        
        html += `
            <div class="result-item">
                <div class="result-question">${questionNum}. ${questionText}</div>
                <div class="result-answer ${className}">
                    <span>${icon}</span>
                    <div>
                        <strong>Tu respuesta:</strong> ${selectedLabel}
                        ${!isCorrect ? `<br><strong>Respuesta correcta:</strong> ${correctLabel}` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    detailDiv.innerHTML = html;
}

function getQuestionText2(questionId) {
    const questions = {
        q2_1: '¿Cuáles son los tres aspectos fundamentales de un protocolo según Stallings?',
        q2_2: '¿Cuál es la principal ventaja del Rechazo Selectivo (SR) sobre la Ventana Deslizante (GBN)?',
        q2_3: '¿Qué es una Unidad de Datos de Protocolo (PDU)?',
        q2_4: '¿Cuál es la capacidad máxima (en bps) de un canal con B=1 MHz y SNR=3?',
        q2_5: '¿Cuál es la ventaja principal de la Fibra Óptica sobre el par trenzado?',
        q2_6: '¿Qué tipo de dirección se utiliza para identificar un grupo de hosts interesados en recibir el mismo contenido?',
        q2_7: '¿Cuál es la característica principal del código de línea Manchester?',
        q2_8: '¿Para qué rango de distancia es típicamente utilizado el estándar Categoría 6a de par trenzado?'
    };
    return questions[questionId] || '';
}

function getOptionLabel2(questionId, optionValue) {
    const options = {
        q2_1: {
            a: 'Hardware, Software e Interfaces',
            b: 'Sintaxis, Semántica y Temporización',
            c: 'Transmisión, Recepción y Almacenamiento',
            d: 'Encapsulamiento, Desencapsulamiento y Procesamiento'
        },
        q2_2: {
            a: 'Mayor simplicidad de implementación',
            b: 'El receptor solo solicita retransmisión de las tramas dañadas, maximizando eficiencia en canales ruidosos',
            c: 'Menor consumo de energía',
            d: 'Entrega ordenada garantizada de todos los datos'
        },
        q2_3: {
            a: 'Los datos puros enviados por la aplicación',
            b: 'La SDU más la información de control (cabecera/trailer) añadida por una capa',
            c: 'Un mecanismo de detección de errores',
            d: 'El acuse de recibo (ACK) enviado por el receptor'
        },
        q2_4: {
            a: 'Aproximadamente 1 Mbps',
            b: 'Aproximadamente 2 Mbps',
            c: 'Aproximadamente 3 Mbps',
            d: 'Aproximadamente 4 Mbps'
        },
        q2_5: {
            a: 'Menor costo de instalación',
            b: 'Atenuación mínima, inmunidad a EMI y potencial de ancho de banda virtualmente ilimitado',
            c: 'Facilidad de reparación',
            d: 'Compatibilidad con legados tecnológicos'
        },
        q2_6: {
            a: 'Unicast',
            b: 'Broadcast',
            c: 'Multicast',
            d: 'Anycast'
        },
        q2_7: {
            a: 'Utiliza solo un nivel de voltaje',
            b: 'Introduce una transición obligatoria en el centro de cada intervalo de bit para autosincronización',
            c: 'Requiere solo la mitad del ancho de banda de NRZ',
            d: 'Presenta una fuerte componente DC'
        },
        q2_8: {
            a: 'Hasta 10 metros a 1 Gbps',
            b: 'Hasta 50 metros a 10 Gbps',
            c: 'Hasta 100 metros a 10 Gbps',
            d: 'Hasta 200 metros a 10 Gbps'
        }
    };
    
    return options[questionId] && options[questionId][optionValue] 
        ? options[questionId][optionValue] 
        : 'Opción no encontrada';
}

function resetQuiz2() {
    // Reset form
    const form = document.getElementById('quizForm2');
    form.reset();
    
    // Show form
    form.style.display = 'flex';
    
    // Hide results
    const resultsDiv = document.getElementById('quizResults2');
    resultsDiv.style.display = 'none';
    
    // Smooth scroll back to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// QUIZ SYSTEM - UNIT 3
// ============================================

function initializeQuiz3() {
    const quizForm = document.getElementById('quizForm3');
    
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            evaluateQuiz3();
        });
    }
}

function evaluateQuiz3() {
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizAnswers3).length;
    const results = [];
    
    // Check each answer
    for (let question in quizAnswers3) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const isCorrect = selected && selected.value === quizAnswers3[question];
        
        if (isCorrect) {
            correctAnswers++;
        }
        
        results.push({
            question: question,
            correct: quizAnswers3[question],
            selected: selected ? selected.value : null,
            isCorrect: isCorrect
        });
    }
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Display results
    displayQuizResults3(percentage, correctAnswers, totalQuestions, results);
}

function displayQuizResults3(percentage, correctCount, totalCount, results) {
    // Hide form
    const form = document.getElementById('quizForm3');
    const resultsDiv = document.getElementById('quizResults3');
    
    form.style.display = 'none';
    
    // Update score
    document.getElementById('scoreValue3').textContent = percentage;
    
    // Update message based on score
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = '¡Excelente! Dominas perfectamente este tema.';
        messageClass = 'excellent';
    } else if (percentage >= 80) {
        message = '¡Muy bien! Tienes un buen entendimiento del tema.';
        messageClass = 'good';
    } else if (percentage >= 60) {
        message = 'Bien, pero necesitas estudiar más algunos conceptos.';
        messageClass = 'fair';
    } else {
        message = 'Necesitas revisar el material y intentar de nuevo.';
        messageClass = 'poor';
    }
    
    document.getElementById('scoreMessage3').textContent = `${message} (${correctCount}/${totalCount} correctas)`;
    document.getElementById('scoreMessage3').className = messageClass;
    
    // Display detailed results
    displayDetailedResults3(results);
    
    // Show results
    resultsDiv.style.display = 'block';
    
    // Track quiz completion
    trackQuizCompletion(3);
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayDetailedResults3(results) {
    const detailDiv = document.getElementById('resultsDetail3');
    let html = '<h5 style="margin-bottom: 1rem; text-align: left;">Detalles de tus respuestas:</h5>';
    
    results.forEach((result, index) => {
        const questionNum = index + 1;
        const isCorrect = result.isCorrect;
        const className = isCorrect ? 'correct' : 'incorrect';
        const icon = isCorrect ? '[OK]' : '[X]';
        
        const questionText = getQuestionText3(result.question);
        const correctLabel = getOptionLabel3(result.question, result.correct);
        const selectedLabel = result.selected ? getOptionLabel3(result.question, result.selected) : 'No respondida';
        
        html += `
            <div class="result-item">
                <div class="result-question">${questionNum}. ${questionText}</div>
                <div class="result-answer ${className}">
                    <span>${icon}</span>
                    <div>
                        <strong>Tu respuesta:</strong> ${selectedLabel}
                        ${!isCorrect ? `<br><strong>Respuesta correcta:</strong> ${correctLabel}` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    detailDiv.innerHTML = html;
}

function getQuestionText3(questionId) {
    const questions = {
        q3_1: '¿Según el Teorema de Nyquist, para un canal de 6 kHz con 16 niveles de señal, la capacidad es aproximadamente?',
        q3_2: '¿Cuál es la principal diferencia entre el Teorema de Nyquist y el de Shannon?',
        q3_3: '¿Qué es el modo promiscuo en una tarjeta de red?',
        q3_4: '¿Cuál es la principal función de la biblioteca libpcap?',
        q3_5: '¿Cuál es la diferencia clave entre Ethernet II y IEEE 802.3 en el campo de 2 bytes post-MAC?',
        q3_6: '¿Qué tipo de trama HDLC se utiliza para solicitar retransmisión en Go-Back-N?',
        q3_7: '¿Por qué la trama mínima de Ethernet es 64 bytes?',
        q3_8: '¿Cuál es el estado actual de CSMA/CD en redes Ethernet modernas con switches?'
    };
    return questions[questionId] || '';
}

function getOptionLabel3(questionId, optionValue) {
    const options = {
        q3_1: {
            a: '24 kbps',
            b: '48 kbps',
            c: '96 kbps',
            d: '12 kbps'
        },
        q3_2: {
            a: 'Nyquist incluye ruido mientras Shannon no',
            b: 'Nyquist asume canal ideal sin ruido, Shannon considera ruido térmico',
            c: 'Shannon es más restrictivo que Nyquist',
            d: 'No hay diferencia práctica entre ambos'
        },
        q3_3: {
            a: 'Modo que rechaza todas las tramas',
            b: 'Modo que acepta tramas solo destinadas a la interfaz',
            c: 'Modo que acepta todas las tramas circulantes en el segmento, sin importar el destino',
            d: 'Modo que transmite en múltiples frecuencias simultáneamente'
        },
        q3_4: {
            a: 'Compresión de paquetes de red',
            b: 'Captura multiplataforma de paquetes con capa de abstracción',
            c: 'Encriptación de datos en tránsito',
            d: 'Enrutamiento automático de paquetes'
        },
        q3_5: {
            a: 'Ambos son idénticos',
            b: 'Ethernet II contiene EtherType, 802.3 contiene Longitud del Payload',
            c: '802.3 es más antiguo que Ethernet II',
            d: 'El campo no tiene propósito en ambos formatos'
        },
        q3_6: {
            a: 'I-Frames',
            b: 'U-Frames',
            c: 'S-Frames (REJ)',
            d: 'Jam Frames'
        },
        q3_7: {
            a: 'Es un número redondo conveniente',
            b: 'Para garantizar que el emisor aún esté transmitiendo cuando detecta colisiones en el extremo más lejano',
            c: 'Limitación de hardware de los controladores antiguos',
            d: 'Para permitir máxima eficiencia de compresión'
        },
        q3_8: {
            a: 'Más utilizado que nunca',
            b: 'Ha perdido relevancia práctica debido a eliminación de dominios de colisión y modo full-duplex',
            c: 'Es obligatorio en todas las redes gigabit',
            d: 'Solo se usa en redes inalámbricas'
        }
    };
    
    return options[questionId] && options[questionId][optionValue] 
        ? options[questionId][optionValue] 
        : 'Opción no encontrada';
}

function resetQuiz3() {
    // Reset form
    const form = document.getElementById('quizForm3');
    form.reset();
    
    // Show form
    form.style.display = 'flex';
    
    // Hide results
    const resultsDiv = document.getElementById('quizResults3');
    resultsDiv.style.display = 'none';
    
    // Smooth scroll back to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// QUIZ SYSTEM - UNIT 4
// ============================================

function initializeQuiz4() {
    const quizForm = document.getElementById('quizForm4');
    
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            evaluateQuiz4();
        });
    }
}

function evaluateQuiz4() {
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizAnswers4).length;
    const results = [];
    
    // Check each answer
    for (let question in quizAnswers4) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const isCorrect = selected && selected.value === quizAnswers4[question];
        
        if (isCorrect) {
            correctAnswers++;
        }
        
        results.push({
            question: question,
            correct: quizAnswers4[question],
            selected: selected ? selected.value : null,
            isCorrect: isCorrect
        });
    }
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Display results
    displayQuizResults4(percentage, correctAnswers, totalQuestions, results);
}

function displayQuizResults4(percentage, correctCount, totalCount, results) {
    // Hide form
    const form = document.getElementById('quizForm4');
    const resultsDiv = document.getElementById('quizResults4');
    
    form.style.display = 'none';
    
    // Update score
    document.getElementById('scoreValue4').textContent = percentage;
    
    // Update message based on score
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = '¡Excelente! Dominas perfectamente este tema.';
        messageClass = 'excellent';
    } else if (percentage >= 80) {
        message = '¡Muy bien! Tienes un buen entendimiento del tema.';
        messageClass = 'good';
    } else if (percentage >= 60) {
        message = 'Bien, pero necesitas estudiar más algunos conceptos.';
        messageClass = 'fair';
    } else {
        message = 'Necesitas revisar el material y intentar de nuevo.';
        messageClass = 'poor';
    }
    
    document.getElementById('scoreMessage4').textContent = `${message} (${correctCount}/${totalCount} correctas)`;
    document.getElementById('scoreMessage4').className = messageClass;
    
    // Display detailed results
    displayDetailedResults4(results);
    
    // Show results
    resultsDiv.style.display = 'block';
    
    // Track quiz completion
    trackQuizCompletion(4);
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayDetailedResults4(results) {
    const detailDiv = document.getElementById('resultsDetail4');
    let html = '<h5 style="margin-bottom: 1rem; text-align: left;">Detalles de tus respuestas:</h5>';
    
    results.forEach((result, index) => {
        const questionNum = index + 1;
        const isCorrect = result.isCorrect;
        const className = isCorrect ? 'correct' : 'incorrect';
        const icon = isCorrect ? '[OK]' : '[X]';
        
        const questionText = getQuestionText4(result.question);
        const correctLabel = getOptionLabel4(result.question, result.correct);
        const selectedLabel = result.selected ? getOptionLabel4(result.question, result.selected) : 'No respondida';
        
        html += `
            <div class="result-item">
                <div class="result-question">${questionNum}. ${questionText}</div>
                <div class="result-answer ${className}">
                    <span>${icon}</span>
                    <div>
                        <strong>Tu respuesta:</strong> ${selectedLabel}
                        ${!isCorrect ? `<br><strong>Respuesta correcta:</strong> ${correctLabel}` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    detailDiv.innerHTML = html;
}

function getQuestionText4(questionId) {
    const questions = {
        q4_1: '¿Cuál es el espacio de direccionamiento total de IPv4 y qué notación CIDR representa una red con máscara 255.255.255.0?',
        q4_2: 'En la estructura de encabezado IPv4, ¿cuál es la función específica del campo IHL?',
        q4_3: '¿Cuáles son las dos principales ventajas de IPv6 sobre IPv4 en términos de diseño de encabezado?',
        q4_4: 'En enrutamiento dinámico, ¿cuál es la diferencia fundamental entre protocolos Vector Distancia y Estado de Enlace?',
        q4_5: '¿Cuál es el propósito específico de ARP y qué tipo de dirección MAC recibe una solicitud ARP?',
        q4_6: 'En ICMP, ¿qué tipo y código se utiliza en la herramienta traceroute para revelar la ruta de la red?',
        q4_7: '¿Cuál es la diferencia fundamental del protocolo de enrutamiento multicast PIM-SM respecto a DVMRP?',
        q4_8: '¿Cuál es el propósito técnico específico de IGMP Snooping en switches Ethernet de capa 2?'
    };
    return questions[questionId] || '';
}

function getOptionLabel4(questionId, optionValue) {
    const options = {
        q4_1: {
            a: '2^16 direcciones; /16',
            b: '2^24 direcciones; /24',
            c: '2^32 direcciones; /24',
            d: '2^32 direcciones; /32'
        },
        q4_2: {
            a: 'Define la interoperabilidad de hardware en switches',
            b: 'Indica la longitud del encabezado en palabras de 32 bits, esencial para localizar datos',
            c: 'Especifica el nivel de fragmentación permitida',
            d: 'Calcula el checksum del segmento TCP'
        },
        q4_3: {
            a: 'Más opciones de fragmentación, soporte de más protocolos',
            b: 'Longitud fija (40 octetos) optimiza routing; "Siguiente Encabezado" procesado solo en destino',
            c: 'Soporta IGMP nativo, elimina necesidad de ARP',
            d: 'Reduce tamaño de trama Ethernet, mejora eficiencia L2'
        },
        q4_4: {
            a: 'Ambos usan algoritmo Dijkstra; solo difieren en métrica',
            b: 'Vector Distancia intercambia tablas completas; Estado de Enlace construye mapa topológico completo',
            c: 'Vector Distancia es inter-dominio; Estado de Enlace es intra-dominio',
            d: 'Estado de Enlace sufre "conteo al infinito"; Vector Distancia no'
        },
        q4_5: {
            a: 'Traduce puertos TCP a rutas; dirección unicast específica',
            b: 'Mapea direcciones IP a MAC; broadcast FF:FF:FF:FF:FF:FF',
            c: 'Resuelve nombres de dominio; multicast de nivel L2',
            d: 'Traduce NAT; 224.0.0.1 dirección especial'
        },
        q4_6: {
            a: 'Tipo 8, Echo Request; código variable',
            b: 'Tipo 3 Destination Unreachable; Código 1',
            c: 'Tipo 11 Time Exceeded; Código 0 (descartes por TTL)',
            d: 'Tipo 5 Redirect; código 0'
        },
        q4_7: {
            a: 'DVMRP usa join/prune explícitos; PIM inunda toda la red',
            b: 'PIM-SM usa modelo "pull" con RP; DVMRP inunda y poda (baja escalabilidad)',
            c: 'Ambos tienen idéntico rendimiento; solo difieren en configuración',
            d: 'PIM-SM se usa solo en IPv6; DVMRP solo en IPv4'
        },
        q4_8: {
            a: 'Encriptar tráfico IGMP entre routers',
            b: 'Analizar tramas IGMP para aprender qué dispositivos desean multicast, limitando inundación a puertos relevantes',
            c: 'Reemplazar IGMP completamente con MSDP',
            d: 'Redirigir todo multicast a unicast en L2'
        }
    };
    
    return options[questionId] && options[questionId][optionValue] 
        ? options[questionId][optionValue] 
        : 'Opción no encontrada';
}

function resetQuiz4() {
    // Reset form
    const form = document.getElementById('quizForm4');
    form.reset();
    
    // Show form
    form.style.display = 'flex';
    
    // Hide results
    const resultsDiv = document.getElementById('quizResults4');
    resultsDiv.style.display = 'none';
    
    // Smooth scroll back to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// QUIZ SYSTEM - UNIT 5
// ============================================

function initializeQuiz5() {
    const quizForm = document.getElementById('quizForm5');
    
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            evaluateQuiz5();
        });
    }
}

function evaluateQuiz5() {
    let correctAnswers = 0;
    let totalQuestions = Object.keys(quizAnswers5).length;
    const results = [];
    
    // Check each answer
    for (let question in quizAnswers5) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const isCorrect = selected && selected.value === quizAnswers5[question];
        
        if (isCorrect) {
            correctAnswers++;
        }
        
        results.push({
            question: question,
            correct: quizAnswers5[question],
            selected: selected ? selected.value : null,
            isCorrect: isCorrect
        });
    }
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Display results
    displayQuizResults5(percentage, correctAnswers, totalQuestions, results);
}

function displayQuizResults5(percentage, correctCount, totalCount, results) {
    // Hide form
    const form = document.getElementById('quizForm5');
    const resultsDiv = document.getElementById('quizResults5');
    
    form.style.display = 'none';
    
    // Update score
    document.getElementById('scoreValue5').textContent = percentage;
    
    // Update message based on score
    let message = '';
    let messageClass = '';
    
    if (percentage === 100) {
        message = '¡Excelente! Dominas perfectamente este tema.';
        messageClass = 'excellent';
    } else if (percentage >= 80) {
        message = '¡Muy bien! Tienes un buen entendimiento del tema.';
        messageClass = 'good';
    } else if (percentage >= 60) {
        message = 'Bien, pero necesitas estudiar más algunos conceptos.';
        messageClass = 'fair';
    } else {
        message = 'Necesitas revisar el material y intentar de nuevo.';
        messageClass = 'poor';
    }
    
    document.getElementById('scoreMessage5').textContent = `${message} (${correctCount}/${totalCount} correctas)`;
    document.getElementById('scoreMessage5').className = messageClass;
    
    // Display detailed results
    displayDetailedResults5(results);
    
    // Show results
    resultsDiv.style.display = 'block';
    
    // Track quiz completion
    trackQuizCompletion(5);
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayDetailedResults5(results) {
    const detailDiv = document.getElementById('resultsDetail5');
    let html = '<h5 style="margin-bottom: 1rem; text-align: left;">Detalles de tus respuestas:</h5>';
    
    results.forEach((result, index) => {
        const questionNum = index + 1;
        const isCorrect = result.isCorrect;
        const className = isCorrect ? 'correct' : 'incorrect';
        const icon = isCorrect ? '[OK]' : '[X]';
        
        const questionText = getQuestionText5(result.question);
        const correctLabel = getOptionLabel5(result.question, result.correct);
        const selectedLabel = result.selected ? getOptionLabel5(result.question, result.selected) : 'No respondida';
        
        html += `
            <div class="result-item">
                <div class="result-question">${questionNum}. ${questionText}</div>
                <div class="result-answer ${className}">
                    <span>${icon}</span>
                    <div>
                        <strong>Tu respuesta:</strong> ${selectedLabel}
                        ${!isCorrect ? `<br><strong>Respuesta correcta:</strong> ${correctLabel}` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    detailDiv.innerHTML = html;
}

function getQuestionText5(questionId) {
    const questions = {
        q5_1: '¿Cuáles son los dos números cruciales en un segmento TCP que garantizan la entrega ordenada de datos?',
        q5_2: '¿Cuál es el tamaño mínimo de un encabezado TCP y por qué puede variar?',
        q5_3: '¿Qué identifica unívocamente una conexión TCP en un servidor que escucha en puerto 80?',
        q5_4: '¿Cuál es la secuencia correcta de banderas TCP en el three-way handshake?',
        q5_5: '¿Cuál es la función específica del campo "Ventana" (Window) en TCP?',
        q5_6: 'Comparando TCP y UDP en cuanto a encabezados, ¿cuál es la ventaja práctica de UDP?',
        q5_7: '¿Por qué el mecanismo de "ventana deslizante" TCP es crucial en redes WAN de alta latencia?',
        q5_8: '¿Cuándo es UDP preferible a TCP en arquitecturas modernas?'
    };
    return questions[questionId] || '';
}

function getOptionLabel5(questionId, optionValue) {
    const options = {
        q5_1: {
            a: 'Puerto Origen y Puerto Destino',
            b: 'Número de Secuencia y Número de Confirmación',
            c: 'Ventana y Tamaño Encabezado',
            d: 'Checksum y Puntero Urgente'
        },
        q5_2: {
            a: '8 octetos; incluye solo puertos y longitud',
            b: '20 octetos; tamaño fijo sin variación',
            c: '20 octetos; varía por campo de opciones (RFC 1323, SACK, MSS)',
            d: '32 octetos; siempre con opciones de seguridad'
        },
        q5_3: {
            a: 'Solo el IP del cliente',
            b: 'La pareja (IP Cliente, Puerto Cliente)',
            c: 'La 4-tupla: (IP Origen, Puerto Origen, IP Destino, Puerto Destino)',
            d: 'El número de secuencia inicial del cliente'
        },
        q5_4: {
            a: 'FIN, ACK, FIN',
            b: 'SYN, SYN-ACK, ACK',
            c: 'ACK, SYN, FIN',
            d: 'RST, SYN, ACK'
        },
        q5_5: {
            a: 'Implementar control de flujo basado en créditos del receptor',
            b: 'Indicar el tamaño del encabezado variable',
            c: 'Especificar el intervalo máximo de retransmisión',
            d: 'Detectar congestión en la red'
        },
        q5_6: {
            a: 'UDP garantiza entrega, TCP no',
            b: 'UDP requiere less procesamiento y ancho de banda (8 vs 20+ octetos)',
            c: 'UDP soporta multiplexación, TCP no',
            d: 'UDP incluye control de flujo automático'
        },
        q5_7: {
            a: 'Previene que el receptor agote buffers',
            b: 'Permite múltiples segmentos en tránsito sin esperar ACK individual; maximiza throughput',
            c: 'Elimina la necesidad de números de secuencia',
            d: 'Reduce el tamaño del encabezado TCP'
        },
        q5_8: {
            a: 'Para transferencias críticas de datos (ej. correo electrónico)',
            b: 'Para aplicaciones con baja tolerancia a latencia donde pérdida ocasional es aceptable (VoIP, streaming, juegos)',
            c: 'Para mejorar seguridad de datos en tránsito',
            d: 'Siempre debe usarse TCP en redes empresariales'
        }
    };
    
    return options[questionId] && options[questionId][optionValue] 
        ? options[questionId][optionValue] 
        : 'Opción no encontrada';
}

function resetQuiz5() {
    // Reset form
    const form = document.getElementById('quizForm5');
    form.reset();
    
    // Show form
    form.style.display = 'flex';
    
    // Hide results
    const resultsDiv = document.getElementById('quizResults5');
    resultsDiv.style.display = 'none';
    
    // Smooth scroll back to form
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// PROGRESS TRACKING SYSTEM
// ============================================

const completedQuizzes = new Set();
const totalQuizzes = 5;

function trackQuizCompletion(quizNumber) {
    completedQuizzes.add(quizNumber);
    updateProgressBar();
}

function updateProgressBar() {
    const percentage = Math.round((completedQuizzes.size / totalQuizzes) * 100);
    const progressBar = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressBar) {
        progressBar.style.width = percentage + '%';
    }
    if (progressText) {
        progressText.textContent = percentage + '% completado';
    }
}

// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const activityBtns = document.querySelectorAll('.activity-btn');
    
    activityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showActivitySolution(this);
        });
    });
});

function showActivitySolution(button) {
    const card = button.closest('.activity-card');
    const activityHeader = card.querySelector('.activity-header h4');
    const activityNum = activityHeader.textContent.match(/Actividad (\d+)/)[1];
    
    // Simple placeholder solution
    alert(`Solución de Actividad ${activityNum}:\n\nEsta es una aplicación interactiva. Las soluciones detalladas se mostrarían aquí.\n\nPuedes consultar con tu instructor para obtener las soluciones completas.`);
}

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // Skip if user is typing in an input
    if (e.target.matches('input, textarea')) return;
    
    // Tab switching with arrow keys (when focused on tab buttons)
    if (e.target.matches('.tab-btn')) {
        const tabs = Array.from(document.querySelectorAll('.tab-btn'));
        const currentIndex = tabs.indexOf(e.target);
        
        if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
            e.preventDefault();
            tabs[currentIndex + 1].click();
            tabs[currentIndex + 1].focus();
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            e.preventDefault();
            tabs[currentIndex - 1].click();
            tabs[currentIndex - 1].focus();
        }
    }
});

// ============================================
// PROGRESS TRACKING
// ============================================

function updateProgress() {
    // This function can be called to update the progress bar
    // Based on completed units/sections
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    // Example: Update to 25% (can be dynamic based on user activity)
    const percentage = 25;
    progressFill.style.width = percentage + '%';
    progressText.textContent = percentage + '% completado';
}

// ============================================
// RESPONSIVE MENU (for mobile)
// ============================================

function initializeResponsiveMenu() {
    // Add mobile menu toggle if needed
    const sidebar = document.querySelector('.sidebar');
    const header = document.querySelector('.header');
    
    // This can be enhanced for mobile view
}

// ============================================
// LOCAL STORAGE FOR PROGRESS
// ============================================

function saveProgress(unitId, sectionId, completed = true) {
    let progress = JSON.parse(localStorage.getItem('redes-progress')) || {};
    
    if (!progress[unitId]) {
        progress[unitId] = {};
    }
    
    progress[unitId][sectionId] = completed;
    localStorage.setItem('redes-progress', JSON.stringify(progress));
}

function getProgress(unitId) {
    const progress = JSON.parse(localStorage.getItem('redes-progress')) || {};
    return progress[unitId] || {};
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add ARIA labels and roles
document.addEventListener('DOMContentLoaded', function() {
    // Add main landmark
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.setAttribute('role', 'main');
    }
    
    // Add navigation landmark
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.setAttribute('role', 'navigation');
        sidebar.setAttribute('aria-label', 'Navegación de Unidades');
    }
    
    // Add aria-current for active unit
    const activeUnit = document.querySelector('.unit-item.active');
    if (activeUnit) {
        activeUnit.setAttribute('aria-current', 'page');
    }
});

// ============================================
// PRINT FUNCTIONALITY
// ============================================

function printContent(unitId) {
    const content = document.getElementById(unitId);
    if (!content) return;
    
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<pre>' + content.innerHTML + '</pre>');
    printWindow.document.close();
    printWindow.print();
}

// ============================================
// SEARCH FUNCTIONALITY (optional enhancement)
// ============================================

function searchContent(query) {
    const content = document.querySelector('.main-content');
    const text = content.innerText.toLowerCase();
    
    if (text.includes(query.toLowerCase())) {
        return true;
    }
    return false;
}

// ============================================
// THEME TOGGLE (optional enhancement)
// ============================================

function toggleTheme() {
    const html = document.documentElement;
    const currentScheme = html.getAttribute('data-theme') || 'light';
    const newScheme = currentScheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newScheme);
    localStorage.setItem('theme-preference', newScheme);
}

// Load saved theme preference
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
});

console.log('[OK] SPA loaded successfully');
console.log('[OK] Navigation system initialized');
console.log('[OK] Quiz system ready');
console.log('[OK] Tab system active');