document.addEventListener('DOMContentLoaded', () => {
    // 1. Determine relative path prefix to the root directory
    let prefix = "";
    const currentScript = document.querySelector('script[src*="js/services.js"]');
    if (currentScript) {
        const src = currentScript.getAttribute('src') || "";
        const match = src.match(/^(\.\.\/)+/);
        if (match) {
            prefix = match[0];
        }
    }

    // 2. Define the list of services (Single Source of Truth)
    // To add or update service links, simply update this array!
    const services = [
        {
            title: "جميع الخدمات",
            url: "services/",
            icon: "fas fa-th-large",
            bgClass: "bg-blue-50 text-[#357bcc]"
        },
        {
            title: "صيانة مكيفات بالدمام",
            url: "ac-maintenance-in-dammam/",
            icon: "fas fa-wrench",
            bgClass: "bg-blue-50 text-[#357bcc]"
        },
        {
            title: "تنظيف وتعقيم المكيفات",
            url: "ac-cleaning-and-sanitization-in-dammam/",
            icon: "fas fa-broom",
            bgClass: "bg-blue-50 text-[#357bcc]"
        },
        {
            title: "شحن فريون وقطع غيار",
            url: "ac-refrigerant-refill-and-spare-parts-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-amber-50 text-amber-600"
        },
        {
            title: "تمديد النحاس والعوازل",
            url: "ac-copper-piping-and-insulation-installation-dammam/",
            icon: "fas fa-tools",
            bgClass: "bg-cyan-50 text-cyan-600"
        },
        {
            title: "أفضل شركة صيانة مكيفات بالدمام",
            url: "the-best-ac-maintenance-company-in-dammam/",
            icon: "fas fa-award",
            bgClass: "bg-emerald-50 text-emerald-600"
        },
        {
            title: "تركيب مكيفات سبيلت بالدمام",
            url: "split-ac-installation-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        }, 
        {
            title: "اصلاح مكيفات بالدمام",
            url: "ac-repair-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: "تركيب مكيفات بالدمام",
            url: "ac-installation-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " صيانة مكيفات سبليت بالدمام ",
            url: "split-ac-maintenance-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " صيانة تكييف مركزي بالدمام",
            url: "central-ac-maintenance-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تنظيف مكيفات سبليت بالدمام",
            url: "split-ac-cleaning-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تركيب مكيفات مركزية بالدمام ",
            url: "central-ac-installation-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تنظيف تكييف مركزي بالدمام",
            url: "central-ac-cleaning-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تأسيس مكيفات بالدمام ",
            url: "ac-foundation-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " فني مكيفات بالدمام",
            url: "ac-technician-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تنظيف مكيفات بالدمام",
            url: "ac-cleaning-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: "  إصلاح مكيفات سبليت بالدمام",
            url: "split-ac-repair-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " إصلاح مكيفات مركزي بالدمام",
            url: "central-ac-repair-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " تنظيف مكيفات الشباك بالدمام",
            url: "window-ac-cleaning-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: "نقل المكيفات بالدمام",
            url: "ac-moving-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " صيانة مكيفات شباك بالدمام",
            url: "window-ac-maintenance-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: " صيانة مكيفات الدكت بالدمام",
            url: "duct-ac-maintenance-in-dammam/",
            icon: "fas fa-snowflake",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: "عقود صيانة مكيفات بالدمام",
            url: "ac-maintenance-contracts-in-dammam/",
            icon: "fas fa-file-contract",
            bgClass: "bg-emerald-50 text-emerald-600"
        },
        {
            title: "صيانة مكيفات كاسيت بالدمام",
            url: "cassette-ac-maintenance-in-dammam/",
            icon: "fas fa-compress-arrows-alt",
            bgClass: "bg-sky-50 text-sky-600"
        },
        {
            title: "تنظيف دكت المكيفات بالدمام",
            url: "air-duct-cleaning-in-dammam/",
            icon: "fas fa-wind",
            bgClass: "bg-teal-50 text-teal-600"
        },
        {
            title: "صيانة مكيفات بالخبر",
            url: "ac-maintenance-in-khobar/",
            icon: "fas fa-wrench",
            bgClass: "bg-blue-50 text-[#357bcc]"
        },
        {
            title: "تنظيف مكيفات بالخبر",
            url: "ac-cleaning-in-khobar/",
            icon: "fas fa-broom",
            bgClass: "bg-cyan-50 text-cyan-600"
        },
        {
            title: "صيانة مكيفات كونسيلد ومخفي",
            url: "concealed-ac-maintenance-in-dammam/",
            icon: "fas fa-layer-group",
            bgClass: "bg-indigo-50 text-indigo-600"
        }
       
    ];

    // 3. Inject custom scrollbar style for services dropdowns
    if (!document.getElementById('services-dropdown-style')) {
        const style = document.createElement('style');
        style.id = 'services-dropdown-style';
        style.textContent = `
            #desktop-services-menu {
                max-height: 350px !important;
                overflow-y: auto !important;
            }
            #mobile-services-menu {
                max-height: 300px !important;
                overflow-y: auto !important;
            }
            #desktop-services-menu::-webkit-scrollbar,
            #mobile-services-menu::-webkit-scrollbar,
            .custom-scrollbar::-webkit-scrollbar {
                width: 6px;
            }
            #desktop-services-menu::-webkit-scrollbar-track,
            #mobile-services-menu::-webkit-scrollbar-track,
            .custom-scrollbar::-webkit-scrollbar-track {
                background: #f1f5f9;
                border-radius: 8px;
            }
            #desktop-services-menu::-webkit-scrollbar-thumb,
            #mobile-services-menu::-webkit-scrollbar-thumb,
            .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #357bcc;
                border-radius: 8px;
            }
            #desktop-services-menu::-webkit-scrollbar-thumb:hover,
            #mobile-services-menu::-webkit-scrollbar-thumb:hover,
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background: #1e40af;
            }
        `;
        document.head.appendChild(style);
    }

    // 4. Populate Desktop Services Dropdown
    const desktopMenu = document.getElementById('desktop-services-menu') || document.querySelector('.relative.group .absolute.right-0.top-full');
    if (desktopMenu) {
        desktopMenu.classList.add('max-h-[350px]', 'overflow-y-auto', 'custom-scrollbar');
        let html = '';
        services.forEach((service, index) => {
            const fullUrl = prefix + service.url;
            
            // Add a divider after "جميع الخدمات"
            if (index === 1) {
                html += '<div class="border-t border-gray-100 my-1"></div>';
            }
            
            html += `
                <a href="${fullUrl}" class="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-gray-800 hover:bg-blue-50 hover:text-[#357bcc] transition-colors">
                    <span class="w-8 h-8 rounded-lg ${service.bgClass} flex items-center justify-center text-xs">
                        <i class="${service.icon}"></i>
                    </span>
                    <span>${service.title}</span>
                </a>
            `;
        });
        desktopMenu.innerHTML = html;
    }

    // 5. Populate Mobile Services Submenu
    const mobileMenu = document.getElementById('mobile-services-menu');
    if (mobileMenu) {
        mobileMenu.classList.add('max-h-[300px]', 'overflow-y-auto', 'custom-scrollbar');
        let html = '';
        services.forEach((service) => {
            const fullUrl = prefix + service.url;
            // Extract fontawesome color class from bgClass
            const iconColorClass = service.bgClass.split(' ')[1] || 'text-[#357bcc]';
            html += `
                <a href="${fullUrl}" class="block text-sm font-bold text-gray-800 hover:text-[#357bcc]">
                    <i class="${service.icon} ${iconColorClass} ml-2"></i>${service.title}
                </a>
            `;
        });
        mobileMenu.innerHTML = html;
    }
});
