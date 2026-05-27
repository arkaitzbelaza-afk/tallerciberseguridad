const MODULES = [
  {
    id: 'passwords',
    title: 'Contraseñas seguras',
    icon: '🔑',
    desc: 'Crea contraseñas que nadie pueda adivinar y activa la verificación en dos pasos.',
    lessons: [
      {
        id: 'pw1',
        title: '¿Qué hace fuerte a una contraseña?',
        html: `
          <h3>¿Qué hace fuerte a una contraseña?</h3>
          <p class="intro">Una contraseña débil es como dejar la puerta de casa abierta. Los atacantes usan programas que prueban miles de millones de contraseñas por segundo.</p>
          <div class="tip-block danger">
            <div class="tip-label">⚠ Las contraseñas más usadas del mundo (¡nunca uses estas!)</div>
            <p>123456 · password · qwerty · 111111 · tu fecha de nacimiento · el nombre de tu mascota · "contraseña"</p>
          </div>
          <p>Una buena contraseña tiene estas características:</p>
          <ul class="check-list">
            <li>Al menos 12 caracteres (cuantos más, mejor)</li>
            <li>Mayúsculas y minúsculas mezcladas</li>
            <li>Números en posiciones variadas</li>
            <li>Símbolos como ! @ # $ % & * ?</li>
            <li>No contiene palabras del diccionario ni nombres propios</li>
          </ul>
          <p><strong>Una técnica fácil de recordar: usa una frase.</strong> Toma las iniciales de una frase que solo tú recuerdes y añade números y símbolos.</p>
          <div class="example-box">Frase: "Mi perro Rex nació en 2018 en Bilbao!"
→ Contraseña: MpRne2018eB!

Frase: "Voy al gimnasio cada lunes y jueves desde 2020"
→ Contraseña: VagclYjd2020*</div>
          <div class="tip-block">
            <div class="tip-label">💡 Consejo clave</div>
            <p>Nunca reutilices la misma contraseña en varias cuentas. Si hackean una web, los atacantes probarán esa contraseña en tu banco, correo y redes sociales.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ Errores comunes</div>
            <p>Añadir "1" o "!" al final de una palabra simple no la hace segura. <strong>Perro1!</strong> sigue siendo una contraseña débil aunque tenga mayúscula, número y símbolo.</p>
          </div>
        `
      },
      {
        id: 'pw2',
        title: 'Cómo atacan tus contraseñas',
        html: `
          <h3>Cómo atacan tus contraseñas</h3>
          <p class="intro">Entender cómo roban contraseñas te ayuda a protegerte mejor. Hay varias técnicas que usan los atacantes.</p>
          <div class="tip-block danger">
            <div class="tip-label">🔨 Ataque de fuerza bruta</div>
            <p>Un programa prueba automáticamente millones de combinaciones hasta dar con tu contraseña. Una contraseña de 6 números se puede descifrar en segundos. Una de 12 caracteres variados puede tardar siglos.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">📖 Ataque de diccionario</div>
            <p>El programa prueba primero las palabras más comunes: nombres, fechas, palabras del diccionario, y combinaciones típicas como "Pepito123". Por eso las palabras normales no sirven aunque las combines.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">🎣 Phishing (engaño)</div>
            <p>Te mandan un correo falso que parece de tu banco o de Gmail. Al hacer clic, llegas a una web falsa donde tú mismo introduces tu contraseña sin saberlo.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">💾 Filtraciones de datos</div>
            <p>A veces hackean una tienda online o un foro y roban millones de contraseñas de golpe. Esas contraseñas acaban vendiéndose en internet. Por eso es clave usar contraseñas diferentes en cada web.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">🔍 ¿Han robado alguna vez tu contraseña?</div>
            <p>Existen servicios gratuitos donde puedes comprobar si tu correo ha aparecido en alguna filtración conocida. Busca "have i been pwned" en Google.</p>
          </div>
        `
      },
      {
        id: 'pw3',
        title: 'Gestores de contraseñas',
        html: `
          <h3>Gestores de contraseñas</h3>
          <p class="intro">Recordar 20 contraseñas diferentes es imposible. Para eso existen los gestores: aplicaciones que guardan todas tus contraseñas de forma segura y solo necesitas recordar una maestra.</p>
          <ul class="check-list">
            <li>Guardan todas tus contraseñas cifradas (ni ellos mismos pueden leerlas)</li>
            <li>Generan contraseñas largas y aleatorias automáticamente</li>
            <li>Las rellenan solos cuando entras en una web</li>
            <li>Funcionan sincronizados entre el móvil y el ordenador</li>
            <li>Te avisan si una contraseña ha aparecido en una filtración</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">🔒 Opciones gratuitas recomendadas</div>
            <p><strong>Bitwarden</strong> — gratuito, código abierto, muy seguro · <strong>KeePass</strong> — funciona sin internet, para usuarios avanzados · <strong>Gestor del navegador</strong> — el de Chrome o Firefox es una buena opción básica</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ La contraseña maestra</div>
            <p>La contraseña del gestor debe ser tu contraseña más fuerte y memorable. Es la única que tienes que recordar de cabeza. Si la pierdes, perderás el acceso a todo lo demás.</p>
          </div>
          <div class="example-box">Contraseña maestra ideal: una frase larga y personal
→ "ElGatoDeMiAbuela$NoComePescado2019"
→ Fácil de recordar, muy difícil de descifrar</div>
        `
      },
      {
        id: 'pw4',
        title: 'Verificación en dos pasos (2FA)',
        html: `
          <h3>Verificación en dos pasos (2FA)</h3>
          <p class="intro">La verificación en dos pasos es como tener dos cerrojos en la puerta. Aunque alguien robe tu contraseña, no puede entrar sin el segundo factor.</p>
          <p>Al activar el 2FA, para iniciar sesión necesitas dos cosas:</p>
          <ul class="check-list">
            <li><strong>Algo que sabes</strong>: tu contraseña</li>
            <li><strong>Algo que tienes</strong>: un código temporal en tu móvil</li>
          </ul>
          <p>Tipos de segundo factor, de menos a más seguro:</p>
          <div class="tip-block warn">
            <div class="tip-label">📱 SMS con código</div>
            <p>Recibes un SMS con un código de 6 dígitos. Es mejor que nada, pero los SMS pueden interceptarse. Es el más habitual en bancos.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">📲 App autenticadora (recomendado)</div>
            <p>Apps como <strong>Google Authenticator</strong> o <strong>Authy</strong> generan códigos que cambian cada 30 segundos. Más seguras que el SMS porque no pasan por la red telefónica.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">🔑 Llave física</div>
            <p>Un dispositivo USB pequeño que conectas para confirmar que eres tú. El método más seguro, usado en empresas y cuentas críticas.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Regla de oro</div>
            <p>Si recibes un código 2FA sin haberlo pedido tú, alguien tiene tu contraseña y está intentando entrar. <strong>Nunca des ese código a nadie</strong>, ni por teléfono ni por mensaje.</p>
          </div>
        `
      },
      {
        id: 'pw5',
        title: 'Si te han hackeado: qué hacer',
        html: `
          <h3>Si te han hackeado: qué hacer</h3>
          <p class="intro">Que te hackeen una cuenta es más común de lo que parece. Lo importante es actuar rápido y con calma.</p>
          <p><strong>Señales de que te han hackeado:</strong></p>
          <ul class="cross-list">
            <li>No puedes entrar con tu contraseña habitual</li>
            <li>Ves mensajes enviados desde tu cuenta que tú no enviaste</li>
            <li>Tus contactos te dicen que les llegan mensajes extraños</li>
            <li>Hay compras o movimientos que no reconoces</li>
          </ul>
          <p><strong>Pasos a seguir:</strong></p>
          <ul class="check-list">
            <li><strong>1. Cambia la contraseña inmediatamente</strong> — si aún puedes entrar</li>
            <li><strong>2. Activa el 2FA</strong> si no lo tenías</li>
            <li><strong>3. Cambia la misma contraseña en otras webs</strong> donde la usaras</li>
            <li><strong>4. Revisa los dispositivos conectados</strong> a tu cuenta y cierra todos los ajenos</li>
            <li><strong>5. Avisa a tus contactos</strong> para que no hagan caso a mensajes raros</li>
            <li><strong>6. Contacta con tu banco</strong> si hay datos financieros comprometidos</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">💡 Recuperación de cuenta</div>
            <p>La mayoría de servicios tienen un proceso de recuperación por correo alternativo o número de teléfono. Es importante tener estos datos actualizados antes de que ocurra algo.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ No te avergüences</div>
            <p>Cualquiera puede ser víctima. Lo importante es actuar rápido. Puedes denunciar en la Policía Nacional (www.policia.es) o a través del INCIBE (Instituto Nacional de Ciberseguridad).</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        q: '¿Cuál de estas contraseñas es más segura?',
        options: ['123456', 'pedro1990', 'MpRne2018eB!', 'Contraseña1'],
        correct: 2,
        explanation: 'MpRne2018eB! combina mayúsculas, minúsculas, números y símbolos, tiene más de 12 caracteres y no contiene palabras del diccionario.'
      },
      {
        q: '¿Cuántos caracteres mínimos debería tener una contraseña segura?',
        options: ['4 caracteres', '6 caracteres', '8 caracteres', '12 caracteres'],
        correct: 3,
        explanation: 'Se recomienda un mínimo de 12 caracteres. Cuanto más larga, más tiempo tarda un ordenador en descifrarla por fuerza bruta.'
      },
      {
        q: '¿Para qué sirve un gestor de contraseñas?',
        options: [
          'Para cambiar la contraseña del wifi',
          'Para guardar y generar contraseñas seguras en un lugar cifrado',
          'Para bloquear el ordenador automáticamente',
          'Para recuperar contraseñas olvidadas del sistema operativo'
        ],
        correct: 1,
        explanation: 'Un gestor almacena todas tus contraseñas cifradas y puede generar contraseñas fuertes y únicas automáticamente para cada servicio.'
      },
      {
        q: 'Recibes un código 2FA en el móvil sin haber intentado iniciar sesión. ¿Qué significa?',
        options: [
          'Que el sistema actualiza tu cuenta automáticamente',
          'Que alguien conoce tu contraseña y está intentando entrar',
          'Que tienes una oferta especial en esa plataforma',
          'Que debes cambiar tu contraseña ahora mismo por política de la empresa'
        ],
        correct: 1,
        explanation: 'Un código 2FA que llega sin que tú hayas iniciado sesión indica que alguien tiene tu contraseña. No des ese código a nadie y cambia tu contraseña inmediatamente.'
      },
      {
        q: '¿Qué problema tiene reutilizar la misma contraseña en varias webs?',
        options: [
          'Que es más difícil de recordar',
          'Que viola la ley de protección de datos',
          'Que si hackean una web, tienen acceso a todas tus cuentas',
          'No hay ningún problema si la contraseña es fuerte'
        ],
        correct: 2,
        explanation: 'Si roban tu contraseña en una web con poca seguridad, la probarán automáticamente en bancos, correos y redes sociales. Una contraseña diferente por servicio limita el daño.'
      },
      {
        q: '¿Qué es un ataque de diccionario?',
        options: [
          'Un ataque que busca errores ortográficos en tu contraseña',
          'Un programa que prueba palabras comunes, nombres y combinaciones típicas',
          'Un virus que roba el historial del navegador',
          'Una estafa que llega por correo postal'
        ],
        correct: 1,
        explanation: 'Los ataques de diccionario prueban primero las palabras más comunes y sus variaciones (Pepito123, Verano2023...). Por eso las palabras del diccionario son malas contraseñas.'
      },
      {
        q: 'Alguien te llama diciendo ser de soporte técnico y te pide tu código 2FA para "verificar tu identidad". ¿Qué haces?',
        options: [
          'Se lo das, porque es soporte técnico',
          'Le preguntas más datos antes de darlo',
          'Cuelgas: ningún soporte legítimo te pedirá ese código',
          'Le das un código inventado'
        ],
        correct: 2,
        explanation: 'Ningún servicio legítimo pedirá nunca tu código 2FA por teléfono. Esta técnica se llama vishing y es una forma de ingeniería social.'
      },
      {
        q: '¿Cuál es la primera medida a tomar si detectas que han accedido a tu cuenta sin permiso?',
        options: [
          'Borrar la cuenta para que no puedan seguir usándola',
          'Esperar a ver si pasa algo más antes de actuar',
          'Cambiar la contraseña inmediatamente y activar el 2FA',
          'Formatear el ordenador'
        ],
        correct: 2,
        explanation: 'Cambiar la contraseña de inmediato corta el acceso del atacante. Activar el 2FA añade una segunda barrera. Luego hay que revisar qué datos pudieron ver o enviar.'
      }
    ]
  },
  {
    id: 'phishing',
    title: 'Phishing y estafas online',
    icon: '🎣',
    desc: 'Aprende a reconocer correos falsos, mensajes trampa y páginas fraudulentas.',
    lessons: [
      {
        id: 'ph1',
        title: '¿Qué es el phishing?',
        html: `
          <h3>¿Qué es el phishing?</h3>
          <p class="intro">El phishing (del inglés "pesca") es un engaño en el que los ciberdelincuentes se hacen pasar por una empresa o persona de confianza para robarte datos personales, contraseñas o dinero.</p>
          <p>Se llama phishing porque los atacantes "pescan" víctimas lanzando un anzuelo (el mensaje falso) y esperando a que alguien pique.</p>
          <p>Los canales más usados son:</p>
          <ul class="check-list">
            <li><strong>Email</strong> — el más clásico y masivo</li>
            <li><strong>SMS</strong> — se llama smishing</li>
            <li><strong>WhatsApp y Telegram</strong> — cada vez más habitual</li>
            <li><strong>Llamadas de teléfono</strong> — se llama vishing</li>
            <li><strong>Redes sociales</strong> — mensajes directos o posts falsos</li>
          </ul>
          <div class="tip-block danger">
            <div class="tip-label">🎣 Ejemplo real</div>
            <p>Recibes un correo de "tu banco" diciendo que tu cuenta ha sido bloqueada y que debes hacer clic en un enlace para desbloquearla en 24 horas. El enlace lleva a una web falsa idéntica a la del banco, donde introduces tus datos... y el atacante los recibe.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💡 Recuerda siempre esto</div>
            <p>Ningún banco, empresa de paquetería, empresa de luz ni servicio legítimo te pedirá tu contraseña completa, PIN o datos de tarjeta por correo electrónico o mensaje.</p>
          </div>
        `
      },
      {
        id: 'ph2',
        title: 'Cómo detectar un correo falso',
        html: `
          <h3>Cómo detectar un correo falso</h3>
          <p class="intro">Los correos de phishing tienen señales de alerta. Con práctica, aprenderás a detectarlos en segundos.</p>
          <p><strong>Mira siempre el remitente real:</strong></p>
          <div class="example-box">Nombre visible:  Correos España
Dirección real:  notificaciones@correos-aviso-paquete.net
                 ↑ ¡No es correos.es! El dominio es falso.</div>
          <p>Otras señales de alerta:</p>
          <ul class="cross-list">
            <li>Urgencia exagerada: "¡Tu cuenta se cerrará en 24h si no actúas!"</li>
            <li>Errores de ortografía, gramática rara o traducción automática</li>
            <li>El enlace muestra una dirección diferente al pasar el ratón</li>
            <li>Te piden contraseña, número de tarjeta o código PIN</li>
            <li>El saludo es genérico: "Estimado cliente" en vez de tu nombre</li>
            <li>Adjuntos que no esperabas (facturas, documentos, fotos)</li>
          </ul>
          <div class="tip-block warn">
            <div class="tip-label">🔍 Truco: comprueba el enlace antes de hacer clic</div>
            <p>En el ordenador, pasa el ratón por encima del enlace SIN hacer clic. En la barra inferior verás la dirección real. En el móvil, mantén pulsado el enlace para ver la dirección.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Si tienes cualquier duda</div>
            <p>No hagas clic en el enlace del correo. Abre el navegador y escribe tú mismo la dirección oficial de la empresa. Llama al teléfono oficial que aparece en tu contrato o tarjeta.</p>
          </div>
        `
      },
      {
        id: 'ph3',
        title: 'Estafas en redes sociales y WhatsApp',
        html: `
          <h3>Estafas en redes sociales y WhatsApp</h3>
          <p class="intro">Las estafas no llegan solo por correo. El WhatsApp y las redes sociales son canales muy explotados por los estafadores porque generan más confianza.</p>
          <div class="tip-block danger">
            <div class="tip-label">⛔ "Mamá, soy yo, cambié de número"</div>
            <p>Recibes un WhatsApp de un número desconocido diciendo ser tu hijo/a, que ha roto el móvil y necesita dinero urgente para un imprevisto. <strong>Siempre llama al número que ya conocías</strong> para verificar.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Premios y sorteos que nunca pediste</div>
            <p>"¡Has ganado un iPhone 15 en nuestro sorteo! Haz clic para reclamar tu premio." Si no participaste en ningún sorteo, es imposible que hayas ganado. Siempre es una estafa.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Ofertas de trabajo increíbles</div>
            <p>"Gana 1.500€/mes desde casa sin experiencia, solo 2 horas al día." Estas ofertas suelen pedir tus datos bancarios, un pago inicial o hacerte cómplice de un fraude sin saberlo (mulas bancarias).</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Cuentas de famosos hackeadas</div>
            <p>Un perfil que parece de un famoso te ofrece una inversión o sorteo exclusivo. Los atacantes crean perfiles falsos o hackean cuentas reales para dar credibilidad al engaño.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💡 Regla de oro</div>
            <p>Si algo parece demasiado bueno para ser verdad, casi seguro que es una estafa. Pausa, desconfía y verifica antes de hacer nada.</p>
          </div>
        `
      },
      {
        id: 'ph4',
        title: 'Smishing: el phishing por SMS',
        html: `
          <h3>Smishing: el phishing por SMS</h3>
          <p class="intro">El smishing es phishing por SMS. Es especialmente peligroso porque los mensajes de texto generan más confianza que los correos y los leemos sin tanto filtro.</p>
          <p>Ejemplos muy comunes que circulan en España:</p>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Paquete retenido</div>
            <p>"Correos: Tu paquete no pudo entregarse. Paga 1,99€ de gastos de aduana: [enlace]". Los atacantes saben que mucha gente espera paquetes y envían este SMS masivamente.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Tu banco te avisa</div>
            <p>"BBVA: Detectamos un acceso sospechoso. Verifica tu cuenta en: bbva-seguridad.net". Los bancos reales nunca envían enlaces por SMS. Ante cualquier duda, llama al número del dorso de tu tarjeta.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Hacienda y multas</div>
            <p>"La Agencia Tributaria: Tiene una devolución pendiente de 320€. Acceda aquí para recibirla." Hacienda no comunica devoluciones por SMS con enlaces.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ Por qué el SMS engaña más que el email</div>
            <p>En el SMS no puedes ver fácilmente la dirección del enlace antes de hacer clic. Además, el remitente puede falsificarse para que aparezca el nombre de tu banco en vez del número real.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💡 Cómo protegerte</div>
            <p>Nunca hagas clic en enlaces de SMS inesperados. Ve directamente a la web oficial o llama a la empresa para verificar si el mensaje es real.</p>
          </div>
        `
      },
      {
        id: 'ph5',
        title: 'Caíste en la trampa: qué hacer ahora',
        html: `
          <h3>Caíste en la trampa: qué hacer ahora</h3>
          <p class="intro">Cualquier persona puede ser víctima de phishing. Lo importante no es avergonzarse, sino actuar rápido para limitar el daño.</p>
          <p><strong>¿Hiciste clic en un enlace sospechoso?</strong></p>
          <ul class="check-list">
            <li>No introdujiste datos: probablemente no pasó nada grave. Cierra la web y ejecuta un análisis antivirus.</li>
            <li>Descargaste un archivo: no lo abras. Analízalo con un antivirus.</li>
          </ul>
          <p><strong>¿Introdujiste tu contraseña?</strong></p>
          <ul class="check-list">
            <li>Cambia esa contraseña inmediatamente desde la web oficial</li>
            <li>Si la usabas en más sitios, cámbiala también en todos ellos</li>
            <li>Activa el 2FA en esa cuenta si no lo tenías</li>
            <li>Revisa si hay mensajes enviados o cambios en tu cuenta</li>
          </ul>
          <p><strong>¿Diste datos bancarios o de tarjeta?</strong></p>
          <ul class="check-list">
            <li>Llama a tu banco inmediatamente para bloquear la tarjeta</li>
            <li>Revisa los movimientos de las últimas horas</li>
            <li>Solicita una nueva tarjeta</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">📞 Dónde denunciar</div>
            <p><strong>Policía Nacional</strong>: denuncia online en www.policia.es · <strong>INCIBE</strong>: Instituto Nacional de Ciberseguridad, tiene línea de ayuda 017 gratuita (disponible de lunes a viernes)</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ No te culpes</div>
            <p>Los ataques de phishing están cada vez más elaborados. Hay personas expertas en tecnología que también han caído. Lo que importa es actuar con rapidez.</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        q: '¿Qué es el phishing?',
        options: [
          'Un tipo de virus informático que borra archivos',
          'Un engaño para robar datos haciéndose pasar por alguien de confianza',
          'Un programa de gestión de contraseñas',
          'Un tipo de antivirus gratuito'
        ],
        correct: 1,
        explanation: 'El phishing es un fraude donde el atacante se hace pasar por una entidad de confianza (banco, Correos, empresa...) para obtener datos personales o dinero.'
      },
      {
        q: 'Recibes un correo de tu banco pidiendo que confirmes tu contraseña completa. ¿Qué debes hacer?',
        options: [
          'Responder con tu contraseña rápidamente para no perder el acceso',
          'Hacer clic en el enlace del correo y seguir los pasos',
          'Ignorarlo o llamar al banco usando el número oficial de tu tarjeta',
          'Reenviar el correo a tus amigos para que estén al tanto'
        ],
        correct: 2,
        explanation: 'Los bancos nunca piden contraseñas por correo. Ante cualquier duda, llama al número oficial que aparece en tu tarjeta o en la web oficial, nunca uses el enlace del correo.'
      },
      {
        q: '¿Cuál de estas señales indica que un correo podría ser phishing?',
        options: [
          'Que tiene el logo oficial de la empresa',
          'Que te pide actuar con urgencia amenazando con cerrar tu cuenta en 24h',
          'Que está escrito correctamente en español',
          'Que lo ha enviado alguien de tu lista de contactos'
        ],
        correct: 1,
        explanation: 'La urgencia exagerada es una de las señales más claras del phishing. Los estafadores quieren que actúes rápido sin pensar. También es sospechoso si te pide credenciales o datos de pago.'
      },
      {
        q: 'Recibes un WhatsApp de número desconocido: "Hola mamá, soy yo, cambié de número, necesito 200€ urgente." ¿Qué haces?',
        options: [
          'Envías el dinero enseguida porque puede ser una emergencia real',
          'Llamas al número antiguo de tu hijo/a para verificar que es él/ella',
          'Bloqueas el número y ya está',
          'Pides más información por WhatsApp antes de enviar el dinero'
        ],
        correct: 1,
        explanation: 'Siempre verifica por el canal que ya conocías. Esta estafa, llamada "el hijo en apuros" o "hijo cambia de teléfono", es muy común y efectiva porque apela a las emociones.'
      },
      {
        q: '¿Cómo puedes ver la dirección real de un enlace en un correo sin hacer clic?',
        options: [
          'Haciendo doble clic sobre él',
          'Pasando el ratón por encima y mirando la barra inferior del navegador',
          'Copiando el texto del enlace',
          'Abriendo el correo en el móvil en vez del ordenador'
        ],
        correct: 1,
        explanation: 'Al pasar el ratón sobre un enlace (hover) sin hacer clic, la barra de estado muestra la URL real a la que redirige. En el móvil, mantén pulsado el enlace.'
      },
      {
        q: '¿Qué es el smishing?',
        options: [
          'Phishing mediante llamadas de voz',
          'Phishing mediante mensajes SMS',
          'Un tipo de virus para móviles',
          'Phishing mediante redes sociales'
        ],
        correct: 1,
        explanation: 'El smishing es phishing por SMS. Es peligroso porque el remitente puede falsificarse (puede aparecer el nombre de tu banco) y los SMS se leen con menos filtro que los correos.'
      },
      {
        q: 'Introduciste tu contraseña en una web que resultó ser falsa. ¿Cuál es lo primero que debes hacer?',
        options: [
          'Esperar a ver si ocurre algo para no actuar precipitadamente',
          'Formatear el ordenador completamente',
          'Cambiar esa contraseña inmediatamente en la web real oficial',
          'Cerrar el navegador y no usar más esa web'
        ],
        correct: 2,
        explanation: 'Cada minuto cuenta. Ve a la web real y cambia la contraseña cuanto antes. Si usabas esa contraseña en más servicios, cámbiala también allí y activa el 2FA.'
      },
      {
        q: 'Recibes un SMS de "Correos" con un enlace para pagar 1,99€ de aduana de un paquete. ¿Qué haces?',
        options: [
          'Pagas, es solo 1,99€ y no merece la pena arriesgarse a perder el paquete',
          'Haces clic para ver de qué paquete se trata',
          'Accedes a la web oficial de Correos directamente para verificar si hay algún aviso real',
          'Llamas al número del SMS para preguntar'
        ],
        correct: 2,
        explanation: 'Esta es una de las estafas por SMS más extendidas en España. Nunca hagas clic en el enlace. Ve a la web oficial de Correos o contacta con ellos por sus canales oficiales.'
      }
    ]
  },
  {
    id: 'mobile',
    title: 'Seguridad en el móvil',
    icon: '📱',
    desc: 'Protege tu smartphone: permisos de apps, WiFi pública, copias de seguridad y más.',
    lessons: [
      {
        id: 'mb1',
        title: 'Permisos de aplicaciones',
        html: `
          <h3>Permisos de aplicaciones</h3>
          <p class="intro">Cuando instalas una app, esta solicita acceso a partes de tu móvil: cámara, micrófono, contactos, ubicación... Algunos permisos son necesarios para que funcione; otros son una señal de alarma.</p>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Ejemplo sospechoso</div>
            <p>Una app de linterna solicita acceso a tus contactos, tu cámara y tu ubicación GPS. Una linterna solo necesita acceso al flash. Los otros permisos indican que la app podría espiar tu actividad o vender tus datos.</p>
          </div>
          <p>Regla general para evaluar permisos:</p>
          <div class="tip-block">
            <div class="tip-label">🤔 Pregúntate siempre</div>
            <p>¿Necesita realmente este permiso para su función principal? Una app de juego de puzzles no necesita el micrófono. Una app de edición de fotos sí necesita la cámara y el almacenamiento.</p>
          </div>
          <ul class="check-list">
            <li>Lee qué permisos solicita una app antes de instalarla</li>
            <li>Si un permiso no tiene sentido para la función de la app, recházalo</li>
            <li>Puedes revocar permisos en cualquier momento desde los ajustes del móvil</li>
            <li>Instala solo apps de tiendas oficiales: App Store o Google Play</li>
            <li>Revisa periódicamente qué apps tienen acceso a tu ubicación, micrófono o cámara</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">📍 Dónde revisar y revocar permisos</div>
            <p><strong>Android:</strong> Ajustes → Aplicaciones → [nombre de la app] → Permisos<br>
            <strong>iPhone:</strong> Ajustes → Privacidad y seguridad → [tipo de permiso]</p>
          </div>
        `
      },
      {
        id: 'mb2',
        title: 'WiFi pública: riesgos y protección',
        html: `
          <h3>WiFi pública: riesgos y protección</h3>
          <p class="intro">El WiFi gratuito de cafeterías, aeropuertos, hoteles o centros comerciales es muy cómodo, pero puede convertirse en una trampa si no sabes protegerte.</p>
          <p>¿Qué puede ocurrir en una WiFi pública insegura?</p>
          <ul class="cross-list">
            <li>Alguien en la misma red puede interceptar el tráfico no cifrado</li>
            <li>Pueden existir redes WiFi falsas con nombres parecidos al original ("Starbucks_FREE_WiFi")</li>
            <li>Pueden robar cookies de sesión y entrar en tus cuentas sin necesitar tu contraseña</li>
            <li>Pueden inyectar publicidad o incluso malware en las páginas que visitas</li>
          </ul>
          <p>Cómo protegerte:</p>
          <ul class="check-list">
            <li>Evita operaciones bancarias o compras en WiFi pública</li>
            <li>Usa solo webs con <strong>https://</strong> — el candado en la barra del navegador</li>
            <li>Usa una VPN si necesitas conectarte a redes públicas con frecuencia</li>
            <li>Desactiva el WiFi cuando no lo uses para evitar conexiones automáticas</li>
            <li>En caso de duda, usa los datos móviles de tu tarifa</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">📶 ¿Qué es una VPN?</div>
            <p>Una VPN (Red Privada Virtual) crea un "túnel cifrado" entre tu dispositivo e internet. Aunque alguien intercepte el tráfico de la WiFi pública, solo verá datos ininteligibles. Hay opciones gratuitas como Proton VPN.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ WiFi falsa: el ataque del "gemelo malvado"</div>
            <p>Un atacante puede crear una red WiFi con el mismo nombre que la del local. Cuando te conectas, todo tu tráfico pasa por su equipo. Verifica siempre el nombre exacto de la red con el establecimiento.</p>
          </div>
        `
      },
      {
        id: 'mb3',
        title: 'Actualizaciones y bloqueo de pantalla',
        html: `
          <h3>Actualizaciones y bloqueo de pantalla</h3>
          <p class="intro">Dos hábitos sencillos que marcan una gran diferencia en la seguridad de tu móvil.</p>
          <div class="tip-block">
            <div class="tip-label">🔄 Por qué actualizar es imprescindible</div>
            <p>Las actualizaciones no solo añaden funciones: principalmente corrigen fallos de seguridad que los atacantes ya conocen y explotan activamente. Un móvil sin actualizar tiene "puertas abiertas" conocidas por los atacantes.</p>
          </div>
          <ul class="check-list">
            <li>Activa las actualizaciones automáticas del sistema operativo</li>
            <li>Actualiza también las aplicaciones regularmente</li>
            <li>No pospongas indefinidamente las actualizaciones de seguridad</li>
            <li>Los móviles muy antiguos que ya no reciben actualizaciones son un riesgo</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">🔐 Bloqueo de pantalla: tu primera barrera</div>
            <p>Si pierdes el móvil o te lo roban sin bloqueo de pantalla, cualquier persona tiene acceso inmediato a tu correo, fotos, banca móvil, WhatsApp y todo lo demás.</p>
          </div>
          <ul class="check-list">
            <li>Usa un PIN de al menos 6 dígitos (mejor 8), huella dactilar o reconocimiento facial</li>
            <li>Configura que la pantalla se bloquee automáticamente en 1-2 minutos</li>
            <li>Activa el borrado remoto del dispositivo (Find My iPhone / Encontrar mi dispositivo en Android)</li>
          </ul>
          <ul class="cross-list">
            <li>No uses "0000", "1234", ni tu fecha de nacimiento como PIN</li>
            <li>No dejes el móvil desbloqueado en lugares públicos</li>
          </ul>
        `
      },
      {
        id: 'mb4',
        title: 'Copias de seguridad: no pierdas tus datos',
        html: `
          <h3>Copias de seguridad: no pierdas tus datos</h3>
          <p class="intro">Imagina perder todas tus fotos, contactos y documentos de un día para otro. Esto ocurre por robos, averías, ransomware o simplemente porque se rompe el móvil. Las copias de seguridad son tu red de protección.</p>
          <div class="tip-block warn">
            <div class="tip-label">⚠ El ransomware</div>
            <p>El ransomware es un tipo de malware que cifra todos tus archivos y te pide un rescate para recuperarlos. Si tienes copia de seguridad, puedes restaurar los archivos sin pagar.</p>
          </div>
          <p>Tipos de copia de seguridad:</p>
          <div class="tip-block">
            <div class="tip-label">☁ Copia en la nube (automática)</div>
            <p><strong>iPhone:</strong> iCloud (5 GB gratis, más con suscripción) · <strong>Android:</strong> Google Fotos y Google One. Se hace automáticamente cuando el móvil está conectado a WiFi y cargando.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💻 Copia local (en el ordenador)</div>
            <p>Conectas el móvil al ordenador y haces una copia completa. Más segura porque no depende de internet, pero hay que hacerla manualmente con regularidad.</p>
          </div>
          <ul class="check-list">
            <li>Activa la copia automática en la nube para fotos y contactos</li>
            <li>Haz copias locales cada 1-3 meses para archivos importantes</li>
            <li>Verifica ocasionalmente que las copias funcionan intentando restaurar un archivo</li>
          </ul>
          <div class="example-box">Regla 3-2-1 de las copias de seguridad:
→ 3 copias de tus datos
→ en 2 soportes diferentes (nube + disco duro)
→ 1 de ellas fuera de casa (la nube cuenta)</div>
        `
      },
      {
        id: 'mb5',
        title: 'Malware en el móvil: señales y solución',
        html: `
          <h3>Malware en el móvil: señales y solución</h3>
          <p class="intro">El malware (software malicioso) puede instalarse en tu móvil a través de apps de fuentes no oficiales, enlaces maliciosos o archivos descargados. Aquí te explicamos cómo detectarlo y eliminarlo.</p>
          <p>Señales de que tu móvil podría estar infectado:</p>
          <ul class="cross-list">
            <li>La batería se agota mucho más rápido de lo normal</li>
            <li>El móvil va muy lento aunque no tengas muchas apps abiertas</li>
            <li>Aparecen apps que no instalaste tú</li>
            <li>Ves anuncios en la pantalla incluso cuando no usas ninguna app</li>
            <li>El consumo de datos móviles ha aumentado sin explicación</li>
            <li>El móvil se calienta solo cuando no lo estás usando</li>
          </ul>
          <p>Cómo actuar:</p>
          <ul class="check-list">
            <li>Desinstala las apps que no reconozcas o que no usas</li>
            <li>Instala un antivirus (Malwarebytes, Bitdefender — tienen versión gratuita)</li>
            <li>Si el problema persiste: haz una copia de seguridad y realiza un restablecimiento de fábrica</li>
          </ul>
          <div class="tip-block danger">
            <div class="tip-label">⛔ La causa más común</div>
            <p>Instalar apps fuera de la tienda oficial (APKs de terceros) es la causa número uno de infecciones en Android. Aunque prometan funciones de pago gratis, suelen incluir malware.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">🍎 ¿Y los iPhone?</div>
            <p>Los iPhone son más resistentes al malware gracias al sistema cerrado de Apple, pero no son inmunes. Evita el "jailbreak" (modificar el sistema) ya que elimina esas protecciones.</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        q: 'Una app de calculadora solicita acceso a tu micrófono y tus contactos. ¿Qué debes hacer?',
        options: [
          'Conceder todos los permisos para que funcione correctamente',
          'Rechazar esos permisos o desinstalar la app, ya que no los necesita',
          'Instalarla igualmente y no preocuparse, es normal',
          'Denunciarla a la Policía inmediatamente'
        ],
        correct: 1,
        explanation: 'Una calculadora solo necesita la pantalla para funcionar. Solicitar micrófono y contactos es una señal de que la app podría recopilar datos sin tu consentimiento.'
      },
      {
        q: '¿Por qué es arriesgado hacer operaciones bancarias en una WiFi pública?',
        options: [
          'Porque el banco lo prohíbe expresamente en sus condiciones',
          'Porque la conexión es más lenta y puede dar error',
          'Porque alguien en la misma red puede interceptar el tráfico no cifrado',
          'Porque gasta más batería del dispositivo'
        ],
        correct: 2,
        explanation: 'En una WiFi pública no cifrada, otros usuarios de la red pueden capturar el tráfico. Para operaciones sensibles, usa tus datos móviles o una VPN.'
      },
      {
        q: '¿Qué significa el candado (https) en la barra del navegador?',
        options: [
          'Que la web es de confianza total y nunca puede ser falsa',
          'Que la comunicación entre tu dispositivo y esa web va cifrada',
          'Que el sitio tiene un antivirus instalado',
          'Que la web ha sido verificada por el gobierno español'
        ],
        correct: 1,
        explanation: 'HTTPS significa que los datos viajan cifrados. No garantiza que la web sea legítima (una web de phishing también puede tener HTTPS), pero sí que nadie puede leer el tráfico en tránsito.'
      },
      {
        q: '¿Para qué sirven principalmente las actualizaciones de seguridad del móvil?',
        options: [
          'Para añadir nuevas funciones, emojis y cambios de diseño',
          'Para corregir fallos de seguridad que los atacantes podrían explotar',
          'Para mejorar la calidad de las fotos de la cámara',
          'Para borrar aplicaciones antiguas y liberar espacio'
        ],
        correct: 1,
        explanation: 'Las actualizaciones de seguridad parchean vulnerabilidades conocidas. Sin ellas, el dispositivo queda expuesto a ataques que ya tienen solución disponible.'
      },
      {
        q: '¿Cuál es la mejor opción como bloqueo de pantalla?',
        options: [
          'Sin bloqueo, para acceder más rápidamente en cualquier momento',
          'El PIN "1234" porque es fácil de recordar',
          'Un PIN de 6-8 dígitos no predecible, o huella dactilar',
          'El nombre de tu mascota como patrón de desbloqueo'
        ],
        correct: 2,
        explanation: 'Un PIN largo y aleatorio o la huella dactilar ofrecen buena seguridad. Los PINs simples como 1234 son los primeros que se prueban si alguien intenta entrar en tu móvil.'
      },
      {
        q: '¿Qué es el ransomware?',
        options: [
          'Un tipo de antivirus que pide suscripción',
          'Un malware que cifra tus archivos y pide dinero para recuperarlos',
          'Un correo no deseado con publicidad',
          'Una app que ralentiza el móvil con publicidad'
        ],
        correct: 1,
        explanation: 'El ransomware cifra tus archivos y pide un rescate (ransom en inglés) para darles la clave. La mejor protección es tener copias de seguridad actualizadas.'
      },
      {
        q: '¿Cuál de estas señales puede indicar que tu móvil tiene malware?',
        options: [
          'Que la batería dura menos que cuando era nuevo',
          'Que aparecen apps que tú no instalaste y el consumo de datos aumentó sin razón',
          'Que el móvil va un poco más lento con muchas apps abiertas',
          'Que recibes muchas notificaciones de tus apps'
        ],
        correct: 1,
        explanation: 'Apps desconocidas y consumo anómalo de datos son señales claras de malware. El software malicioso suele ejecutarse en segundo plano enviando datos o descargando contenido.'
      },
      {
        q: 'Siguiendo la regla 3-2-1 de copias de seguridad, ¿cuántas copias deberías tener?',
        options: [
          '1 copia en el mismo dispositivo es suficiente',
          '2 copias, ambas en la nube',
          '3 copias en al menos 2 soportes diferentes, una fuera de casa',
          '5 copias, todas en discos duros externos'
        ],
        correct: 2,
        explanation: 'La regla 3-2-1: 3 copias de tus datos, en 2 soportes distintos (ej: nube + disco duro), con 1 copia fuera de tu ubicación principal (la nube cumple esto).'
      }
    ]
  },
  {
    id: 'privacy',
    title: 'Privacidad y redes sociales',
    icon: '👁️',
    desc: 'Controla quién ve tu información, configura la privacidad y cuida tu huella digital.',
    lessons: [
      {
        id: 'pv1',
        title: 'Tu huella digital',
        html: `
          <h3>Tu huella digital</h3>
          <p class="intro">Todo lo que haces en internet deja un rastro permanente: las páginas que visitas, lo que publicas, las fotos que subes, los comentarios que escribes, las búsquedas que haces. Ese rastro es tu huella digital.</p>
          <p>Hay dos tipos de huella digital:</p>
          <div class="tip-block">
            <div class="tip-label">📌 Huella activa</div>
            <p>Lo que tú publicas y compartes conscientemente: fotos, comentarios, likes, registros en webs, publicaciones en redes sociales.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">📌 Huella pasiva</div>
            <p>Lo que se recopila sin que lo notes activamente: las webs que visitas, cuánto tiempo las ves, tu ubicación aproximada, tus búsquedas, las cookies, las apps que usas y cuándo.</p>
          </div>
          <p>¿Por qué importa?</p>
          <ul class="check-list">
            <li>Lo que publicas puede permanecer en internet para siempre, incluso si lo borras</li>
            <li>Las empresas usan tus datos para mostrarte publicidad personalizada</li>
            <li>Futuros empleadores, instituciones o desconocidos pueden buscar tu nombre online</li>
            <li>Los estafadores usan información pública para hacer sus engaños más convincentes</li>
          </ul>
          <div class="tip-block danger">
            <div class="tip-label">⛔ La prueba del futuro</div>
            <p>Antes de publicar algo, pregúntate: ¿Estaría cómodo/a si mi jefe, mis padres, o cualquier desconocido viera esto en 10 años? Si la respuesta es "no", mejor no publicarlo.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💡 Ejercicio práctico</div>
            <p>Busca tu propio nombre y apellidos en Google. Lo que aparezca es lo que cualquier persona puede saber de ti ahora mismo sin esfuerzo.</p>
          </div>
        `
      },
      {
        id: 'pv2',
        title: 'Configura tu privacidad en redes sociales',
        html: `
          <h3>Configura tu privacidad en redes sociales</h3>
          <p class="intro">Por defecto, muchas redes sociales muestran tu información al mayor número de personas posible — eso les interesa a ellas, no a ti. Cambiar la configuración de privacidad es sencillo y muy importante.</p>
          <p>Acciones que deberías hacer hoy mismo:</p>
          <ul class="check-list">
            <li>Pon tu perfil en <strong>privado</strong> para que solo tus amigos/seguidores aprobados vean tu contenido</li>
            <li>Revisa qué información aparece en tu perfil público: número de teléfono, ciudad, lugar de trabajo, fecha de nacimiento</li>
            <li>Desactiva la geolocalización en las fotos que publicas (revela dónde vives o trabajas)</li>
            <li>Revisa qué aplicaciones tienen acceso a tu cuenta y elimina las que no uses</li>
            <li>Desactiva el reconocimiento facial si la plataforma lo usa</li>
          </ul>
          <div class="example-box">Dónde encontrar la configuración de privacidad:
Instagram: Configuración → Privacidad → Cuenta privada
Facebook: Configuración → Privacidad → ¿Quién puede ver tus publicaciones?
TikTok: Perfil → Configuración → Privacidad</div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ Datos que nunca deberías publicar</div>
            <p>Número de teléfono completo · Dirección de casa · Fotos de tu DNI, pasaporte o documentos · Tu rutina diaria detallada · Fotos que muestren el número de tu casa o tu matrícula</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Cuidado con las fotos de vacaciones</div>
            <p>Publicar fotos de vacaciones en tiempo real indica que tu casa está vacía. Espera a volver para compartirlas.</p>
          </div>
        `
      },
      {
        id: 'pv3',
        title: 'Datos personales y formularios online',
        html: `
          <h3>Datos personales y formularios online</h3>
          <p class="intro">Cada vez que rellenas un formulario o te registras en una web, estás compartiendo datos personales. Con el tiempo, eso suma muchísima información dispersa por cientos de empresas.</p>
          <ul class="check-list">
            <li>Antes de registrarte, pregúntate: ¿realmente necesito esta cuenta?</li>
            <li>Lee al menos por encima a qué te comprometes al aceptar los términos</li>
            <li>Usa un correo secundario para webs de poca confianza o tiendas ocasionales</li>
            <li>Rellena solo los campos obligatorios (marcados con *)</li>
            <li>Busca el botón "Gestionar cookies" y rechaza todas excepto las esenciales</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">🍪 Qué son las cookies de rastreo</div>
            <p>Las cookies de seguimiento son pequeños archivos que registran tus visitas a webs y permiten a las empresas seguirte por toda internet para mostrarte anuncios personalizados. Puedes rechazarlas sin que la web deje de funcionar.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ El correo secundario</div>
            <p>Crea una cuenta de correo adicional (Gmail, Outlook — es gratis) específicamente para registrarte en webs que no son esenciales. Así mantienes tu correo principal limpio y protegido.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ Nunca en formularios no oficiales</div>
            <p>Número completo del DNI · Número de tarjeta de crédito en webs sin https · Contraseñas · Número completo de la Seguridad Social</p>
          </div>
        `
      },
      {
        id: 'pv4',
        title: 'Tus derechos digitales: el RGPD',
        html: `
          <h3>Tus derechos digitales: el RGPD</h3>
          <p class="intro">En Europa existe una ley que protege tus datos personales: el Reglamento General de Protección de Datos (RGPD). Esta ley te da derechos reales sobre la información que las empresas tienen de ti.</p>
          <p>Tus derechos principales:</p>
          <div class="tip-block">
            <div class="tip-label">👁 Derecho de acceso</div>
            <p>Puedes pedir a cualquier empresa qué datos tienen sobre ti. Tienen obligación de responderte.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">✏ Derecho de rectificación</div>
            <p>Si los datos que tienen de ti son incorrectos o están desactualizados, puedes exigir que los corrijan.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">🗑 Derecho al olvido</div>
            <p>Puedes pedir que eliminen tus datos cuando ya no sean necesarios, si retiras tu consentimiento, o si fueron recopilados de forma ilegal.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">🚫 Derecho de oposición</div>
            <p>Puedes oponerte a que usen tus datos para publicidad o para elaborar un perfil sobre ti.</p>
          </div>
          <div class="tip-block warn">
            <div class="tip-label">⚠ Cómo ejercer tus derechos</div>
            <p>Escribe a la empresa a través de su formulario de privacidad o correo del Delegado de Protección de Datos (DPD). Si no responden, puedes reclamar ante la Agencia Española de Protección de Datos (AEPD).</p>
          </div>
          <div class="example-box">Ejemplo: quieres que una tienda online borre tus datos:
1. Busca en su web: "Política de privacidad" o "Contacto DPD"
2. Envía un correo solicitando el ejercicio del derecho de supresión
3. Tienen 30 días para responder
4. Si no responden → puedes denunciar en aepd.es</div>
        `
      },
      {
        id: 'pv5',
        title: 'Privacidad en el trabajo y los estudios',
        html: `
          <h3>Privacidad en el trabajo y los estudios</h3>
          <p class="intro">Usar dispositivos del trabajo o de tu centro educativo implica reglas especiales. Lo que haces en esos dispositivos puede ser visible para tu empresa o institución.</p>
          <div class="tip-block warn">
            <div class="tip-label">⚠ Qué puede ver tu empresa en un dispositivo de trabajo</div>
            <p>En dispositivos corporativos, la empresa puede monitorizar el uso, ver los sitios visitados, leer correos del trabajo e incluso ver el contenido de los archivos. Esto es legal si está en el contrato o el reglamento.</p>
          </div>
          <ul class="check-list">
            <li>No uses el email o dispositivo del trabajo para asuntos personales</li>
            <li>No guardes fotos u archivos personales en dispositivos corporativos</li>
            <li>No accedas a redes sociales personales desde el navegador del trabajo</li>
            <li>Cierra sesión siempre al terminar de trabajar en un ordenador compartido</li>
          </ul>
          <div class="tip-block">
            <div class="tip-label">📚 En centros educativos</div>
            <p>Las tablets o portátiles del centro pueden tener software de control parental o monitorización. El centro puede ver lo que haces en su red WiFi. Usa los dispositivos escolares solo para fines educativos.</p>
          </div>
          <div class="tip-block danger">
            <div class="tip-label">⛔ El error más común</div>
            <p>Permanecer conectado a tus cuentas personales (Gmail, Instagram...) en un ordenador compartido o del trabajo. Cualquiera que lo use después podrá acceder a tu cuenta.</p>
          </div>
          <div class="tip-block">
            <div class="tip-label">💡 Modo incógnito: para qué sirve y para qué NO</div>
            <p>El modo incógnito no guarda historial ni cookies en TU dispositivo, pero la empresa, el centro educativo o tu proveedor de internet SÍ pueden seguir viendo lo que haces. No es anonimato total.</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        q: '¿Qué es la huella digital pasiva?',
        options: [
          'Las fotos y comentarios que publicas en redes sociales',
          'Los datos que se recopilan de ti sin que los publiques conscientemente',
          'Tu firma digital en documentos oficiales electrónicos',
          'El historial que tú guardas en tus marcadores del navegador'
        ],
        correct: 1,
        explanation: 'La huella pasiva incluye datos recopilados automáticamente sin acción directa tuya: historial de navegación, cookies, ubicación, apps usadas, tiempo de uso...'
      },
      {
        q: '¿Cuál es la primera medida de privacidad en redes sociales?',
        options: [
          'Borrar todas tus fotos antiguas para empezar desde cero',
          'Poner el perfil en privado para controlar quién ve tu contenido',
          'Cambiar tu nombre por uno falso para el anonimato',
          'Desactivar todas las notificaciones de la app'
        ],
        correct: 1,
        explanation: 'Un perfil privado significa que solo los seguidores que tú apruebes pueden ver lo que publicas. Es la medida más básica e importante para proteger tu contenido.'
      },
      {
        q: '¿Qué son las cookies de rastreo?',
        options: [
          'Archivos que mejoran la velocidad de carga de la web',
          'Archivos que guardan tu contraseña para recordarla después',
          'Archivos que permiten a las empresas seguirte por diferentes webs y crear tu perfil publicitario',
          'Un tipo de virus que se instala sin permiso'
        ],
        correct: 2,
        explanation: 'Las cookies de rastreo registran tu actividad en distintas webs para crear un perfil y mostrarte anuncios personalizados. Puedes rechazarlas en el aviso de cookies de cada sitio web.'
      },
      {
        q: '¿Qué es el "derecho al olvido" del RGPD?',
        options: [
          'El derecho a que Google elimine todos tus datos de internet automáticamente',
          'El derecho a pedir a una empresa que borre los datos que tienen sobre ti',
          'El derecho a usar internet de forma anónima',
          'El derecho a que olviden tus deudas tras 5 años'
        ],
        correct: 1,
        explanation: 'El derecho al olvido (o supresión) te permite pedir a empresas que eliminen tus datos personales cuando ya no son necesarios, retiras el consentimiento o fueron recopilados ilegalmente.'
      },
      {
        q: '¿Cuál de estos datos es más peligroso publicar en un perfil público de red social?',
        options: [
          'Tu color favorito y la serie que estás viendo',
          'El nombre de tu equipo de fútbol y tu cantante preferido',
          'Tu dirección exacta de casa y a qué hora sales cada día',
          'Que te gusta el senderismo y la fotografía'
        ],
        correct: 2,
        explanation: 'La dirección de casa y la rutina diaria permiten a un desconocido saber dónde vives, cuándo no estás en casa o localizarte físicamente. Es información que puede usarse para robos o acoso.'
      },
      {
        q: '¿Para qué NO sirve el modo incógnito del navegador?',
        options: [
          'Para que el navegador no guarde el historial en tu dispositivo',
          'Para que no se guarden las cookies de sesión al cerrar',
          'Para ocultar tu actividad a tu empresa, centro educativo o proveedor de internet',
          'Para no guardar los datos de formularios que rellenas'
        ],
        correct: 2,
        explanation: 'El modo incógnito solo evita que el historial se guarde en TU dispositivo. Tu empresa, institución o proveedor de internet pueden seguir viendo los sitios que visitas.'
      },
      {
        q: 'Estás de vacaciones. ¿Cuándo es más seguro publicar las fotos en redes sociales?',
        options: [
          'En tiempo real, para que tus amigos lo vivan contigo',
          'Al día siguiente de cada actividad',
          'Cuando hayas vuelto a casa de las vacaciones',
          'Antes de salir de viaje, para generar expectativa'
        ],
        correct: 2,
        explanation: 'Publicar fotos de vacaciones en tiempo real anuncia que tu casa está vacía. Es mejor esperar a volver para compartirlas sin ese riesgo.'
      },
      {
        q: 'Usas el ordenador del trabajo para entrar en tu correo personal. ¿Qué problema puede suponer?',
        options: [
          'Ninguno, el trabajo no tiene derecho a ver nada tuyo',
          'La empresa podría monitorizar ese uso y ver tu actividad personal',
          'Solo es un problema si navegas por redes sociales',
          'Solo afecta si usas el WiFi del trabajo, no el cable'
        ],
        correct: 1,
        explanation: 'En dispositivos corporativos, la empresa puede tener software de monitorización que registra la actividad. Es legal si está reflejado en el contrato o reglamento interno.'
      }
    ]
  }
];
