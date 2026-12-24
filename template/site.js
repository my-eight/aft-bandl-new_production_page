// import Swiper from 'swiper'
// import IMask from 'imask'
// import validator from 'validator'
// https://addmorescripts.github.io/hystModal/index_ru.html

function myModal() {
    return new HystModal({
        linkAttributeName: "data-hystmodal",
        waitTransitions: true,
    })
}

function smoothView(btn, el, startHeight = 0) {

    if (!btn) return
    if (!el) return

    let heightEl = el.offsetHeight
    el.classList.add('not-active')

    if (btn.classList.contains('active')) {
        el.classList.remove('not-active')
        el.style.height = `${heightEl}px`
    } else {
        el.style.height = `${startHeight}px`
    }

    if (startHeight > 0) {
        if (heightEl < startHeight) {
            el.classList.remove('not-active')
            el.style.height = `${heightEl}px`
        }
    }

    const update = () => {
        el.style.height = 'auto'
        setTimeout(() => {
            heightEl = el.offsetHeight
            el.style.height = `${heightEl}px`
        }, 100)
    }

    btn.addEventListener('click', () => {
        if (el.classList.contains('not-active')) {
            el.classList.remove('not-active')
            el.style.height = `${heightEl}px`
        } else {
            el.classList.add('not-active')
            el.style.height = `${startHeight}px`
        }
    })

    let observer = new MutationObserver(mutationRecords => {
        update()
    })

    observer.observe(el, {
        childList: true,
        subtree: true,
        characterDataOldValue: true
    })
}

function validateForm() {
    const forms = document.querySelectorAll('[data-validate-form]')

    if (!forms.length) return

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('[data-validate-form]')) {
            if (el.closest('button[type="submit"]')) {
                event.preventDefault()

                const form = el.closest('[data-validate-form]')
                const inputs = form.querySelectorAll('.input')
                const textarea = form.querySelectorAll('.textarea')

                const regExpName = /^[A-ZА-ЯЁ]+$/i

                let numberСorrectАields = 0

                // const addHeightMessage = () => {
                //     setTimeout(() => {
                //         inputs.forEach(elInput => {
                //             if (elInput.classList.contains('input--error')) {
                //                 const message = elInput.querySelector('[data-input="message"]')
                //                 const heightMessage = message.offsetHeight
                //                 elInput.style.paddingBottom = `${heightMessage}px`
                //             } else {
                //                 elInput.style.paddingBottom = '0'
                //             }
                //         })
                //     }, 0)
                // }

                if (inputs.length) {
                    inputs.forEach(elInput => {
                        const input = elInput.querySelector('input')

                        if (input.hasAttribute('required')) {
                            const type = input.getAttribute('data-input-type')
                            // const message = elInput.querySelector('[data-input="message"]')

                            if (input.value) {
                                const value = input.value

                                if (type === 'tel') {
                                    if (value.length < 16) {
                                        elInput.classList.add('input--error')
                                        // message.innerText = 'Введите полный номер'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                if (type === 'name') {
                                    const minlength = +input.getAttribute('minlength')

                                    if (!value.match(regExpName)) {
                                        elInput.classList.add('input--error')
                                        // message.innerText = 'Введите имя верно'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                if (type === 'surname') {
                                    const minlength = +input.getAttribute('minlength')

                                    if (!value.match(regExpName)) {
                                        elInput.classList.add('input--error')
                                        // message.innerText = 'Введите фамилию верно'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                if (type === 'patronymic') {
                                    const minlength = +input.getAttribute('minlength')

                                    if (!value.match(regExpName)) {
                                        elInput.classList.add('input--error')
                                        // message.innerText = 'Введите отчество верно'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                if (type === 'address') {
                                    const minlength = +input.getAttribute('minlength')

                                    if (!value.match(regExpName)) {
                                        elInput.classList.add('input--error')
                                        // message.innerText = 'Введите адрес верно'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                if (type === 'email') {
                                    if (!validator.isEmail(value)) {
                                        elInput.classList.add('input--error')
                                        message.innerText = 'Введите корректный email'
                                    } else {
                                        elInput.classList.remove('input--error')
                                    }
                                }

                                // addHeightMessage()

                            } else {
                                elInput.classList.add('input--error')
                                // addHeightMessage()
                                // message.innerText = 'Это поле обязательно для заполнения'
                            }
                        }
                    })

                    inputs.forEach(elInput => {
                        if (!elInput.classList.contains('input--error')) {
                            numberСorrectАields++
                        } else {
                            elInput.classList.add('input--error-effect')
                            setTimeout(() => {
                                elInput.classList.remove('input--error-effect')
                            }, 500)
                        }
                    })

                    if (numberСorrectАields === inputs.length) {
                        console.log('Send data')

                        if (form.hasAttribute('action')) {
                            form.submit()
                        }
                    }
                }
            }
        }
    })
}

function footer() {
    const main = document.querySelector('[data-footer="main"]')

    if (!main) return

    if (window.matchMedia("(max-width: 992px)").matches) {
        const blockNav = document.querySelectorAll('[data-footer="block-nav"]')

        blockNav.forEach(itemBlockNav => {
            const btnNav = itemBlockNav.querySelector('[data-footer="btn-nav"]')
            const listNav = itemBlockNav.querySelector('[data-footer="list-nav"]')

            smoothView(btnNav, listNav)

            btnNav.addEventListener('click', () => {
                itemBlockNav.classList.toggle('active')
            })
        })
    }
}

function header() {
    if (window.matchMedia("(min-width: 1200px)").matches) {
        const header = document.querySelector('header')

        if (!header) return

        const wrapperNav = header.querySelector('.header__wrapper-nav')
        const wrapperLinks = header.querySelector('.header__wrapper-links')
        const heightWrapperNav = wrapperNav.offsetHeight
        const heightWrapperLinks = wrapperLinks.offsetHeight
        const catalogZone = header.querySelector('#catalogZone')
        const logo = header.querySelector('.logo')
        const catalogPlaceholder = document.createElement('span')

        if (catalogZone && logo) {
            logo.after(catalogPlaceholder)
        }

        window.addEventListener('scroll', (event) => {
            const scrolled = window.pageYOffset ? window.pageYOffset : document.body.scrollTop;

            if (scrolled >= 200) {
                if (catalogZone && logo && catalogZone.parentNode === wrapperLinks) {
                    catalogPlaceholder.replaceWith(catalogZone)
                }
                header.classList.add('active')
                wrapperNav.style.height = 0
                wrapperLinks.style.height = 0
            } else {
                if (catalogZone && logo && catalogZone.parentNode !== wrapperLinks) {
                    catalogZone.replaceWith(catalogPlaceholder)
                    wrapperLinks.prepend(catalogZone)
                }
                wrapperNav.style.height = `${heightWrapperNav}px`
                wrapperLinks.style.height = `${heightWrapperLinks}px`
                header.classList.remove('active')
            }
        })
    }
}

function mobileSearch() {
    const main = document.querySelector('[data-header="main"]')

    if (!main) return

    const btnSearch = main.querySelector('[data-header="btn-search"]')
    const search = main.querySelector('[data-search="main"]')
    const mobSearch = main.querySelector('[data-header="mobile-search"]')

    btnSearch.addEventListener('click', () => {
        mobSearch.classList.toggle('active-menu')
        document.body.classList.toggle('scroll-lock')
    })

    if (window.matchMedia("(max-width: 1200px)").matches) {
        mobSearch.insertBefore(search, null)
    }
}
function menuCatalog() {
    const main = document.querySelector('[data-header="main"]')

    if (!main) return

    const btnMenu = main.querySelector('[data-header="btn-menu"]')
    const wrapperNav = main.querySelector('[data-header="wrapper-nav"]')
    const search = main.querySelector('[data-search="main"]')
    const wrapperCatalog = main.querySelector('[data-header="wrapper-catalog"]')

    wrapperNav.style.maxHeight = `${screen.height - main.offsetHeight}px`


    btnMenu.addEventListener('click', () => {
        main.classList.toggle('active-menu')
        btnMenu.classList.toggle('active')
        document.body.classList.toggle('scroll-lock')
    })

    const li = main.querySelectorAll('[data-header="li-catalog"]')
    li.forEach(itemLi => {
        const btn = itemLi.querySelector('[data-header="head-catalog"]')
        const list = itemLi.querySelector('[data-header="list-catalog"]')

        smoothView(btn, list)

        btn.addEventListener('click', () => {
            btn.classList.toggle('active')
        })
    })

    if (window.matchMedia("(max-width: 1200px)").matches) {
        const nav = main.querySelector('[data-header="nav"]')
        const btn = nav.querySelector('[data-header="head-nav"]')
        const list = nav.querySelector('[data-header="list-nav"]')

        smoothView(btn, list)

        btn.addEventListener('click', () => {
            btn.classList.toggle('active')
        })
    }
}

function search() {
    const main = document.querySelector('[data-search="main"]')

    if (!main) return

    document.addEventListener('click', (event) => {
        const el = event.target
        if (el.closest('[data-search="main"]')) {
            if (el.closest('[data-search="input"]')) {
                main.classList.toggle('active')
            }
        } else {
            main.classList.remove('active')
        }
    })
}

function page() {
    const main = document.querySelector('[data-page="main"]')
    const header = document.querySelector('[data-header="main"]')

    if (!main && !header ) return

    main.style.paddingTop = `${header.offsetHeight}px`
}

function productSlider() {
    const main = document.querySelectorAll('[data-product-slider="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const slider = itemMain.querySelector('[data-product-slider="slider"]')
        const btnPrev = itemMain.querySelector('[data-product-slider="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-product-slider="btn-next"]')
        const sliderHeight = slider.offsetHeight
        const slides = slider.querySelectorAll('.swiper-slide')

        if (slides.length) {
            slides.forEach(slide => slide.style.height = `${sliderHeight}px`)
        }

        const swiper = new Swiper(slider, {
            slidesPerView: 1,
            spaceBetween: 0,
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            breakpoints: {
                1366: {
                    slidesPerView: 3,
                    spaceBetween: 20
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20
                },
                576: {
                    slidesPerView: 2,
                    spaceBetween: 16
                }
            }
        })
    })
}

function productSliderSecond() {
    const main = document.querySelectorAll('[data-product-slider-second="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const slider = itemMain.querySelector('[data-product-slider-second="slider"]')
        const btnPrev = itemMain.querySelector('[data-product-slider="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-product-slider="btn-next"]')
        const sliderHeight = slider.offsetHeight
        const slides = slider.querySelectorAll('.swiper-slide')

        if (slides.length) {
            slides.forEach(slide => slide.style.height = `${sliderHeight}px`)
        }

        const swiper = new Swiper(slider, {
            slidesPerView: 1.5,
            spaceBetween: 16,
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            breakpoints: {
                1366: {
                    slidesPerView: 4,
                    spaceBetween: 20
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 20
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20
                }
            }
        })
    })
}

function ourClients() {
    const main = document.querySelector('[data-our-clients="main"]')

    if (!main) return

    const slider = main.querySelector('[data-our-clients="slider"]')
    const btnPrev = main.querySelector('[data-our-clients="btn-prev"]')
    const btnNext = main.querySelector('[data-our-clients="btn-next"]')

    const swiper = new Swiper(slider, {
        slidesPerView: 2.1,
        grid: {
            rows: 2,
        },
        navigation: {
            nextEl: btnNext,
            prevEl: btnPrev,
        },
        breakpoints: {
            992: {
                slidesPerView: 4,
            },
            768: {
                slidesPerView: 3.1,
            }
        }
    })
}

function counter() {
    const parentBlocks = document.querySelectorAll(`[data-counter="counter"]`)
    if (!parentBlocks.length) return
    parentBlocks.forEach(elem => {
        try{
            const remove = elem.querySelector('[data-counter="remove"]')
            const add = elem.querySelector('[data-counter="add"]')
            const input = elem.querySelector('[data-counter="input"]')


            const max = +input.getAttribute('max')
            const min = +input.getAttribute('min')

            const validInput = (value) => {
                const inputValue = +value
                switch (true) {
                    case inputValue <= min:
                        input.value = min
                        remove.setAttribute('disabled', '')
                        break
                    case inputValue >= max:
                        input.value = max
                        add.setAttribute('disabled', '')
                        break
                    default:
                        remove.removeAttribute('disabled')
                        add.removeAttribute('disabled')
                }
            }

            validInput(input.value)

            input.addEventListener('change', () => {
                console.log(input.value)
                validInput(input.value)
            })

            add.addEventListener('click', () => {
                input.value++
                validInput(input.value)
            })

            remove.addEventListener('click', () => {
                input.value--
                validInput(input.value)
            })
        } catch (e) {
            console.log(e)
        }
    })
}

function productCard() {
    const main = document.querySelectorAll('[data-product-card="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const blockInfoDiscount = itemMain.querySelector('[data-product-card="block-info-discount"]')
        if (blockInfoDiscount) blockInfoDiscount.style.maxWidth = `${itemMain.clientWidth - 10}px`
    })
}

function variants() {
    const main = document.querySelectorAll('[data-variants="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const slider = itemMain.querySelector('[data-variants="slider"]')
        const btnPrev = itemMain.querySelector('[data-variants="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-variants="btn-next"]')
        const scrollbar = itemMain.querySelector('[data-variants="scrollbar"]')

        const swiper = new Swiper(slider, {
            slidesPerView: 1.5,
            spaceBetween: 32,
            scrollbar: {
                el: scrollbar,
                hide: false,
                draggable: false,
            },
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            breakpoints: {
                1200: {
                    spaceBetween: 165,
                },
                992: {
                    spaceBetween: 80,
                },
                768: {
                    slidesPerView: 1.7,
                    spaceBetween: 40,
                }
            }
        })
    })
}

function sliderPrimary() {
    const main = document.querySelectorAll('[data-slider-primary="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const slider = itemMain.querySelector('[data-slider-primary="slider"]')
        const btnPrev = itemMain.querySelector('[data-slider-primary="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-slider-primary="btn-next"]')
        const scrollbar = itemMain.querySelector('[data-slider-primary="scrollbar"]')

        const swiper = new Swiper(slider, {
            slidesPerView: 1.4,
            spaceBetween: 12,
            scrollbar: {
                el: scrollbar,
                hide: false,
                draggable: false,
            },
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            breakpoints: {
                1200: {
                    slidesPerView: 3.3,
                    spaceBetween: 10,
                },
                992: {
                    slidesPerView: 2.3,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 1.7,
                    spaceBetween: 10,
                }
            }
        })
    })
}

function sliderSecondary() {
    const main = document.querySelectorAll('[data-slider-secondary="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const bigSlider = itemMain.querySelector('[data-slider-secondary="big-slider"]')
        const smallSlider = itemMain.querySelector('[data-slider-secondary="small-slider"]')
        const btnPrev = itemMain.querySelector('[data-slider-secondary="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-slider-secondary="btn-next"]')
        const scrollbar = itemMain.querySelector('[data-slider-secondary="scrollbar"]')

        const bigSwiper = new Swiper(bigSlider, {
            slidesPerView: 1,
            spaceBetween: 10,
            observer: true,
            observeSlideChildren: true,
        })

        const smallSwiper = new Swiper(smallSlider, {
            slidesPerView: 1.3,
            spaceBetween: 10,
            observer: true,
            observeSlideChildren: true,
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            navigation: {
                nextEl: btnNext,
                prevEl: btnPrev,
            },
            scrollbar: {
                el: scrollbar,
                hide: false,
                draggable: false,
            },
            breakpoints: {
                1200: {
                    slidesPerView: 3.4,
                },
                992: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3.4,
                },
                576: {
                    slidesPerView: 2.4,
                }
            }
        })

        bigSwiper.controller.control = [smallSwiper]
        smallSwiper.controller.control = [bigSwiper]
    })
}

function sectionSliderSecondary() {
    const mains = document.querySelectorAll('[data-section-slider-secondary="main"]')

    if (!mains.length) return

    mains.forEach(main => {
        const listTabs = main.querySelector('[data-section-slider-secondary="list-tabs"]')
        const listItems = listTabs.querySelectorAll('li')
        const slidersSecondary = main.querySelectorAll('[data-slider-secondary="main"]')

        if (listItems.length && slidersSecondary.length) {
            slidersSecondary[0].classList.add('active')
            listItems[0].classList.add('active')
            listItems.forEach((listItem, index) => {
                listItem.setAttribute('data-section-slider-secondary-index', index)
                slidersSecondary[index].setAttribute('data-section-slider-secondary-index', index)
            })
        }

        document.addEventListener('pointerdown', (event) => {
            const el = event.target

            if (el.closest('[data-section-slider-secondary="list-tabs"] > li')) {
                event.preventDefault()
                const listItem =  el.closest('[data-section-slider-secondary="list-tabs"] > li')
                const index = listItem.getAttribute('data-section-slider-secondary-index')

                listItems.forEach((listItem, index) => {
                    if (listItem.classList.contains('active')) {
                        listItem.classList.remove('active')
                        slidersSecondary[index].classList.remove('active')
                    }
                })

                listItem.classList.add('active')
                slidersSecondary[index].classList.add('active')
            }
        })
    })
}

function sectionSliderPrimary() {
    const mains = document.querySelectorAll('[data-section-slider-primary="main"]')

    if (!mains.length) return

    mains.forEach(main => {
        const mainContainer = main.querySelector('[data-section-slider-primary="main-container"]')
        const blockDescription = main.querySelector('[data-section-slider-primary="block-description"]')

        const clonedNode = blockDescription.cloneNode(true)

        mainContainer.append(clonedNode)
        blockDescription.remove()
    })
}

function input() {
    const inputs = document.querySelectorAll('[data-input="block-input"]')

    if (!inputs.length) return

    const removeClass = () => {
        inputs.forEach(elInput => {
            const input = elInput.querySelector('[data-input="input"]')
            const btnClearing = elInput.querySelector('[data-input="btn-clearing"]')
            elInput.classList.remove('input--viewed')
            if (input && !input.value) {
                elInput.classList.remove('input--focus')
                btnClearing.classList.remove('active')
            }
        })
    }

    const logic = (event) => {
        if (event.target.closest('[data-input="block-input"]')) {
            const blockInput = event.target.closest('[data-input="block-input"]')
            const input = blockInput.querySelector('[data-input="input"]')
            const btnClearing = blockInput.querySelector('[data-input="btn-clearing"]')
            removeClass()


            blockInput.classList.add('input--focus')
            blockInput.classList.add('input--viewed')

            if (input) {
                input.addEventListener('input', (event) => {
                    const value = event.target.value

                    if (value) {
                        btnClearing.classList.add('active')
                    } else {
                        btnClearing.classList.remove('active')
                    }
                })

                if (btnClearing.classList.contains('active')) {
                    btnClearing.addEventListener('click', () => {
                        input.value = ''
                        btnClearing.classList.remove('active')
                        removeClass()
                    })
                }
            }

        } else {
            removeClass()
        }
    }

    inputs.forEach(elInput => {
        const input = elInput.querySelector('[data-input="input"]')
        if (input && input.value) {
            const btnClearing = elInput.querySelector('[data-input="btn-clearing"]')
            elInput.classList.add('input--focus')
            btnClearing.classList.add('active')
        }
    })

    document.addEventListener('focusin', (event) => logic(event))

    document.addEventListener('pointerup', (event) => logic(event))
}

function textarea() {
    const textareas = document.querySelectorAll('[data-textarea="block-textarea"]')

    if (!textareas.length) return

    const removeClass = () => {
        textareas.forEach(elTextarea => {
            const textarea = elTextarea.querySelector('[data-textarea="textarea"]')
            elTextarea.classList.remove('textarea--viewed')
            if (!textarea.value) {
                elTextarea.classList.remove('textarea--focus')
            }
        })
    }

    document.addEventListener('click', (event) => {
        if (event.target.closest('[data-textarea="block-textarea"]')) {
            const blockTextarea = event.target.closest('[data-textarea="block-textarea"]')

            removeClass()

            blockTextarea.classList.add('textarea--focus')
            blockTextarea.classList.add('textarea--viewed')
        } else {
            removeClass()
        }
    })
}


function select() {
    const select = document.querySelectorAll('[data-select="select"]')

    if (!select.length) return

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('[data-select="select"]')) {
            const select = el.closest('[data-select="select"]')
            const title = select.querySelector('[data-select="title"]')

            const removeClassSelected = () => {
                const listItems = select.querySelectorAll('[data-select="list"] > li')

                listItems.forEach(listItem => {
                    listItem.classList.remove('select__li--selected')
                })
            }

            if (el.closest('[data-select="block-title"]')) {
                select.classList.toggle('active')
            }

            if (el.closest('[data-select="list"] > li span')) {
                const li = el.closest('[data-select="list"] > li')
                const textLi = el.closest('[data-select="list"] > li > span')
                removeClassSelected()
                li.classList.add('select__li--selected')
                const liContent = textLi.textContent
                title.textContent = liContent
                select.setAttribute('data-select-value', liContent)
                select.classList.remove('active')
            }
        } else {
            select.forEach(elSelect => {
                elSelect.classList.remove('active')
            })
        }
    })
}

function sorting() {
    const main = document.querySelectorAll('[data-sorting="main"]')

    if (!main.length) return

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('[data-sorting="main"]')) {
            const sorting = el.closest('[data-sorting="main"]')

            if (el.closest('[data-sorting="block-head"]')) {
                sorting.classList.toggle('active')
            }
        } else {
            main.forEach(item => {
                item.classList.remove('active')
            })
        }
    })
}

function reviews() {
    const main = document.querySelector('[data-reviews="main"]')

    if (!main) return

    if (window.matchMedia("(max-width: 1200px)").matches) {
        const feedbackForm = main.querySelector('[data-feedback-form="main"]')
        const modalFeedbackForm = document.querySelector('#m-feedback-form')

        if (feedbackForm && modalFeedbackForm) {
            const modalWindow = modalFeedbackForm.querySelector('.hystmodal__window')

            const clonedFeedbackForm = feedbackForm.cloneNode(true)

            modalWindow.append(clonedFeedbackForm)
            feedbackForm.remove()
        }
    }
}

function review() {
    const blocksReview = document.querySelectorAll('[data-review="main"]')

    if (!blocksReview.length) return

    blocksReview.forEach(blockReview => {
        const slider = blockReview.querySelector('[data-review="slider"]')

        if (slider) {
            const swiper = new Swiper(slider, {
                slidesPerView: 2.5,
                spaceBetween: 8,
                freeMode: true,
                breakpoints: {
                    1366: {
                        slidesPerView: 8.5,
                        spaceBetween: 16,
                    },
                    1200: {
                        slidesPerView: 6.5,
                        spaceBetween: 16,
                    },
                    992: {
                        slidesPerView: 7.5,
                        spaceBetween: 16,
                    },
                    767: {
                        slidesPerView: 5.5,
                        spaceBetween: 16,
                    },
                    576: {
                        slidesPerView: 3.5,
                    }
                    // ,
                    // 420: {
                    //     slidesPerView: 3.5,
                    //     spaceBetween: 10,
                    // }
                }
            })
        }

        const blockText = blockReview.querySelector('[data-review="block-text"]')
        const innerText = blockReview.querySelector('[data-review="inner-text"]')
        const heightInnerText = innerText.offsetHeight
        let heightBlockText = 0

        if (window.matchMedia("(min-width: 992px)").matches) {
            heightBlockText = 70
        } else {
            heightBlockText = 114
        }

        innerText.style.height = `${blockText}px`

        if (heightInnerText > heightBlockText) {

            blockText.insertAdjacentHTML('beforeend', `
                    <button type="button" class="review__btn-more" data-review="btn-more">Читать полностью</button>
                `)
        }

        const btnMore = blockReview.querySelector('[data-review="btn-more"]')
        if (btnMore) {
            smoothView(btnMore, innerText, heightBlockText)

            let isOpen = false
            btnMore.addEventListener('click', () => {
                if (isOpen) {
                    btnMore.innerHTML = 'Читать полностью'

                    isOpen = false
                } else {
                    btnMore.innerHTML = 'Скрыть'
                    isOpen = true
                }
            })
        }
    })
}

function textBlock() {
    const main = document.querySelectorAll('[data-text-block="main"]')

    if (!main.length) return

    let height

    if (window.matchMedia("(min-width: 992px)").matches) {
        height = 355
    } else {
        height = 295
    }

    main.forEach(itemMain => {
        const blockImage = itemMain.querySelector('[data-text-block="block-image"]')
        const wrapperText = itemMain.querySelector('[data-text-block="wrapper-text"]')
        const blockText = itemMain.querySelector('[data-text-block="block-text"]')
        const heightBlockText = blockText.offsetHeight

        if (window.matchMedia("(max-width: 992px)").matches) {
            const clonedNode = blockImage.cloneNode(true)

            if (wrapperText) {
                wrapperText.before(clonedNode)
                blockImage.remove()
            }
        }

        if (heightBlockText > height) {

            wrapperText.insertAdjacentHTML('beforeend', `
                    <button type="button" class="text-block__btn-more" data-text-block="btn-more">
                        <span class="text-block__btn-more-text" data-text-block="btn-more-text">Показать еще</span>
                        <svg class="text-block__btn-more-icon">
                            <use xlink:href="/local/templates/affetta/assets/icons/sprite-svg.svg#chevron-down"/>
                        </svg>
                    </button>
                `)
        }

        const btnMore = itemMain.querySelector('[data-text-block="btn-more"]')
        if (btnMore) {
            const btnMoreText = btnMore.querySelector('[data-text-block="btn-more-text"]')

            smoothView(btnMore, blockText, height)

            let isOpen = false
            btnMore.addEventListener('click', () => {
                btnMore.classList.toggle('active')
                if (isOpen) {
                    btnMoreText.innerHTML = 'Показать еще'

                    isOpen = false
                } else {
                    btnMoreText.innerHTML = 'Скрыть'
                    isOpen = true
                }
            })
        }
    })
}

function catalog() {
    const main = document.querySelector('[data-catalog="main"]')

    if (!main) return

    const cards = main.querySelectorAll('[data-catalog="card"]')

    if (window.matchMedia("(max-width: 768px)").matches) {
        cards.forEach(card => {
            const head = card.querySelector('[data-catalog="head"]')
            const content = card.querySelector('[data-catalog="content"]')

            smoothView(head, content)

            head.addEventListener('click', () => {
                card.classList.toggle('active')
            })
        })
    }
}

function ratingArea() {
    const mains = document.querySelectorAll('[data-rating-area="main"]')

    if (!mains.length) return

    const addInfoRating = (el, countActive, countAll) => {
        el.innerHTML = `${countActive}/${countAll}`
    }

    mains.forEach(main => {
        const stars = main.querySelectorAll('[data-rating-area="star"]')
        let infoRating = main.querySelector('[data-rating-area="info-rating"]'),
            starsActive,
            starsSelect;

        stars.forEach((element, index) => {

            element.addEventListener('mouseover', ()=> {
                starsActive = Array.prototype.slice.call(stars, 0, index+1)
                starsActive.forEach((star) => {
                    star.classList.add("active")
                    addInfoRating(infoRating, starsActive.length, stars.length)
                })
            })

            element.addEventListener('mouseout', ()=> {
                let countActive = 0

                stars.forEach((star) => {
                    star.classList.remove("active")
                    if (star.classList.contains('select')) countActive++
                })

                addInfoRating(infoRating, countActive, stars.length)
            })

            element.addEventListener('click', ()=> {
                stars.forEach((star) => {
                    star.classList.remove("select")
                })
                starsActive.forEach((star) => {
                    star.classList.add("select")
                })
                starsSelect = starsActive
                infoRating.setAttribute('data-rating-area-value', starsSelect.length)
                addInfoRating(infoRating, starsActive.length, stars.length)
            })
        })
    })
}

function categoriesBar() {
    const main = document.querySelector('[data-categories-bar="main"]')

    if (!main) return

    const lis = main.querySelectorAll('[data-categories-bar="li"]')

    lis.forEach(li => {
        const head = li.querySelector('[data-categories-bar="li-head"]')
        const nextList = li.querySelector('[data-categories-bar="list-next"]')

        smoothView(head, nextList)

        head.addEventListener('click', () => {
            head.classList.toggle('active')
        })
    })
}

function filter() {
    const main = document.querySelector('[data-filter="main"]')

    if (!main) return

    const innerNavs = main.querySelectorAll('[data-filter="inner-nav"]')

    innerNavs.forEach(innerNav => {
        const head = innerNav.querySelector('[data-filter="head"]')
        const body = innerNav.querySelector('[data-filter="body"]')

        smoothView(head, body)

        head.addEventListener('click', () => {
            head.classList.toggle('active')
        })
    })
}

function filterRange() {
    const blockStepsSlider = document.querySelectorAll('[data-filter-range="block-filter-range"]')
    if (!blockStepsSlider.length) return

    blockStepsSlider.forEach(itemSlider => {
        const stepsSlider = itemSlider.querySelector('[data-filter-range="filter-range"]')
        const inputFrom = itemSlider.querySelector('[data-filter-range="input-from"]')
        const inputBefore = itemSlider.querySelector('[data-filter-range="input-before"]')
        const inputs = [inputFrom, inputBefore]

        const start = +itemSlider.getAttribute('data-filter-range-start')
        const finish = +itemSlider.getAttribute('data-filter-range-finish')
        const min = +itemSlider.getAttribute('data-filter-range-min')
        const max = +itemSlider.getAttribute('data-filter-range-max')

        let value;

        noUiSlider.create(stepsSlider, {
            start: [start, finish],
            connect: true,
            animate: true,
            animationDuration: 1600,
            tooltips: [false, false],
            range: {
                'min': [min],
                'max': [max]
            }
        })

        stepsSlider.noUiSlider.on('update', (values, handle) => {
            value = Math.round(values[handle])

            inputs[handle].value = value
        })

        inputs.forEach(function (input, handle) {

            input.addEventListener('change', function () {
                stepsSlider.noUiSlider.setHandle(handle, this.value)
            })

            input.addEventListener('keydown', function (e) {

                const values = stepsSlider.noUiSlider.get()
                const value = Number(values[handle])

                const steps = stepsSlider.noUiSlider.steps()

                const step = steps[handle]

                let position

                // 13 is enter,
                // 38 is key up,
                // 40 is key down.
                switch (e.which) {

                    case 13:
                        stepsSlider.noUiSlider.setHandle(handle, this.value)
                        break

                    case 38:

                        position = step[1]

                        if (position === false) {
                            position = 1
                        }

                        if (position !== null) {
                            stepsSlider.noUiSlider.setHandle(handle, value + position)
                        }

                        break

                    case 40:

                        position = step[0]

                        if (position === false) {
                            position = 1
                        }

                        if (position !== null) {
                            stepsSlider.noUiSlider.setHandle(handle, value - position)
                        }

                        break
                }
            })
        })
    })
}

function customScrollbar() {
    const elements = document.querySelectorAll('[data-scrollbar]')

    if (!elements.length) return

    elements.forEach(elem => {
        new SimpleBar((elem), {
            autoHide: false
        })
    })
}

function sliderSets() {
    const main = document.querySelector('[data-slider-sets="main"]')

    if (!main) return

    const slider = main.querySelector('[data-slider-sets="slider"]')
    const btnPrev = main.querySelector('[data-slider-sets="btn-prev"]')
    const btnNext = main.querySelector('[data-slider-sets="btn-next"]')

    const swiper = new Swiper(slider, {
        slidesPerView: 2.1,
        spaceBetween: 9,
        watchSlidesProgress: true,
        navigation: {
            nextEl: btnNext,
            prevEl: btnPrev,
        },
        breakpoints: {
            1200: {
                slidesPerView: 4
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 20
            },
        }
    })
}

function mainCatalog() {
    const main = document.querySelector('[data-main-catalog="main"]')

    if (!main) return

    const menu = main.querySelector('[data-main-catalog="menu"]')
    const btnMenu = main.querySelector('[data-main-catalog="btn-menu"]')
    const btnClose = main.querySelector('[data-main-catalog="btn-close"]')

    btnMenu.addEventListener('click', () => {
        menu.classList.add('active')
    })

    btnClose.addEventListener('click', () => {
        menu.classList.remove('active')
    })
}

function sectionProductCard() {
    const main = document.querySelector('[data-section-product-card="main"]')

    if (!main) return

    const slider = main.querySelector('[data-section-product-card="slider"]')
    const sliderThumbs = main.querySelector('[data-section-product-card="slider-thumbs"]')
    const btnPrev = main.querySelector('[data-section-product-card="btn-prev"]')
    const btnNext = main.querySelector('[data-section-product-card="btn-next"]')

    if (window.matchMedia("(max-width: 767px)").matches) {
        const wrapperSlider = main.querySelector('[data-section-product-card="wrapper-slider"]')
        const wrapperSliderElements = main.querySelector('[data-section-product-card="wrapper-slider-elements"]')

        const clonedNode = wrapperSliderElements.cloneNode(true)

        wrapperSlider.before(clonedNode)
        wrapperSliderElements.remove()
    }

    const swiper = new Swiper(sliderThumbs, {
        slidesPerView: 3,
        spaceBetween: 8,
        watchSlidesProgress: true,
        breakpoints: {
            768: {
                slidesPerView: 5,
                spaceBetween: 12,
                direction: "vertical",
            },
            568: {
                slidesPerView: 5,
                spaceBetween: 12,
            }
        }
    })

    const swiperThumbs = new Swiper(slider, {
        slidesPerView: 1,
        spaceBetween: 12,
        navigation: {
            nextEl: btnNext,
            prevEl: btnPrev,
        },
        thumbs: {
            swiper: swiper,
        },
    })
}

function selectionElements() {
    const main = document.querySelectorAll('[data-selection-elements="main"]')

    if (!main.length) return

    main.forEach(itemMain => {
        const slider = itemMain.querySelector('[data-selection-elements="slider"]')
        const btnPrev = itemMain.querySelector('[data-selection-elements="btn-prev"]')
        const btnNext = itemMain.querySelector('[data-selection-elements="btn-next"]')

        const swiper = new Swiper(slider, {
            slidesPerView: "auto",
            spaceBetween: 6,
            // navigation: {
            //     nextEl: btnNext,
            //     prevEl: btnPrev,
            // },
        })
    })
}

function tabs() {
    const main = document.querySelector('[data-tabs="main"]')

    if (!main) return

    const listBtns = main.querySelector('[data-tabs="list-btns"]')
    const liBtn = listBtns.querySelectorAll('li')
    const blockTabs = main.querySelectorAll('[data-tabs="block-tab"]')

    const hideAllTabs = () => {
        blockTabs.forEach((blockTab, index) => {
            blockTab.classList.remove('active')
            const btnTab = liBtn[index].querySelector('[data-tabs="btn-tab"]')
            btnTab.classList.remove('active')
        })
    }

    liBtn.forEach((itemLiBtn, index) => {
        const btnTab = itemLiBtn.querySelector('[data-tabs="btn-tab"]')
        btnTab.setAttribute('data-tabs-index', index)
        blockTabs[index].setAttribute('data-tabs-index', index)
    })

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('[data-tabs="btn-tab"]')) {
            hideAllTabs()

            const btnTab = el.closest('[data-tabs="btn-tab"]')
            const index = btnTab.getAttribute('data-tabs-index')
            btnTab.classList.add('active')
            blockTabs[index].classList.add('active')
        }

        if (el.closest('[data-section-product-card="link-list-data"]')) {
            hideAllTabs()

            const btnTab = main.querySelectorAll('[data-tabs="btn-tab"]')
            btnTab[1].classList.add('active')
            blockTabs[1].classList.add('active')

            main.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            })
        }
    })
}

function ourTeam() {
    const main = document.querySelector('[data-our-team="main"]')

    if (!main) return

    const blockText = main.querySelector('[data-our-team="block-text"]')
    const wrapperImage = main.querySelector('[data-our-team="wrapper-image"]')

    if (blockText && wrapperImage) {
        const clonedNode = wrapperImage.cloneNode(true)
        blockText.after(clonedNode)
        wrapperImage.remove()
    }
}

function selectSearch() {
    const mains = document.querySelectorAll('[data-select-search="main"]')

    if (!mains.length) return

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('[data-select-search="main"]')) {
            const main = el.closest('[data-select-search="main"]')

            if (el.closest('[data-select-search="btn"]')) {
                main.classList.toggle('active')
            }

            if (el.closest('[data-select-search="input"]')) {
                const input = el.closest('[data-select-search="input"]')

                input.addEventListener('input', (event) => {
                    if (event.target.value.length > 0) {
                        main.classList.add('active')
                    } else {
                        main.classList.remove('active')
                    }
                })

                if (input.value) {
                    main.classList.add('active')
                }
            }
        } else {
            mains.forEach(main => {
                main.classList.remove('active')
            })
        }
    })
}

function stage() {
    const mains = document.querySelectorAll('[data-stage="main"]')

    if (!mains.length) return

    mains.forEach(main => {
        const blockFooter = main.querySelector('[data-stage="block-footer"]')
        const warning = main.querySelector('[data-stage="warning"]')

        const clonedNode = warning.cloneNode(true)

        blockFooter.prepend(clonedNode)
        warning.remove()
    })
}

function phoneMask() {
    const phoneMasks = document.querySelectorAll('[data-phone-mask]')

    if (!phoneMasks.length) return

    phoneMasks.forEach(phoneMask => {
        IMask(phoneMask, {
                mask: '+{7}(000)000-00-00'
            }
        )
    })
}

// Для примера --------
function alert() {
    const wrapperAlert = document.querySelector('[data-alert="wrapper-alert"]')

    if (!wrapperAlert) return

    const alerts = wrapperAlert.querySelectorAll('[data-alert="alert"]')

    const show = () => {
        wrapperAlert.classList.add('active')
        alerts[0].classList.add('active')
    }

    const hide = () => {
        setTimeout(() => {
            wrapperAlert.classList.remove('active')
            alerts[0].classList.remove('active')
        }, 3000)
    }

    document.addEventListener('click', (event) => {
        const el = event.target

        if (el.closest('.set-card') || el.closest('.product-card')) {
            // if (el.closest('.btn')) {
            if (el.closest('.js-btn-alert')) {
                show()
                hide()
            }
        }
    })
}

function menu() {
(() => {
      const zone = document.querySelector('.catalogZone');
      const trigger = document.querySelector('.catalogTrigger');
      const menu = document.querySelector('#catalogMenu');
      const backdrop = document.querySelector('.catalog-backdrop');
      const closeButton = document.querySelector('.menu-close');
      const backButton = document.querySelector('.mobile-back');
      const categoryButtons = [...document.querySelectorAll('.category-item[data-panel]')];
      const panels = [...document.querySelectorAll('.submenu-panel[data-panel-id]')];
      const mobileMedia = window.matchMedia('(max-width: 760px)');
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      let closeTimer;

      const setOpen = (open, returnFocus = false) => {
        clearTimeout(closeTimer);
        zone.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-hidden', String(!open));
        document.body.classList.toggle('catalog-open', open);

        if (!open) {
          menu.classList.remove('mobile-panel-open');
          if (returnFocus) trigger.focus();
        }
      };

      const activatePanel = (panelId, moveFocus = false) => {
        categoryButtons.forEach((button) => {
          const active = button.dataset.panel === panelId;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-selected', String(active));
        });

        panels.forEach((panel) => {
          panel.classList.toggle('is-active', panel.dataset.panelId === panelId);
        });

        if (moveFocus) {
          menu.classList.add('mobile-panel-open');
          const heading = menu.querySelector(`[data-panel-id="${panelId}"] .panel-title`);
          window.setTimeout(() => heading?.focus(), 220);
        }
      };

      trigger.addEventListener('click', () => setOpen(!zone.classList.contains('is-open')));
      closeButton.addEventListener('click', () => setOpen(false, true));
      backdrop.addEventListener('click', () => setOpen(false));
      backButton.addEventListener('click', () => {
        menu.classList.remove('mobile-panel-open');
        const activeButton = document.querySelector('.category-item.is-active');
        window.setTimeout(() => activeButton?.focus(), 220);
      });

      categoryButtons.forEach((button) => {
        button.addEventListener('mouseenter', () => {
          if (finePointer.matches && !mobileMedia.matches) activatePanel(button.dataset.panel);
        });

        button.addEventListener('focus', () => {
          if (!mobileMedia.matches) activatePanel(button.dataset.panel);
        });

        button.addEventListener('click', () => {
          activatePanel(button.dataset.panel, mobileMedia.matches);
        });
      });

      zone.addEventListener('mouseenter', () => {
        if (finePointer.matches && !mobileMedia.matches) setOpen(true);
      });

      zone.addEventListener('mouseleave', () => {
        if (finePointer.matches && !mobileMedia.matches) {
          closeTimer = window.setTimeout(() => setOpen(false), 180);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && zone.classList.contains('is-open')) {
          setOpen(false, true);
        }
      });

      document.addEventListener('click', (event) => {
        if (!zone.contains(event.target) && !backdrop.contains(event.target)) setOpen(false);
      });

      menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      mobileMedia.addEventListener('change', () => {
        menu.classList.remove('mobile-panel-open');
        setOpen(false);
      });
    })();
}


function onloadPage() {
    // --------
    // menu()
    myModal()
    header()
    phoneMask()
    search()
    page()
    productSlider()
    productSliderSecond()
    // counter()
    ourClients()
    footer()
    productCard()
    variants()
    sliderPrimary()
    sliderSecondary()
    input()
    textarea()
    select()
    validateForm()
    sorting()
    reviews()
    review()
    textBlock()
    catalog()
    ratingArea()
    categoriesBar()
    filterRange()
    customScrollbar()
    filter()
    sliderSets()
    sectionProductCard()
    sectionSliderSecondary()
    // selectionElements()
    tabs()
    selectSearch()
    
    if (window.matchMedia("(max-width: 992px)").matches) {
        mainCatalog()
        ourTeam()
        sectionSliderPrimary()
        stage()
    }
    
    
    alert()
    menuCatalog()
    mobileSearch()
}

document.addEventListener('DOMContentLoaded', onloadPage);
