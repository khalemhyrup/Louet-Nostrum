-- Migrasi SQL untuk Supabase (PostgreSQL)

-- 1. Tabel Users (jika perlu menyimpan data profil tambahan)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS (Row Level Security) untuk Users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for users" ON public.users
    FOR SELECT USING (true);

CREATE POLICY "Allow users to update their own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Allow users to insert their own profile" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Trigger Otomatis untuk sinkronisasi auth.users ke public.users saat Sign Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name)
    VALUES (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', '')
    )
    ON CONFLICT (id) DO UPDATE
    SET email = EXCLUDED.email,
        full_name = EXCLUDED.full_name;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Buat trigger setelah insert di auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Tabel Products
CREATE TABLE IF NOT EXISTS public.products (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price BIGINT NOT NULL,
    original_price BIGINT,
    promo_badge TEXT,
    images TEXT[] NOT NULL,
    colors TEXT[] NOT NULL,
    sizes TEXT[] NOT NULL,
    description TEXT,
    sport TEXT,
    is_fresh_drop BOOLEAN DEFAULT false,
    is_trending BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access for products" ON public.products
    FOR SELECT USING (true);

-- 3. Tabel Favourites
CREATE TABLE IF NOT EXISTS public.favourites (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES public.products(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (user_id, product_id)
);

ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own favourites" ON public.favourites
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add to their favourites" ON public.favourites
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete from their favourites" ON public.favourites
    FOR DELETE USING (auth.uid() = user_id);

-- 4. Tabel Cart Items
CREATE TABLE IF NOT EXISTS public.cart_items (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES public.products(id) ON DELETE CASCADE,
    size TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    color TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own cart items" ON public.cart_items
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add to their cart items" ON public.cart_items
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart items" ON public.cart_items
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete from their cart items" ON public.cart_items
    FOR DELETE USING (auth.uid() = user_id);

-- 5. Tabel Orders
CREATE TABLE IF NOT EXISTS public.orders (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    phone TEXT NOT NULL,
    total_amount BIGINT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own orders" ON public.orders
    FOR SELECT USING (auth.uid() = user_id OR auth.uid() IS NULL); -- untuk guest/member

-- 6. Tabel Order Items
CREATE TABLE IF NOT EXISTS public.order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES public.products(id) ON DELETE SET NULL,
    size TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    price BIGINT NOT NULL,
    color TEXT
);

ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select or base on order" ON public.order_items
    FOR SELECT USING (true);


-- SEED DATA (Sampel Sepatu Persis Dari Screenshot Nike)

INSERT INTO public.products (name, category, price, original_price, promo_badge, images, colors, sizes, description, sport, is_fresh_drop, is_trending) VALUES
(
    'Nike Air Force 1 ''07 LV8',
    'Men''s Shoes',
    1909000,
    2299000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Metallic Silver/White/Coconut Milk/Black', 'Red/White', 'Green/White'],
    ARRAY['EU 38.5', 'EU 39', 'EU 40', 'EU 40.5', 'EU 41', 'EU 42', 'EU 42.5', 'EU 43', 'EU 44', 'EU 44.5', 'EU 45', 'EU 45.5', 'EU 46', 'EU 47', 'EU 47.5'],
    'The radiance lives on in the Nike Air Force 1 ''07 LV8, the basketball original that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.',
    'Basketball',
    true,
    true
),
(
    'Nike Astrograbber Leather SE',
    'Men''s Shoes',
    2099000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Light Bone/Black/Sail', 'Black/White'],
    ARRAY['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'Bringing a classic 70s turf silhouette back with a premium leather finish. Features clean design lines and vintage vibes combined with modern cushioning.',
    'Football',
    true,
    false
),
(
    'Nike Total 90',
    'Men''s Shoes',
    1729000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Silver/Yellow/Blue', 'Red/Black', 'White/Red'],
    ARRAY['EU 40', 'EU 40.5', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'The iconic Nike Total 90 football boots return for lifestyle wear. Known for its off-center lacing system and legendary comfort, this release blends retro sports heritage with street style.',
    'Football',
    true,
    true
),
(
    'Nike Pegasus 42',
    'Men''s Shoes',
    1899000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1514989940723-e8e5163ccbe8?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Blue/Volt/Black', 'White/Silver'],
    ARRAY['EU 38.5', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'The workhorse with wings returns. The Nike Pegasus 42 continues to deliver responsive cushioning and structured support for everyday runners seeking maximum performance.',
    'Running',
    false,
    true
),
(
    'Nike Vomero 17',
    'Men''s Shoes',
    2199000,
    2799000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Light Bone/Pewter/White', 'All Black'],
    ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'Super soft, springy, and built with premium ZoomX foam. The Vomero 17 brings maximum comfort to your daily runs, keeping you energized mile after mile.',
    'Running',
    false,
    true
),
(
    'Nike Metcon 9',
    'Men''s Shoes',
    1979000,
    2399000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Smoke Grey/Orange/Black', 'White/Volt'],
    ARRAY['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'Whatever your \"why\" is for working out, the Metcon 9 makes it all worth it. We improved on the 8 with a larger Hyperlift plate and added rubber rope wrap for intense training sessions.',
    'Gym & Training',
    false,
    false
),
(
    'Nike Cortez Leather',
    'Women''s Shoes',
    1399000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['White/Black/Sail', 'Pink/White'],
    ARRAY['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'],
    'One word: tradition. From heritage running to fashion phenomenon, the retro appeal of the Cortez remains unmatched.',
    'Lifestyle',
    true,
    true
),
(
    'Nike Astrograbber ''Florette''',
    'Women''s Shoes',
    1909000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Sail/Cream/Green'],
    ARRAY['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    'Designed in collaboration with Florette, this model features delicate embroidery detail combined with premium textured leather panels.',
    'Lifestyle',
    true,
    true
),
(
    'Nike Cortez Kids',
    'Kids'' Shoes',
    999000,
    1399000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['White/Red/Blue'],
    ARRAY['EU 28', 'EU 30', 'EU 32', 'EU 34', 'EU 35'],
    'The retro icon shrunk down with softer materials and dual hook-and-loop straps for quick entry.',
    'Lifestyle',
    true,
    false
),
(
    'Nike Dunk Low GS',
    'Older Kids'' Shoes',
    1199000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Panda Black/White'],
    ARRAY['EU 32', 'EU 34', 'EU 35', 'EU 36', 'EU 37', 'EU 38'],
    'Created for the hardwood but taken to the streets, the Nike Dunk Low GS delivers classic basketball style with supreme durability.',
    'Lifestyle',
    true,
    true
),
(
    'Nike Air Max Kids',
    'Kids'' Shoes',
    1299000,
    1699000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Grey/Neon Green/Blue'],
    ARRAY['EU 30', 'EU 32', 'EU 34', 'EU 35', 'EU 36'],
    'With responsive Max Air cushioning underfoot, these sneakers provide lightweight, secure comfort for playground adventures.',
    'Running',
    false,
    true
),
(
    'Nike Pegasus Kids',
    'Kids'' Running Shoes',
    1099000,
    NULL,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1514989940723-e8e5163ccbe7?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Blue/Orange/White'],
    ARRAY['EU 30', 'EU 32', 'EU 34', 'EU 35', 'EU 36'],
    'Designed for track stars and playground dashers, featuring flexible zoom pods and breathable knit upper.',
    'Running',
    false,
    true
),
(
    'Nike Dunk Low Next Nature',
    'Women''s Shoes',
    1239200,
    1549000,
    'Recycled Materials',
    ARRAY[
        'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['White/Light Smoke Grey/Sail'],
    ARRAY['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    'Nike Dunk Low Next Nature, made from at least 20% recycled materials by weight, keeps it classic with a fresh design.',
    'Lifestyle',
    false,
    true
),
(
    'Nike Air Max 90',
    'Women''s Shoes',
    1759200,
    2199000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Sail/Cream/Black'],
    ARRAY['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    'Nothing as fly, nothing as comfortable, nothing as proven—the Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents.',
    'Running',
    false,
    true
),
(
    'Nike Air Max 95 Big Bubble ''OG''',
    'Men''s shoes',
    2135200,
    2669000,
    NULL,
    ARRAY[
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop'
    ],
    ARRAY['Black/Volt/Ash/Dark Grey'],
    ARRAY['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
    'Drawing inspiration from the human body and ''90s track aesthetics, the Nike Air Max 95 mixes unbelievable comfort with fast-paced style.',
    'Running',
    false,
    true
);
