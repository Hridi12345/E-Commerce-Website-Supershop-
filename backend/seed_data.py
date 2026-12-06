import json
import datetime
from sqlalchemy.orm import Session
import models, auth

def seed_database(db: Session):
    # Ensure specialized administrative staff exist
    staff_seed = [
        ("Super Administrator", "superadmin@supershop.com", "superadmin123", "super_admin", "+8801700000000"),
        ("Product Manager", "pm@supershop.com", "pm123456", "product_manager", "+8801700000003"),
        ("Order Manager", "om@supershop.com", "om123456", "order_manager", "+8801700000004"),
        ("Customer Support", "support@supershop.com", "support123", "customer_support", "+8801700000005"),
    ]
    for s_name, s_email, s_pass, s_role, s_phone in staff_seed:
        if not db.query(models.User).filter(models.User.email == s_email).first():
            db.add(models.User(
                name=s_name,
                email=s_email,
                hashed_password=auth.get_password_hash(s_pass),
                role=s_role,
                phone=s_phone,
                segment_tag="Staff",
                is_active=True
            ))
            db.commit()

    # If already seeded, check if we need to update names or reseed
    admin_check = db.query(models.User).filter(models.User.email == "admin@sushop.com").first()
    if admin_check:
        return

    # Delete existing seed data if old Doorbaz records exist so SuShop is cleanly applied
    if db.query(models.User).filter(models.User.email == "admin@doorbaz.com").first():
        db.query(models.OrderItem).delete()
        db.query(models.OrderLog).delete()
        db.query(models.ReturnRequest).delete()
        db.query(models.Order).delete()
        db.query(models.ProductVariant).delete()
        db.query(models.Review).delete()
        db.query(models.ProductQA).delete()
        db.query(models.Product).delete()
        db.query(models.Category).delete()
        db.query(models.Brand).delete()
        db.query(models.Coupon).delete()
        db.query(models.FlashSale).delete()
        db.query(models.Banner).delete()
        db.query(models.ContentPage).delete()
        db.query(models.SupportTicket).delete()
        db.query(models.Address).delete()
        db.query(models.User).delete()
        db.commit()

    print("Seeding database with SuShop catalog and professional English nomenclature...")

    # 1. Users & Roles (SuShop)
    admin_user = models.User(
        name="Chief Administrator",
        email="admin@sushop.com",
        hashed_password=auth.get_password_hash("admin123"),
        role="admin",
        phone="+8801700000001",
        address="SuShop Corporate HQ, Gulshan-2, Dhaka",
        segment_tag="VIP"
    )
    operator_user = models.User(
        name="Fulfillment Operator",
        email="operator@sushop.com",
        hashed_password=auth.get_password_hash("operator123"),
        role="operator",
        phone="+8801700000002",
        address="SuShop Banani Central Hub, Dhaka",
        segment_tag="Regular"
    )
    customer_user = models.User(
        name="Tahmid Rahman",
        email="customer@sushop.com",
        hashed_password=auth.get_password_hash("customer123"),
        role="customer",
        phone="+8801712345678",
        address="House 12, Road 5, Block C, Banani, Dhaka-1213",
        segment_tag="VIP"
    )
    wholesale_user = models.User(
        name="Metro Cafe & Restaurant",
        email="wholesale@sushop.com",
        hashed_password=auth.get_password_hash("wholesale123"),
        role="customer",
        phone="+8801798765432",
        address="Sector 7, Uttara, Dhaka",
        segment_tag="Wholesale"
    )

    # Legacy alias support so tests continue passing
    legacy_admin = models.User(
        name="Administrator (Legacy)",
        email="admin@doorbaz.com",
        hashed_password=auth.get_password_hash("admin123"),
        role="admin",
        phone="+8801700000099"
    )
    legacy_op = models.User(
        name="Operator (Legacy)",
        email="operator@doorbaz.com",
        hashed_password=auth.get_password_hash("operator123"),
        role="operator",
        phone="+8801700000098"
    )
    legacy_cust = models.User(
        name="Customer (Legacy)",
        email="customer@doorbaz.com",
        hashed_password=auth.get_password_hash("customer123"),
        role="customer",
        phone="+8801700000097"
    )

    db.add_all([admin_user, operator_user, customer_user, wholesale_user, legacy_admin, legacy_op, legacy_cust])
    db.flush()

    # Saved Addresses for Customer
    addr1 = models.Address(
        user_id=customer_user.id,
        address_type="shipping",
        full_name="Tahmid Rahman",
        phone="+8801712345678",
        street="House 12, Road 5, Block C",
        city="Dhaka",
        state="Dhaka",
        postal_code="1213",
        country="Bangladesh",
        is_default=True
    )
    db.add(addr1)

    # 2. Warehouses
    wh1 = models.Warehouse(name="Banani Central Mega Hub", code="WH-BANANI", address="Road 11, Banani, Dhaka", phone="+8801711000001")
    wh2 = models.Warehouse(name="Uttara Express Depot", code="WH-UTTARA", address="Sector 3, Uttara, Dhaka", phone="+8801711000002")
    wh3 = models.Warehouse(name="Dhanmondi Fulfillment Station", code="WH-DHANMONDI", address="Road 27, Dhanmondi, Dhaka", phone="+8801711000003")
    db.add_all([wh1, wh2, wh3])
    db.flush()

    # 3. Brands
    brands = [
        models.Brand(name="SuShop Fresh", slug="sushop-fresh", description="Farm-direct fresh daily organic produce"),
        models.Brand(name="Pran Premium", slug="pran", description="Leading food, beverage, and spice products"),
        models.Brand(name="ACI Pure", slug="aci-pure", description="Purity guaranteed salt, rice, flour, and hygiene"),
        models.Brand(name="Radhuni", slug="radhuni", description="Authentic Bangladeshi spices and cooking oils"),
        models.Brand(name="Unilever", slug="unilever", description="Trusted personal care and household cleaning brands"),
        models.Brand(name="Nestlé", slug="nestle", description="Nutrition, dairy, and culinary essentials"),
        models.Brand(name="Aarong Dairy", slug="aarong-dairy", description="Pure farm-fresh milk, ghee, and dairy"),
        models.Brand(name="Rupchanda", slug="rupchanda", description="Fortified cooking oils and kitchen staples"),
        models.Brand(name="Fresh", slug="fresh", description="Daily essentials including flour, sugar, and dairy"),
        models.Brand(name="Ispahani", slug="ispahani", description="Premium Bangladeshi tea blends"),
        models.Brand(name="Dano", slug="dano", description="Rich full cream dairy nutrition"),
        models.Brand(name="Reckitt", slug="reckitt", description="Home hygiene and germ protection essentials"),
        models.Brand(name="Tang", slug="tang", description="Refreshing fruit-flavored instant drinks"),
        models.Brand(name="Johnson's Baby", slug="johnsons-baby", description="Gentle skincare and care for babies"),
        models.Brand(name="Olympic", slug="olympic", description="Classic Bangladeshi biscuits and snacks"),
        models.Brand(name="Horlicks", slug="horlicks", description="Malted nutritional health drinks")
    ]
    db.add_all(brands)
    db.flush()

    # 4. Categories & Hierarchical Tree
    cat_grocery = models.Category(name="Fresh Grocery & Produce", slug="grocery", icon="apple", description="Daily farm-fresh fruits, vegetables, and pantry essentials")
    cat_dairy = models.Category(name="Dairy, Eggs & Breakfast", slug="dairy-breakfast", icon="coffee", description="Fresh milk, eggs, bread, butter, and cereal")
    cat_household = models.Category(name="Household & Cleaning", slug="household", icon="spray-can", description="Detergents, paper goods, cleaners, and dishwashing")
    cat_personal = models.Category(name="Personal Care & Beauty", slug="personal-care", icon="sparkles", description="Skin care, hair care, oral hygiene, and bath")
    cat_beverages = models.Category(name="Beverages & Juices", slug="beverages", icon="cup-soda", description="Tea, coffee, fruit juices, and soft drinks")
    cat_baby = models.Category(name="Baby Care & Kids", slug="baby-care", icon="baby", description="Diapers, wipes, baby food, and gentle care")
    cat_fashion = models.Category(name="Fashion & Lifestyle", slug="fashion", icon="shirt", description="Everyday apparel, homeware, and lifestyle essentials")
    db.add_all([cat_grocery, cat_dairy, cat_household, cat_personal, cat_beverages, cat_baby, cat_fashion])
    db.flush()

    # Subcategories (Pure English names)
    sub_fruits = models.Category(name="Organic Fresh Fruits", slug="fresh-fruits", parent_id=cat_grocery.id, icon="apple")
    sub_veg = models.Category(name="Farm Vegetables", slug="farm-vegetables", parent_id=cat_grocery.id, icon="carrot")
    sub_rice_flour = models.Category(name="Rice, Lentils & Grains", slug="rice-grains", parent_id=cat_grocery.id, icon="wheat")
    sub_milk_cheese = models.Category(name="Milk, Butter & Cheese", slug="milk-butter-cheese", parent_id=cat_dairy.id, icon="milk")
    db.add_all([sub_fruits, sub_veg, sub_rice_flour, sub_milk_cheese])
    db.flush()

    # 5. Attributes
    attr_weight = models.Attribute(name="Weight / Pack Size", values_json=json.dumps(["500g", "1kg", "2kg", "5kg", "Family Pack"]))
    attr_flavor = models.Attribute(name="Flavor / Variety", values_json=json.dumps(["Original", "Chocolate", "Vanilla", "Green Tea"]))
    attr_size = models.Attribute(name="Size", values_json=json.dumps(["S", "M", "L", "XL"]))
    db.add_all([attr_weight, attr_flavor, attr_size])
    db.flush()

    # 6. Comprehensive Curated Grocery Catalog
    seed_now = datetime.datetime.utcnow()
    brand_by_slug = {b.slug: b.id for b in brands}
    cat_by_slug = {
        "grocery": cat_grocery.id,
        "dairy-breakfast": cat_dairy.id,
        "household": cat_household.id,
        "personal-care": cat_personal.id,
        "beverages": cat_beverages.id,
        "baby-care": cat_baby.id,
        "fashion": cat_fashion.id,
        "fresh-fruits": sub_fruits.id,
        "farm-vegetables": sub_veg.id,
        "rice-grains": sub_rice_flour.id,
        "milk-butter-cheese": sub_milk_cheese.id,
    }

    p1 = models.Product(
        name="China Fuji Red Apple (1 kg)",
        slug="organic-honeycrisp-red-apples",
        sku="SU-APP-001",
        category_id=sub_fruits.id,
        brand_id=brand_by_slug["sushop-fresh"],
        base_price=399.0,
        cost_price=290.0,
        sale_price=339.0,
        tiered_b2b_pricing=json.dumps([{"min_qty": 5, "price": 315.0}, {"min_qty": 20, "price": 295.0}]),
        short_description="Crisp, juicy, naturally sweet Fuji red apples delivered chilled.",
        description="<p>Handpicked premium Fuji red apples packed fresh for crisp snacking and family nutrition.</p>",
        technical_specs=json.dumps({"Net Weight": "1 kg", "Storage": "Refrigerate at 4°C", "Origin": "Imported"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/china-fuji-apple-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D114752&q=best&v=1&m=400"]),
        downloadable_pdf="/downloads/apple-nutrition-guide.pdf",
        stock_indicator_type="in_stock",
        stock_quantity=85,
        safety_stock_threshold=10,
        is_featured=False,
        is_flash_sale=True,
        flash_sale_discount_pct=15.0,
        rating_avg=4.9,
        reviews_count=24,
        created_at=seed_now - datetime.timedelta(days=10)
    )

    p2 = models.Product(
        name="ACI Pure Miniket Rice Premium (10 kg)",
        slug="aci-pure-nazirshail-rice",
        sku="SU-RICE-002",
        category_id=sub_rice_flour.id,
        brand_id=brand_by_slug["aci-pure"],
        base_price=950.0,
        cost_price=830.0,
        sale_price=895.0,
        tiered_b2b_pricing=json.dumps([{"min_qty": 10, "price": 860.0}]),
        short_description="Slender, silk-polished aromatic Miniket rice sorted with optical laser technology.",
        description="<p>ACI Pure Miniket Rice Premium (10 kg) cooks into soft, non-sticky long grains every day.</p>",
        technical_specs=json.dumps({"Weight": "10 kg", "Brand": "ACI Pure", "Milling": "Laser Sorted"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/aci-pure-miniket-rice-premium-10-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D177231&q=best&v=1&m=400"]),
        stock_indicator_type="in_stock",
        stock_quantity=140,
        safety_stock_threshold=15,
        is_featured=True,
        is_flash_sale=False,
        rating_avg=4.8,
        reviews_count=34,
        created_at=seed_now - datetime.timedelta(days=15)
    )

    p3 = models.Product(
        name="Aarong Dairy Pasteurized Liquid Milk (1 Ltr)",
        slug="sushop-daily-pasteurized-whole-milk",
        sku="SU-MILK-003",
        category_id=sub_milk_cheese.id,
        brand_id=brand_by_slug["aarong-dairy"],
        base_price=105.0,
        cost_price=84.0,
        sale_price=None,
        short_description="Freshly pasteurized pure cow milk delivered chilled from trusted dairy farms.",
        description="<p>Aarong Dairy Pasteurized Milk retains farm-fresh taste, calcium, and protein in every glass.</p>",
        technical_specs=json.dumps({"Volume": "1 Litre", "Brand": "Aarong Dairy", "Storage": "Keep Refrigerated"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/aarong-dairy-pasteurized-liquid-milk-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D119561&q=best&v=1&m=400"]),
        stock_indicator_type="in_stock",
        stock_quantity=95,
        safety_stock_threshold=8,
        is_featured=False,
        is_flash_sale=False,
        rating_avg=4.8,
        reviews_count=115,
        created_at=seed_now - datetime.timedelta(days=20)
    )

    p4 = models.Product(
        name="Radhuni Pure Mustard Oil (1 Ltr)",
        slug="radhuni-mustard-oil",
        sku="SU-OIL-004",
        category_id=cat_grocery.id,
        brand_id=brand_by_slug["radhuni"],
        base_price=380.0,
        cost_price=295.0,
        sale_price=340.0,
        short_description="Authentic pungent pure mustard oil pressed from selected local mustard seeds.",
        description="<p>Radhuni Pure Mustard Oil (1 Ltr) brings traditional Bangladeshi aroma and purity to everyday cooking, pickles, and bhorta.</p>",
        technical_specs=json.dumps({"Volume": "1 Litre", "Brand": "Radhuni", "Packaging": "PET Bottle"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/radhuni-pure-mustard-oil-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D132549&q=best&v=1&m=400"]),
        stock_indicator_type="in_stock",
        stock_quantity=60,
        is_featured=False,
        is_flash_sale=True,
        flash_sale_discount_pct=11.0,
        rating_avg=4.9,
        reviews_count=45,
        created_at=seed_now - datetime.timedelta(days=10)
    )

    p5 = models.Product(
        name="Nestlé Nido FortiGrow Milk Powder Tin (1 kg)",
        slug="nestle-nido-fortigrow-milk-powder",
        sku="SU-NIDO-005",
        category_id=cat_dairy.id,
        brand_id=brand_by_slug["nestle"],
        base_price=1400.0,
        cost_price=1220.0,
        sale_price=1320.0,
        short_description="Fortified with iron, zinc, calcium, and vitamins to support growing children.",
        description="<p>Nestlé Nido FortiGrow 1 kg airtight tin delivers complete daily dairy nutrition.</p>",
        technical_specs=json.dumps({"Weight": "1 kg Tin", "Brand": "Nestlé Nido", "Shelf Life": "18 Months"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/nestle-nido-fortigrow-full-cream-milk-powder-tin-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D131372&q=best&v=1&m=400"]),
        stock_indicator_type="in_stock",
        stock_quantity=35,
        is_featured=True,
        is_flash_sale=False,
        rating_avg=4.9,
        reviews_count=22,
        created_at=seed_now - datetime.timedelta(days=15)
    )

    p6 = models.Product(
        name="Dettol Original Germ Defence Soap (100 gm)",
        slug="aarong-earth-neem-turmeric-face-wash",
        sku="SU-FAC-006",
        category_id=cat_personal.id,
        brand_id=brand_by_slug["reckitt"],
        base_price=80.0,
        cost_price=62.0,
        sale_price=None,
        short_description="Trusted pine-scented antibacterial bathing bar offering daily germ protection.",
        description="<p>Dettol Original Germ Defence Soap gently cleanses skin while shielding against everyday germs.</p>",
        technical_specs=json.dumps({"Weight": "100 gm", "Brand": "Dettol", "Protection": "Antibacterial"}),
        images=json.dumps(["https://i.chaldn.com/_mpimage/dettol-original-germ-defence-soap-100-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D179247&q=best&v=1&m=400"]),
        stock_indicator_type="in_stock",
        stock_quantity=140,
        is_featured=False,
        is_flash_sale=False,
        rating_avg=4.8,
        reviews_count=16,
        created_at=seed_now - datetime.timedelta(days=30)
    )

    p7 = models.Product(
        name="SuShop Everyday Organic Cotton Polo Shirt",
        slug="doorbaz-organic-cotton-polo-shirt",
        sku="SU-POLO-007",
        category_id=cat_fashion.id,
        brand_id=brand_by_slug["sushop-fresh"],
        base_price=650.0,
        cost_price=350.0,
        sale_price=550.0,
        short_description="Breathable 100% combed organic ring-spun cotton pique polo for comfort and smart casual wear.",
        description="<p>Tailored fit with ribbed collar, double-needle stitching, and durable mother-of-pearl buttons.</p>",
        technical_specs=json.dumps({"Material": "100% Combed Cotton", "GSM": "220 GSM", "Care": "Machine wash cold"}),
        images=json.dumps(["https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&auto=format&fit=crop&q=80"]),
        stock_indicator_type="in_stock",
        stock_quantity=40,
        is_featured=False,
        is_flash_sale=False,
        rating_avg=4.6,
        reviews_count=3,
        created_at=seed_now - datetime.timedelta(days=45)
    )

    extra_catalog_specs = [
        ("Pran Frooto Mango Fruit Drink (1 Ltr)", "pran-frooto-mango-drink-1l", "SU-BEV-008", "beverages", "pran", 80.0, 62.0, 68.0, "Rich mango pulp fruit drink crafted from sun-ripened Bangladeshi mangoes.", "https://i.chaldn.com/_mpimage/pran-frooto-mango-fruit-drink-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D135902&q=best&v=1&m=400", 120, False, True, 15.0, 4.7, 38, 10),
        ("Nestlé Maggi 2-Minute Masala Noodles (8 Pack)", "maggi-2-minute-masala-noodles-8pack", "SU-NOD-009", "grocery", "nestle", 190.0, 148.0, 160.0, "Classic savory masala instant noodles ready in 2 minutes for quick family snacks.", "https://i.chaldn.com/_mpimage/nestle-maggi-2-minute-masala-instant-noodles-8-pack?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D153591&q=best&v=1&m=400", 95, False, True, 16.0, 4.8, 52, 10),
        ("Harpic Liquid Toilet Cleaner Original (750 ml)", "harpic-liquid-toilet-cleaner-750ml", "SU-CLN-010", "household", "reckitt", 210.0, 165.0, 175.0, "Powerful disinfectant formula that removes tough stains and kills 99.9% germs.", "https://i.chaldn.com/_mpimage/harpic-liquid-toilet-cleaner-original-750-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D169613&q=best&v=1&m=400", 70, False, True, 17.0, 4.8, 29, 10),
        ("Tang Orange Instant Drink Powder Jar (750 gm)", "tang-orange-drink-jar-750g", "SU-TNG-011", "beverages", "tang", 780.0, 640.0, 690.0, "Refreshing orange instant drink mix fortified with Vitamin C.", "https://i.chaldn.com/_mpimage/tang-orange-flavoured-instant-drink-powder-jar-750-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D157572&q=best&v=1&m=400", 48, False, True, 12.0, 4.9, 41, 10),
        ("Aarong Dairy Pure Ghee (200 gm)", "aarong-dairy-pure-ghee-200g", "SU-GHE-012", "milk-butter-cheese", "aarong-dairy", 390.0, 330.0, None, "Rich golden aromatic pure cow milk ghee for biryani, pulao, and festive sweets.", "https://i.chaldn.com/_mpimage/aarong-dairy-pure-ghee-200-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D26926&q=low&v=1&m=400", 55, False, False, 0.0, 4.9, 9, 0),
        ("Fresh Instant Full Cream Milk Powder (500 gm)", "fresh-full-cream-milk-powder-500g", "SU-DRY-013", "dairy-breakfast", "fresh", 480.0, 410.0, None, "Instant dissolving full cream milk powder rich in calcium and essential protein.", "https://i.chaldn.com/_mpimage/fresh-instant-full-cream-milk-powder-500-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D126002&q=best&v=1&m=400", 65, False, False, 0.0, 4.7, 7, 1),
        ("Pran Tomato Ketchup (340 gm)", "pran-tomato-ketchup-340g", "SU-SAU-014", "grocery", "pran", 125.0, 98.0, None, "Thick, tangy-sweet tomato ketchup made from sun-ripened red tomatoes.", "https://i.chaldn.com/_mpimage/pran-tomato-ketchup-340-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D136083&q=best&v=1&m=400", 90, False, False, 0.0, 4.8, 11, 1),
        ("Johnson's Baby Lotion Milk + Rice (100 ml)", "johnsons-baby-lotion-milk-rice-100ml", "SU-BAB-015", "baby-care", "johnsons-baby", 177.0, 140.0, None, "Clinically mild baby lotion enriched with milk proteins and rice nutrients.", "https://i.chaldn.com/_mpimage/johnsons-baby-lotion-milk-rice-100-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D129604&q=best&v=1&m=400", 42, False, False, 0.0, 4.9, 8, 2),
        ("Sunsilk Soft & Smooth Shampoo (300 ml)", "sunsilk-soft-smooth-shampoo-300ml", "SU-PER-016", "personal-care", "unilever", 420.0, 330.0, 365.0, "Infused with 5 natural oils for silky, manageable, frizz-free hair.", "https://i.chaldn.com/_mpimage/sunsilk-soft-smooth-shampoo-300-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D135683&q=best&v=1&m=400", 50, False, False, 0.0, 4.7, 10, 2),
        ("Radhuni Cumin (Jira) Powder (200 gm)", "radhuni-cumin-jira-powder-200g", "SU-SPC-017", "grocery", "radhuni", 310.0, 260.0, None, "Finely ground aromatic roasted cumin spice packed hygienically for rich curries.", "https://i.chaldn.com/_mpimage/radhuni-cumin-jira-powder-200-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D132896&q=best&v=1&m=400", 75, False, False, 0.0, 4.8, 6, 3),
        ("ACI Pure Salt (1 kg)", "aci-pure-salt-1kg", "SU-SLT-018", "grocery", "aci-pure", 42.0, 32.0, None, "Vacuum-evaporated iodized crystal pure salt for daily family cooking.", "https://i.chaldn.com/_mpimage/aci-pure-salt-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D47100&q=best&v=1&m=400", 250, False, False, 0.0, 4.9, 142, 20),
        ("Rupchanda Fortified Soyabean Oil (5 Ltr)", "rupchanda-fortified-soyabean-oil-5l", "SU-OIL-019", "grocery", "rupchanda", 975.0, 890.0, None, "Vitamin A fortified triple-refined soyabean cooking oil for light, healthy meals.", "https://i.chaldn.com/_mpimage/rupchanda-fortified-soyabean-oil-5-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D182966&q=best&v=1&m=400", 85, False, False, 0.0, 4.9, 128, 20),
        ("Fresh Flour (Atta) (2 kg)", "fresh-flour-atta-2kg", "SU-FLR-020", "rice-grains", "fresh", 135.0, 112.0, None, "Whole wheat stone-milled atta for soft, fluffy chapatis and parathas.", "https://i.chaldn.com/_mpimage/fresh-flour-atta-2-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D97220&q=best&v=1&m=400", 140, False, False, 0.0, 4.8, 104, 20),
        ("Vim Dishwashing Liquid (475 ml)", "vim-dishwashing-liquid-475ml", "SU-VIM-021", "household", "unilever", 130.0, 102.0, None, "Concentrated power of 100 lemons cuts tough grease effortlessly on utensils.", "https://i.chaldn.com/_mpimage/vim-dishwashing-liquid-475-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D166720&q=best&v=1&m=400", 110, False, False, 0.0, 4.9, 98, 20),
        ("Deshi Peyaj / Local Onion (1 kg)", "deshi-peyaj-local-onion-1kg", "SU-VEG-022", "farm-vegetables", "sushop-fresh", 45.0, 32.0, 40.0, "Freshly harvested aromatic local onions sorted cleanly for everyday cooking.", "https://i.chaldn.com/_mpimage/deshi-peyaj-local-onion-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D52358&q=low&v=1&m=400", 200, False, False, 0.0, 4.7, 92, 20),
        ("Ispahani Mirzapore Best Leaf Tea (200 gm)", "ispahani-mirzapore-best-leaf-tea-200g", "SU-TEA-023", "beverages", "ispahani", 125.0, 98.0, None, "Fine Sylheti tea leaves blended for brisk color, rich aroma, and lively taste.", "https://i.chaldn.com/_mpimage/ispahani-mirzapore-best-leaf-tea-200-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D129554&q=best&v=1&m=400", 115, True, False, 0.0, 4.9, 36, 15),
        ("Radhuni Turmeric (Holud) Powder (500 gm)", "radhuni-turmeric-holud-powder-500g", "SU-SPC-024", "grocery", "radhuni", 335.0, 275.0, None, "Vibrant golden pure turmeric powder free from artificial colors or fillers.", "https://i.chaldn.com/_mpimage/radhuni-turmeric-holud-powder-500-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D132552&q=best&v=1&m=400", 88, True, False, 0.0, 4.9, 28, 15),
        ("Radhuni Chilli (Morich) Powder (200 gm)", "radhuni-chilli-morich-powder-200g", "SU-SPC-025", "grocery", "radhuni", 140.0, 112.0, None, "Sun-dried red chilli powder delivering balanced heat and deep crimson color.", "https://i.chaldn.com/_mpimage/radhuni-chilli-morich-powder-200-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D132510&q=best&v=1&m=400", 94, True, False, 0.0, 4.8, 31, 15),
        ("Dano Power Full Cream Milk Powder (500 gm)", "dano-power-full-cream-milk-powder-500g", "SU-MIL-026", "dairy-breakfast", "dano", 480.0, 415.0, None, "Danish-quality full cream milk powder rich in protein, calcium, and vitamins.", "https://i.chaldn.com/_mpimage/dano-power-full-cream-milk-powder-500-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D187004&q=best&v=1&m=400", 72, True, False, 0.0, 4.8, 25, 15),
        ("Pran Chinigura Aromatic Rice (5 kg)", "pran-chinigura-aromatic-rice-5kg", "SU-RICE-027", "rice-grains", "pran", 890.0, 780.0, 850.0, "Fragrant short-grain aromatic Chinigura rice ideal for biryani, khichuri, and polao.", "https://i.chaldn.com/_mpimage/pran-chinigura-aromatic-rice-5-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D108115&q=best&v=1&m=400", 60, False, False, 0.0, 4.8, 19, 28),
        ("Fresh Refined Sugar (1 kg)", "fresh-refined-sugar-1kg", "SU-SUG-028", "grocery", "fresh", 110.0, 92.0, None, "Sparkling white sulfur-free refined cane sugar crystals packed hygienically.", "https://i.chaldn.com/_mpimage/fresh-refined-sugar-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D113128&q=best&v=1&m=400", 180, False, False, 0.0, 4.7, 21, 27),
        ("Lifebuoy Soap Bar Total (90 gm)", "lifebuoy-soap-bar-total-90g", "SU-PER-029", "personal-care", "unilever", 55.0, 42.0, None, "Classic red Lifebuoy Total bathing bar with active silver formula.", "https://i.chaldn.com/_mpimage/lifebuoy-soap-bar-total-90-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D177009&q=best&v=1&m=400", 160, False, False, 0.0, 4.7, 18, 29),
        ("Olympic Energy Plus Biscuits (185 gm)", "olympic-energy-plus-biscuits-185g", "SU-SNK-030", "dairy-breakfast", "olympic", 50.0, 38.0, None, "Crispy glucose biscuits loved across Bangladesh for tea-time snacking.", "https://i.chaldn.com/_mpimage/olympic-energy-plus-biscuits-185-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D183193&q=best&v=1&m=400", 130, False, False, 0.0, 4.8, 14, 26),
        ("Red Tomato (500 gm)", "red-tomato-500g", "SU-VEG-031", "farm-vegetables", "sushop-fresh", 99.0, 70.0, None, "Plump, juicy farm-fresh red tomatoes ideal for curries, salads, and sauces.", "https://i.chaldn.com/_mpimage/red-tomato-25-gm-500-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D64361&q=best&v=1&m=400", 90, False, False, 0.0, 4.6, 12, 25),
        ("Potato Regular (1 kg)", "potato-regular-1kg", "SU-VEG-032", "farm-vegetables", "sushop-fresh", 29.0, 20.0, None, "Fresh soil-cleaned medium potatoes for everyday curries, bhaji, and fries.", "https://i.chaldn.com/_mpimage/potato-regular-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D164304&q=best&v=1&m=400", 220, False, False, 0.0, 4.7, 17, 25),
        ("Banana Chompa (4 pcs)", "banana-chompa-4pcs", "SU-FRT-033", "fresh-fruits", "sushop-fresh", 29.0, 20.0, None, "Sweet, naturally ripened Chompa bananas rich in potassium and natural energy.", "https://i.chaldn.com/_mpimage/banana-chompa-ready-to-eat-4-pcs?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D116416&q=best&v=1&m=400", 110, False, False, 0.0, 4.8, 15, 24),
        ("Standard Horlicks Health Drink Jar (250 gm)", "horlicks-health-drink-jar-250g", "SU-BEV-034", "beverages", "horlicks", 320.0, 265.0, None, "Clinically proven malted nutrition drink with 23 vital nutrients.", "https://i.chaldn.com/_mpimage/standard-horlicks-health-and-nutrition-drink-jar-250-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D163368&q=best&v=1&m=400", 65, False, False, 0.0, 4.8, 13, 24),
        ("Pepsodent Toothpaste Germi Check (85 gm)", "pepsodent-germi-check-85g", "SU-PER-035", "personal-care", "unilever", 95.0, 75.0, None, "CPC & dual-action cavity protection toothpaste for 12-hour germ defence.", "https://i.chaldn.com/_mpimage/pepsodent-toothpaste-germi-check-85-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D155624&q=best&v=1&m=400", 140, False, False, 0.0, 4.7, 11, 23),
        ("Surf Excel Washing Powder (1 kg)", "surf-excel-washing-powder-1kg", "SU-CLN-036", "household", "unilever", 240.0, 195.0, None, "Quick-wash stain removal detergent powder gentle on fabric colors.", "https://i.chaldn.com/_mpimage/surf-excel-washing-powder-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D177867&q=best&v=1&m=400", 85, False, False, 0.0, 4.8, 20, 23),
        ("ACI Savlon Antiseptic Liquid (56 ml)", "aci-savlon-antiseptic-liquid-56ml", "SU-HYG-037", "household", "aci-pure", 45.0, 35.0, None, "Gentle, non-stinging first-aid antiseptic liquid for cuts and household hygiene.", "https://i.chaldn.com/_mpimage/aci-savlon-antiseptic-liquid-56-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D181711&q=best&v=1&m=400", 150, False, False, 0.0, 4.8, 15, 22),
    ]

    extra_products = [
        models.Product(
            name=n, slug=sl, sku=sk, category_id=cat_by_slug[cs], brand_id=brand_by_slug[bs],
            base_price=bp, cost_price=cp, sale_price=sp, short_description=sd,
            description=f"<p>{sd}</p>",
            images=json.dumps([img]),
            stock_indicator_type="in_stock", stock_quantity=st, safety_stock_threshold=10,
            is_featured=ft, is_flash_sale=fl, flash_sale_discount_pct=fl_pct,
            rating_avg=rt, reviews_count=rv, is_active=True,
            created_at=seed_now - datetime.timedelta(days=days_ago)
        )
        for (n, sl, sk, cs, bs, bp, cp, sp, sd, img, st, ft, fl, fl_pct, rt, rv, days_ago) in extra_catalog_specs
    ]

    db.add_all([p1, p2, p3, p4, p5, p6, p7] + extra_products)
    db.flush()

    # Cross-sells & Upsells relationships
    p1.cross_sell_ids = json.dumps([p3.id, p2.id])
    p1.upsell_ids = json.dumps([p5.id])
    p2.cross_sell_ids = json.dumps([p4.id])
    p3.cross_sell_ids = json.dumps([p1.id])
    p7.upsell_ids = json.dumps([p6.id])

    # 7. Variants
    v1_apple_1kg = models.ProductVariant(
        product_id=p1.id,
        sku="SU-APP-001-1KG",
        attributes_json=json.dumps({"Pack Size": "1 kg"}),
        price_override=280.0,
        stock_quantity=50
    )
    v2_apple_2kg = models.ProductVariant(
        product_id=p1.id,
        sku="SU-APP-001-2KG",
        attributes_json=json.dumps({"Pack Size": "2 kg (Save 5%)"}),
        price_override=530.0,
        stock_quantity=35
    )
    v3_polo_navy_m = models.ProductVariant(
        product_id=p7.id,
        sku="SU-POLO-007-NAVY-M",
        attributes_json=json.dumps({"Color": "Navy Blue", "Size": "M"}),
        price_override=550.0,
        stock_quantity=15
    )
    v4_polo_navy_l = models.ProductVariant(
        product_id=p7.id,
        sku="SU-POLO-007-NAVY-L",
        attributes_json=json.dumps({"Color": "Navy Blue", "Size": "L"}),
        price_override=550.0,
        stock_quantity=12
    )
    v5_polo_black_m = models.ProductVariant(
        product_id=p7.id,
        sku="SU-POLO-007-BLK-M",
        attributes_json=json.dumps({"Color": "Midnight Black", "Size": "M"}),
        price_override=550.0,
        stock_quantity=13
    )
    db.add_all([v1_apple_1kg, v2_apple_2kg, v3_polo_navy_m, v4_polo_navy_l, v5_polo_black_m])
    db.flush()

    # 8. Reviews
    r1 = models.Review(
        product_id=p1.id,
        user_id=customer_user.id,
        customer_name="Tahmid Rahman",
        rating=5,
        title="Exceptionally crisp and sweet!",
        comment="Delivered chilled in Banani in less than 90 minutes. Apples are fresh, without bruises, and taste superior to local retail stores.",
        media_urls=json.dumps(["https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&auto=format&fit=crop&q=80"]),
        verified_purchase=True
    )
    r2 = models.Review(
        product_id=p1.id,
        user_id=None,
        customer_name="Farzana Kabir",
        rating=5,
        title="Fresh organic quality",
        comment="Ordered 2kg for my children. Clean, wax-free skin, highly recommended!",
        verified_purchase=True
    )
    r3 = models.Review(
        product_id=p3.id,
        user_id=customer_user.id,
        customer_name="Tahmid Rahman",
        rating=5,
        title="Pure farm fresh milk",
        comment="Consistent thickness and fresh morning taste every day.",
        verified_purchase=True
    )
    db.add_all([r1, r2, r3])

    # 9. Product Q&A
    qa1 = models.ProductQA(
        product_id=p1.id,
        user_id=customer_user.id,
        customer_name="Nusrat Jahan",
        question="Are these apples wax-coated or chemical free?",
        answer="Hello Nusrat! Our Honeycrisp apples are 100% natural, certified organic, and strictly free from synthetic wax or ripening agents.",
        answered_by="SuShop Produce Specialist"
    )
    db.add(qa1)

    # 10. Coupons
    cp1 = models.Coupon(
        code="WELCOME10",
        discount_type="percentage",
        discount_value=10.0,
        min_spend=300.0,
        max_discount=150.0,
        global_usage_limit=5000,
        per_user_usage_limit=1,
        is_active=True
    )
    cp2 = models.Coupon(
        code="SUPER50",
        discount_type="fixed",
        discount_value=50.0,
        min_spend=500.0,
        global_usage_limit=2000,
        per_user_usage_limit=2,
        is_active=True
    )
    cp3 = models.Coupon(
        code="SUSHOPFREE",
        discount_type="fixed",
        discount_value=60.0,
        min_spend=800.0,
        global_usage_limit=1000,
        per_user_usage_limit=1,
        is_active=True
    )
    db.add_all([cp1, cp2, cp3])

    # 11. Flash Sale & Hero Banners
    sale1 = models.FlashSale(
        title="Mega Weekend Grocery Blitz - Up to 35% Off Fresh Essentials",
        start_time=datetime.datetime.utcnow() - datetime.timedelta(hours=4),
        end_time=datetime.datetime.utcnow() + datetime.timedelta(days=2, hours=18),
        banner_url="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=80",
        discount_percentage=25.0,
        is_active=True
    )
    db.add(sale1)

    b1 = models.Banner(
        name="Express Delivery Hero",
        title="Doorstep Delivery in 60 Minutes",
        subtitle="Fresh Vegetables, Daily Milk, Pantry Staples & Personal Care at Unbeatable Prices",
        button_text="Shop Catalog Now",
        image_url="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&auto=format&fit=crop&q=80",
        link_url="/products?category_id=1",
        position="hero_slider",
        display_order=1,
        is_active=True
    )
    b2 = models.Banner(
        name="Organic Farm Direct Hero",
        title="100% Organic Farm Direct Produce",
        subtitle="Zero Chemicals. Harvested Today, on Your Table Tonight.",
        button_text="Explore Fresh Produce",
        image_url="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1400&auto=format&fit=crop&q=80",
        link_url="/products",
        position="hero_slider",
        display_order=2,
        is_active=True
    )
    b3 = models.Banner(
        name="bKash Cashback Promo Bar",
        title="bKash 10% Instant Cashback",
        subtitle="Use code WELCOME10 for additional instant discount across all categories",
        button_text="Claim Offer",
        image_url="https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=80",
        link_url="/products",
        position="promo_bar",
        display_order=3,
        is_active=True
    )
    db.add_all([b1, b2, b3])

    # 12. Sample Orders with Deterministic State Machine
    o1 = models.Order(
        order_number="SU-261102-A9F321",
        user_id=customer_user.id,
        customer_name="Tahmid Rahman",
        customer_email="customer@sushop.com",
        customer_phone="+8801712345678",
        shipping_address_json=json.dumps({"street": "House 12, Road 5, Block C", "city": "Dhaka", "country": "Bangladesh"}),
        status="delivered",
        payment_method="bkash",
        payment_status="paid",
        subtotal=700.0,
        discount_amount=50.0,
        coupon_code="SUPER50",
        shipping_fee=60.0,
        tax_amount=32.5,
        total_amount=742.5,
        tracking_number="TRK-88219412",
        courier_name="Steadfast Courier",
        live_tracking_url="https://tracking.sushop.com/track/SU-261102-A9F321",
        notes="Please call before arrival"
    )
    db.add(o1)
    db.flush()

    oi1 = models.OrderItem(order_id=o1.id, product_id=p1.id, product_name=p1.name, sku=p1.sku, unit_price=280.0, cost_price=220.0, quantity=2, total_price=560.0)
    oi2 = models.OrderItem(order_id=o1.id, product_id=p3.id, product_name=p3.name, sku=p3.sku, unit_price=90.0, cost_price=70.0, quantity=1, total_price=90.0)
    db.add_all([oi1, oi2])

    db.add_all([
        models.OrderLog(order_id=o1.id, from_status=None, to_status="pending", changed_by="Customer Checkout"),
        models.OrderLog(order_id=o1.id, from_status="pending", to_status="payment_confirmed", changed_by="bKash Gateway Webhook"),
        models.OrderLog(order_id=o1.id, from_status="payment_confirmed", to_status="processing_picking", changed_by="Banani Hub Operator"),
        models.OrderLog(order_id=o1.id, from_status="processing_picking", to_status="packed", changed_by="Banani Hub Packer"),
        models.OrderLog(order_id=o1.id, from_status="packed", to_status="shipped", changed_by="Steadfast Dispatcher"),
        models.OrderLog(order_id=o1.id, from_status="shipped", to_status="delivered", changed_by="Steadfast Courier Driver")
    ])

    o2 = models.Order(
        order_number="SU-261102-B81792",
        user_id=customer_user.id,
        customer_name="Tahmid Rahman",
        customer_email="customer@sushop.com",
        customer_phone="+8801712345678",
        shipping_address_json=json.dumps({"street": "House 12, Road 5, Block C", "city": "Dhaka", "country": "Bangladesh"}),
        status="processing_picking",
        payment_method="cod",
        payment_status="pending",
        subtotal=420.0,
        discount_amount=0.0,
        shipping_fee=60.0,
        tax_amount=21.0,
        total_amount=501.0,
        tracking_number="TRK-99014120",
        courier_name="SuShop Express Fleet",
        live_tracking_url="https://tracking.sushop.com/track/SU-261102-B81792"
    )
    db.add(o2)
    db.flush()
    oi3 = models.OrderItem(order_id=o2.id, product_id=p2.id, product_name=p2.name, sku=p2.sku, unit_price=420.0, cost_price=350.0, quantity=1, total_price=420.0)
    db.add(oi3)
    db.add(models.OrderLog(order_id=o2.id, from_status="pending", to_status="payment_confirmed", changed_by="Admin Verification"))
    db.add(models.OrderLog(order_id=o2.id, from_status="payment_confirmed", to_status="processing_picking", changed_by="Warehouse Picking Desk"))

    # 13. Institutional & Legal Pages
    pages = [
        models.ContentPage(
            slug="privacy-policy",
            title="Privacy Policy (GDPR & CCPA Compliant)",
            content="""<h2>1. Introduction</h2><p>SuShop Supershop is committed to protecting the privacy and security of your personal data in accordance with the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).</p><h2>2. Data Collection & Lawful Processing</h2><p>We only collect data strictly necessary to fulfill your orders, provide real-time courier updates, and ensure platform security.</p><h2>3. Your Data Rights</h2><ul><li><strong>Right of Access:</strong> You may request an instant download of your data profile through the Customer Portal GDPR Data Export feature.</li><li><strong>Right to be Forgotten:</strong> You can submit an account deletion request at any time to irreversibly erase your personal identifying information.</li><li><strong>PII Masking:</strong> Operations agents operate under strict role-based access control where your phone and email are automatically masked.</li></ul>""",
            meta_title="Privacy Policy - SuShop",
            meta_description="GDPR and CCPA compliant customer data protection policies and rights at SuShop."
        ),
        models.ContentPage(
            slug="terms-of-service",
            title="Terms & Conditions of Service",
            content="""<h2>1. Acceptance of Terms</h2><p>By accessing www.sushop.com or placing orders through our web storefront and mobile applications, you agree to comply with our commercial terms.</p><h2>2. Product Pricing & Availability</h2><p>All prices are listed in Bangladeshi Taka (BDT) inclusive of applicable statutory taxes. We reserve the right to correct typographical pricing discrepancies.</p><h2>3. Order Cancellation</h2><p>Orders may be cancelled free of charge prior to warehouse picking. Once dispatched, return terms apply.</p>""",
            meta_title="Terms of Service - SuShop"
        ),
        models.ContentPage(
            slug="return-refund-policy",
            title="Return Merchandise Authorization (RMA) & Refund Policy",
            content="""<h2>1. 7-Day Hassle-Free Returns</h2><p>We pride ourselves on 100% customer satisfaction. If any grocery, dairy, or packaged good arrives damaged, expired, or incorrect, you can request an instant return within 7 days.</p><h2>2. Return Process (RMA)</h2><p>Initiate a return request via your Customer Portal or contact our 24/7 hotline. Our courier will inspect and pick up the item from your doorstep.</p><h2>3. Refund Timelines</h2><p>Refunds are initiated immediately upon RMA approval via your original payment channel (bKash/Nagad/Cards: 1-3 business days; COD: instant digital credit or bank transfer).</p>""",
            meta_title="Return & Refund Policy - SuShop"
        ),
        models.ContentPage(
            slug="shipping-timelines",
            title="Shipping Timelines & Delivery Zones",
            content="""<h2>1. Express Delivery (60-120 Minutes)</h2><p>Available across Dhaka Metropolitan areas for fresh produce and pantry goods.</p><h2>2. Standard Same-Day & Next-Day Delivery</h2><p>Covers Dhaka suburbs and all regional divisional centers across Bangladesh.</p>""",
            meta_title="Shipping & Delivery Timelines - SuShop"
        ),
        models.ContentPage(
            slug="about-us",
            title="About SuShop Supershop",
            content="""<h2>How SuShop Supershop Started</h2><p>SuShop Supershop began with a simple goal: removing the friction of traffic, crowded aisles, and uncertain freshness from daily grocery shopping by connecting farm-fresh produce and trusted brands directly with families through temperature-controlled fulfillment hubs in Dhaka and Chattogram.</p><h2>What SuShop Supershop Is</h2><p>SuShop Supershop is your one-stop online destination for fresh fruits and vegetables, pasteurized dairy, grains, spices, beverages, personal care, baby care, and household cleaning supplies backed by transparent BDT pricing, fast delivery, and a 7-day return guarantee.</p><h2>How to Order</h2><ul><li><strong>1. Browse or Search:</strong> Find everyday items using the Category Slider, top search bar, or Products filters.</li><li><strong>2. Add to Cart:</strong> Hover any product card and click Add to Cart, or select quantity on a product page.</li><li><strong>3. Express Checkout:</strong> Enter your address and pay via Cash on Delivery, bKash, Nagad, Rocket, Cards, or BNPL (free delivery on orders of ৳1,000+, ৳60 standard below).</li><li><strong>4. Track Delivery:</strong> Follow live fulfillment stages inside My Orders &amp; Tracking.</li></ul><h2>How to Use This Website</h2><p>Use search autocomplete and catalog filters to find products fast, save favorites to your Wishlist, adjust quantities inside the Mini Cart drawer, and visit Contact Us &amp; FAQ or Store Locator whenever you need help.</p>""",
            meta_title="About Us - SuShop"
        )
    ]
    db.add_all(pages)

    # 14. Support Tickets
    ticket1 = models.SupportTicket(
        ticket_number="TCK-9901A",
        user_id=customer_user.id,
        customer_name="Tahmid Rahman",
        customer_email="customer@sushop.com",
        subject="Request for eco-friendly packaging",
        category="General Inquiry",
        priority="low",
        status="resolved",
        messages_json=json.dumps([
            {"sender": "Tahmid Rahman", "is_agent": False, "message": "Can my upcoming orders be packed in reusable jute bags?", "timestamp": "2026-11-01 10:00:00"},
            {"sender": "Fulfillment Operator", "is_agent": True, "message": "Hi Tahmid, yes! We have tagged your profile for zero-plastic eco-packaging.", "timestamp": "2026-11-01 10:25:00"}
        ])
    )
    db.add(ticket1)

    db.commit()
    print("Database seeding for SuShop completed successfully!")
