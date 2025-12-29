/* ========================================
   PERÚ COMPRAS - COMPONENTES JAVASCRIPT
   ======================================== */

// ========================================
// COMPONENTE: MEGA MENÚ DE CATÁLOGOS
// ========================================
class CatalogMegaMenu {
  constructor(containerId, buttonId, selectedCatalogId) {
    this.container = document.getElementById(containerId);
    this.button = document.getElementById(buttonId);
    this.selectedCatalog = document.getElementById(selectedCatalogId);
    this.isOpen = false;
    
    this.init();
  }

  init() {
    if (this.button) {
      this.button.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggle();
      });
    }

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!this.container.contains(e.target) && !this.button.contains(e.target)) {
        this.close();
      }
    });

    // Manejar clicks en los enlaces del menú
    this.container.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        e.preventDefault();
        const catalogName = e.target.textContent.trim();
        this.selectCatalog(catalogName);
      }
    });
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.container.style.display = 'block';
    this.isOpen = true;
    console.log('Mega menú abierto');
  }

  close() {
    this.container.style.display = 'none';
    this.isOpen = false;
    console.log('Mega menú cerrado');
  }

  selectCatalog(catalogName) {
    if (this.selectedCatalog) {
      this.selectedCatalog.textContent = catalogName;
    }
    this.close();
    Notification.show(`Catálogo seleccionado: ${catalogName}`, 'info');
  }
}

// ========================================
// COMPONENTE: NOTIFICACIONES
// ========================================
class Notification {
  static show(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    
    const icon = this.getIcon(type);
    notification.innerHTML = `
      <i class="${icon} me-2"></i>
      ${message}
      <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, duration);
  }

  static getIcon(type) {
    const icons = {
      'info': 'fa-solid fa-info-circle',
      'success': 'fa-solid fa-check-circle',
      'warning': 'fa-solid fa-exclamation-triangle',
      'danger': 'fa-solid fa-times-circle'
    };
    return icons[type] || icons['info'];
  }
}

// ========================================
// COMPONENTE: COMPARADOR DE PRODUCTOS
// ========================================
class ProductComparator {
  constructor() {
    this.products = [];
    this.maxProducts = 4;
    this.init();
  }

  init() {
    // Inicializar barra de comparador si existe
    this.compareBar = document.getElementById('compareBar');
    if (this.compareBar) {
      this.updateCompareBar();
    }
  }

  addProduct(productId, productName) {
    if (this.products.length >= this.maxProducts) {
      Notification.show('Máximo 4 productos para comparar', 'warning');
      return false;
    }

    if (this.products.find(p => p.id === productId)) {
      Notification.show('Este producto ya está en el comparador', 'warning');
      return false;
    }

    this.products.push({ id: productId, name: productName });
    this.updateCompareBar();
    Notification.show('Producto agregado al comparador', 'success');
    return true;
  }

  removeProduct(productId) {
    this.products = this.products.filter(p => p.id !== productId);
    this.updateCompareBar();
  }

  clearAll() {
    this.products = [];
    this.updateCompareBar();
    Notification.show('Comparador limpiado', 'info');
  }

  updateCompareBar() {
    if (!this.compareBar) return;

    if (this.products.length === 0) {
      this.compareBar.style.display = 'none';
      return;
    }

    const chipsContainer = this.compareBar.querySelector('.d-flex.align-items-center.gap-2');
    if (chipsContainer) {
      const chips = this.products.map(product => 
        `<span class="chip">${product.name}</span>`
      ).join('');
      
      const moreText = this.products.length < this.maxProducts ? 
        `<span class="small opacity-75">+${this.maxProducts - this.products.length} más</span>` : '';
      
      chipsContainer.innerHTML = `
        <div class="me-3">
          <i class="fa-solid fa-scale-balanced fa-lg me-2"></i>
          <span class="fw-semibold">Comparador</span>
        </div>
        <div class="d-flex align-items-center gap-2">
          ${chips}
          ${moreText}
        </div>
      `;
    }

    this.compareBar.style.display = 'block';
  }

  getProducts() {
    return this.products;
  }
}

// ========================================
// COMPONENTE: GALERÍA DE IMÁGENES
// ========================================
class ImageGallery {
  constructor(mainImageId, thumbnailsSelector) {
    this.mainImage = document.getElementById(mainImageId);
    this.thumbnails = document.querySelectorAll(thumbnailsSelector);
    this.init();
  }

  init() {
    this.thumbnails.forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        e.preventDefault();
        this.changeImage(thumb.src);
        this.updateActiveThumbnail(thumb);
      });
    });
  }

  changeImage(src) {
    if (this.mainImage) {
      this.mainImage.src = src;
    }
  }

  updateActiveThumbnail(activeThumb) {
    this.thumbnails.forEach(thumb => {
      thumb.classList.remove('active');
    });
    activeThumb.classList.add('active');
  }
}

// ========================================
// COMPONENTE: NAVEGACIÓN
// ========================================
class Navigation {
  static init() {
    // Inicializar breadcrumbs
    this.initBreadcrumbs();
    
    // Inicializar enlaces activos
    this.setActiveLinks();
  }

  static initBreadcrumbs() {
    const breadcrumbs = document.querySelectorAll('.breadcrumb-item');
    breadcrumbs.forEach(breadcrumb => {
      const link = breadcrumb.querySelector('a');
      if (link) {
        link.addEventListener('click', (e) => {
          // Aquí se puede agregar lógica de navegación
          console.log('Navegando a:', link.href);
        });
      }
    });
  }

  static setActiveLinks() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
      const linkPage = link.getAttribute('href');
      if (linkPage === currentPage || 
          (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
      }
    });
  }
}

// ========================================
// COMPONENTE: TARJETAS DE PRODUCTOS
// ========================================
class ProductCard {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.products = [];
    this.init();
  }

  init() {
    // Inicializar con productos de ejemplo si no hay datos
    if (this.products.length === 0) {
      this.loadSampleProducts();
    }
  }

  loadSampleProducts() {
    this.products = [
      {
        id: '1E2422H',
        title: 'Monitor Dell 24" FullHD (HDMI)',
        category: 'Monitores',
        provider: 'Dell Technologies',
        status: 'Vigente',
        specs: '1920×1080 • HDMI • VGA • 60Hz',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'HP24M',
        title: 'Monitor HP 24" IPS',
        category: 'Monitores',
        provider: 'HP Inc.',
        status: 'Vigente',
        specs: 'IPS • HDMI • DisplayPort • 75Hz',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'LEN24I30',
        title: 'Monitor Lenovo 24" L24i-30',
        category: 'Monitores',
        provider: 'Lenovo Group',
        status: 'Vigente',
        specs: 'Full HD • VGA/HDMI • 60Hz • LED',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'SAM24LED',
        title: 'Monitor Samsung 24" LED',
        category: 'Monitores',
        provider: 'Samsung Electronics',
        status: 'Vigente',
        specs: 'LED • HDMI • VGA • 60Hz',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'DELL27FHD',
        title: 'Monitor Dell 27" FullHD',
        category: 'Monitores',
        provider: 'Dell Technologies',
        status: 'Vigente',
        specs: '27" • Full HD • HDMI • USB-C',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'HP27IPS',
        title: 'Monitor HP 27" IPS',
        category: 'Monitores',
        provider: 'HP Inc.',
        status: 'Vigente',
        specs: '27" • IPS • HDMI • DisplayPort',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'LEN27FHD',
        title: 'Monitor Lenovo 27" FullHD',
        category: 'Monitores',
        provider: 'Lenovo Group',
        status: 'Vigente',
        specs: '27" • Full HD • HDMI • VGA',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      },
      {
        id: 'ASUS24GAM',
        title: 'Monitor ASUS 24" Gaming',
        category: 'Monitores',
        provider: 'ASUS Technology',
        status: 'Vigente',
        specs: 'Gaming • 144Hz • HDMI • DisplayPort',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop',
        detailUrl: 'detalle.html'
      }
    ];
  }

  render(products = null) {
    if (!this.container) return;
    
    const productsToRender = products || this.products;
    this.container.innerHTML = '';

    productsToRender.forEach(product => {
      const productCard = this.createProductCard(product);
      this.container.appendChild(productCard);
    });
  }

  createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-xxl-3';
    
    col.innerHTML = `
      <div class="product-card h-100 d-flex flex-column">
        <div class="p-3" style="background:#fff">
          <div class="small text-uppercase text-muted mb-1">${product.category}</div>
          <div class="fw-semibold">${product.title}</div>
        </div>
        <div class="p-3 d-flex justify-content-center" style="min-height:160px;background:#fff">
          <img src="${product.image}" class="img-fluid rounded" style="max-height:140px" alt="${product.title}">
        </div>
        <div class="px-3 pb-3">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-state">${product.status}</span>
            <span class="small text-muted">${product.provider}</span>
          </div>
          <div class="small text-muted mb-2">${product.specs}</div>
                <div class="d-flex gap-2">
                  <a class="btn btn-sm btn-outline-secondary flex-grow-1" href="${product.detailUrl}" onclick="trackProductView('${product.id}')">
                    <i class="fa-regular fa-file-lines me-1"></i>Detalles
                  </a>
                  <button class="btn btn-sm btn-outline-primary" onclick="addToCompare('${product.id}')">
                    <i class="fa-solid fa-scale-balanced"></i>
                  </button>
                </div>
        </div>
      </div>
    `;
    
    return col;
  }

  filterByCategory(category) {
    if (category === 'all') {
      this.render();
    } else {
      const filteredProducts = this.products.filter(product => 
        product.category.toLowerCase().includes(category.toLowerCase())
      );
      this.render(filteredProducts);
    }
  }

  searchProducts(query) {
    const filteredProducts = this.products.filter(product => 
      product.title.toLowerCase().includes(query.toLowerCase()) ||
      product.specs.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    this.render(filteredProducts);
    return filteredProducts.length;
  }

  getProducts() {
    return this.products;
  }

  addProduct(product) {
    this.products.push(product);
    this.render();
  }

  removeProduct(productId) {
    this.products = this.products.filter(p => p.id !== productId);
    this.render();
  }
}

// ========================================
// COMPONENTE: SUGERENCIAS DE BÚSQUEDA
// ========================================
class SearchSuggestions {
  constructor(inputId, containerId) {
    this.input = document.getElementById(inputId);
    this.container = document.getElementById(containerId);
    this.suggestionsData = this.loadSuggestionsData();
    this.currentQuery = '';
    this.debounceTimer = null;
    this.init();
  }

  init() {
    if (!this.input || !this.container) return;

    // Event listeners
    this.input.addEventListener('input', (e) => this.handleInput(e));
    this.input.addEventListener('focus', () => this.handleFocus());
    this.input.addEventListener('blur', () => this.handleBlur());
    this.input.addEventListener('keydown', (e) => this.handleKeydown(e));

    // Cerrar sugerencias al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!this.input.contains(e.target) && !this.container.contains(e.target)) {
        this.hideSuggestions();
      }
    });
  }

  loadSuggestionsData() {
    return {
      // Sugerencias por categorías
      categories: {
        'monitores': {
          suggestions: [
            'monitores 24 pulgadas',
            'monitores hdmi',
            'monitores gaming',
            'monitores 4k',
            'monitores curvo',
            'monitores led',
            'monitores ips'
          ],
          brands: ['DELL', 'HP', 'SAMSUNG', 'LG', 'ASUS', 'ACER', 'LENOVO', 'BENQ', 'MSI', 'VIEWSONIC'],
          categories: ['Monitores', 'Tecnología', 'Oficina', 'Gaming', 'Accesorios Computadora']
        },
        'laptops': {
          suggestions: [
            'laptops i5',
            'laptops gaming',
            'laptops 8gb ram',
            'laptops 16gb ram',
            'laptops ssd',
            'laptops hdmi',
            'laptops windows 11'
          ],
          brands: ['DELL', 'HP', 'LENOVO', 'ASUS', 'ACER', 'MSI', 'APPLE', 'SAMSUNG', 'TOSHIBA', 'SONY'],
          categories: ['Laptops', 'Tecnología', 'Oficina', 'Gaming', 'Computadoras']
        },
        'ollas': {
          suggestions: [
            'ollas acero inoxidable',
            'ollas tramontina',
            'ollas arroceras',
            'ollas multiusos',
            'ollas record',
            'ollas roca volcanica',
            'ollas oster',
            'ollas camping',
            'ollas ceramica'
          ],
          brands: ['OSTER', 'FINEZZA', 'GENERICO', 'RECORD', 'IMACO', 'TRAMONTINA', 'VALESKA', 'LUISSANT', 'FACUSA', 'TAURUS'],
          categories: ['Menaje Cocina', 'Ollas Arroceras y Multiusos', 'Licuadoras', 'Organización de Cocina', 'Cocina Entretenida', 'Freidoras', 'Accesorios Comerciales', 'Accesorios Outdoor', 'Hervidores Eléctricos', 'Menaje Comedor']
        },
        'impresoras': {
          suggestions: [
            'impresoras laser',
            'impresoras multifuncion',
            'impresoras inyeccion tinta',
            'impresoras wifi',
            'impresoras a3',
            'impresoras color',
            'impresoras oficina'
          ],
          brands: ['HP', 'CANON', 'EPSON', 'BROTHER', 'XEROX', 'SAMSUNG', 'LEXMARK', 'RICOH', 'KYOCERA', 'KONICA'],
          categories: ['Impresoras', 'Tecnología', 'Oficina', 'Accesorios Impresora', 'Toner y Cartuchos']
        },
        'muebles': {
          suggestions: [
            'escritorios oficina',
            'sillas ergonomicas',
            'archivadores',
            'estanterias',
            'mesas trabajo',
            'muebles oficina',
            'sillas ejecutivas'
          ],
          brands: ['HON', 'STEELCASE', 'HERMAN MILLER', 'IKEA', 'OFFICEDEPOT', 'GENERICO', 'MODERN', 'CONTEMPORARY', 'CLASSIC', 'EXECUTIVE'],
          categories: ['Mobiliario Oficina', 'Escritorios', 'Sillas', 'Archivadores', 'Estanterías', 'Mobiliario Escolar', 'Mobiliario Médico']
        }
      },
      // Sugerencias generales
      general: {
        suggestions: [
          'productos vigentes',
          'ofertas especiales',
          'nuevos productos',
          'productos populares',
          'catálogo actualizado'
        ],
        brands: ['DELL', 'HP', 'SAMSUNG', 'LG', 'ASUS', 'ACER', 'LENOVO', 'CANON', 'EPSON', 'BROTHER'],
        categories: ['Tecnología', 'Mobiliario', 'Servicios', 'Oficina', 'Cocina', 'Limpieza', 'Seguridad']
      }
    };
  }

  handleInput(e) {
    const query = e.target.value.trim().toLowerCase();
    this.currentQuery = query;

    // Debounce para evitar muchas búsquedas
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      if (query.length >= 2) {
        this.showSuggestions(query);
      } else {
        this.hideSuggestions();
      }
    }, 300);
  }

  handleFocus() {
    if (this.currentQuery.length >= 2) {
      this.showSuggestions(this.currentQuery);
    }
  }

  handleBlur() {
    // Delay para permitir clicks en sugerencias
    setTimeout(() => {
      this.hideSuggestions();
    }, 200);
  }

  handleKeydown(e) {
    if (e.key === 'Escape') {
      this.hideSuggestions();
    }
  }

  showSuggestions(query) {
    const suggestions = this.getSuggestions(query);
    this.renderSuggestions(query, suggestions);
    this.container.style.display = 'block';
  }

  hideSuggestions() {
    this.container.style.display = 'none';
  }

  getSuggestions(query) {
    const results = {
      searchSuggestions: [],
      brands: [],
      categories: []
    };

    // Buscar en categorías específicas
    for (const [category, data] of Object.entries(this.suggestionsData.categories)) {
      if (category.includes(query) || query.includes(category)) {
        results.searchSuggestions.push(...data.suggestions.slice(0, 5));
        results.brands.push(...data.brands.slice(0, 8));
        results.categories.push(...data.categories.slice(0, 6));
      }
    }

    // Buscar en sugerencias generales
    const generalData = this.suggestionsData.general;
    results.searchSuggestions.push(...generalData.suggestions.slice(0, 3));
    results.brands.push(...generalData.brands.slice(0, 5));
    results.categories.push(...generalData.categories.slice(0, 4));

    // Filtrar duplicados y limitar resultados
    results.searchSuggestions = [...new Set(results.searchSuggestions)].slice(0, 8);
    results.brands = [...new Set(results.brands)].slice(0, 10);
    results.categories = [...new Set(results.categories)].slice(0, 10);

    return results;
  }

  renderSuggestions(query, suggestions) {
    const searchList = document.getElementById('searchSuggestionsList');
    const brandList = document.getElementById('brandSuggestionsList');
    const categoryList = document.getElementById('categorySuggestionsList');

    // Renderizar sugerencias de búsqueda
    if (searchList) {
      searchList.innerHTML = '';
      suggestions.searchSuggestions.forEach(suggestion => {
        const item = document.createElement('a');
        item.className = 'suggestion-item primary';
        item.textContent = suggestion;
        item.href = '#';
        item.onclick = (e) => {
          e.preventDefault();
          this.selectSuggestion(suggestion);
        };
        searchList.appendChild(item);
      });
    }

    // Renderizar marcas
    if (brandList) {
      brandList.innerHTML = '';
      suggestions.brands.forEach(brand => {
        const item = document.createElement('a');
        item.className = 'suggestion-item brand';
        item.textContent = brand;
        item.href = '#';
        item.onclick = (e) => {
          e.preventDefault();
          this.selectSuggestion(brand);
        };
        brandList.appendChild(item);
      });
    }

    // Renderizar categorías
    if (categoryList) {
      categoryList.innerHTML = '';
      suggestions.categories.forEach(category => {
        const item = document.createElement('a');
        item.className = 'suggestion-item category';
        item.textContent = category;
        item.href = '#';
        item.onclick = (e) => {
          e.preventDefault();
          this.selectSuggestion(category);
        };
        categoryList.appendChild(item);
      });
    }

    // Actualizar footer
    const footer = this.container.querySelector('.suggestions-footer .btn');
    if (footer) {
      footer.innerHTML = `<i class="fa-solid fa-magnifying-glass me-2"></i>Buscar "${query}" en todos los catálogos`;
      footer.onclick = (e) => {
        e.preventDefault();
        this.searchAll(query);
      };
    }
  }

  selectSuggestion(suggestion) {
    this.input.value = suggestion;
    this.hideSuggestions();
    this.searchAll(suggestion);
  }

  searchAll(query) {
    // Redirigir a resultados con la búsqueda
    window.location.href = `resultados.html?q=${encodeURIComponent(query)}`;
  }
}

// ========================================
// COMPONENTE: BUSCADOR
// ========================================
class SearchEngine {
  constructor() {
    this.searchInputs = document.querySelectorAll('input[type="text"]');
    this.searchButtons = document.querySelectorAll('button[type="submit"], .btn[href*="resultados"]');
    this.init();
  }

  init() {
    this.searchInputs.forEach(input => {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.performSearch(input.value);
        }
      });
    });

    this.searchButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const input = this.getSearchInput();
        if (input) {
          this.performSearch(input.value);
        }
      });
    });
  }

  getSearchInput() {
    return document.querySelector('input[type="text"]');
  }

  performSearch(query) {
    if (!query.trim()) {
      Notification.show('Por favor ingresa un término de búsqueda', 'warning');
      return;
    }

    // Aquí se puede agregar lógica de búsqueda real
    console.log('Buscando:', query);
    Notification.show(`Buscando: ${query}`, 'info');
    
    // Redirigir a resultados
    setTimeout(() => {
      window.location.href = `resultados.html?q=${encodeURIComponent(query)}`;
    }, 1000);
  }
}

// ========================================
// INICIALIZACIÓN GLOBAL
// ========================================
class PeruComprasApp {
  constructor() {
    this.comparator = new ProductComparator();
    this.searchEngine = new SearchEngine();
    this.productCards = null;
    this.searchSuggestions = null;
    this.init();
  }

  init() {
    // Inicializar componentes cuando el DOM esté listo
    document.addEventListener('DOMContentLoaded', () => {
      this.initializeComponents();
    });
  }

  initializeComponents() {
    // Inicializar mega menú si existe
    const catalogMenu = document.getElementById('catalogMenu');
    const catalogButton = document.getElementById('catalogDropdown');
    const selectedCatalog = document.getElementById('selectedCatalog');
    
    if (catalogMenu && catalogButton && selectedCatalog) {
      new CatalogMegaMenu('catalogMenu', 'catalogDropdown', 'selectedCatalog');
    }

    // Inicializar galería de imágenes si existe
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
      new ImageGallery('mainImage', '.gallery-thumb');
    }

    // Inicializar tarjetas de productos si existe el contenedor
    const productsContainer = document.getElementById('productsContainer');
    if (productsContainer) {
      this.productCards = new ProductCard('productsContainer');
      this.productCards.render();
    }

    // Inicializar sugerencias de búsqueda si existe el contenedor
    const searchInput = document.getElementById('q');
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (searchInput && suggestionsContainer) {
      this.searchSuggestions = new SearchSuggestions('q', 'searchSuggestions');
    }

    // Inicializar navegación
    Navigation.init();

    console.log('Perú Compras App inicializada');
  }

  // Método para cargar componentes HTML de forma segura
  static async loadComponent(componentPath, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return false;

    try {
      // Intentar cargar desde servidor
      const response = await fetch(componentPath);
      if (response.ok) {
        const html = await response.text();
        container.innerHTML = html;
        return true;
      }
    } catch (error) {
      console.warn(`No se pudo cargar ${componentPath} desde servidor:`, error.message);
    }

    // Fallback: cargar contenido embebido si está disponible
    const fallbackContent = this.getFallbackContent(componentPath);
    if (fallbackContent) {
      container.innerHTML = fallbackContent;
      return true;
    }

    console.error(`No se pudo cargar el componente ${componentPath}`);
    return false;
  }

  // Contenido de fallback para componentes
  static getFallbackContent(componentPath) {
    const fallbacks = {
      'components/header.html': `
        <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom">
          <div class="container-fluid px-4">
            <a class="navbar-brand d-flex align-items-center" href="index.html">
              <img src="logo.svg" alt="Perú Compras" class="brand-logo me-2">
              <span class="fw-bold" style="color:var(--pc-primary)">Perú Compras</span>
            </a>
            
            <!-- Buscador centrado y más ancho -->
            <div class="d-flex align-items-center flex-grow-1 justify-content-center">
              <div class="position-relative" style="width: 100%; max-width: 800px;">
                <div class="input-group input-group-lg searchbar rounded-3 overflow-hidden shadow-sm">
                  <span class="input-group-text bg-white border-0 p-0">
                    <button id="catalogDropdown" class="btn btn-link text-decoration-none p-0 d-flex align-items-center justify-content-between w-100" 
                            style="min-width:200px; padding:0.75rem 1rem !important;" onclick="toggleCatalogMenu()">
                      <span class="d-flex align-items-center">
                        <i class="fa-solid fa-th-large me-2" style="color:var(--pc-primary)"></i>
                        <span id="selectedCatalog">Todos los catálogos</span>
                      </span>
                      <i class="fa-solid fa-chevron-down ms-2 text-muted"></i>
                    </button>
                  </span>
                  <span class="input-group-text bg-white border-0"><i class="fa-solid fa-magnifying-glass text-muted"></i></span>
                  <input id="q" type="text" class="form-control border-0" placeholder="Describe tu necesidad (ej. laptops i5 16GB, vigentes)" autocomplete="off" style="font-size: 1rem; padding: 0.75rem 1rem;"/>
                  <button class="btn btn-light border-0" title="Voz"><i class="fa-solid fa-microphone-lines"></i></button>
                  <a href="resultados.html" class="btn" style="background:var(--pc-primary);color:#fff"><i class="fa-solid fa-arrow-right"></i></a>
                </div>
                
                <!-- Mega menú de catálogos -->
                <div id="catalogMenu" class="catalog-mega-menu" style="display:none;">
                  <div class="row g-0">
                    <!-- Columna 1 -->
                    <div class="col-4">
                      <div class="p-3 border-end">
                        <h6 class="fw-bold mb-3 text-primary">Tecnología</h6>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Computadoras</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Laptops corporativas')">Laptops corporativas</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('PCs de escritorio')">PCs de escritorio</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Servidores')">Servidores</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Tablets')">Tablets</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Monitores</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Monitores 24\\" Full HD')">24" Full HD</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Monitores 27\\" 4K')">27" 4K</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Monitores Ultrawide')">Ultrawide</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Impresoras</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Impresoras láser monocromática')">Láser monocromática</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Impresoras láser color')">Láser color</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Impresoras inyección de tinta')">Inyección de tinta</a></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Columna 2 -->
                    <div class="col-4">
                      <div class="p-3 border-end">
                        <h6 class="fw-bold mb-3 text-primary">Mobiliario</h6>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Oficina</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Escritorios de oficina')">Escritorios</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Sillas ergonómicas')">Sillas ergonómicas</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Archivadores')">Archivadores</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Estanterías')">Estanterías</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Escolar</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Mesas escolares')">Mesas escolares</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Sillas escolares')">Sillas escolares</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Pizarras')">Pizarras</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Médico</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Camas médicas')">Camas médicas</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Sillas médicas')">Sillas médicas</a></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <!-- Columna 3 -->
                    <div class="col-4">
                      <div class="p-3">
                        <h6 class="fw-bold mb-3 text-primary">Servicios</h6>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Consultoría</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Consultoría IT')">Consultoría IT</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Consultoría legal')">Consultoría legal</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Consultoría contable')">Consultoría contable</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Mantenimiento</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Mantenimiento de equipos')">Mantenimiento de equipos</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Limpieza')">Limpieza</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Seguridad')">Seguridad</a></div>
                          </div>
                        </div>
                        <div class="mb-3">
                          <div class="fw-semibold mb-2">Otros</div>
                          <div class="small text-muted">
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Suministros de oficina')">Suministros de oficina</a></div>
                            <div class="mb-1"><a href="#" class="text-decoration-none" onclick="selectCatalog('Limpieza')">Limpieza</a></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <!-- Footer del mega menú -->
                  <div class="border-top p-3 bg-light">
                    <div class="d-flex justify-content-between align-items-center">
                      <div class="small text-muted">
                        <i class="fa-solid fa-info-circle me-1"></i>
                        Explora más de 32 catálogos vigentes
                      </div>
                      <a href="resultados.html" class="btn btn-sm btn-primary">
                        Ver todos los catálogos
                      </a>
                    </div>
                  </div>
                </div>
                
                <!-- Sugerencias de búsqueda -->
                <div id="searchSuggestions" class="search-suggestions" style="display:none;">
                  <div class="suggestions-container">
                    <!-- Columna 1: Sugerencias de búsqueda -->
                    <div class="suggestions-column">
                      <h6 class="suggestions-title">Sugerencias para "{{query}}"</h6>
                      <div class="suggestions-list" id="searchSuggestionsList">
                        <!-- Se llenará dinámicamente -->
                      </div>
                    </div>
                    
                    <!-- Columna 2: Marcas relacionadas -->
                    <div class="suggestions-column">
                      <h6 class="suggestions-title">Marcas relacionadas</h6>
                      <div class="suggestions-list" id="brandSuggestionsList">
                        <!-- Se llenará dinámicamente -->
                      </div>
                    </div>
                    
                    <!-- Columna 3: Categorías relacionadas -->
                    <div class="suggestions-column">
                      <h6 class="suggestions-title">Categorías relacionadas</h6>
                      <div class="suggestions-list" id="categorySuggestionsList">
                        <!-- Se llenará dinámicamente -->
                      </div>
                    </div>
                  </div>
                  
                  <!-- Footer con búsqueda completa -->
                  <div class="suggestions-footer">
                    <button class="btn btn-link text-decoration-none" onclick="searchAll()">
                      <i class="fa-solid fa-magnifying-glass me-2"></i>Buscar "{{query}}" en todos los catálogos
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Enlace de ayuda al lado derecho -->
            <div class="d-flex align-items-center">
              <a class="text-decoration-none text-dark" href="#"><i class="fa-regular fa-circle-question me-1"></i>Ayuda</a>
            </div>
          </div>
        </nav>
      `
    };
    
    return fallbacks[componentPath] || null;
  }

  // Métodos globales para uso en HTML
  static addToCompare(productId, productName) {
    if (window.peruComprasApp && window.peruComprasApp.comparator) {
      window.peruComprasApp.comparator.addProduct(productId, productName);
    }
  }

  static clearCompare() {
    if (window.peruComprasApp && window.peruComprasApp.comparator) {
      window.peruComprasApp.comparator.clearAll();
    }
  }

  static searchAll(query) {
    // Redirigir a resultados con la búsqueda
    window.location.href = `resultados.html?q=${encodeURIComponent(query)}`;
  }
}

// ========================================
// FUNCIONES GLOBALES PARA COMPATIBILIDAD
// ========================================
function toggleCatalogMenu() {
  // Función de compatibilidad para el mega menú
  const menu = document.getElementById('catalogMenu');
  if (menu) {
    if (menu.style.display === 'none' || menu.style.display === '') {
      menu.style.display = 'block';
    } else {
      menu.style.display = 'none';
    }
  }
}

function selectCatalog(catalogName) {
  // Función de compatibilidad para selección de catálogo
  const selectedCatalog = document.getElementById('selectedCatalog');
  if (selectedCatalog) {
    selectedCatalog.textContent = catalogName;
  }
  
  const menu = document.getElementById('catalogMenu');
  if (menu) {
    menu.style.display = 'none';
  }
  
  Notification.show(`Catálogo seleccionado: ${catalogName}`, 'info');
}

function addToCompare(productId) {
  // Función de compatibilidad para el comparador
  PeruComprasApp.addToCompare(productId, `Producto ${productId}`);
}

function clearCompare() {
  // Función de compatibilidad para limpiar comparador
  PeruComprasApp.clearCompare();
}

function searchAll(query) {
  // Función de compatibilidad para búsqueda completa
  PeruComprasApp.searchAll(query);
}

function changeImage(src) {
  // Función de compatibilidad para galería
  const mainImage = document.getElementById('mainImage');
  if (mainImage) {
    mainImage.src = src;
  }
  
  // Actualizar thumbnail activo
  document.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.classList.remove('active');
  });
  event.target.classList.add('active');
}

// ========================================
// SISTEMA DE PRODUCTOS VISTOS RECIENTEMENTE
// ========================================

class RecentlyViewedProducts {
  constructor() {
    this.storageKey = 'peruCompras_recentlyViewed';
    this.maxItems = 8; // Máximo de productos a mostrar
    this.maxStorage = 20; // Máximo en localStorage
  }

  // Agregar producto a la lista de vistos recientemente
  addProduct(product) {
    if (!product || !product.id) return;

    let recentlyViewed = this.getRecentlyViewed();
    
    // Remover si ya existe (para evitar duplicados)
    recentlyViewed = recentlyViewed.filter(item => item.id !== product.id);
    
    // Agregar al inicio
    recentlyViewed.unshift({
      id: product.id,
      title: product.title,
      image: product.image,
      category: product.category,
      provider: product.provider,
      detailUrl: product.detailUrl,
      visitedAt: new Date().toISOString()
    });

    // Limitar el número de elementos
    if (recentlyViewed.length > this.maxStorage) {
      recentlyViewed = recentlyViewed.slice(0, this.maxStorage);
    }

    this.saveRecentlyViewed(recentlyViewed);
  }

  // Obtener productos vistos recientemente
  getRecentlyViewed() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error al obtener productos vistos recientemente:', error);
      return [];
    }
  }

  // Guardar productos vistos recientemente
  saveRecentlyViewed(products) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(products));
    } catch (error) {
      console.error('Error al guardar productos vistos recientemente:', error);
    }
  }

  // Limpiar productos vistos recientemente
  clearRecentlyViewed() {
    localStorage.removeItem(this.storageKey);
  }

  // Obtener productos para mostrar (limitados)
  getProductsToShow() {
    return this.getRecentlyViewed().slice(0, this.maxItems);
  }

  // Renderizar la sección de productos vistos recientemente
  renderRecentlyViewed(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const products = this.getProductsToShow();
    
    if (products.length === 0) {
      container.style.display = 'none';
      return;
    }

    container.style.display = 'block';
    
    const productsHtml = products.map(product => `
      <div class="recently-viewed-item">
        <a href="${product.detailUrl}" class="recently-viewed-link" onclick="trackProductView('${product.id}')">
          <div class="recently-viewed-image">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
          </div>
          <div class="recently-viewed-info">
            <div class="recently-viewed-title">${product.title}</div>
            <div class="recently-viewed-meta">
              <span class="recently-viewed-category">${product.category}</span>
              <span class="recently-viewed-provider">${product.provider}</span>
            </div>
            <div class="recently-viewed-time">${this.getTimeAgo(product.visitedAt)}</div>
          </div>
        </a>
        <button class="recently-viewed-remove" onclick="removeRecentlyViewed('${product.id}')" title="Eliminar de recientes">
          <i class="fa-solid fa-times"></i>
        </button>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="recently-viewed-header">
        <h6 class="fw-semibold mb-0">
          <i class="fa-solid fa-clock me-2 text-primary"></i>Vistos Recientemente
        </h6>
        <button class="btn btn-sm btn-link p-0" onclick="clearRecentlyViewed()" title="Limpiar historial">
          <i class="fa-solid fa-trash-can text-muted"></i>
        </button>
      </div>
      <div class="recently-viewed-list">
        ${productsHtml}
      </div>
    `;
  }

  // Renderizar el popup flotante
  renderFloatingPopup() {
    const products = this.getProductsToShow();
    
    if (products.length === 0) {
      this.hideFloatingPopup();
      return;
    }

    const productsHtml = products.map(product => `
      <div class="recently-viewed-popup-item">
        <a href="${product.detailUrl}" class="recently-viewed-link" onclick="trackProductView('${product.id}'); hideFloatingPopup();">
          <div class="recently-viewed-popup-image">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
          </div>
          <div class="recently-viewed-popup-info">
            <div class="recently-viewed-popup-title">${product.title}</div>
            <div class="recently-viewed-popup-meta">
              <span class="recently-viewed-popup-category">${product.category}</span>
              <span class="recently-viewed-popup-provider">${product.provider}</span>
            </div>
            <div class="recently-viewed-popup-time">${this.getTimeAgo(product.visitedAt)}</div>
          </div>
        </a>
        <button class="recently-viewed-popup-remove" onclick="removeRecentlyViewed('${product.id}')" title="Eliminar de recientes">
          <i class="fa-solid fa-times"></i>
        </button>
      </div>
    `).join('');

    const popupHtml = `
      <div class="recently-viewed-popup-header">
        <h5>
          <i class="fa-solid fa-clock"></i>
          Vistos Recientemente
        </h5>
        <button class="btn-close" onclick="hideFloatingPopup()">
          <i class="fa-solid fa-times"></i>
        </button>
      </div>
      <div class="recently-viewed-popup-body">
        ${productsHtml}
      </div>
      <div class="recently-viewed-popup-footer">
        <button class="btn btn-outline-secondary btn-sm" onclick="clearRecentlyViewed()">
          <i class="fa-solid fa-trash-can me-1"></i>Limpiar todo
        </button>
        <button class="btn btn-primary btn-sm" onclick="hideFloatingPopup()">
          Cerrar
        </button>
      </div>
    `;

    return popupHtml;
  }

  // Mostrar popup flotante
  showFloatingPopup() {
    const popup = document.getElementById('recentlyViewedPopup');
    const overlay = document.getElementById('recentlyViewedOverlay');
    
    if (!popup || !overlay) return;

    const products = this.getProductsToShow();
    if (products.length === 0) return;

    popup.innerHTML = this.renderFloatingPopup();
    
    // Mostrar con animación
    setTimeout(() => {
      overlay.classList.add('show');
      popup.classList.add('show');
    }, 10);
  }

  // Ocultar popup flotante
  hideFloatingPopup() {
    const popup = document.getElementById('recentlyViewedPopup');
    const overlay = document.getElementById('recentlyViewedOverlay');
    
    if (!popup || !overlay) return;

    popup.classList.remove('show');
    overlay.classList.remove('show');
  }

  // Actualizar contador del botón flotante
  updateFloatingButton() {
    const button = document.getElementById('floatingRecentlyViewedButton');
    const badge = button?.querySelector('.badge');
    
    if (!button) return;

    const products = this.getProductsToShow();
    const count = products.length;
    
    if (count === 0) {
      button.style.display = 'none';
    } else {
      button.style.display = 'flex';
      if (badge) {
        badge.textContent = count;
      }
    }
  }

  // Calcular tiempo transcurrido
  getTimeAgo(dateString) {
    const now = new Date();
    const visited = new Date(dateString);
    const diffMs = now - visited;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins}m`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;
    return visited.toLocaleDateString();
  }
}

// Instancia global
window.recentlyViewedProducts = new RecentlyViewedProducts();

// Agregar algunos productos de ejemplo para demostración
function addSampleRecentlyViewed() {
  const sampleProducts = [
    {
      id: '1E2422H',
      title: 'Monitor Dell 24" FullHD (HDMI)',
      category: 'Monitores',
      provider: 'Dell Technologies',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
      detailUrl: 'detalle.html',
      visitedAt: new Date(Date.now() - 5 * 60000).toISOString() // 5 minutos atrás
    },
    {
      id: '2HPL24',
      title: 'Monitor HP 24" LED',
      category: 'Monitores',
      provider: 'HP Inc.',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
      detailUrl: 'detalle.html',
      visitedAt: new Date(Date.now() - 15 * 60000).toISOString() // 15 minutos atrás
    },
    {
      id: '3LEN24',
      title: 'Monitor Lenovo 24" IPS',
      category: 'Monitores',
      provider: 'Lenovo Group',
      image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800&auto=format&fit=crop',
      detailUrl: 'detalle.html',
      visitedAt: new Date(Date.now() - 30 * 60000).toISOString() // 30 minutos atrás
    }
  ];

  // Solo agregar si no hay productos en el historial
  if (window.recentlyViewedProducts.getRecentlyViewed().length === 0) {
    sampleProducts.forEach(product => {
      window.recentlyViewedProducts.addProduct(product);
    });
  }
}

// Funciones globales para uso en HTML
function trackProductView(productId) {
  // Esta función se llamará cuando se visite un producto
  const product = getProductById(productId);
  if (product) {
    window.recentlyViewedProducts.addProduct(product);
    
    // Actualizar botón flotante
    window.recentlyViewedProducts.updateFloatingButton();
    
    // Re-renderizar la sección sidebar si existe
    window.recentlyViewedProducts.renderRecentlyViewed('recentlyViewedContainer');
  }
}

function removeRecentlyViewed(productId) {
  const recentlyViewed = window.recentlyViewedProducts.getRecentlyViewed();
  const filtered = recentlyViewed.filter(item => item.id !== productId);
  window.recentlyViewedProducts.saveRecentlyViewed(filtered);
  
  // Re-renderizar la sección
  window.recentlyViewedProducts.renderRecentlyViewed('recentlyViewedContainer');
  
  // Actualizar botón flotante
  window.recentlyViewedProducts.updateFloatingButton();
}

function clearRecentlyViewed() {
  window.recentlyViewedProducts.clearRecentlyViewed();
  window.recentlyViewedProducts.renderRecentlyViewed('recentlyViewedContainer');
  
  // Actualizar botón flotante
  window.recentlyViewedProducts.updateFloatingButton();
  
  // Cerrar popup si está abierto
  window.recentlyViewedProducts.hideFloatingPopup();
  
  // Mostrar notificación
  if (window.peruComprasApp && window.peruComprasApp.showNotification) {
    window.peruComprasApp.showNotification('Historial de productos limpiado', 'info');
  }
}

// Funciones para el botón flotante
function showFloatingPopup() {
  window.recentlyViewedProducts.showFloatingPopup();
}

function hideFloatingPopup() {
  window.recentlyViewedProducts.hideFloatingPopup();
}

// Función auxiliar para obtener producto por ID
function getProductById(productId) {
  // Esta función debería obtener el producto desde la fuente de datos
  // Por ahora retornamos un objeto mock
  const mockProducts = {
    '1E2422H': {
      id: '1E2422H',
      title: 'Monitor Dell 24" FullHD (HDMI)',
      category: 'Monitores',
      provider: 'Dell Technologies',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
      detailUrl: 'detalle.html'
    },
    '2HPL24': {
      id: '2HPL24',
      title: 'Monitor HP 24" LED',
      category: 'Monitores',
      provider: 'HP Inc.',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
      detailUrl: 'detalle.html'
    }
  };
  
  return mockProducts[productId];
}

// ========================================
// SISTEMA DE FILTROS INTELIGENTES
// ========================================

let activeFilters = {};
let filterSections = {};

// Inicializar sistema de filtros
function initializeSmartFilters() {
  // Inicializar secciones colapsadas por defecto
  const sections = ['agreements', 'catalogs', 'brands', 'features', 'providers'];
  sections.forEach(section => {
    filterSections[section] = false;
    toggleFilterSection(section);
  });
  
  // Configurar búsqueda global en filtros
  const filterSearch = document.getElementById('filterSearch');
  if (filterSearch) {
    filterSearch.addEventListener('input', function(e) {
      searchInFilters(e.target.value);
    });
  }
}

// Alternar sección de filtros
function toggleFilterSection(sectionId) {
  const content = document.getElementById(sectionId + '-content');
  const chevron = document.getElementById(sectionId + '-chevron');
  
  if (!content || !chevron) return;
  
  filterSections[sectionId] = !filterSections[sectionId];
  
  if (filterSections[sectionId]) {
    content.style.display = 'block';
    chevron.style.transform = 'rotate(180deg)';
  } else {
    content.style.display = 'none';
    chevron.style.transform = 'rotate(0deg)';
  }
}

// Aplicar filtro
function applyFilter(type, value) {
  if (!activeFilters[type]) {
    activeFilters[type] = [];
  }
  
  const checkbox = document.getElementById(value);
  if (!checkbox) return;
  
  if (checkbox.checked) {
    if (!activeFilters[type].includes(value)) {
      activeFilters[type].push(value);
    }
  } else {
    activeFilters[type] = activeFilters[type].filter(item => item !== value);
    if (activeFilters[type].length === 0) {
      delete activeFilters[type];
    }
  }
  
  updateActiveFilters();
  applyFiltersToResults();
}

// Actualizar filtros activos
function updateActiveFilters() {
  const activeFiltersDiv = document.getElementById('activeFilters');
  const activeFiltersList = document.getElementById('activeFiltersList');
  
  if (!activeFiltersDiv || !activeFiltersList) return;
  
  const hasActiveFilters = Object.keys(activeFilters).length > 0;
  activeFiltersDiv.style.display = hasActiveFilters ? 'block' : 'none';
  
  if (!hasActiveFilters) return;
  
  activeFiltersList.innerHTML = '';
  
  Object.entries(activeFilters).forEach(([type, values]) => {
    values.forEach(value => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.innerHTML = `
        <span>${getFilterDisplayName(type, value)}</span>
        <button type="button" class="btn-close" onclick="removeFilter('${type}', '${value}')" title="Eliminar filtro"></button>
      `;
      activeFiltersList.appendChild(badge);
    });
  });
}

// Obtener nombre de visualización del filtro
function getFilterDisplayName(type, value) {
  const displayNames = {
    'status': {
      'vigente': 'Vigente',
      'no-vigente': 'No vigente'
    },
    'agreement': {
      'ext-ce-2022-5': 'EXT-CE-2022-5',
      'ext-ce-2021-6': 'EXT-CE-2021-6'
    },
    'catalog': {
      'computadoras': 'Computadoras',
      'impresoras': 'Impresoras'
    },
    'brand': {
      'dell': 'DELL',
      'hp': 'HP',
      'lenovo': 'LENOVO',
      'samsung': 'SAMSUNG',
      'asus': 'ASUS'
    },
    'feature': {
      'hdmi': 'HDMI',
      '24inch': '24 pulgadas',
      'fullhd': '1920×1080',
      'vga': 'VGA',
      'usb': 'USB'
    },
    'provider': {
      'dell-tech': 'Dell Technologies',
      'hp-inc': 'HP Inc.',
      'lenovo-group': 'Lenovo Group'
    }
  };
  
  return displayNames[type]?.[value] || value;
}

// Remover filtro
function removeFilter(type, value) {
  const checkbox = document.getElementById(value);
  if (checkbox) {
    checkbox.checked = false;
  }
  
  if (activeFilters[type]) {
    activeFilters[type] = activeFilters[type].filter(item => item !== value);
    if (activeFilters[type].length === 0) {
      delete activeFilters[type];
    }
  }
  
  updateActiveFilters();
  applyFiltersToResults();
}

// Limpiar todos los filtros
function clearAllFilters() {
  // Desmarcar todos los checkboxes
  document.querySelectorAll('.filter-content input[type="checkbox"]').forEach(checkbox => {
    checkbox.checked = false;
  });
  
  // Limpiar filtros activos
  activeFilters = {};
  updateActiveFilters();
  applyFiltersToResults();
  
  // Mostrar notificación
  if (window.peruComprasApp && window.peruComprasApp.showNotification) {
    window.peruComprasApp.showNotification('Filtros limpiados', 'info');
  }
}

// Aplicar filtros a los resultados
function applyFiltersToResults() {
  // Esta función se integraría con el sistema de productos
  // Por ahora solo actualizamos el contador
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    const baseCount = 8; // Número base de productos
    const filteredCount = Math.max(1, Math.floor(baseCount * (0.3 + Math.random() * 0.7)));
    resultsCount.textContent = filteredCount;
  }
  
  // Actualizar mensaje del asistente IA
  updateAssistantMessage();
}

// Actualizar mensaje del asistente IA
function updateAssistantMessage() {
  const assistantMessage = document.getElementById('assistantMessage');
  const assistantCount = document.getElementById('assistantCount');
  
  if (!assistantMessage || !assistantCount) return;
  
  const activeFilterCount = Object.keys(activeFilters).length;
  const currentCount = document.getElementById('resultsCount')?.textContent || '8';
  
  assistantCount.textContent = currentCount;
  
  if (activeFilterCount === 0) {
    assistantMessage.innerHTML = `
      Encontré <b>${currentCount}</b> resultados para <b>"monitores 24 hdmi"</b>. 
      ¿Quieres limitar a <b>DELL</b> y <b>HP</b>, o mostrar solo <b>catálogo vigente</b>?<br/>
      También puedo comparar los 3 más económicos.
    `;
  } else {
    assistantMessage.innerHTML = `
      Con los filtros aplicados, encontré <b>${currentCount}</b> resultados. 
      ¿Quieres ajustar los filtros o comparar algunos productos?
    `;
  }
}

// Buscar en filtros
function searchInFilters(query) {
  if (!query.trim()) {
    // Mostrar todos los filtros
    document.querySelectorAll('.facet-check').forEach(item => {
      item.style.display = 'block';
    });
    return;
  }
  
  const searchTerm = query.toLowerCase();
  
  document.querySelectorAll('.facet-check').forEach(item => {
    const label = item.querySelector('label');
    if (label) {
      const text = label.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? 'block' : 'none';
    }
  });
}

// Filtrar marcas
function filterBrands() {
  const searchTerm = document.getElementById('brandSearch')?.value.toLowerCase() || '';
  const brandsList = document.getElementById('brandsList');
  
  if (!brandsList) return;
  
  brandsList.querySelectorAll('.facet-check').forEach(item => {
    const label = item.querySelector('label');
    if (label) {
      const text = label.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? 'block' : 'none';
    }
  });
}

// Filtrar características
function filterFeatures() {
  const searchTerm = document.getElementById('featureSearch')?.value.toLowerCase() || '';
  const featuresList = document.getElementById('featuresList');
  
  if (!featuresList) return;
  
  featuresList.querySelectorAll('.facet-check').forEach(item => {
    const label = item.querySelector('label');
    if (label) {
      const text = label.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? 'block' : 'none';
    }
  });
}

// Filtrar proveedores
function filterProviders() {
  const searchTerm = document.getElementById('providerSearch')?.value.toLowerCase() || '';
  const providersList = document.getElementById('providersList');
  
  if (!providersList) return;
  
  providersList.querySelectorAll('.facet-check').forEach(item => {
    const label = item.querySelector('label');
    if (label) {
      const text = label.textContent.toLowerCase();
      item.style.display = text.includes(searchTerm) ? 'block' : 'none';
    }
  });
}

// Mostrar más marcas
function showMoreBrands() {
  // Esta función cargaría más marcas dinámicamente
  console.log('Cargando más marcas...');
}

// Mostrar más características
function showMoreFeatures() {
  // Esta función cargaría más características dinámicamente
  console.log('Cargando más características...');
}

// ========================================
// INICIALIZAR APLICACIÓN
// ========================================
window.peruComprasApp = new PeruComprasApp();
