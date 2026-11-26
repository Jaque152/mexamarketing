export type Language = "es" | "en";

export const dictionaries = {
  es: {
    header: {
      ticker: [
        "Diseño con visión digital",
        "Atención 100% en línea",
        "Estudio digital · CDMX",
        "Web · Ecommerce · Marketing",
      ],
      nav: [
        { href: "/", label: "Inicio" },
        { href: "/servicios", label: "Servicios" },
        { href: "/#proceso", label: "Nuestro proceso" },
        { href: "/contacto", label: "Contacto" },
      ],
      cta: "Hablemos de tu próximo proyecto",
      cartAria: "Abrir carrito",
      menuAria: "Abrir menú de navegación",
      contactEmail: "support@mexamarketing.com.mx",
    },

    footer: {
      legal: [
        "Política de privacidad",
        "Términos y condiciones",
        "Política de cancelaciones y reembolsos",
      ],
      contactEyebrow: "Contáctanos",
      addressEyebrow: "Dónde estamos",
      addressText:
        "Boulevard Adolfo López Mateos 2165, Interior 607A Oficina 607A-B Piso 6, Colonia Los Alpes, Alcaldía Álvaro Obregón, C.P. 01010, Ciudad de México",
      copyright:
        "© 2026 mexamarketing.com.mx — Creatividad y tecnología desde México.",
      studio: "Estudio digital",
    },

    hero: {
      eyebrow: "Diseño y marketing — CDMX",
      est: "Est. 2026 — ©",
      weCreate: "Creamos",
      rotatingWords: [
        "Landing pages",
        "Tiendas en línea",
        "Plataformas web",
        "Identidades digitales",
        "Estrategias ecommerce",
      ],
      titlePart1: "Mexa",
      titlePart2: " Marketing",
      deliveryText:
        "Creatividad y tecnología,\ncon atención 100% en línea.",
    },

    about: {
      eyebrow: "Conócenos",
      titlePart1: "Impulsa tu",
      titlePart2: "próxima idea digital.",
      p1:
        "Combinamos diseño y tecnología para ayudar a emprendedores, marcas y empresas a construir una presencia digital profesional y con identidad propia.",
      p2:
        "Transformamos tus ideas en experiencias digitales funcionales, modernas y listas para evolucionar junto con tu negocio. Trabajamos de forma completamente remota, con una metodología ágil y accesible que nos permite colaborar contigo desde cualquier lugar.",
      ctaBtn: "Conoce más",
      servicesIncludedEyebrow: "Áreas de especialidad",
      servicesList: [
        "Diseño y desarrollo web",
        "Creación de comercios online",
        "Sistemas web personalizados",
        "Diseño de identidad de marca",
        "Mejora y optimización de sitios",
      ],
      deliveredBadgeNum: "+200",
      deliveredBadgeText: "proyectos completados",
      onlineBadgeLine1: "100%",
      onlineBadgeLine2: "en línea",
    },

    services: {
      eyebrow: "Nuestra especialidad",
      title: "Diseño y estrategia para impulsar tu negocio.",
      desc:
        "Combinamos tecnología, creatividad y facilidad de uso para crear soluciones digitales atractivas y funcionales para cada marca.",
      items: [
        {
          n: "01",
          title: "Diseño web",
          desc:
            "Sitios profesionales hechos a la medida de tu negocio, con diseño actual y una metodología de trabajo en línea.",
        },
        {
          n: "02",
          title: "Tiendas online",
          desc:
            "Comercios electrónicos con gestión de productos, carrito de compra, opciones de pago y herramientas administrativas.",
        },
        {
          n: "03",
          title: "Plataformas web",
          desc:
            "Portales inmobiliarios, bolsas de trabajo y sistemas educativos diseñados de acuerdo con tus requerimientos.",
        },
        {
          n: "04",
          title: "Marca + Web",
          desc:
            "Identidad visual y presencia web en una misma propuesta, adaptadas a las necesidades de cada proyecto.",
        },
        {
          n: "05",
          title: "Web + Marketing",
          desc:
            "Sitios web que integran posicionamiento SEO, herramientas de publicidad y medición de resultados digitales.",
        },
      ],
    },

    process: {
      eyebrow: "Nuestro proceso",
      titlePart1: "De la idea al",
      titlePart2: "resultado",
      desc:
        "Trabajamos con un proceso claro y estructurado que lleva tu idea hacia una experiencia digital funcional, con comunicación y seguimiento en cada etapa del proyecto.",
      steps: [
        {
          n: "01",
          title: "Estrategia inicial",
          desc:
            "Conocemos tu negocio, definimos tus metas e identificamos lo que necesita tu audiencia.",
        },
        {
          n: "02",
          title: "Diseño creativo",
          desc:
            "Creamos una propuesta visual alineada con la identidad y los objetivos de tu marca.",
        },
        {
          n: "03",
          title: "Desarrollo",
          desc:
            "Construimos una solución optimizada, funcional y lista para evolucionar con tu negocio.",
        },
        {
          n: "04",
          title: "Publicación",
          desc:
            "Ponemos tu proyecto en línea, revisamos su funcionamiento y mantenemos el acompañamiento.",
        },
      ],
      ctaBtn: "Da el siguiente paso con Mexa",
      orbitCenterText: "Empezar",
    },

    store: {
      allFilter: "Todos los planes",
      plansCountLabel: "planes",
      cardDetails: "Ver detalles",
      cardHire: "Seleccionar plan",
      cardIncludes: "Incluye",
      cardTotalIva: "Importe + IVA",
      addedToastTitle: "Agregado al carrito",
      viewCartBtn: "Ver carrito",
    },

    cart: {
      title: "Mi carrito",
      selection: "Tu selección de servicios",
      emptyTitle: "Tu carrito está vacío",
      emptyDesc:
        "Descubre nuestras soluciones y elige el plan que mejor se adapte a tu proyecto.",
      viewServices: "Conocer servicios",
      subtotal: "Subtotal",
      total: "Total a pagar",
      checkoutBtn: "Ir a pagar",
      clearBtn: "Vaciar carrito",
      removeAria: "Eliminar producto",
    },

    contact: {
      fullName: "Nombre completo",
      namePlaceholder: "Ingresa tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "nombre@correo.com",
      phone: "Teléfono de contacto",
      phonePlaceholder: "+52 ...",
      subject: "Asunto",
      subjectPlaceholder: "Escribe el tema de tu consulta",
      message: "Tu mensaje",
      msgPlaceholder: "Cuéntanos qué tienes en mente para tu proyecto...",
      submitBtn: "Enviar consulta",
      sending: "Enviando...",
      errName: "Introduce un nombre válido",
      errEmail: "Introduce un correo válido",
      errMsg: "Describe tu solicitud con al menos 5 caracteres",
      toastTitle: "Revisa tus datos",
      toastDesc: "Algunos campos necesitan que revises la información.",
      sentToastTitle: "Mensaje enviado",
      sentToastDesc: "Gracias por escribirnos. Nuestro equipo te contactará pronto.",
      successTitle: "¡Gracias por escribirnos!",
      successDesc:
        "Recibimos tu consulta. En Mexa Marketing revisaremos los detalles de tu proyecto y te contactaremos para preparar una propuesta a tu medida.",
      sendAnother: "Enviar otra consulta",
    },

    checkout: {
      eyebrow: "Finaliza tu compra",
      title: "Confirma tu compra",
      contactSec: "Datos de contacto",
      billingSec: "Datos de facturación",
      paymentSec: "Datos de pago",
      name: "Nombre",
      lastName: "Apellidos",
      company: "Empresa (opcional)",
      companyPlaceholder: "Ingresa el nombre de tu empresa",
      rfc: "RFC (opcional)",
      address: "Dirección",
      addressPlaceholder: "Calle, número y referencia",
      city: "Ciudad o municipio",
      state: "Estado",
      zip: "Código postal",
      country: "País",
      demoNotice:
        "Revisa el importe y los datos de pago antes de confirmar la operación.",
      cardNumber: "Número de tarjeta",
      cardName: "Nombre del titular",
      cardNamePlaceholder: "Nombre tal como aparece en la tarjeta",
      exp: "Vencimiento",
      cvc: "CVC / CVV",
      notes: "Notas de la compra (opcional)",
      notesPlaceholder:
        "Añade cualquier información que debamos conocer sobre tu pedido...",
      summaryEyebrow: "Resumen de compra",
      processing: "Procesando pago",
      placeOrder: "Confirmar y pagar",
      protected: "Procesamiento de pago",
      requiredErr: "Completa este campo",
      invalidEmail: "Ingresa un correo válido",
      digits5: "Ingresa 5 dígitos",
      incompleteNum: "Número de tarjeta incompleto",
      toastReview: "Revisa tu información",
      toastReviewDesc: "Completa los campos requeridos para continuar.",
      toastConfirmed: "Pago confirmado",
      toastFolio: "Folio",
      successThankYou: "¡Gracias por tu compra!",
      successDesc:
        "Tu pago ha sido confirmado. El equipo de Mexa Marketing se pondrá en contacto contigo para coordinar tu proyecto y definir los próximos pasos.",
      totalPaid: "Total pagado",
      exploreMore: "Conocer más servicios",
      backHome: "Volver al inicio",
      emptyTitle: "Tu carrito no tiene productos",
      emptyDesc:
        "Elige uno de nuestros servicios para comenzar con el proceso de compra.",
      viewServices: "Ver servicios",
    },

    contactPage: {
      eyebrow: "¿Creamos algo juntos?",
      titlePart1: "Hable",
      titlePart2: "mos",
      desc:
        "Si tienes una idea por desarrollar, un proyecto en curso o buscas información sobre nuestros servicios, en Mexa Marketing queremos conocerte. Envíanos tus datos y diseñaremos una propuesta para tus necesidades.",
      payBtn: "Pagar con folio",
      detailsLabelPhone: "Teléfono",
      detailsLabelEmail: "Correo electrónico",
      detailsLabelAddress: "Domicilio",
    },

    servicesPage: {
      eyebrow: "Servicios digitales",
      titlePart1: "Soluciones digitales que impulsan tu",
      titlePart2: "marca.",
      desc:
        "Encuentra el plan que mejor encaje con las necesidades y la etapa de tu proyecto. Nuestras opciones incluyen desarrollo profesional, servicio en línea y precios establecidos en pesos mexicanos.",
    },

    customPayment: {
      title1: "Realiza tu",
      title2: "Pago por folio",
      desc:
        "Ingresa los datos de tu proyecto, el folio de referencia y el importe acordado previamente para generar tu pago.",
      nameLabel: "Nombre completo",
      emailLabel: "Correo electrónico",
      refLabel: "Folio de referencia",
      amountLabel: "Monto acordado",
      button: "Continuar al pago",
      note1: "Importante:",
      note2: "Los montos capturados no incluyen el IVA.",
      errName: "Indica el nombre del cliente",
      errEmail: "Introduce un correo válido",
      errRef: "Ingresa el folio o concepto de pago",
      errAmount: "Ingresa un monto válido",
      toastAdded: "Pago agregado al carrito",
    },
  },

  en: {
    header: {
      ticker: [
        "Design with a digital vision",
        "100% Online Service",
        "Digital Studio · Mexico City",
        "Web · Ecommerce · Marketing",
      ],
      nav: [
        { href: "/", label: "Home" },
        { href: "/servicios", label: "Services" },
        { href: "/#proceso", label: "Our Process" },
        { href: "/contacto", label: "Contact" },
      ],
      cta: "Let's talk about your project",
      cartAria: "Open shopping cart",
      menuAria: "Open navigation menu",
      contactEmail: "support@mexamarketing.com.mx",
    },

    footer: {
      legal: [
        "Privacy Notice",
        "Terms and Conditions",
        "Cancellation and Refund Policy",
      ],
      contactEyebrow: "Contact Us",
      addressEyebrow: "Where to Find Us",
      addressText:
        "Boulevard Adolfo López Mateos 2165, Interior 607A Oficina 607A-B Piso 6, Colonia Los Alpes, Alcaldía Álvaro Obregón, C.P. 01010, Ciudad de México",
      copyright:
        "© 2026 mexamarketing.com.mx — Creativity and technology from Mexico.",
      studio: "Digital Studio",
    },

    hero: {
      eyebrow: "Design & Marketing — Mexico City",
      est: "Est. 2026 — ©",
      weCreate: "We create",
      rotatingWords: [
        "Landing pages",
        "Online stores",
        "Web platforms",
        "Brand identities",
        "Ecommerce strategies",
      ],
      titlePart1: "Mexa",
      titlePart2: " Marketing",
      deliveryText:
        "Creativity and technology,\nwith fully online service.",
      ctaBtn: "Let's get started",
    },

    about: {
      eyebrow: "Meet the studio",
      titlePart1: "Power your next",
      titlePart2: "digital idea.",
      p1:
        "We combine design and technology to help entrepreneurs, brands, and companies build a professional digital presence with its own identity.",
      p2:
        "We transform ideas into functional, modern digital experiences ready to evolve with your business. Our fully remote approach enables us to collaborate with you through an agile and accessible process, wherever you are.",
      ctaBtn: "Learn more",
      servicesIncludedEyebrow: "Our areas of expertise",
      servicesList: [
        "Web design and development",
        "Online shop development",
        "Tailored web systems",
        "Brand identity design",
        "Website improvement and optimization",
      ],
      deliveredBadgeNum: "+200",
      deliveredBadgeText: "delivered projects",
      onlineBadgeLine1: "100%",
      onlineBadgeLine2: "online",
    },

    services: {
      eyebrow: "Our expertise",
      title: "Design and strategy to move your brand forward.",
      desc:
        "We blend technology, creativity, and usability to build engaging, functional digital solutions for every brand.",
      items: [
        {
          n: "01",
          title: "Web Design",
          desc:
            "Professional websites tailored to your business, with a contemporary look and a fully online development process.",
        },
        {
          n: "02",
          title: "Online Stores",
          desc:
            "Ecommerce solutions with shopping carts, payment options, product management, and administrative tools.",
        },
        {
          n: "03",
          title: "Web Platforms",
          desc:
            "Real estate portals, job boards, and educational systems tailored to your project requirements.",
        },
        {
          n: "04",
          title: "Brand + Website",
          desc:
            "Visual identity and web presence in one integrated proposal, adapted to the needs of each project.",
        },
        {
          n: "05",
          title: "Web + Marketing",
          desc:
            "Websites with integrated SEO, advertising tools, and digital performance measurement from the start.",
        },
      ],
    },

    process: {
      eyebrow: "Our process",
      titlePart1: "From idea to",
      titlePart2: "results",
      desc:
        "Our structured process takes your idea from concept to a functional digital experience, with clear communication and progress updates at every stage of your project.",
      steps: [
        {
          n: "01",
          title: "Initial Strategy",
          desc:
            "We get to know your business, define your goals, and identify your audience's needs.",
        },
        {
          n: "02",
          title: "Creative Design",
          desc:
            "We craft a visual direction aligned with your brand's identity and objectives.",
        },
        {
          n: "03",
          title: "Development",
          desc:
            "We build an optimized, functional solution ready to evolve with your business.",
        },
        {
          n: "04",
          title: "Launch",
          desc:
            "We bring your project online, review its performance, and continue supporting you.",
        },
      ],
      ctaBtn: "Take the next step with Mexa",
      orbitCenterText: "Start",
    },

    store: {
      allFilter: "All plans",
      plansCountLabel: "plans",
      cardDetails: "View details",
      cardHire: "Select plan",
      cardIncludes: "Includes",
      cardTotalIva: "Price + Tax",
      addedToastTitle: "Added to your cart",
      viewCartBtn: "View cart",
    },

    cart: {
      title: "My Cart",
      selection: "Your selected services",
      emptyTitle: "Your cart is currently empty",
      emptyDesc:
        "Discover our services and choose the plan that best fits your digital project.",
      viewServices: "Discover services",
      subtotal: "Subtotal",
      total: "Total to pay",
      checkoutBtn: "Proceed to payment",
      clearBtn: "Clear cart",
      removeAria: "Delete product",
    },

    contact: {
      fullName: "Full name",
      namePlaceholder: "Type your name",
      email: "Email address",
      emailPlaceholder: "name@email.com",
      phone: "Contact phone",
      phonePlaceholder: "+1 ...",
      subject: "Subject",
      subjectPlaceholder: "Enter the topic of your inquiry",
      message: "Your message",
      msgPlaceholder: "Tell us what you have in mind for your project...",
      submitBtn: "Send inquiry",
      sending: "Sending...",
      errName: "Provide a valid name",
      errEmail: "Provide a valid email address",
      errMsg: "Describe your request using at least 5 characters",
      toastTitle: "Review your details",
      toastDesc: "Some fields require your attention.",
      sentToastTitle: "Message sent",
      sentToastDesc: "Thanks for writing to us. Our team will be in touch soon.",
      successTitle: "Thank you for contacting us!",
      successDesc:
        "We've received your inquiry. Mexa Marketing will review your project details and contact you to prepare a tailored proposal.",
      sendAnother: "Send another inquiry",
    },

    checkout: {
      eyebrow: "Finalize Your Purchase",
      title: "Confirm Your Purchase",
      contactSec: "Contact Details",
      billingSec: "Billing Details",
      paymentSec: "Payment Details",
      name: "First name",
      lastName: "Surname",
      company: "Company (optional)",
      companyPlaceholder: "Type your company name",
      rfc: "Tax ID / RFC (optional)",
      address: "Address",
      addressPlaceholder: "Street, number, and additional details",
      city: "City",
      state: "State / Province",
      zip: "Postal Code",
      country: "Country",
      demoNotice:
        "Review the amount and payment details before confirming the transaction.",
      cardNumber: "Card number",
      cardName: "Name on card",
      cardNamePlaceholder: "Name as displayed on the card",
      exp: "Expiry date",
      cvc: "CVC / CVV",
      notes: "Purchase notes (optional)",
      notesPlaceholder:
        "Add any details we should know about your order...",
      summaryEyebrow: "Order Summary",
      processing: "Processing payment",
      placeOrder: "Confirm and pay",
      protected: "Payment processing",
      requiredErr: "Complete this field",
      invalidEmail: "Provide a valid email",
      digits5: "Enter 5 digits",
      incompleteNum: "Incomplete card number",
      toastReview: "Review your details",
      toastReviewDesc: "Complete the required fields to continue.",
      toastConfirmed: "Payment confirmed",
      toastFolio: "Reference number",
      successThankYou: "Thank you for your purchase!",
      successDesc:
        "Your payment has been confirmed. The Mexa Marketing team will contact you to coordinate your project and define the next steps.",
      totalPaid: "Total paid",
      exploreMore: "Discover more services",
      backHome: "Back to home",
      emptyTitle: "Your cart is empty",
      emptyDesc:
        "Select one of our services to begin the purchase process.",
      viewServices: "View services",
    },

    contactPage: {
      eyebrow: "Let's create together",
      titlePart1: "Let's ",
      titlePart2: "talk",
      desc:
        "If you have an idea to develop, a project underway, or questions about our services, we'd love to hear from you at Mexa Marketing. Share your details and we'll prepare a proposal tailored to your needs.",
      payBtn: "Pay by reference",
      detailsLabelPhone: "Phone",
      detailsLabelEmail: "Email address",
      detailsLabelAddress: "Office address",
    },

    servicesPage: {
      eyebrow: "Digital Services",
      titlePart1: "Digital solutions designed to grow your",
      titlePart2: "brand.",
      desc:
        "Find the plan that best fits your project's needs and current stage. Our options include professional development, online service, and pricing in Mexican pesos.",
    },

    customPayment: {
      title1: "Make your",
      title2: "Reference Payment",
      desc:
        "Enter your project details, payment reference, and previously agreed amount to prepare your payment.",
      nameLabel: "Full name",
      emailLabel: "Email address",
      refLabel: "Payment reference",
      amountLabel: "Agreed payment amount",
      button: "Proceed to payment",
      note1: "Important:",
      note2: "Entered amounts do not include applicable tax (IVA).",
      errName: "Provide the client's name",
      errEmail: "Provide a valid email",
      errRef: "Enter the payment reference or description",
      errAmount: "Enter a valid payment amount",
      toastAdded: "Payment added to your cart",
    },
  },
};