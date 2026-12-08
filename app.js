(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { toast('Could not save. Browser storage may be full or blocked.'); return false; } };
  let toastTimer;
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

  /* ---------- food illustrations (inline SVG) ---------- */
  const BG = { pasta: '#ff6b6b', dal: '#ffb703', soup: '#118ab2', pancakes: '#f4a261', salad: '#06d6a0', rice: '#9d4edd', dessert: '#e63e8a', drink: '#00b4d8', toast: '#80b918', wrap: '#e76f51', plate: '#577590', bread: '#3a86ff' };
  const ART_NAMES = { pasta: 'Pasta', dal: 'Dal or curry', soup: 'Soup', pancakes: 'Pancakes', salad: 'Salad', rice: 'Rice dish', dessert: 'Dessert', drink: 'Drink', toast: 'Toast', wrap: 'Wrap', plate: 'Plate', bread: 'Flatbread' };
  function art(kind) {
    const bg = BG[kind] || BG.plate;
    const deco = '<circle cx="22" cy="24" r="32" fill="#fff" opacity=".14"/><circle cx="182" cy="132" r="44" fill="#fff" opacity=".14"/><circle cx="168" cy="22" r="8" fill="#fff" opacity=".3"/><circle cx="34" cy="128" r="5" fill="#fff" opacity=".3"/>';
    const shadow = '<ellipse cx="100" cy="134" rx="66" ry="8" fill="#000" opacity=".18"/>';
    const bowl = (fill) => shadow + '<path d="M34 76h132a66 54 0 0 1-132 0z" fill="#fff"/><path d="M58 112c20 14 64 14 84 0" stroke="' + bg + '" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/><ellipse cx="100" cy="76" rx="66" ry="15" fill="' + fill + '" stroke="#fff" stroke-width="4"/>';
    const steam = '<path d="M78 54c-8-10 8-14 0-26M100 56c-8-10 8-14 0-28M122 54c-8-10 8-14 0-26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
    let b = '';
    if (kind === 'pasta') b = bowl('#ffd166') + '<path d="M52 74c18-12 30 8 48-2s30 10 48-2M56 80c18-10 30 6 44-2s28 8 40 0" stroke="#e59a2b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="76" cy="72" r="7" fill="#e63946"/><circle cx="118" cy="70" r="7" fill="#e63946"/><circle cx="136" cy="78" r="6" fill="#e63946"/><ellipse cx="98" cy="68" rx="9" ry="5" fill="#2d9d4f" transform="rotate(-25 98 68)"/><ellipse cx="108" cy="80" rx="8" ry="4" fill="#3bb25e" transform="rotate(20 108 80)"/>';
    else if (kind === 'dal') b = bowl('#ffcf3f') + steam + '<ellipse cx="86" cy="76" rx="14" ry="4" fill="#f0a500" opacity=".7"/><circle cx="116" cy="74" r="3" fill="#e63946"/><circle cx="126" cy="79" r="3" fill="#e63946"/><circle cx="104" cy="80" r="2.5" fill="#6a3d1a"/><ellipse cx="136" cy="72" rx="7" ry="3" fill="#3bb25e" transform="rotate(-20 136 72)"/>';
    else if (kind === 'soup') b = bowl('#e63946') + steam + '<ellipse cx="100" cy="76" rx="26" ry="5" fill="#ff8a8a" opacity=".6"/><path d="M92 72c4 4 8 4 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="124" cy="78" rx="8" ry="3" fill="#2d9d4f" transform="rotate(15 124 78)"/>';
    else if (kind === 'pancakes') b = shadow + '<ellipse cx="100" cy="122" rx="72" ry="12" fill="#fff"/><rect x="46" y="98" width="108" height="22" rx="11" fill="#d98324"/><rect x="50" y="80" width="100" height="22" rx="11" fill="#f0a43a"/><rect x="54" y="62" width="92" height="22" rx="11" fill="#ffbe55"/><path d="M56 68h88v6c-6 0-6 14-12 14s-6-10-12-10-6 16-12 16-6-12-12-12-6 10-12 10-6-8-12-8-6 10-10 6z" fill="#7a2e0e"/><rect x="88" y="50" width="24" height="14" rx="3" fill="#fff3a8"/><circle cx="62" cy="116" r="5" fill="#ffe066"/><circle cx="138" cy="116" r="5" fill="#ffe066"/>';
    else if (kind === 'salad') b = bowl('#5fcf80') + '<ellipse cx="74" cy="72" rx="14" ry="7" fill="#2d9d4f" transform="rotate(-20 74 72)"/><ellipse cx="124" cy="70" rx="14" ry="7" fill="#37b35c" transform="rotate(25 124 70)"/><circle cx="96" cy="68" r="7" fill="#e63946"/><circle cx="112" cy="78" r="7" fill="#e63946"/><circle cx="82" cy="82" r="5" fill="#f4d58d"/><circle cx="130" cy="82" r="5" fill="#f4d58d"/><circle cx="104" cy="86" r="4" fill="#f4d58d"/><circle cx="70" cy="80" r="6" fill="#c7f464" stroke="#7bb61e" stroke-width="2"/><circle cx="142" cy="74" r="6" fill="#c7f464" stroke="#7bb61e" stroke-width="2"/>';
    else if (kind === 'rice') b = bowl('#fff') + '<path d="M44 76c0-34 112-34 112 0z" fill="#fff8e6" stroke="#fff" stroke-width="3"/><circle cx="76" cy="62" r="4" fill="#4cc15a"/><circle cx="90" cy="54" r="4" fill="#4cc15a"/><circle cx="112" cy="58" r="4" fill="#4cc15a"/><circle cx="126" cy="66" r="4" fill="#4cc15a"/><rect x="96" y="64" width="7" height="7" rx="1" fill="#ff8c1a"/><rect x="68" y="70" width="7" height="7" rx="1" fill="#ff8c1a"/><rect x="130" y="52" width="7" height="7" rx="1" fill="#ff8c1a"/><ellipse cx="104" cy="48" rx="9" ry="5" fill="#ffd23f"/><path d="M146 40l20-26M154 44l20-26" stroke="#7a4a1d" stroke-width="4" stroke-linecap="round"/>';
    else if (kind === 'dessert') b = shadow + '<rect x="60" y="58" width="72" height="68" rx="16" fill="#fff"/><path d="M130 74h10a15 15 0 0 1 0 32h-10" stroke="#fff" stroke-width="8" fill="none"/><rect x="60" y="88" width="72" height="12" fill="' + bg + '" opacity=".55"/><ellipse cx="96" cy="58" rx="36" ry="10" fill="#5b2a1a" stroke="#fff" stroke-width="3"/><circle cx="86" cy="57" r="3" fill="#a05a3a"/><circle cx="104" cy="60" r="3" fill="#a05a3a"/><circle cx="112" cy="55" r="3" fill="#a05a3a"/><path d="M82 44c-8-8 8-12 0-22M104 44c-8-8 8-12 0-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
    else if (kind === 'drink') b = shadow + '<path d="M62 42h76l-10 88H72z" fill="#fff" opacity=".55"/><path d="M67 70h66l-7 60H74z" fill="#ffb703"/><path d="M67 70h66" stroke="#fff3b0" stroke-width="6"/><rect x="92" y="62" width="16" height="16" rx="3" fill="#fff" opacity=".6" transform="rotate(12 100 70)"/><rect x="108" y="86" width="16" height="16" rx="3" fill="#fff" opacity=".5" transform="rotate(-10 116 94)"/><path d="M110 14l14 72" stroke="#ef476f" stroke-width="6" stroke-linecap="round"/><path d="M128 38a18 18 0 0 1 22 22z" fill="#ff9f1c" stroke="#ffd166" stroke-width="3"/>';
    else if (kind === 'toast') b = shadow + '<path d="M50 62c0-16 18-22 30-16 12-8 28-8 40 0 12-6 30 0 30 16 0 8-4 12-8 15v50c0 5-4 8-8 8H66c-4 0-8-3-8-8V77c-4-3-8-7-8-15z" fill="#e0b070"/><path d="M62 66c0-8 10-12 18-8 12-6 28-6 40 0 8-4 18 0 18 8v54H62z" fill="#f8e0b0"/><ellipse cx="100" cy="98" rx="36" ry="24" fill="#8fd14f"/><ellipse cx="100" cy="98" rx="26" ry="16" fill="#c9ee74"/><circle cx="100" cy="100" r="8" fill="#8a5a2b"/><circle cx="78" cy="78" r="5" fill="#e63946"/><circle cx="122" cy="80" r="5" fill="#e63946"/><circle cx="92" cy="122" r="2" fill="#e63946"/><circle cx="112" cy="120" r="2" fill="#e63946"/>';
    else if (kind === 'bread') b = shadow + '<ellipse cx="100" cy="114" rx="66" ry="20" fill="#e0a458"/><ellipse cx="100" cy="106" rx="66" ry="20" fill="#f2c27b"/><ellipse cx="96" cy="94" rx="62" ry="19" fill="#e0a458"/><ellipse cx="100" cy="84" rx="62" ry="19" fill="#f6d08f"/><circle cx="80" cy="80" r="5" fill="#b8742a" opacity=".7"/><circle cx="112" cy="88" r="6" fill="#b8742a" opacity=".7"/><circle cx="126" cy="76" r="4" fill="#b8742a" opacity=".7"/><rect x="88" y="66" width="22" height="12" rx="3" fill="#fff3a8" transform="rotate(-8 99 72)"/><path d="M80 56c-8-8 8-12 0-22M104 54c-8-8 8-12 0-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
    else if (kind === 'wrap') b = shadow + '<g transform="rotate(-18 100 88)"><rect x="40" y="64" width="120" height="54" rx="27" fill="#f6d9a0"/><rect x="40" y="86" width="120" height="32" rx="16" fill="#cfd8dc"/><ellipse cx="152" cy="91" rx="12" ry="25" fill="#ffe8b0"/><circle cx="148" cy="82" r="6" fill="#e63946"/><circle cx="152" cy="96" r="6" fill="#4cc15a"/><circle cx="145" cy="92" r="4" fill="#ff8c1a"/></g>';
    else b = shadow + '<circle cx="100" cy="82" r="52" fill="#fff"/><circle cx="100" cy="82" r="36" fill="none" stroke="' + bg + '" stroke-width="4" opacity=".5"/><path d="M34 40v60M28 40v18a6 6 0 0 0 12 0V40" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M168 40c-8 8-8 30 0 38v26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(ART_NAMES[kind] || 'Food') + ' illustration"><rect width="200" height="150" fill="' + bg + '"/>' + deco + b + '</svg>';
  }
  const guessArt = (r) => {
    const t = (r.title + ' ' + (r.tags || []).join(' ')).toLowerCase();
    const map = [['pasta|spaghetti|noodle|macaroni', 'pasta'], ['soup', 'soup'], ['dal|curry|sabzi|stew|masala|paneer', 'dal'], ['pancake|waffle|crepe|dosa', 'pancakes'], ['salad', 'salad'], ['rice|biryani|pulao', 'rice'], ['cake|cookie|brownie|dessert|sweet|pudding', 'dessert'], ['lassi|juice|smoothie|shake|drink|tea|coffee', 'drink'], ['toast|sandwich|bread', 'toast'], ['wrap|roll|burrito|taco', 'wrap'], ['paratha|roti|naan|chapati|bhurji|puri|kulcha', 'bread']];
    for (const [re, k] of map) if (new RegExp(re).test(t)) return k;
    return 'plate';
  };
  const SAFE_PHOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
  const pic = (r) => '<div class="pic">' + (r.photo && SAFE_PHOTO.test(r.photo) ? '<img alt="' + esc(r.title) + '" src="' + r.photo + '">' : art(r.art || guessArt(r))) + '</div>';

  /* ---------- library ---------- */
  const LIB = [
    { id: 'lib-1', art: 'pasta', title: 'Tomato basil pasta', desc: 'A fast weeknight pasta with a bright, fresh sauce.', time: 25, servings: 4, tags: ['vegetarian', 'quick', 'dinner'], ingredients: ['400 g spaghetti', '500 g ripe tomatoes, chopped', '3 cloves garlic, sliced', '3 tbsp olive oil', '1 handful fresh basil', '1/2 tsp salt'], steps: ['Boil the spaghetti in salted water until al dente.', 'Warm the olive oil and cook the garlic for one minute.', 'Add the tomatoes and salt and simmer for 10 minutes.', 'Toss the drained pasta in the sauce and finish with basil.'] },
    { id: 'lib-2', art: 'dal', title: 'Masoor dal', desc: 'Comforting red lentil dal with a cumin tempering.', time: 35, servings: 4, tags: ['vegan', 'indian', 'dinner'], ingredients: ['1 cup red lentils', '3 cups water', '1 onion, chopped', '2 tomatoes, chopped', '1 tsp turmeric', '1 tsp cumin seeds', '2 tbsp oil', '1 tsp salt'], steps: ['Rinse the lentils and boil with water and turmeric until soft, about 20 minutes.', 'Heat oil, crackle the cumin seeds, then cook the onion until golden.', 'Add the tomatoes and cook until mushy.', 'Stir the tempering into the dal, add salt, and simmer for 5 minutes.'] },
    { id: 'lib-3', art: 'pancakes', title: 'Banana oat pancakes', desc: 'Three-ingredient pancakes with no added sugar.', time: 15, servings: 2, tags: ['breakfast', 'quick', 'vegetarian'], ingredients: ['2 ripe bananas', '1 cup rolled oats', '2 eggs', '1/2 tsp cinnamon', '1 tsp butter'], steps: ['Blend the bananas, oats, eggs and cinnamon into a thick batter.', 'Melt the butter in a pan over medium heat.', 'Cook small pancakes for 2 minutes per side.'] },
    { id: 'lib-4', art: 'salad', title: 'Chickpea salad', desc: 'Crunchy, lemony and ready in ten minutes.', time: 10, servings: 3, tags: ['salad', 'vegan', 'quick', 'lunch'], ingredients: ['1 can chickpeas, drained', '1 cucumber, diced', '2 tomatoes, diced', '1/2 red onion, sliced', '2 tbsp lemon juice', '2 tbsp olive oil', '1/2 tsp salt'], steps: ['Combine the chickpeas, cucumber, tomatoes and onion in a bowl.', 'Whisk the lemon juice, olive oil and salt, then pour over and toss.'] },
    { id: 'lib-5', art: 'rice', title: 'Vegetable fried rice', desc: 'The best use for leftover rice.', time: 20, servings: 3, tags: ['dinner', 'quick', 'vegetarian'], ingredients: ['3 cups cooked rice, cold', '2 eggs', '1 carrot, diced', '1/2 cup peas', '2 spring onions, sliced', '2 tbsp soy sauce', '2 tbsp oil'], steps: ['Heat the oil in a wok and scramble the eggs, then set aside.', 'Stir-fry the carrot and peas for 3 minutes.', 'Add the rice and soy sauce and fry on high heat for 4 minutes.', 'Fold in the eggs and spring onions.'] },
    { id: 'lib-6', art: 'soup', title: 'Classic tomato soup', desc: 'Silky soup that pairs well with toast.', time: 40, servings: 4, tags: ['soup', 'vegetarian', 'dinner'], ingredients: ['1 kg ripe tomatoes, halved', '1 onion, quartered', '4 cloves garlic', '2 tbsp olive oil', '2 cups vegetable stock', '1 tsp sugar', '1 tsp salt'], steps: ['Roast the tomatoes, onion and garlic with the oil at 200 C for 30 minutes.', 'Blend with the stock, sugar and salt until smooth.', 'Warm through and adjust the seasoning.'] },
    { id: 'lib-7', art: 'drink', title: 'Mango lassi', desc: 'Thick, cold and sweet. Ready in five minutes.', time: 5, servings: 2, tags: ['drink', 'indian', 'vegetarian', 'quick'], ingredients: ['2 ripe mangoes, peeled and chopped', '1 cup plain yogurt', '1/2 cup cold milk', '2 tbsp sugar', '4 ice cubes', '1/4 tsp cardamom'], steps: ['Blend everything until completely smooth.', 'Taste and add more sugar if needed.', 'Pour into tall glasses and serve right away.'] },
    { id: 'lib-8', art: 'dessert', title: 'Chocolate mug cake', desc: 'A single warm cake from the microwave in two minutes.', time: 5, servings: 1, tags: ['dessert', 'vegetarian', 'quick'], ingredients: ['4 tbsp flour', '3 tbsp sugar', '2 tbsp cocoa powder', '1/4 tsp baking powder', '3 tbsp milk', '2 tbsp oil', '1 tbsp chocolate chips'], steps: ['Mix the dry ingredients in a large mug.', 'Stir in the milk and oil until smooth, then fold in the chocolate chips.', 'Microwave for 90 seconds. Let it rest for a minute before eating.'] },
    { id: 'lib-9', art: 'toast', title: 'Smashed avocado toast', desc: 'Creamy avocado, lemon and chilli on crisp toast.', time: 10, servings: 2, tags: ['breakfast', 'vegan', 'quick'], ingredients: ['1 ripe avocado', '2 slices bread', '1 tbsp lemon juice', '1/4 tsp chilli flakes', '1/4 tsp salt', '4 cherry tomatoes, halved'], steps: ['Toast the bread until golden.', 'Mash the avocado with the lemon juice and salt.', 'Spread on the toast and top with tomatoes and chilli flakes.'] },
    { id: 'lib-10', art: 'wrap', title: 'Paneer tikka wrap', desc: 'Spiced paneer with crunchy onion and mint yogurt.', time: 25, servings: 2, tags: ['indian', 'vegetarian', 'dinner'], ingredients: ['200 g paneer, cubed', '2 tbsp yogurt', '1 tsp garam masala', '1 tsp chilli powder', '2 rotis or tortillas', '1 onion, sliced', '2 tbsp mint chutney', '1 tbsp oil'], steps: ['Marinate the paneer in yogurt, garam masala and chilli powder for 10 minutes.', 'Pan-fry the paneer in oil until browned on all sides.', 'Spread chutney on the roti, add paneer and onion, then roll up tightly.'] },
    { id: 'lib-11', art: 'dal', title: 'Chana masala', desc: 'Tangy, spiced chickpeas. Great with rice or bhature.', time: 40, servings: 4, tags: ['indian', 'vegan', 'dinner'], ingredients: ['2 cups cooked chickpeas', '2 onions, finely chopped', '3 tomatoes, pureed', '1 tbsp ginger-garlic paste', '1 tsp cumin seeds', '2 tsp chana masala powder', '1 tsp turmeric', '1 tsp chilli powder', '3 tbsp oil', '1 tsp salt', '1 handful fresh coriander'], steps: ['Heat the oil and crackle the cumin seeds.', 'Cook the onions until deep golden, then add the ginger-garlic paste for a minute.', 'Add the tomato puree and all the spices and cook until the oil separates.', 'Add the chickpeas and 1 cup water, then simmer for 15 minutes, mashing a few chickpeas to thicken.', 'Finish with fresh coriander.'] },
    { id: 'lib-12', art: 'dal', title: 'Aloo gobi', desc: 'Dry potato and cauliflower curry with turmeric and cumin.', time: 35, servings: 4, tags: ['indian', 'vegan', 'lunch'], ingredients: ['2 potatoes, cubed', '1 small cauliflower, cut into florets', '1 onion, sliced', '1 tomato, chopped', '1 tsp cumin seeds', '1 tsp turmeric', '1 tsp coriander powder', '1/2 tsp chilli powder', '3 tbsp oil', '1 tsp salt'], steps: ['Heat the oil, crackle the cumin seeds and soften the onion.', 'Add the tomato and spices and cook for 3 minutes.', 'Add the potatoes and cauliflower with the salt and 2 tbsp water.', 'Cover and cook on low heat for 15 to 20 minutes, stirring occasionally, until tender.'] },
    { id: 'lib-13', art: 'dal', title: 'Palak paneer', desc: 'Paneer cubes in a smooth, spiced spinach gravy.', time: 35, servings: 4, tags: ['indian', 'vegetarian', 'dinner'], ingredients: ['500 g spinach', '250 g paneer, cubed', '1 onion, chopped', '2 tomatoes, chopped', '4 cloves garlic', '1 tsp cumin seeds', '1 tsp garam masala', '2 tbsp cream', '2 tbsp oil', '1 tsp salt'], steps: ['Blanch the spinach in boiling water for 2 minutes, then blend to a smooth puree.', 'Heat the oil, add the cumin seeds, garlic and onion and cook until golden.', 'Add the tomatoes and cook until soft, then stir in the spinach puree, garam masala and salt.', 'Simmer for 5 minutes, add the paneer and cream, and heat through gently.'] },
    { id: 'lib-14', art: 'rice', title: 'Vegetable biryani', desc: 'Fragrant layered rice with spiced vegetables.', time: 60, servings: 4, tags: ['indian', 'vegetarian', 'dinner'], ingredients: ['2 cups basmati rice', '2 cups mixed vegetables (carrot, beans, peas)', '2 onions, thinly sliced', '1/2 cup yogurt', '2 tbsp biryani masala', '1 tbsp ginger-garlic paste', '1 handful mint leaves', '3 tbsp ghee', '2 tsp salt'], steps: ['Soak the rice for 20 minutes, then boil it with salt until 70 percent cooked and drain.', 'Fry the onions in ghee until crisp and brown, and set half aside.', 'Cook the remaining onions with the ginger-garlic paste, vegetables, yogurt and biryani masala for 10 minutes.', 'Layer the rice over the vegetables, top with mint and the fried onions, and cover tightly.', 'Cook on the lowest heat for 20 minutes, then rest for 5 minutes before serving.'] },
    { id: 'lib-15', art: 'pancakes', title: 'Masala dosa', desc: 'Crisp rice and lentil crepe filled with spiced potato.', time: 45, servings: 4, tags: ['indian', 'vegan', 'breakfast'], ingredients: ['2 cups dosa batter', '3 potatoes, boiled and mashed', '1 onion, sliced', '1 tsp mustard seeds', '1 tsp turmeric', '2 green chillies, chopped', '8 curry leaves', '3 tbsp oil', '1 tsp salt'], steps: ['Heat 1 tbsp oil, crackle the mustard seeds, then add the curry leaves, chillies and onion.', 'Stir in the turmeric, mashed potato and salt, and cook for 5 minutes to make the filling.', 'Spread a ladle of batter thinly on a hot greased pan and cook until golden and crisp.', 'Add a spoonful of filling, fold the dosa over and serve hot.'] },
    { id: 'lib-16', art: 'soup', title: 'Idli with sambar', desc: 'Soft steamed rice cakes with a tangy lentil stew.', time: 50, servings: 4, tags: ['indian', 'vegan', 'breakfast'], ingredients: ['12 idlis, steamed', '1 cup toor dal', '1 cup mixed vegetables (drumstick, carrot, pumpkin)', '2 tbsp tamarind pulp', '2 tbsp sambar powder', '1 tsp mustard seeds', '8 curry leaves', '2 tbsp oil', '1 tsp salt'], steps: ['Pressure cook the dal until soft, then mash it.', 'Simmer the vegetables with the tamarind, sambar powder and salt for 10 minutes.', 'Add the mashed dal and 1 cup water and simmer for 10 minutes.', 'Heat the oil, crackle the mustard seeds with the curry leaves, and pour over the sambar.', 'Serve with the hot idlis.'] },
    { id: 'lib-17', art: 'rice', title: 'Poha', desc: 'Light flattened rice breakfast with peanuts and lemon.', time: 15, servings: 2, tags: ['indian', 'vegan', 'breakfast', 'quick'], ingredients: ['2 cups thick poha (flattened rice)', '1 onion, chopped', '1/4 cup peanuts', '1 tsp mustard seeds', '1/2 tsp turmeric', '2 green chillies, chopped', '8 curry leaves', '2 tbsp oil', '1 tbsp lemon juice', '1/2 tsp salt'], steps: ['Rinse the poha in a colander until soft, then drain and sprinkle with the salt.', 'Heat the oil and fry the peanuts until golden, then add the mustard seeds, curry leaves and chillies.', 'Add the onion and turmeric and cook until soft.', 'Fold in the poha and heat through for 2 minutes. Finish with lemon juice.'] },
    { id: 'lib-18', art: 'bread', title: 'Aloo paratha', desc: 'Whole wheat flatbread stuffed with spiced potato.', time: 40, servings: 4, tags: ['indian', 'vegetarian', 'breakfast'], ingredients: ['2 cups whole wheat flour', '3 potatoes, boiled and mashed', '1 tsp cumin seeds', '1 tsp chilli powder', '1 tsp coriander powder', '1 handful fresh coriander, chopped', '4 tbsp ghee', '1 tsp salt'], steps: ['Knead the flour with water and half the salt into a soft dough and rest for 15 minutes.', 'Mix the potato with the spices, coriander and remaining salt.', 'Roll a dough ball flat, fill it with potato, seal and roll it out gently.', 'Cook on a hot pan with ghee for 2 minutes per side until golden spots appear.'] },
    { id: 'lib-19', art: 'dal', title: 'Butter chicken', desc: 'Tender chicken in a creamy, mildly spiced tomato gravy.', time: 55, servings: 4, tags: ['indian', 'non-veg', 'dinner'], ingredients: ['500 g boneless chicken, cubed', '1/2 cup yogurt', '1 tbsp ginger-garlic paste', '1 tsp chilli powder', '4 tomatoes, pureed', '3 tbsp butter', '1/2 cup cream', '1 tsp garam masala', '1 tsp kasuri methi', '1 tsp salt'], steps: ['Marinate the chicken with the yogurt, ginger-garlic paste, chilli powder and half the salt for 30 minutes.', 'Cook the chicken in 1 tbsp butter until browned and set aside.', 'Simmer the tomato puree in the remaining butter for 10 minutes until thick.', 'Add the chicken, garam masala and 1/2 cup water and simmer for 10 minutes.', 'Stir in the cream and kasuri methi and cook for 2 more minutes.'] },
    { id: 'lib-20', art: 'dal', title: 'Rajma masala', desc: 'Kidney beans in a thick, savoury tomato gravy.', time: 50, servings: 4, tags: ['indian', 'vegan', 'dinner'], ingredients: ['2 cups cooked kidney beans', '2 onions, chopped', '3 tomatoes, pureed', '1 tbsp ginger-garlic paste', '1 tsp cumin seeds', '2 tsp rajma masala', '1 tsp chilli powder', '3 tbsp oil', '1 tsp salt'], steps: ['Heat the oil, crackle the cumin seeds and cook the onions until golden.', 'Add the ginger-garlic paste, then the tomato puree and spices, and cook until the oil separates.', 'Add the beans with 1 1/2 cups water and simmer for 25 minutes, mashing a few beans to thicken.', 'Serve with steamed rice.'] },
    { id: 'lib-21', art: 'dessert', title: 'Gulab jamun', desc: 'Soft milk dumplings soaked in rose and cardamom syrup.', time: 45, servings: 6, tags: ['indian', 'dessert', 'vegetarian'], ingredients: ['1 cup milk powder', '1/4 cup flour', '1/4 tsp baking soda', '3 tbsp ghee', '4 tbsp milk', '1 1/2 cups sugar', '2 cups water', '4 cardamom pods, crushed', '1 tsp rose water', 'oil for frying'], steps: ['Mix the milk powder, flour, baking soda and ghee, then add the milk to make a soft dough.', 'Shape into 12 smooth balls with no cracks.', 'Boil the sugar, water and cardamom for 5 minutes, then add the rose water and keep warm.', 'Fry the balls in oil on low heat until deep golden brown.', 'Soak the hot balls in the warm syrup for at least 30 minutes.'] },
    { id: 'lib-22', art: 'drink', title: 'Masala chai', desc: 'Strong, spiced milk tea.', time: 10, servings: 2, tags: ['indian', 'drink', 'vegetarian', 'quick'], ingredients: ['1 cup water', '1 cup milk', '2 tsp tea leaves', '2 tsp sugar', '4 cardamom pods, crushed', '1 inch ginger, crushed', '2 cloves', '1/2 inch cinnamon stick'], steps: ['Boil the water with the ginger, cardamom, cloves and cinnamon for 2 minutes.', 'Add the tea leaves and simmer for 1 minute.', 'Add the milk and sugar and bring to a boil, then lower the heat for 2 minutes.', 'Strain into cups and serve hot.'] },
    { id: 'lib-23', art: 'bread', title: 'Egg bhurji with pav', desc: 'Spicy Indian scrambled eggs with soft buttered buns.', time: 15, servings: 2, tags: ['indian', 'egg', 'breakfast', 'quick'], ingredients: ['4 eggs', '1 onion, finely chopped', '1 tomato, chopped', '1 green chilli, chopped', '1/2 tsp turmeric', '1/2 tsp chilli powder', '1 tbsp butter', '1 handful fresh coriander', '4 pav buns', '1/2 tsp salt'], steps: ['Melt the butter and soften the onion and green chilli.', 'Add the tomato, turmeric, chilli powder and salt and cook for 2 minutes.', 'Pour in the beaten eggs and stir gently until just set.', 'Top with coriander and serve with toasted pav.'] },
    { id: 'lib-24', art: 'dessert', title: 'Rice kheer', desc: 'Creamy cardamom rice pudding, served warm or chilled.', time: 45, servings: 4, tags: ['indian', 'dessert', 'vegetarian'], ingredients: ['1/4 cup basmati rice', '4 cups full-fat milk', '1/3 cup sugar', '4 cardamom pods, crushed', '2 tbsp chopped almonds', '1 tbsp raisins', '1 pinch saffron'], steps: ['Rinse the rice and soak it for 20 minutes.', 'Bring the milk to a boil, add the rice and cook on low heat for 30 minutes, stirring often.', 'Stir in the sugar, cardamom, saffron, almonds and raisins and cook for 5 minutes.', 'Serve warm, or chill for 2 hours.'] },
    { id: 'lib-25', art: 'rice', title: 'Vegetable upma', desc: 'Savoury semolina porridge with vegetables and curry leaves.', time: 20, servings: 3, tags: ['indian', 'vegan', 'breakfast', 'quick'], ingredients: ['1 cup semolina (rava)', '1 onion, chopped', '1/2 cup mixed vegetables (carrot, peas, beans)', '1 tsp mustard seeds', '1 tsp urad dal', '8 curry leaves', '2 green chillies, chopped', '2 cups hot water', '2 tbsp oil', '1 tsp salt'], steps: ['Dry roast the semolina until lightly golden and set aside.', 'Heat the oil, crackle the mustard seeds, then add the urad dal, curry leaves and chillies.', 'Cook the onion and vegetables for 3 minutes.', 'Pour in the hot water and salt, bring to a boil, then slowly stir in the semolina.', 'Cover and cook on low heat for 3 minutes until fluffy.'] },
  ];

  /* ---------- accounts (this browser only) ---------- */
  const enc = new TextEncoder();
  const toHex = (u8) => [...u8].map((b) => b.toString(16).padStart(2, '0')).join('');
  const fromHex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  async function hashPw(pw, saltHex) {
    const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: fromHex(saltHex), iterations: 150000, hash: 'SHA-256' }, key, 256);
    return toHex(new Uint8Array(bits));
  }
  const getUsers = () => { const u = lsGet('rb2.users'); return Array.isArray(u) ? u : []; };
  let me = null, data = null, authMode = 'login';

  function loadData(id) {
    const d = lsGet('rb2.data.' + id) || {};
    data = { mine: Array.isArray(d.mine) ? d.mine : [], favs: Array.isArray(d.favs) ? d.favs : [], shop: Array.isArray(d.shop) ? d.shop : [] };
  }
  const saveData = () => lsSet('rb2.data.' + me, data);

  function showAuth() {
    me = null; data = null;
    $('#app').hidden = true; $('#auth').hidden = false;
    $('#auth-art').innerHTML = ['pasta', 'drink', 'dessert', 'salad'].map((k) => '<div class="pic">' + art(k) + '</div>').join('');
    $('#a-pw').value = ''; $('#a-err').textContent = '';
  }
  function enter(id) {
    me = id; loadData(id); lsSet('rb2.session', id);
    state.tab = 'explore'; state.tag = null;
    document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === 'explore'));
    $('#auth').hidden = true; $('#app').hidden = false;
    $('#who').textContent = id === 'guest' ? 'Guest' : 'Hi, ' + id;
    $('#logout-btn').textContent = id === 'guest' ? 'Sign in' : 'Log out';
    render();
  }
  document.querySelectorAll('[data-auth]').forEach((b) => b.addEventListener('click', () => {
    authMode = b.dataset.auth;
    document.querySelectorAll('[data-auth]').forEach((x) => x.classList.toggle('on', x === b));
    $('#a-go').textContent = authMode === 'login' ? 'Log in' : 'Create account';
    $('#a-pw').autocomplete = authMode === 'login' ? 'current-password' : 'new-password';
    $('#a-err').textContent = '';
  }));
  $('#auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('#a-id').value.trim().toLowerCase(), pw = $('#a-pw').value, err = $('#a-err');
    err.textContent = '';
    if (!window.crypto || !crypto.subtle) { err.textContent = 'This browser cannot create secure accounts. Use Continue as guest.'; return; }
    if (!/^[a-z0-9_]{3,20}$/.test(id)) { err.textContent = 'User ID must be 3 to 20 letters, numbers or underscores.'; return; }
    if (id === 'guest') { err.textContent = 'That User ID is reserved. Choose another.'; return; }
    if (pw.length < 6) { err.textContent = 'Password must be at least 6 characters.'; return; }
    const users = getUsers();
    $('#a-go').disabled = true;
    try {
      if (authMode === 'signup') {
        if (users.some((u) => u.id === id)) { err.textContent = 'That User ID is taken. Choose another or log in.'; return; }
        const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
        users.push({ id, salt, hash: await hashPw(pw, salt) });
        if (!lsSet('rb2.users', users)) return;
        enter(id); toast('Account created. Welcome, ' + id + '!');
      } else {
        const u = users.find((x) => x.id === id);
        if (!u || (await hashPw(pw, u.salt)) !== u.hash) { err.textContent = 'Wrong User ID or password.'; return; }
        enter(id);
      }
    } finally { $('#a-go').disabled = false; }
  });
  $('#guest-btn').addEventListener('click', () => enter('guest'));
  $('#logout-btn').addEventListener('click', () => { try { localStorage.removeItem('rb2.session'); } catch {} $('#view').close(); showAuth(); });

  /* ---------- recipes ---------- */
  const state = { tab: 'explore', mode: 'text', tag: null, viewId: null, factor: 1, editId: null, photo: null, confirmDel: false };
  const allRecipes = () => [...data.mine, ...LIB];
  const findR = (id) => allRecipes().find((r) => r.id === id);
  const isMine = (r) => data.mine.some((m) => m.id === r.id);
  const isFav = (id) => data.favs.includes(id);
  const lines = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const tagList = (s) => [...new Set(String(s || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean))].slice(0, 12);
  const tagCls = (t) => 't' + ([...t].reduce((a, c) => a + c.charCodeAt(0), 0) % 5);
  const tagsHtml = (r) => '<div class="tags">' + r.tags.map((t) => '<span class="tag ' + tagCls(t) + '">' + esc(t) + '</span>').join('') + '</div>';

  const QTY = /^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(.*)$/;
  const parseQty = (s) => s.trim().split(/\s+/).reduce((a, x) => { if (x.includes('/')) { const [n, d] = x.split('/'); return a + n / d; } return a + Number(x); }, 0);
  const FR = [[0, ''], [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [3 / 8, '⅜'], [1 / 2, '½'], [5 / 8, '⅝'], [2 / 3, '⅔'], [3 / 4, '¾'], [7 / 8, '⅞'], [1, '']];
  function fmt(n) {
    const w = Math.floor(n + 1e-9), f = n - w; let best = FR[0];
    for (const c of FR) if (Math.abs(c[0] - f) < Math.abs(best[0] - f)) best = c;
    if (best[0] === 1) return String(w + 1);
    if (w === 0 && !best[1]) return String(Math.round(n * 100) / 100);
    return (w ? w : '') + (w && best[1] ? ' ' : '') + best[1];
  }
  function scale(line, f) {
    if (f === 1) return line;
    const m = line.trim().match(QTY);
    if (!m || m[2].trim().startsWith('-')) return line;
    return fmt(parseQty(m[1]) * f) + m[2];
  }

  function visible() {
    const q = $('#q').value.trim().toLowerCase();
    let base = state.tab === 'mine' ? data.mine : state.tab === 'favs' ? allRecipes().filter((r) => isFav(r.id)) : allRecipes();
    let list = base.map((r) => ({ r, missing: [], have: 0 }));
    const pantry = state.mode === 'pantry' ? q.split(',').map((s) => s.trim()).filter(Boolean) : [];
    if (pantry.length) {
      list = list.map((x) => {
        const hit = x.r.ingredients.filter((l) => pantry.some((p) => l.toLowerCase().includes(p)));
        return { ...x, have: pantry.filter((p) => x.r.ingredients.some((l) => l.toLowerCase().includes(p))).length, missing: x.r.ingredients.filter((l) => !hit.includes(l)) };
      }).filter((x) => x.have > 0);
    } else if (q && state.mode === 'text') {
      list = list.filter((x) => (x.r.title + ' ' + (x.r.desc || '') + ' ' + x.r.tags.join(' ') + ' ' + x.r.ingredients.join(' ')).toLowerCase().includes(q));
    }
    if (state.tag) list = list.filter((x) => x.r.tags.includes(state.tag));
    const sort = $('#sort').value;
    list.sort((a, b) => {
      if (pantry.length) return a.missing.length - b.missing.length || b.have - a.have;
      if (sort === 'quick') return (a.r.time || 9999) - (b.r.time || 9999);
      if (sort === 'az') return a.r.title.localeCompare(b.r.title);
      return (b.r.created || 0) - (a.r.created || 0);
    });
    return { list, pantry: pantry.length > 0, base };
  }

  function render() {
    if (!data) return;
    const { list, pantry, base } = visible();
    const tags = [...new Set(base.flatMap((r) => r.tags))].sort();
    if (state.tag && !tags.includes(state.tag)) state.tag = null;
    $('#tags').innerHTML = tags.map((t) => '<button type="button" data-tag="' + esc(t) + '" class="' + (state.tag === t ? 'on' : '') + '">' + esc(t) + '</button>').join('');
    $('#fav-count').textContent = data.favs.filter((id) => findR(id)).length;
    $('#shop-count').textContent = data.shop.filter((i) => !i.done).length;
    $('#count').textContent = base.length ? list.length + ' of ' + base.length + ' recipe' + (base.length === 1 ? '' : 's') : '';
    $('#mode-hint').textContent = state.mode === 'pantry' ? 'Type what you have, separated by commas (for example: tomato, rice, eggs). Recipes needing the fewest extra ingredients come first.' : '';
    $('#q').placeholder = state.mode === 'pantry' ? 'tomato, rice, eggs' : 'Search by name, tag or ingredient';
    const grid = $('#grid');
    if (!list.length) {
      grid.innerHTML = state.tab === 'mine' && !data.mine.length ? '<li class="empty">You have not added any recipes yet.<br><button class="btn primary" type="button" data-act="new">Add your first recipe</button></li>'
        : state.tab === 'favs' && !base.length ? '<li class="empty">No favourites yet. Tap the heart on any recipe to save it here.<br><button class="btn mint" type="button" data-act="explore">Explore recipes</button></li>'
        : '<li class="empty">No recipes match. Clear the search or filters to see everything.</li>';
      return;
    }
    grid.innerHTML = list.map(({ r, missing }) => '<li class="card" data-id="' + esc(r.id) + '" tabindex="0" aria-label="Open ' + esc(r.title) + '">' + pic(r) +
      '<button class="heart ' + (isFav(r.id) ? 'on' : '') + '" type="button" data-fav="' + esc(r.id) + '" aria-pressed="' + isFav(r.id) + '" aria-label="' + (isFav(r.id) ? 'Remove from favourites' : 'Save to favourites') + '">' + (isFav(r.id) ? '♥' : '♡') + '</button>' +
      (isMine(r) ? '<span class="own">Mine</span>' : '') +
      '<div class="body"><h3>' + esc(r.title) + '</h3><div class="meta">' + (r.time ? r.time + ' min' : 'No time set') + ', serves ' + (r.servings || '?') + '</div>' +
      (r.desc ? '<p>' + esc(r.desc) + '</p>' : '') + tagsHtml(r) +
      (pantry ? '<div class="missing">' + (missing.length ? 'Still need ' + missing.length + ': ' + esc(missing.slice(0, 3).join(', ')) + (missing.length > 3 ? '…' : '') : 'You have everything.') + '</div>' : '') + '</div></li>').join('');
  }

  function toggleFav(id) {
    const i = data.favs.indexOf(id);
    if (i >= 0) { data.favs.splice(i, 1); toast('Removed from favourites.'); } else { data.favs.push(id); toast('Saved to favourites.'); }
    saveData(); render();
    if ($('#view').open && state.viewId === id) openView(id, true);
  }

  /* ---------- view ---------- */
  function openView(id, keep) {
    const r = findR(id); if (!r) return;
    if (state.viewId !== id && !keep) state.factor = 1;
    state.viewId = id; state.confirmDel = false;
    const sv = Math.round((r.servings || 1) * state.factor * 100) / 100;
    $('#view-body').innerHTML = pic(r) + '<div class="pad">' +
      '<div class="v-head"><div><h2 id="v-title">' + esc(r.title) + '</h2><div class="meta">' + (r.time ? r.time + ' min' : '') + '</div></div><button class="btn" type="button" data-close="view">Close</button></div>' +
      (r.desc ? '<p>' + esc(r.desc) + '</p>' : '') + tagsHtml(r) +
      '<div class="row"><button class="btn ' + (isFav(r.id) ? 'primary' : '') + '" type="button" data-act="fav" aria-pressed="' + isFav(r.id) + '">' + (isFav(r.id) ? '♥ Saved to favourites' : '♡ Save to favourites') + '</button>' +
      '<div class="scaler"><span>Servings</span><button type="button" data-scale="-1" aria-label="Fewer servings">−</button><strong aria-live="polite">' + sv + '</strong><button type="button" data-scale="1" aria-label="More servings">+</button></div></div>' +
      '<div class="cols"><div><h3>Ingredients</h3><ul>' + r.ingredients.map((l, i) => '<li><label><input type="checkbox" data-ing="' + i + '"><span class="t">' + esc(scale(l, state.factor)) + '</span></label></li>').join('') + '</ul></div>' +
      '<div><h3>Method</h3>' + (r.steps.length ? '<ol>' + r.steps.map((s) => '<li data-step><span class="t">' + esc(s) + '</span></li>').join('') + '</ol>' : '<p class="hint">No steps added.</p>') + '</div></div>' +
      '<div class="dlg-actions">' + (isMine(r) ? '<button class="btn danger" type="button" data-act="delete">Delete</button><button class="btn" type="button" data-act="edit">Edit</button>' : '<button class="btn" type="button" data-act="copy">Copy to my recipes</button>') +
      '<button class="btn mint" type="button" data-act="to-shop">Add ingredients to shopping list</button></div></div>';
    if (!$('#view').open) $('#view').showModal();
  }
  $('#view').addEventListener('click', (e) => {
    const r = findR(state.viewId); if (!r) return;
    const sc = e.target.closest('[data-scale]');
    if (sc) { const next = Math.round(((r.servings || 1) * state.factor + Number(sc.dataset.scale)) * 100) / 100; if (next >= 1) { state.factor = next / (r.servings || 1); openView(r.id, true); } return; }
    const step = e.target.closest('[data-step]'); if (step) { step.classList.toggle('done'); return; }
    const ing = e.target.closest('[data-ing]'); if (ing) { ing.closest('li').classList.toggle('done', ing.checked); return; }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'fav') toggleFav(r.id);
    if (act === 'edit') { $('#view').close(); openEdit(r.id); }
    if (act === 'copy') { const c = { ...r, id: uid(), title: r.title + ' (my copy)', created: Date.now() }; data.mine.unshift(c); saveData(); render(); openView(c.id); toast('Copied. You can now edit it.'); }
    if (act === 'delete') {
      if (!state.confirmDel) { state.confirmDel = true; e.target.closest('[data-act]').textContent = 'Click again to delete'; return; }
      state.confirmDel = false; data.mine = data.mine.filter((x) => x.id !== r.id); data.favs = data.favs.filter((x) => x !== r.id);
      saveData(); $('#view').close(); render(); toast('Recipe deleted.');
    }
    if (act === 'to-shop') {
      let n = 0;
      for (const l of r.ingredients) { const text = scale(l, state.factor); if (!data.shop.some((i) => i.text.toLowerCase() === text.toLowerCase())) { data.shop.push({ id: uid(), text, done: false }); n++; } }
      saveData(); render(); toast(n ? 'Added ' + n + ' item' + (n > 1 ? 's' : '') + ' to your shopping list.' : 'Everything is already on your list.');
    }
  });

  /* ---------- add / edit ---------- */
  $('#f-art').innerHTML = '<option value="">Match the recipe name</option>' + Object.keys(ART_NAMES).map((k) => '<option value="' + k + '">' + ART_NAMES[k] + '</option>').join('');
  function setPhoto(p) { state.photo = p; const img = $('#photo-prev'); img.classList.toggle('on', !!p); if (p) img.src = p; else img.removeAttribute('src'); $('#photo-remove').hidden = !p; }
  function readPhoto(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 640 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.72)); }; im.onerror = rej; im.src = fr.result; };
      fr.onerror = rej; fr.readAsDataURL(file);
    });
  }
  $('#f-photo').addEventListener('change', async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { setPhoto(await readPhoto(f)); } catch { $('#form-errors').textContent = 'Could not read that image. Try a JPEG or PNG.'; } });
  $('#photo-remove').addEventListener('click', () => setPhoto(null));
  function openEdit(id) {
    state.editId = id || null;
    const f = $('#form'); f.reset(); $('#form-errors').textContent = ''; setPhoto(null);
    $('#edit-title').textContent = id ? 'Edit recipe' : 'New recipe';
    const r = id && data.mine.find((x) => x.id === id);
    if (r) { f.title.value = r.title; f.desc.value = r.desc || ''; f.time.value = r.time || 0; f.servings.value = r.servings || 1; f.tags.value = r.tags.join(', '); f.ingredients.value = r.ingredients.join('\n'); f.steps.value = r.steps.join('\n'); f.art.value = r.art || ''; if (r.photo && SAFE_PHOTO.test(r.photo)) setPhoto(r.photo); }
    $('#edit').showModal(); f.title.focus();
  }
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target;
    const d = { title: f.title.value.trim(), desc: f.desc.value.trim(), time: Math.max(0, parseInt(f.time.value, 10) || 0), servings: Math.max(1, parseInt(f.servings.value, 10) || 1), tags: tagList(f.tags.value), ingredients: lines(f.ingredients.value), steps: lines(f.steps.value), art: f.art.value || '', photo: state.photo || '' };
    if (!d.title) return ($('#form-errors').textContent = 'Add a title.');
    if (!d.ingredients.length) return ($('#form-errors').textContent = 'Add at least one ingredient.');
    if (state.editId) data.mine = data.mine.map((r) => (r.id === state.editId ? { ...r, ...d } : r)); else data.mine.unshift({ ...d, id: uid(), created: Date.now() });
    if (!saveData()) return;
    $('#edit').close(); state.tab = 'mine'; document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === 'mine')); render(); toast('Recipe saved.');
  });

  /* ---------- shopping ---------- */
  function renderShop() {
    $('#shop-list').innerHTML = data.shop.length ? data.shop.map((i) => '<li class="' + (i.done ? 'done' : '') + '"><input type="checkbox" data-sid="' + esc(i.id) + '" ' + (i.done ? 'checked' : '') + ' aria-label="Got ' + esc(i.text) + '"><span>' + esc(i.text) + '</span><button type="button" data-sdel="' + esc(i.id) + '" aria-label="Remove ' + esc(i.text) + '">×</button></li>').join('')
      : '<li><span>Your list is empty. Add items above, or open a recipe and choose "Add ingredients to shopping list".</span></li>';
    $('#shop-count').textContent = data.shop.filter((i) => !i.done).length;
  }
  $('#shop-btn').addEventListener('click', () => { renderShop(); $('#shop').showModal(); });
  $('#shop-form').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#shop-input').value.trim(); if (!v) return; data.shop.push({ id: uid(), text: v, done: false }); $('#shop-input').value = ''; saveData(); renderShop(); });
  $('#shop-list').addEventListener('click', (e) => {
    const c = e.target.closest('[data-sid]'), d = e.target.closest('[data-sdel]');
    if (c) { const i = data.shop.find((x) => x.id === c.dataset.sid); if (i) i.done = c.checked; }
    if (d) data.shop = data.shop.filter((x) => x.id !== d.dataset.sdel);
    if (c || d) { saveData(); renderShop(); }
  });
  $('#shop-clear-done').addEventListener('click', () => { data.shop = data.shop.filter((i) => !i.done); saveData(); renderShop(); });
  $('#shop-copy').addEventListener('click', async () => { const t = data.shop.filter((i) => !i.done).map((i) => '- ' + i.text).join('\n'); if (!t) return toast('Nothing to copy.'); try { await navigator.clipboard.writeText(t); toast('List copied.'); } catch { toast('Copy is not available in this browser.'); } });

  /* ---------- backup ---------- */
  $('#io-btn').addEventListener('click', () => $('#io').showModal());
  $('#export-btn').addEventListener('click', async () => {
    const t = $('#io-text'); t.value = JSON.stringify({ app: 'recipe-box', version: 2, mine: data.mine, favs: data.favs }, null, 2); t.select();
    try { await navigator.clipboard.writeText(t.value); toast('Backup copied. Paste it into a note to keep it.'); } catch { toast('Select the text and copy it to keep your backup.'); }
  });
  $('#import-btn').addEventListener('click', () => {
    try {
      const j = JSON.parse($('#io-text').value); const arr = Array.isArray(j) ? j : (j.mine || j.recipes);
      if (!Array.isArray(arr)) throw new Error();
      const clean = arr.filter((r) => r && typeof r.title === 'string' && Array.isArray(r.ingredients)).map((r) => ({
        id: uid(), title: String(r.title).slice(0, 100), desc: String(r.desc || '').slice(0, 200), time: Math.max(0, +r.time || 0), servings: Math.max(1, +r.servings || 1),
        tags: tagList((Array.isArray(r.tags) ? r.tags : []).join(',')), ingredients: r.ingredients.map(String).slice(0, 100), steps: (Array.isArray(r.steps) ? r.steps : []).map(String).slice(0, 100),
        art: ART_NAMES[r.art] ? r.art : '', photo: SAFE_PHOTO.test(r.photo || '') ? r.photo : '', created: Date.now() }));
      if (!clean.length) throw new Error();
      data.mine = [...clean, ...data.mine]; saveData(); render(); $('#io').close(); $('#io-text').value = ''; toast('Imported ' + clean.length + ' recipe' + (clean.length > 1 ? 's' : '') + '.');
    } catch { toast('That is not a valid Recipe Box backup.'); }
  });

  /* ---------- wiring ---------- */
  $('#new-btn').addEventListener('click', () => openEdit());
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-close]'); if (c) $('#' + c.dataset.close).close();
    const a = e.target.closest('#grid [data-act]')?.dataset.act;
    if (a === 'new') openEdit();
    if (a === 'explore') setTab('explore');
  });
  function setTab(t) { state.tab = t; state.tag = null; document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t)); render(); }
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
  $('#grid').addEventListener('click', (e) => {
    const h = e.target.closest('[data-fav]'); if (h) { toggleFav(h.dataset.fav); return; }
    const card = e.target.closest('.card'); if (card) openView(card.dataset.id);
  });
  $('#grid').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.classList.contains('card')) openView(e.target.dataset.id); });
  $('#tags').addEventListener('click', (e) => { const b = e.target.closest('[data-tag]'); if (!b) return; state.tag = state.tag === b.dataset.tag ? null : b.dataset.tag; render(); });
  document.querySelectorAll('.modes button').forEach((b) => b.addEventListener('click', () => { state.mode = b.dataset.mode; document.querySelectorAll('.modes button').forEach((x) => x.classList.toggle('on', x === b)); $('#q').value = ''; render(); }));
  $('#q').addEventListener('input', render); $('#sort').addEventListener('change', render);

  /* ---------- start ---------- */
  const sess = lsGet('rb2.session');
  if (typeof sess === 'string' && (sess === 'guest' || getUsers().some((u) => u.id === sess))) enter(sess); else showAuth();
})();
