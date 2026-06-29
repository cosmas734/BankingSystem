import { FaUserPlus, FaBuilding, FaPiggyBank, FaServer, FaHandsHelping, FaBlogger } from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import { FaScroll } from "react-icons/fa6";
import { GrSecure } from "react-icons/gr";
import { div, header, link } from "framer-motion/m";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { classNames } from "../../utils/Helpers";
import { useEffect, useState } from "react";
import { it } from "date-fns/locale";
import Logo from './Logo'

const navItems = [
    {
        label: "Products",
        children: [
            {
                label: "Personal Accounts",
                href: "/products",
                icon: FaUserPlus
            },
            {
                label: "Business Accounts",
                href: "/products",
                icon: FaBuilding
            },
            {
                label: "Savings Accounts",
                href: "/products",
                icon: FaPiggyBank
            }
        ]
    },
    {
        label: "Solutions",
        children: [
            {
                label: "Loan",
                href: "/solutions",
                icon: GiReceiveMoney
            },
            {
                label: "Payroll Solution",
                href: "/solutions",
                icon: FaScroll
            },
            {
                label: "Merchant Services",
                href: "/solutions",
                icon: FaServer
            }
        ]
    },
    {
        label: "Resources",
        children: [
            {
                label: "Help Center",
                href: "/resources",
                icon: FaHandsHelping
            },
            {
                label: "Blog",
                href: "/resources",
                icon: FaBlogger
            },
            {
                label: "Security",
                href: "/resources",
                icon: GrSecure
            }
        ]
    },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [openDropdown, setOpenDropdown] = (useState)(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onscroll)
    }, [])

    return (
        <header className={classNames(
            'fixed top-0 left-0 right-0 z-40 transition-all duration-300', scrolled ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-x shadow-sm border-b border-slate-100 dark-slate-800' : 'bg-transparent'
        )}>
            <nav className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between h-6 lg:h-8">
                    <h1>LOGO</h1>
                    <div className="hidden lg:flex items-center gap-1">
                        {
                            navItems.map((item) =>
                                item.children ? (
                                    <div key={item.label}
                                        className="relative"
                                        onMouseEnter={() => setOpenDropdown(item.label)}
                                        onMouseLeave={() => setOpenDropdown(null)}
                                    >
                                        <button className={classNames('flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors', scrolled ? 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800' : 'text-slate-700 hover:text-primary hover:bg:white/10')}>
                                            {item.label}
                                        </button>
                                    </div>
                                ) : (
                                    <Link key={item.label}>
                                        {item.label}
                                    </Link>
                                ))
                        }
                    </div>

                    <div>
                        <Link>
                            Sign in
                        </Link>
                        <Link>
                            Open Account
                        </Link>

                    </div>
                </div>

            </nav>
        </header>
    )
}