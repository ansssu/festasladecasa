// App.tsx
import React, { useState, useEffect } from 'react';
// As importações do Stripe foram removidas para resolver o erro de compilação.
// Para uma integração real e segura com Stripe, você precisaria das bibliotecas oficiais
// @stripe/stripe-js e @stripe/react-stripe-js e um backend para processar pagamentos.

// Main App component
function App() {
  const [message, setMessage] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [cartPop, setCartPop] = useState(false); // Novo estado para a animação do carrinho
  const [isCartOpen, setIsCartOpen] = useState(false); // Estado para controlar a abertura/fecho do carrinho
  const [showCheckout, setShowCheckout] = useState(false); // Novo estado para controlar a exibição do checkout
  const [orderPlaced, setOrderPlaced] = useState(false); // Estado para a confirmação do pedido

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8); // Define quantos produtos por página

  // Define your products with categories
  const products = [
    { id: 'p1', name: 'Bolo de Chocolate', description: 'O clássico bolo de chocolate, rico e húmido, que lembra a infância.', price: '€25.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Bolo+Chocolate', category: 'Bolos' },
    { id: 'p2', name: 'Pastel de Nata', description: 'Autêntico pastel de nata, estaladiço e cremoso, um abraço em cada mordida.', price: '€1.50', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Pastel+Nata', category: 'Doces' },
    { id: 'p3', name: 'Croissant Simples', description: 'Croissant amanteigado e folhado, o carinho perfeito para o pequeno-almoço.', price: '€2.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Croissant', category: 'Pão & Salgados' },
    { id: 'p4', name: 'Empada de Frango', description: 'Deliciosa empada de frango caseira, feita com o tempero da vovó.', price: '€3.50', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Empada+Frango', category: 'Salgados' },
    { id: 'p5', name: 'Tarte de Maçã', description: 'Tarte tradicional de maçã com um toque de canela, conforto em cada pedaço.', price: '€18.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Tarte+Maçã', category: 'Bolos' },
    { id: 'p6', name: 'Bolo de Morango', description: 'Bolo fresco de morango com natas e fruta, a doçura da casa da avó.', price: '€28.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Bolo+Morango', category: 'Bolos' },
    { id: 'p7', name: 'Pão de Queijo', description: 'Pão de queijo quentinho e elástico, o sabor inconfundível do Brasil.', price: '€1.20', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Pao+Queijo', category: 'Salgados' },
    { id: 'p8', name: 'Brigadeiros', description: 'Doces brasileiros de chocolate cremosos, a alegria das festas em miniatura.', price: '€1.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Brigadeiros', category: 'Doces' },
    { id: 'p9', name: 'Bolo de Cenoura', description: 'Bolo de cenoura com cobertura de chocolate, pura felicidade caseira.', price: '€22.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Bolo+Cenoura', category: 'Bolos' },
    { id: 'p10', name: 'Salgadinho de Queijo', description: 'Mini salgadinho recheado com queijo, a delícia que acende memórias.', price: '€1.80', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Salgadinho+Queijo', category: 'Salgados' },
    { id: 'p11', name: 'Coxinha de Frango', description: 'Clássica coxinha de frango desfiado, o abraço quentinho da festa.', price: '€2.50', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Coxinha', category: 'Salgados' },
    { id: 'p12', name: 'Torta de Limão', description: 'Torta refrescante de limão com merengue, um toque de leveza e alegria.', price: '€16.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Torta+Limao', category: 'Doces' },
    { id: 'p13', name: 'Sonho', description: 'Doce frito polvilhado com açúcar e canela, um sonho bom para o seu dia.', price: '€1.75', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Sonho', category: 'Doces' },
    { id: 'p14', name: 'Pão Francês', description: 'Pão crocante, ideal para o café da manhã, com o sabor da simplicidade feliz.', price: '€0.80', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Pao+Frances', category: 'Pão & Salgados' },
    { id: 'p15', name: 'Quindim', description: 'Doce de coco e gema de ovo, vibrante e delicioso, como a luz do sol na mesa.', price: '€1.50', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Quindim', category: 'Doces' },
    { id: 'p16', name: 'Bolo de Coco', description: 'Bolo macio com coco ralado, a lembrança doce dos domingos em família.', price: '€20.00', imageUrl: 'https://placehold.co/400x300/FADCD9/BE123C?text=Bolo+Coco', category: 'Bolos' },
  ];

  const categories = ['Todos', 'Bolos', 'Doces', 'Salgados', 'Pão & Salgados'];

  // Testimonials with a slightly more varied array for carousel potential
  const testimonials = [
    { quote: "Os melhores doces que já provei! Cada mordida é um pedacinho do céu. As Festas lá de casa trazem o carinho em forma de bolo!", author: "Ana S." },
    { quote: "Festas lá de casa tornou-se o meu lugar favorito para todas as ocasiões especiais. Os bolos personalizados são obras de arte e incrivelmente deliciosos, com aquele gostinho de feito em casa.", author: "João D." },
    { quote: "Estou constantemente impressionado com a qualidade e frescura. Os croissants são divinos, verdadeiramente autênticos, parecem ter saído da cozinha da minha mãe.", author: "Sofia L." },
    { quote: "O pastel de nata é simplesmente perfeito! Crocante por fora e cremoso por dentro, exatamente como deve ser. É um abraço em forma de doce.", author: "Miguel R." },
    { quote: "A variedade de salgados é fantástica e a empada de frango é a melhor que já comi. Tudo feito com muito carinho, como se fosse para a nossa própria família!", author: "Patrícia G." },
  ];

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(product => product.category === selectedCategory);

  // Get current products for pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  // Calculate total pages
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Reset to first page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 3000);
  };

  const addToCart = (productToAdd, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prevCart, { ...productToAdd, quantity: quantity }];
      }
    });
    showMessage(`${quantity} x ${productToAdd.name} adicionado ao carrinho!`);
    setCartPop(true); // Ativa a animação do carrinho
    setTimeout(() => setCartPop(false), 300); // Desativa após 300ms
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
    showMessage('Item removido do carrinho.');
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('€', '')) * item.quantity, 0).toFixed(2);

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      showMessage("Seu carrinho está vazio. Adicione alguns mimos antes de finalizar!");
      return;
    }
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const handlePlaceOrder = (orderDetails) => {
    // Simular processamento do pedido
    console.log("Pedido finalizado:", orderDetails);
    setOrderPlaced(true);
    setCart([]); // Limpa o carrinho após o pedido
    setShowCheckout(false); // Fecha o checkout
    showMessage("Seu pedido foi feito com sucesso! Em breve, a alegria chega até você.");
    setTimeout(() => setOrderPlaced(false), 5000); // Remove a mensagem de confirmação após um tempo
  };

  const handleBackToCart = () => {
    setShowCheckout(false);
    setIsCartOpen(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-fuchsia-50 font-inter text-gray-800 text-center p-4">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 shadow-xl max-w-md w-full animate-fade-in-up">
          <h2 className="text-4xl font-playfair font-bold text-rose-700 mb-4">✨ Pedido Recebido com Carinho! ✨</h2>
          <p className="text-lg text-gray-700 mb-6">Agradecemos a sua preferência! Estamos a preparar tudo com o maior cuidado para que a sua festa lá de casa seja ainda mais doce.</p>
          <button
            onClick={() => window.location.reload()} // Recarrega a página para voltar ao início
            className="rounded-full bg-rose-600 px-8 py-3 text-lg font-semibold text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-400"
          >
            Voltar para o Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-fuchsia-50 font-inter text-gray-800 antialiased relative">
      {/* Overlay de granulado para textura sutil */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 bg-grain"></div>

      {/* Message Box */}
      {message && (
        <div className="fixed inset-x-0 top-0 z-50 flex justify-center p-4">
          <div className="rounded-lg bg-emerald-500 px-6 py-3 text-white shadow-xl">
            {message}
          </div>
        </div>
      )}

      {/* Header/Navigation - Otimizado para Mobile */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg shadow-lg">
        <nav className="container mx-auto flex flex-wrap items-center justify-between p-4">
          <a href="#" className="flex items-center space-x-2 text-xl sm:text-2xl font-playfair font-bold text-rose-600 tracking-tight flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25m0 0l-3-3m3 3l3-3m-3 3v2.25m-4.5 1.5H5.25A2.25 2.25 0 013 18V9.75m18 0V18A2.25 2.25 0 0118.75 21H16.5m-15-4.5h2.25m11.25-4.5h4.5m-15 3h7.5h3v-9h-9v9z" />
            </svg>
            <span>Festas lá de casa</span>
          </a>
          <button
            onClick={() => setIsCartOpen(true)} // Abre o carrinho
            className={`order-last sm:order-none rounded-full bg-rose-500 px-3 py-1.5 sm:px-4 sm:py-2 font-semibold text-white text-sm sm:text-base shadow-md focus:outline-none focus:ring-2 focus:ring-rose-400 transition duration-300 hover:shadow-lg ${cartPop ? 'animate-pop' : ''}`}
          >
            Carrinho ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
          <div className="w-full flex flex-col items-center space-y-2 mt-4 sm:w-auto sm:flex-row sm:space-x-6 sm:space-y-0 sm:mt-0">
            <NavLink to="#home">Início</NavLink>
            <NavLink to="#menu">Menu</NavLink> {/* Priorizando o menu */}
            <NavLink to="#highlights">Nossos Sabores</NavLink>
            <NavLink to="#about-us-new">Nossa História</NavLink>
            <NavLink to="#testimonials">Quem nos Ama</NavLink>
            <NavLink to="#contact">Fale Connosco</NavLink>
          </div>
        </nav>
      </header>

      {/* Main Content Area: Show Products or Checkout */}
      {showCheckout ? (
        // O componente Elements do Stripe.js React SDK foi removido aqui.
        // A lógica de pagamento agora usa inputs simples e é simulada.
        <CheckoutPage
          cartItems={cart}
          totalPrice={totalCartPrice}
          onPlaceOrder={handlePlaceOrder}
          onBackToCart={handleBackToCart}
          showMessage={showMessage} // Passando a função showMessage
        />
      ) : (
        <>
          {/* Layout 1: Visual Imersivo com Gradiente Orgânico e Tipografia Expressiva (Hero) */}
          <section id="home" className="relative flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden px-4 py-8">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-100 to-fuchsia-100 animate-gradient-shift"></div>
            <div className="absolute inset-0 z-0 opacity-30">
              <svg className="absolute top-1/4 left-0 w-1/3 h-auto text-pink-300 opacity-50 blur-3xl animate-blob-1" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M47.7,-46.9C59.9,-36.4,66.7,-18.2,64.2,-0.9C61.7,16.4,50,32.8,36.5,43.4C22.9,54,-0.4,58.8,-18.3,53.2C-36.1,47.7,-48.6,31.9,-53.4,14.6C-58.2,-2.7,-55.3,-21.5,-45.5,-34C-35.7,-46.5,-17.9,-52.7,0.1,-52.8C18.1,-52.9,36,-47.3,47.7,-46.9Z" transform="translate(100 100)" />
              </svg>
              <svg className="absolute bottom-1/3 right-0 w-1/4 h-auto text-fuchsia-300 opacity-50 blur-3xl animate-blob-2" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M60.6,-13.7C59.2,1.3,46.9,13.7,35,27.1C23.1,40.5,11.5,54.9,-1.9,56.7C-15.3,58.4,-30.7,47.5,-41,33.5C-51.4,19.5,-56.9,2.4,-54.6,-13.8C-52.4,-30.1,-42.4,-45.4,-28.1,-50.2C-13.7,-55,3.1,-49.2,16.8,-42.6C30.6,-36,41.2,-28.5,50.8,-20.9C60.5,-13.3,69.1,-5.7,60.6,-13.7Z" transform="translate(100 100)" />
              </svg>
            </div>

            <div className="relative z-10 p-6 text-center text-gray-900 md:p-10 max-w-5xl">
              <h1 className="mb-4 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-playfair font-extrabold leading-tight drop-shadow-md text-rose-700 animate-slide-in-top">
                Festas lá de casa: O Sabor do Afeto em Cada Pedacinho
              </h1>
              <p className="mb-8 text-lg sm:text-xl md:text-2xl max-w-4xl mx-auto drop-shadow-sm font-light text-gray-700 animate-slide-in-bottom delay-100">
                Preparamos com carinho as delícias que transformam qualquer momento em festa, com o verdadeiro sabor da tradição brasileira.
              </p>
              <a
                href="#menu"
                className="inline-block rounded-full bg-rose-600 px-8 py-3 text-lg sm:px-10 sm:py-4 sm:text-xl font-semibold text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-400 hover:shadow-2xl animate-fade-in-up delay-200"
              >
                Descubra o Nosso Menu de Amores
              </a>
            </div>
          </section>

          {/* Product Menu Section - Priorizado com paginação */}
          <section id="menu" className="container mx-auto py-12 sm:py-16 px-4">
            <h2 className="mb-6 sm:mb-8 text-center text-3xl sm:text-4xl font-playfair font-bold text-rose-700">Nosso Menu: Feito com Carinho para Você</h2>

            {/* Category Filters */}
            <div className="mb-8 sm:mb-12 flex flex-wrap justify-center gap-2 sm:gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-base sm:px-6 sm:py-2 sm:text-lg font-semibold transition duration-300 transform
                    ${selectedCategory === category
                      ? 'bg-rose-600 text-white shadow-lg scale-105'
                      : 'bg-white text-rose-700 hover:bg-rose-100 shadow-md hover:scale-100.5'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {currentProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="mt-12 flex justify-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => paginate(i + 1)}
                  className={`rounded-full px-4 py-2 font-semibold transition duration-300
                    ${currentPage === i + 1
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'bg-white text-rose-700 hover:bg-rose-100 shadow-sm'
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </section>

          {/* Call to Action / Newsletter Section - Priorizado */}
          <section className="bg-fuchsia-700 py-12 sm:py-16 px-4 text-white">
            <div className="container mx-auto text-center">
              <h2 className="mb-4 sm:mb-6 text-3xl sm:text-4xl font-playfair font-bold">Não Perca Nenhuma Novidade das Nossas Festas!</h2>
              <p className="mb-6 sm:mb-8 text-base sm:text-lg max-w-xl mx-auto">
                Subscreva a nossa newsletter para receber em primeira mão ofertas especiais, lançamentos e dicas para suas celebrações afetivas.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); showMessage('Obrigado por subscrever!'); e.target.reset(); }} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:gap-4">
                <input
                  type="email"
                  placeholder="O seu email"
                  className="flex-grow rounded-md border-transparent px-3 py-2.5 text-gray-900 focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-300 shadow-inner bg-white"
                  required
                />
                <button
                  type="submit"
                  className="rounded-md bg-white px-5 py-2.5 font-semibold text-fuchsia-700 shadow-xl transition duration-300 hover:bg-gray-100 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Quero Receber!
                </button>
              </form>
            </div>
          </section>

          {/* Layout 3: Blocos de Conteúdo Envolventes com Imagens e Texto Arrojados (Product Highlights) */}
          <section id="highlights" className="py-16 sm:py-20 px-4 bg-gradient-to-tr from-rose-50 to-fuchsia-50">
            <div className="container mx-auto space-y-16 sm:space-y-24">
              <h2 className="text-4xl sm:text-5xl font-playfair font-extrabold text-center text-rose-800 mb-12 sm:mb-16">Destaques que Aquecem o Coração</h2>

              {/* Brigadeiros Section */}
              <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 group bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="md:w-1/2 flex justify-center order-2 md:order-1">
                  <img
                    src="https://placehold.co/500x350/FCDFE2/BE123C?text=Brigadeiros"
                    alt="Image of Brigadeiros"
                    className="rounded-3xl shadow-xl transition-transform duration-500 group-hover:scale-105 w-full max-w-xs sm:max-w-md"
                  />
                </div>
                <div className="md:w-1/2 text-center md:text-left order-1 md:order-2 space-y-3 sm:space-y-4">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-playfair font-extrabold text-rose-800 leading-tight">Brigadeiros <span className="text-xl sm:text-2xl md:text-3xl block mt-1 sm:mt-2 text-fuchsia-500">A Ternura em Cada Bolinha</span></h3>
                  <p className="text-lg sm:text-2xl text-gray-700 max-w-lg md:max-w-none mx-auto">
                    Nossos brigadeiros, feitos com a receita original brasileira e muito afeto, são a certeza de um sorriso e de lembranças doces. Ideais para celebrar a vida.
                  </p>
                  <a href="#menu" className="inline-block mt-3 sm:mt-4 bg-rose-500 text-white px-6 py-2.5 rounded-full text-base sm:text-lg font-semibold hover:bg-rose-600 transition-colors duration-300 shadow-lg">Descubra Nossos Brigadeiros</a>
                </div>
              </div>

              {/* Salgadinhos Section */}
              <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 group bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="md:w-1/2 text-center md:text-right space-y-3 sm:space-y-4">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-playfair font-extrabold text-fuchsia-700 leading-tight">Salgadinhos <span className="text-xl sm:text-2xl md:text-3xl block mt-1 sm:mt-2 text-rose-800">A Festa que Começa no Sabor</span></h3>
                  <p className="text-lg sm:text-2xl text-gray-700 max-w-lg md:max-w-none ml-auto">
                    Nossas coxinhas crocantes, empadas e quibes são preparados artesanalmente, com o segredo de casa que faz toda a diferença. Sabores que convidam à celebração.
                  </p>
                  <a href="#menu" className="inline-block mt-3 sm:mt-4 bg-fuchsia-500 text-white px-6 py-2.5 rounded-full text-base sm:text-lg font-semibold hover:bg-fuchsia-600 transition-colors duration-300 shadow-lg">Veja Nossos Salgados</a>
                </div>
                <div className="md:w-1/2 flex justify-center">
                  <img
                    src="https://placehold.co/500x350/FADCD9/BE123C?text=Salgadinhos"
                    alt="Image of Salgadinhos"
                    className="rounded-3xl shadow-xl transition-transform duration-500 group-hover:scale-105 w-full max-w-xs sm:max-w-md"
                  />
                </div>
              </div>

              {/* Bolos Section */}
              <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 group bg-white/70 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="md:w-1/2 flex justify-center order-2 md:order-1">
                  <img
                    src="https://placehold.co/500x350/FADCD9/BE123C?text=Bolos+Decorados"
                    alt="Image of Decorated Cakes"
                    className="rounded-3xl shadow-xl transition-transform duration-500 group-hover:scale-105 w-full max-w-xs sm:max-w-md"
                  />
                </div>
                <div className="md:w-1/2 text-center md:text-left order-1 md:order-2 space-y-3 sm:space-y-4">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-playfair font-extrabold text-rose-800 leading-tight">Bolos <span className="text-xl sm:text-2xl md:text-3xl block mt-1 sm:mt-2 text-fuchsia-500">O Coração da Sua Celebração</span></h3>
                  <p className="text-lg sm:text-2xl text-gray-700 max-w-lg md:max-w-none mx-auto">
                    Nossos bolos são o ponto alto de cada festa, feitos para brilhar e criar memórias. Escolha o seu e celebre com todo o carinho das Festas lá de casa.
                  </p>
                  <a href="#menu" className="inline-block mt-3 sm:mt-4 bg-rose-500 text-white px-6 py-2.5 rounded-full text-base sm:text-lg font-semibold hover:bg-rose-600 transition-colors duration-300 shadow-lg">Conheça Nossos Bolos</a>
                </div>
              </div>
            </div>
          </section>

          {/* Layout 2: Fluxo Orgânico de Conteúdo com Camadas e Assimetria (Nossa Essência) - Moveu-se para baixo */}
          <section id="about-us-new" className="py-16 sm:py-20 px-4 bg-white relative overflow-hidden">
            {/* Adiciona formas de fundo orgânicas */}
            <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 bg-pink-100 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-fuchsia-100 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto relative z-10">
              <h2 className="text-4xl sm:text-5xl font-playfair font-bold text-center text-rose-700 mb-12 sm:mb-16">Nossa Essência: Receitas que Contam Histórias</h2>
              <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
                {/* Bloco de Texto Principal */}
                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-xl relative z-20 md:transform md:-rotate-2 md:translate-x-4 transition-transform duration-500 hover:scale-[1.01]">
                  <p className="text-lg sm:text-xl leading-relaxed text-gray-800">
                    Na Festas lá de casa, cada doce e salgado é feito com o amor e a tradição das receitas que passavam de geração em geração na nossa família. É a **culinária afetiva** que transforma cada mordida numa memória especial.
                  </p>
                </div>
                {/* Image of Traditional Confectionery */}
                <div className="flex justify-center md:justify-start">
                  <img
                    src="https://placehold.co/600x400/FCDFE2/BE123C?text=Confeitaria+Tradicional"
                    alt="Image of Traditional Confectionery"
                    className="rounded-2xl shadow-2xl relative z-10 w-full md:w-5/6 transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center mt-8 sm:mt-12 md:mt-24">
                {/* Image of Chef Producing */}
                <div className="flex justify-center md:justify-end order-2 md:order-1">
                  <img
                    src="https://placehold.co/600x400/FADCD9/BE123C?text=Chef+Produzindo"
                    alt="Image of Chef Producing"
                    className="rounded-2xl shadow-2xl relative z-10 w-full md:w-5/6 transition-transform duration-500 hover:scale-105 md:transform md:rotate-2 md:-translate-x-4"
                  />
                </div>
                {/* Bloco de Texto Secundário */}
                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-xl relative z-20 order-1 md:order-2 md:transform md:rotate-1 md:-translate-x-4 transition-transform duration-500 hover:scale-[1.01]">
                  <p className="text-lg sm:text-xl leading-relaxed text-gray-800">
                    Desde os ingredientes mais frescos até a dedicação artesanal, nosso compromisso é trazer o calor do lar e a **alegria das festas em família** para a sua mesa aqui em Portugal.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="bg-fuchsia-50 py-12 sm:py-16 px-4">
            <h2 className="mb-8 sm:mb-12 text-center text-3xl sm:text-4xl font-playfair font-bold text-fuchsia-700">Com Carinho dos Nossos Clientes</h2>
            <div className="container mx-auto grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  quote={testimonial.quote}
                  author={testimonial.author}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer id="contact" className="bg-rose-800 py-8 sm:py-12 px-4 text-white">
        <div className="container mx-auto grid gap-6 sm:gap-8 text-center md:grid-cols-3 md:text-left">
          {/* Logo and Tagline */}
          <div>
            <a href="#" className="flex items-center justify-center space-x-2 text-xl sm:text-2xl font-playfair font-bold text-rose-300 md:justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25m0 0l-3-3m3 3l3-3m-3 3v2.25m-4.5 1.5H5.25A2.25 2.25 0 013 18V9.75m18 0V18A2.25 2.25 0 0118.75 21H16.5m-15-4.5h2.25m11.25-4.5h4.5m-15 3h7.5h3v-9h-9v9z" />
            </svg>
            <span>Festas lá de casa</span>
          </a>
            <p className="mt-3 sm:mt-4 text-rose-200 text-sm sm:text-base">Festas lá de casa: Sabor de família, em cada pedacinho.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-semibold text-rose-300">Links Rápidos</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li><a href="#home" className="text-rose-200 hover:text-rose-100 text-sm sm:text-base">Início</a></li>
              <li><a href="#menu" className="text-rose-200 hover:text-rose-100 text-sm sm:text-base">Menu</a></li>
              <li><a href="#highlights" className="text-rose-200 hover:text-rose-100 text-sm sm:text-base">Destaques</a></li>
              <li><a href="#about-us-new" className="text-rose-200 hover:text-rose-100 text-sm sm:text-base">Nossa Essência</a></li>
              <li><a href="#testimonials" className="text-rose-200 hover:text-rose-100 text-sm sm:text-base">Depoimentos</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-3 sm:mb-4 text-lg sm:text-xl font-semibold text-rose-300">Fale Connosco</h3>
            <p className="text-rose-200 text-sm sm:text-base">123 Rua da Pastelaria, Vila Doce, PT 1234-567</p>
            <p className="text-rose-200 text-sm sm:text-base">Email: info@festasladecasa.com</p>
            <p className="text-rose-200 text-sm sm:text-base">Telefone: (351) 22-123-4567</p>
            <div className="mt-3 sm:mt-4 flex justify-center space-x-3 sm:space-x-4 md:justify-start">
              {/* Social Media Icons (placeholder) */}
              <a href="#" className="text-rose-200 hover:text-rose-100"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-rose-200 hover:text-rose-100"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-rose-200 hover:text-rose-100"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div className="mt-8 sm:mt-10 border-t border-rose-700 pt-6 sm:pt-8 text-center text-rose-300 text-xs sm:text-sm">
          © {new Date().getFullYear()} Festas lá de casa. Todos os direitos reservados.
        </div>
      </footer>

      {/* Shopping Cart Sidebar */}
      <ShoppingCart
        isOpen={isCartOpen && !showCheckout} // Fecha o carrinho se o checkout estiver aberto
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateCartQuantity}
        totalPrice={totalCartPrice}
        onProceedToCheckout={handleProceedToCheckout} // Novo prop
      />
    </div>
  );
}

// Reusable NavLink component for smooth scrolling
const NavLink = ({ to, children }) => {
  const handleClick = (e) => {
    e.preventDefault();
    document.querySelector(to).scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <a
      href={to}
      onClick={handleClick}
      className="text-gray-700 font-medium hover:text-rose-600 transition-colors duration-200 text-sm sm:text-base"
    >
      {children}
    </a>
  );
};

// Product Card Component - Now includes quantity selector
const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1); // State for local quantity

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    setQuantity(value > 0 ? value : 1); // Ensure quantity is at least 1
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity);
  };

  return (
    <div className="group overflow-hidden rounded-xl bg-white/90 backdrop-blur-sm shadow-xl transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-40 sm:h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/FCDFE2/BE123C?text=Imagem+Erro'; }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex flex-col items-center gap-2">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-20 sm:w-24 rounded-md border border-gray-300 px-2 py-1.5 text-center text-gray-800 text-sm sm:text-base focus:border-rose-500 focus:ring-rose-500 bg-white shadow-inner"
            />
            <button
              onClick={handleAddToCartClick}
              className="rounded-full bg-rose-500 px-5 py-2 text-white font-semibold text-sm sm:text-base shadow-lg transition duration-300 hover:bg-rose-600 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              Adicionar
            </button>
          </div>
        </div>
      </div>
      <div className="p-3 sm:p-4 text-center">
        <h3 className="mb-0.5 sm:mb-1 text-lg sm:text-xl font-bold text-rose-700">{product.name}</h3>
        <p className="mb-2 sm:mb-3 text-xs sm:text-sm text-gray-600">{product.description}</p>
        <span className="text-lg sm:text-xl font-bold text-rose-600">{product.price}</span>
      </div>
    </div>
  );
};

// Testimonial Card Component
const TestimonialCard = ({ quote, author }) => {
  return (
    <div className="rounded-xl bg-white/90 backdrop-blur-sm p-6 sm:p-8 shadow-xl">
      <p className="mb-4 sm:mb-6 text-base sm:text-lg italic text-gray-700">"{quote}"</p>
      <p className="text-right font-semibold text-rose-600 text-sm sm:text-base">- {author}</p>
    </div>
  );
};


// ShoppingCart Component
const ShoppingCart = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity, totalPrice, onProceedToCheckout }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay de fundo escuro */}
      <div className="absolute inset-0 bg-black bg-opacity-40" onClick={onClose}></div>

      {/* Sidebar do carrinho */}
      <div className="relative w-full max-w-sm bg-white p-6 shadow-2xl transform transition-transform duration-300 ease-out translate-x-0 md:translate-x-0">
        <div className="flex justify-between items-center mb-6 border-b border-rose-200 pb-4">
          <h2 className="text-2xl font-playfair font-bold text-rose-700">Seu Carrinho de Amores</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-gray-600 text-center py-8">Seu carrinho está vazio, que tal enchê-lo de delícias?</p>
        ) : (
          <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2"> {/* Altura para scroll */}
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center gap-4 bg-rose-50 p-3 rounded-lg shadow-sm">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/FCDFE2/BE123C?text=Item'; }}
                />
                <div className="flex-grow">
                  <h3 className="font-semibold text-rose-700 text-lg">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.price}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="bg-rose-200 text-rose-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold hover:bg-rose-300"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                      className="w-12 text-center border border-rose-300 rounded-md text-sm py-0.5"
                    />
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="bg-rose-200 text-rose-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold hover:bg-rose-300"
                    >
                      +
                    </button>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-gray-400 hover:text-red-500 ml-auto"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-rose-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-rose-800">Total:</span>
            <span className="text-xl font-bold text-rose-800">€{totalPrice}</span>
          </div>
          <button
            onClick={onProceedToCheckout}
            className="w-full bg-fuchsia-600 text-white font-semibold py-3 rounded-full shadow-lg hover:bg-fuchsia-700 transition duration-300"
          >
            Finalizar Pedido com Carinho
          </button>
        </div>
      </div>
    </div>
  );
};


// CheckoutPage Component
// IMPORTANTE: Para uma integração Stripe PCI Compliant real, você NUNCA deve
// coletar dados brutos de cartão de crédito no seu frontend.
// As bibliotecas @stripe/react-stripe-js e @stripe/stripe-js (CardElement)
// foram projetadas para lidar com isso de forma segura, tokenizando os dados.
// Esta implementação é uma SIMULAÇÃO para contornar o erro de compilação
// no ambiente atual, e DEVE SER REPLACADA por uma integração segura em um ambiente de produção.
const CheckoutPage = ({ cartItems, totalPrice, onPlaceOrder, onBackToCart, showMessage }) => {
  // Removidas as chamadas useStripe e useElements
  // const stripe = useStripe();
  // const elements = useElements();

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    paymentMethod: 'cartao', // Default to card
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false); // New state for processing status

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' })); // Limpa o erro ao digitar
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Por favor, insira o seu nome.';
    if (!formData.address.trim()) newErrors.address = 'Por favor, insira o seu endereço.';
    if (!formData.email.trim()) {
      newErrors.email = 'Por favor, insira o seu email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido.';
    }

    if (formData.paymentMethod === 'cartao') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Número do cartão é obrigatório.';
      if (!formData.cardExpiry.trim()) newErrors.cardExpiry = 'Validade é obrigatória.';
      if (!formData.cardCvc.trim()) newErrors.cardCvc = 'CVC é obrigatório.';
      // Adicione validações mais robustas para formato de cartão em uma aplicação real
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showMessage('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setProcessing(true); // Começa o processamento

    if (formData.paymentMethod === 'cartao') {
      // Simulação de processamento de cartão de crédito.
      // EM UM AMBIENTE REAL, NUNCA FAÇA ISSO!
      // Você deveria enviar os dados do cartão de forma segura através do Stripe Element
      // para um backend para tokenização e criação de PaymentIntent.
      showMessage('Processando o pagamento do cartão (simulado)...');
      setTimeout(() => {
        onPlaceOrder({ ...formData, simulatedPaymentStatus: 'success' });
        setProcessing(false);
      }, 2000);
    } else { // MB Way or other methods (simulated)
      showMessage('Processando o pedido (MB Way simulado)...');
      setTimeout(() => {
        onPlaceOrder(formData);
        setProcessing(false);
      }, 2000);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-rose-50 to-fuchsia-50">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-xl max-w-2xl w-full">
        <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-rose-700 mb-6 text-center">Finalizar Seu Pedido de Amores</h2>

        {/* Sumário do Pedido */}
        <div className="mb-8 border border-rose-200 rounded-lg p-4">
          <h3 className="text-xl font-semibold text-rose-800 mb-3">Seus Mimos no Carrinho:</h3>
          {cartItems.length === 0 ? (
            <p className="text-gray-600 italic">Nenhum item no carrinho.</p>
          ) : (
            <ul className="space-y-2">
              {cartItems.map(item => (
                <li key={item.id} className="flex justify-between items-center text-gray-700 text-base">
                  <span>{item.name} x {item.quantity}</span>
                  <span>€{(parseFloat(item.price.replace('€', '')) * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-rose-200 mt-4 pt-4 flex justify-between items-center">
            <span className="text-xl font-bold text-rose-800">Total a Pagar:</span>
            <span className="text-xl font-bold text-rose-800">€{totalPrice}</span>
          </div>
        </div>

        {/* Formulário de Dados */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-1">Seu Nome Completo:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full rounded-md border ${errors.name ? 'border-red-500' : 'border-rose-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition`}
              placeholder="Ex: Maria da Silva"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="address" className="block text-gray-700 text-sm font-semibold mb-1">Endereço de Entrega:</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className={`w-full rounded-md border ${errors.address ? 'border-red-500' : 'border-rose-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition`}
              placeholder="Rua, número, andar, cidade, código postal"
            ></textarea>
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-1">Seu Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-md border ${errors.email ? 'border-red-500' : 'border-rose-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition`}
              placeholder="seu.email@exemplo.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">Método de Pagamento:</label>
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cartao"
                  checked={formData.paymentMethod === 'cartao'}
                  onChange={handleChange}
                  className="form-radio text-rose-600 focus:ring-rose-400"
                />
                <span className="ml-2 text-gray-700">Cartão de Crédito/Débito</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="mbway"
                  checked={formData.paymentMethod === 'mbway'}
                  onChange={handleChange}
                  className="form-radio text-rose-600 focus:ring-rose-400"
                />
                <span className="ml-2 text-gray-700">MB Way (Simulado)</span>
              </label>
            </div>
          </div>

          {formData.paymentMethod === 'cartao' && (
            <div className="mt-4 p-3 border border-rose-300 rounded-md">
              <label htmlFor="cardNumber" className="block text-gray-700 text-sm font-semibold mb-1">Número do Cartão:</label>
              <input
                type="text"
                id="cardNumber"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                className={`w-full rounded-md border ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition mb-2`}
                placeholder="XXXX XXXX XXXX XXXX"
              />
              {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}

              <div className="flex space-x-4">
                <div className="flex-1">
                  <label htmlFor="cardExpiry" className="block text-gray-700 text-sm font-semibold mb-1">Validade (MM/AA):</label>
                  <input
                    type="text"
                    id="cardExpiry"
                    name="cardExpiry"
                    value={formData.cardExpiry}
                    onChange={handleChange}
                    className={`w-full rounded-md border ${errors.cardExpiry ? 'border-red-500' : 'border-gray-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition`}
                    placeholder="MM/AA"
                  />
                  {errors.cardExpiry && <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>}
                </div>
                <div className="flex-1">
                  <label htmlFor="cardCvc" className="block text-gray-700 text-sm font-semibold mb-1">CVC:</label>
                  <input
                    type="text"
                    id="cardCvc"
                    name="cardCvc"
                    value={formData.cardCvc}
                    onChange={handleChange}
                    className={`w-full rounded-md border ${errors.cardCvc ? 'border-red-500' : 'border-gray-300'} px-3 py-2 focus:ring-rose-400 focus:border-rose-400 transition`}
                    placeholder="XXX"
                  />
                  {errors.cardCvc && <p className="text-red-500 text-xs mt-1">{errors.cardCvc}</p>}
                </div>
              </div>
              <p className="text-red-600 text-xs mt-2 font-semibold">
                IMPORTANTE: Em uma aplicação real, você NUNCA deve coletar dados brutos do cartão.
                Use a biblioteca `@stripe/react-stripe-js` com `CardElement` para PCI compliance e segurança.
                Esta é uma SIMULAÇÃO para fins de demonstração.
              </p>
            </div>
          )}

          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={onBackToCart}
              className="rounded-full bg-gray-200 text-gray-700 px-6 py-2.5 font-semibold shadow-md hover:bg-gray-300 transition duration-300"
              disabled={processing} // Desabilita durante o processamento
            >
              ← Voltar ao Carrinho
            </button>
            <button
              type="submit"
              className="rounded-full bg-fuchsia-600 text-white px-8 py-3 font-semibold shadow-lg hover:bg-fuchsia-700 transition duration-300 focus:outline-none focus:ring-4 focus:ring-fuchsia-400"
              disabled={processing} // Desabilita durante o processamento
            >
              {processing ? 'Processando...' : 'Confirmar Pedido!'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
