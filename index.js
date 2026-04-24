let mobileMenuToggle
let mobileMenu
let servicesCarousel
let servicesCarouselPrev
let servicesCarouselNext
let autoScrollInterval
let currentCarouselIndex = 0

function toggleMobileMenu() {
  if (!mobileMenu) return
  if (mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.remove('hidden')
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px'
  } else {
    mobileMenu.classList.add('hidden')
    mobileMenu.style.maxHeight = '0px'
  }
}

function closeMobileMenu() {
  if (!mobileMenu) return
  mobileMenu.classList.add('hidden')
  mobileMenu.style.maxHeight = '0px'
}

function getVisibleItems() {
  if (window.innerWidth >= 1024) return 4
  if (window.innerWidth >= 768) return 2
  return 1
}

function getCarouselItems() {
  if (!servicesCarousel) return []
  return Array.from(servicesCarousel.children)
}

function scrollCarousel(direction) {
  const items = getCarouselItems()
  if (items.length === 0) return

  const visibleItems = getVisibleItems()
  const maxIndex = Math.max(0, items.length - visibleItems)

  if (direction === 1) {
    currentCarouselIndex = currentCarouselIndex >= maxIndex ? 0 : currentCarouselIndex + 1
  } else {
    currentCarouselIndex = currentCarouselIndex <= 0 ? maxIndex : currentCarouselIndex - 1
  }

  const itemWidth = items[0].offsetWidth
  const offset = currentCarouselIndex * itemWidth
  servicesCarousel.style.transform = `translateX(-${offset}px)`
}

function startAutoScroll() {
  stopAutoScroll()
  autoScrollInterval = setInterval(() => {
    scrollCarousel(1)
  }, 4000)
}

function stopAutoScroll() {
  if (autoScrollInterval) {
    clearInterval(autoScrollInterval)
    autoScrollInterval = null
  }
}

function init() {
  mobileMenuToggle = document.querySelector('[data-landingsite-mobile-menu-toggle]')
  mobileMenu = document.querySelector('[data-landingsite-mobile-menu]')

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu)
    const mobileLinks = mobileMenu.querySelectorAll('a')
    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu)
    })
  }

  servicesCarousel = document.querySelector('[data-services-carousel]')
  servicesCarouselPrev = document.querySelector('[data-services-carousel-prev]')
  servicesCarouselNext = document.querySelector('[data-services-carousel-next]')

  if (servicesCarousel) {
    if (servicesCarouselPrev) {
      servicesCarouselPrev.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        stopAutoScroll()
        scrollCarousel(-1)
        startAutoScroll()
      })
    }

    if (servicesCarouselNext) {
      servicesCarouselNext.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        stopAutoScroll()
        scrollCarousel(1)
        startAutoScroll()
      })
    }

    let touchStartX = 0
    let touchEndX = 0

    servicesCarousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX
      stopAutoScroll()
    }, { passive: true })

    servicesCarousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX
      const swipeThreshold = 50
      if (touchStartX - touchEndX > swipeThreshold) {
        scrollCarousel(1)
      } else if (touchEndX - touchStartX > swipeThreshold) {
        scrollCarousel(-1)
      }
      startAutoScroll()
    }, { passive: true })

    servicesCarousel.style.transform = 'translateX(0px)'
    servicesCarousel.style.transition = 'transform 0.5s ease-in-out'

    servicesCarousel.addEventListener('mouseenter', stopAutoScroll)
    servicesCarousel.addEventListener('mouseleave', startAutoScroll)

    window.addEventListener('resize', () => {
      currentCarouselIndex = 0
      servicesCarousel.style.transform = 'translateX(0px)'
    })

    startAutoScroll()
  }
}

document.addEventListener('DOMContentLoaded', init)
