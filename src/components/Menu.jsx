import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const menuCategories = [
    "Mezze",
    "From the fire",
    "Sweet stories",
    "Pastries",
    "Fresh juices",
    "Coffee",
    "Water"
];

const menuItems = {
    "Mezze": [
        {
            name: "Stories Mezze",
            description: "Hummus, moutabal, labneh, tabbouleh, falafel, pickles & pita",
            price: "2,450",
            label: "V"
        },
        {
            name: "Hummus Beiruti",
            description: "Chickpeas, tahini, lemon, garlic & parsley",
            price: "750",
            label: "VG"
        },
        {
            name: "Moutabal",
            description: "Fire-roasted aubergine, tahini, yoghurt & pomegranate",
            price: "800",
            label: "V"
        },
        {
            name: "Sukuma Fatayer",
            description: "Wild greens, sumac, onion & toasted sesame",
            price: "850",
            label: "V"
        },
        {
            name: "Halloumi & Dukka",
            description: "Grilled halloumi, Kenyan honey, sesame & coriander",
            price: "1150",
            label: "VG"
        }
    ],

    "From the fire": [
        {
            name: "Sumac Kuku",
            description: "Charred chicken, toum, kachumbari & saffron rice",
            price: "1750",
        },
        {
            name: "Nyama Arayes",
            description: "Spiced Kenyan beef, parsley, onion & tahini in crisp pita",
            price: "1350"
        },
        {
            name: "Shish Taouk",
            description: "Garlic-marinated chicken, grilled vegetables & toum",
            price: "1350"
        },
        {
            name: "Mishwi Platter",
            description: "Lamb kofta, shish taouk, beef kebab, rice & grilled tomato",
            price: "3400"
        },
        {
            name:"Cauliflower Shawarma",
            description: "Whole roasted cauliflower, tarator, chilli & herbs",
            price:"1450",
            label:"VG"
        }
    ],
    "Sweet stories": [
        {
            name: "Pistachio Kunafa",
            description: "Crisp kataifi, sweet cheese, pistachio & cardamom syrup",
            price: "950",
            label: "V"
        },
        {
           name: "Halva Cheesecake",
            description: "Tahini, sesame brittle & Kenyan coffee caramel",
            price: "900",
            label: "V" 
        },
        {
            name: "Atayef",
            description: "Walnut-filled pancakes, orange blossom & rose",
            price: "800",
            label: "V"
        }
    ],
    "Pastries": [
        {
            name: "Za’atar Croissant",
            description: "Butter croissant, Lebanese za’atar & sesame",
            price: "450",
            label: "V"
        },
        {
            name: "Cheese Man’oushe",
            description:"Akkawi, mozzarella, nigella seed & fresh mint",
            price:"750",
            label:"V"
        },
        {
            name: "Spinach Fatayer",
            description:"Baby spinach, sumac, onion & lemon",
            price:"550",
            label:"V"
        }
    ],
    "Fresh juices": [
        {
            name: "Jungle Green",
            description: "Pineapple, cucumber, mint, lime & ginger",
            price: "550",
        },
        {
            name: "Beritut Sunrise",
            description: "Orange, carrot, mango & orange blossom",
            price: "650",
        },
        {
            name: "Dawa Lemonade",
            description: "Fresh lemon, Kenyan honey, ginger & mint",
            price: "550",
        },
        {
            name: "Watermelom & Rose",
            description: "Watermelon, lime, basil & rose water",
            price: "600",
        }
    ],
    "Coffee": [
        {
            name: "Lebanese Coffee",
            description: "Dark, cardamom-scented and traditionally served",
            price: "500",
        },
        {
            name: "Kenyan Filter",
            description: "Single-origin coffee, brewed by the cup",
            price: "450",
        },
        {
            name:"Expresso",
            description:"Single or double",
            price:"300/380",
        },
        {
            name:"Cappuccino",
            description:"Espresso with steamed milk and soft foam",
            price:"450",
        }
    ],
    "Water": [
        {
            name: "Still Water",
            description: "Chilled local mineral water · 500ml",
            price: "250",
        },
        {
            name: "Sparkling Water",
            description: "Chilled sparkling mineral water · 500ml",
            price: "350",
        }
    ]
};

function Menu() {
    const [activeCategory, setActiveCategory] = useState("Mezze");

    const items = menuItems[activeCategory];

    return (
        <ScrollReveal >
        <section id="menu" className="menu-page menu-bg">
            {/* Category navigation */}
            <aside className="menu-sidebar">
                {menuCategories.map((category) => (
                    <button
                        key={category}
                        className={`menu-category ${
                            activeCategory === category ? "active" : ""
                        }`}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </aside>

            {/* Main menu content */}
            <main className="menu-content">

                <div className="menu-heading">
                    <p className="menu-arabic">مزة</p>

                    <h1>{activeCategory}</h1>

                    <p className="menu-subtitle">
                        {activeCategory === "Mezze"
                            ? "Small plates, made to share"
                            : "Made with care, served with warmth"}
                    </p>

                    <span className="menu-decoration">❧</span>
                </div>

                <div className="menu-items">

                    {items.length > 0 ? (
                        items.map((item, index) => (
                            <div className="menu-item" key={index}>

                                <div className="menu-item-info">
                                    <div className="menu-item-title">
                                        <h3>{item.name}</h3>

                                        {item.label && (
                                            <span className="dietary-label">
                                                {item.label}
                                            </span>
                                        )}
                                    </div>

                                    <p>{item.description}</p>
                                </div>

                                <div className="menu-item-dots"></div>

                                <div className="menu-item-price">
                                    KSh {item.price}
                                </div>
                                
                            </div>
                        ))
                    ) : (
                        <p className="menu-coming-soon">
                            Menu items coming soon.
                        </p>
                    )}

                </div>

            </main>
        </section>
        </ScrollReveal>
    );
}

export default Menu;