import { useState, useEffect, useRef } from "react";

const getContrastText = (hex) => {
  try {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? "#1C1C1E" : "#F5F5F5";
  } catch { return "#F5F5F5"; }
};

const DEFAULT_MEAL_CATEGORIES = [
  { id: "1", name: "Завтрак", emoji: "🌅", color: "#E8F4E8", textColor: "#2D7A2D" },
  { id: "2", name: "Обед", emoji: "🍱", color: "#E8F0FF", textColor: "#2D4DAA" },
  { id: "3", name: "Ужин", emoji: "🌙", color: "#F0E8FF", textColor: "#6A2DAA" },
  { id: "4", name: "Перекус", emoji: "🍎", color: "#FFE8E8", textColor: "#AA2D2D" },
];

const DEFAULT_FOOD_TYPES = [
  { id: "1", name: "Сладкое", emoji: "🍬", color: "#FFE8F4", textColor: "#C95E7E" },
  { id: "2", name: "Солёное", emoji: "🧂", color: "#E8F4FF", textColor: "#2D7AAA" },
  { id: "3", name: "Сытное", emoji: "🥩", color: "#FFF0E8", textColor: "#AA5E2D" },
  { id: "4", name: "Лёгкое", emoji: "🥗", color: "#E8FFE8", textColor: "#2D8A2D" },
];

const DEFAULT_COOK_TIMES = [
  { id: "1", name: "До 15 минут" },
  { id: "2", name: "До 30 минут" },
  { id: "3", name: "Полчаса–час" },
];

const DEFAULT_PRODUCT_CATEGORIES = [
  { id: "1", name: "Мясо и рыба", emoji: "🥩", color: "#FFE8E8", textColor: "#AA2D2D" },
  { id: "2", name: "Молочное", emoji: "🥛", color: "#F0F8FF", textColor: "#2D6AAA" },
  { id: "3", name: "Яйца", emoji: "🥚", color: "#FFF8E8", textColor: "#AA7A2D" },
  { id: "4", name: "Овощи", emoji: "🥦", color: "#E8FFE8", textColor: "#2D8A2D" },
  { id: "5", name: "Фрукты", emoji: "🍎", color: "#FFE8F0", textColor: "#AA2D5E" },
  { id: "6", name: "Крупы и злаки", emoji: "🌾", color: "#FFF4E8", textColor: "#AA6A2D" },
  { id: "7", name: "Хлеб и выпечка", emoji: "🍞", color: "#FFF0E0", textColor: "#AA5A2D" },
  { id: "8", name: "Снэки", emoji: "🍿", color: "#FFF8E0", textColor: "#AA8A2D" },
  { id: "9", name: "Напитки", emoji: "🥤", color: "#E8F8FF", textColor: "#2D7AAA" },
  { id: "10", name: "Соусы и приправы", emoji: "🧂", color: "#F0F0FF", textColor: "#4A4AAA" },
  { id: "11", name: "Сладости", emoji: "🍬", color: "#FFE8F4", textColor: "#C95E7E" },
  { id: "12", name: "Готовые блюда", emoji: "🍽️", color: "#F4F4F4", textColor: "#5A5A5A" },
  { id: "13", name: "Другое", emoji: "📦", color: "#F0F0F0", textColor: "#6A6A6A" },
];

const DEFAULT_PRODUCT_TAGS = [
  { id: "1", name: "много белка", color: "#E8F4E8", textColor: "#2D7A2D" },
  { id: "2", name: "низкокалорийное", color: "#E8F8FF", textColor: "#2D7AAA" },
  { id: "3", name: "сытное", color: "#FFF0E8", textColor: "#AA5E2D" },
  { id: "4", name: "сладкое", color: "#FFE8F4", textColor: "#C95E7E" },
  { id: "5", name: "для перекуса", color: "#F4E8FF", textColor: "#7A2DAA" },
];

const DEFAULT_DISHES = [
  { id: "1", name: "Овсянка с ягодами", calories: 280, protein: 10, fat: 6, carbs: 48, mealCategory: "1", foodTypes: ["1"], cookTime: "1", emoji: "🌅", photo: null },
  { id: "2", name: "Творог с мёдом", calories: 220, protein: 22, fat: 5, carbs: 18, mealCategory: "1", foodTypes: ["1"], cookTime: "1", emoji: "🌅", photo: null },
];

const DEFAULT_PRODUCTS = [
  { id: "1", name: "Куриная грудка", calories: 165, protein: 31, fat: 3.6, carbs: 0, category: "1", tags: ["1", "3"], emoji: "🥩", photo: null, brand: "", price: "", shop: "" },
  { id: "2", name: "Творог 5%", calories: 121, protein: 17, fat: 5, carbs: 1.8, category: "2", tags: ["1", "3"], emoji: "🥛", photo: null, brand: "", price: "", shop: "" },
  { id: "3", name: "Яйцо", calories: 72, protein: 6.3, fat: 5, carbs: 0.4, category: "3", tags: ["1", "5"], emoji: "🥚", photo: null, brand: "", price: "", shop: "" },
  { id: "4", name: "Огурец", calories: 15, protein: 0.7, fat: 0.1, carbs: 3.6, category: "4", tags: ["2"], emoji: "🥦", photo: null, brand: "", price: "", shop: "" },
];

function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch { return defaultValue; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

function Toggle({ checked, onChange, darkMode, accentColor }) {
  const activeColor = accentColor || "#1A1A1A";
  const circleColor = checked ? getContrastText(activeColor) : "#F5F5F5";
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer", padding: 3,
        background: checked ? activeColor : "#CCCCCC",
        transition: "background 0.2s", flexShrink: 0, display: "flex", alignItems: "center",
        justifyContent: checked ? "flex-end" : "flex-start",
      }}
    >
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: circleColor, transition: "all 0.2s" }} />
    </button>
  );
}

function Tag({ name, color, textColor }) {
  return (
    <span style={{
      background: color || "#F0F0F0", color: textColor || "#555",
      borderRadius: 20, padding: "2px 8px", fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
    }}>{name}</span>
  );
}

function MediaBlock({ emoji, photo, size = 56, darkMode }) {
  return (
    <div style={{
      width: size, height: size, minWidth: size, borderRadius: 10,
      background: darkMode ? "#3A3A3A" : "#F0F0F0",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", flexShrink: 0,
    }}>
      {photo
        ? <img src={photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        : <span style={{ fontSize: size * 0.45, fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif" }}>{emoji || "🍽️"}</span>
      }
    </div>
  );
}

function DishCard({ dish, mealCategories, foodTypes, onDelete, onClick, darkMode }) {
  const mc = mealCategories.find(c => c.id === dish.mealCategory);
  const fts = foodTypes.filter(t => (dish.foodTypes || []).includes(t.id));

  return (
    <div onClick={onClick} style={{
      background: darkMode ? "#2A2A2A" : "#fff", borderRadius: 16,
      boxShadow: "0 1px 8px rgba(0,0,0,0.06)", padding: 14,
      display: "flex", alignItems: "center", gap: 12, cursor: "pointer", position: "relative",
    }}>
      <MediaBlock emoji={dish.emoji} photo={dish.photo} darkMode={darkMode} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: darkMode ? "#fff" : "#1A1A1A", marginBottom: 2 }}>{dish.name}</div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>
          {dish.calories} ккал / Б {dish.protein} г / Ж {dish.fat} г / У {dish.carbs} г
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {mc && <Tag name={mc.name} color={mc.color} textColor={mc.textColor} />}
          {fts.map(t => <Tag key={t.id} name={t.name} color={t.color} textColor={t.textColor} />)}
        </div>
      </div>
      <button onClick={e => { e.stopPropagation(); onDelete(dish.id); }} style={{
        position: "absolute", top: 10, right: 10, background: "none", border: "none",
        cursor: "pointer", color: "#CCBBBB", fontSize: 16, padding: 2,
      }}>×</button>
    </div>
  );
}

function ProductCard({ product, productCategories, productTags, onDelete, onClick, darkMode }) {
  const cat = productCategories.find(c => c.id === product.category);
  const tags = productTags.filter(t => (product.tags || []).includes(t.id));

  return (
    <div onClick={onClick} style={{
      background: darkMode ? "#2A2A2A" : "#fff", borderRadius: 16,
      boxShadow: "0 1px 8px rgba(0,0,0,0.06)", padding: 14,
      display: "flex", alignItems: "center", gap: 12, cursor: "pointer", position: "relative",
    }}>
      <MediaBlock emoji={product.emoji || cat?.emoji} photo={product.photo} darkMode={darkMode} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: darkMode ? "#fff" : "#1A1A1A", marginBottom: 2 }}>{product.name}</div>
        {product.brand && <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 2 }}>{product.brand}</div>}
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>
          {product.calories} ккал / Б {product.protein} г / Ж {product.fat} г / У {product.carbs} г
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {tags.map(t => <Tag key={t.id} name={t.name} color={t.color} textColor={t.textColor} />)}
        </div>
      </div>
      <button onClick={e => { e.stopPropagation(); onDelete(product.id); }} style={{
        position: "absolute", top: 10, right: 10, background: "none", border: "none",
        cursor: "pointer", color: "#CCBBBB", fontSize: 16, padding: 2,
      }}>×</button>
    </div>
  );
}

function FilterBar({ mealCategories, foodTypes, cookTimes, mealFilter, setMealFilter, foodTypeFilter, setFoodTypeFilter, timeFilter, setTimeFilter, darkMode, accentColor }) {
  const [openPanel, setOpenPanel] = useState(null);

  const activeBg = accentColor || "#1A1A1A";
  const activeText = getContrastText(activeBg);
  const hasAny = mealFilter || foodTypeFilter || timeFilter;

  const pillStyle = (active) => ({
    background: active ? activeBg : (darkMode ? "#2A2A2A" : "#fff"),
    color: active ? activeText : (darkMode ? "#fff" : "#1A1A1A"),
    border: `1px solid ${active ? activeBg : (darkMode ? "#3A3A3A" : "#E8E0DC")}`,
    borderRadius: 20, padding: "7px 14px", fontSize: 13, fontWeight: 500,
    cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit", flexShrink: 0,
  });

  const panelStyle = {
    background: darkMode ? "#2A2A2A" : "#fff",
    border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
    borderRadius: 12, padding: "8px 4px", marginTop: 8,
    display: "flex", flexWrap: "wrap", gap: 6,
  };

  const optStyle = (active) => ({
    background: active ? activeBg : (darkMode ? "#3A3A3A" : "#F5F5F5"),
    color: active ? activeText : (darkMode ? "#fff" : "#1A1A1A"),
    border: "none", borderRadius: 16, padding: "6px 14px",
    fontSize: 13, cursor: "pointer", fontFamily: "inherit", fontWeight: active ? 600 : 400,
  });

  const mealSelected = mealCategories.find(c => c.id === mealFilter);
  const foodSelected = foodTypes.find(t => t.id === foodTypeFilter);
  const timeSelected = cookTimes.find(t => t.id === timeFilter);

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
        <button onClick={() => { setMealFilter(null); setFoodTypeFilter(null); setTimeFilter(null); setOpenPanel(null); }}
          style={pillStyle(!hasAny)}>Все</button>
        <button onClick={() => setOpenPanel(openPanel === "meal" ? null : "meal")}
          style={pillStyle(!!mealFilter || openPanel === "meal")}>
          {mealSelected ? mealSelected.name : "Приём пищи"} ▾
        </button>
        <button onClick={() => setOpenPanel(openPanel === "food" ? null : "food")}
          style={pillStyle(!!foodTypeFilter || openPanel === "food")}>
          {foodSelected ? foodSelected.name : "Тип еды"} ▾
        </button>
        <button onClick={() => setOpenPanel(openPanel === "time" ? null : "time")}
          style={pillStyle(!!timeFilter || openPanel === "time")}>
          {timeSelected ? timeSelected.name : "Время"} ▾
        </button>
      </div>

      {openPanel === "meal" && (
        <div style={panelStyle}>
          {mealCategories.map(opt => (
            <button key={opt.id} style={optStyle(mealFilter === opt.id)}
              onClick={() => { setMealFilter(mealFilter === opt.id ? null : opt.id); setOpenPanel(null); }}>
              {opt.name}
            </button>
          ))}
        </div>
      )}
      {openPanel === "food" && (
        <div style={panelStyle}>
          {foodTypes.map(opt => (
            <button key={opt.id} style={optStyle(foodTypeFilter === opt.id)}
              onClick={() => { setFoodTypeFilter(foodTypeFilter === opt.id ? null : opt.id); setOpenPanel(null); }}>
              {opt.name}
            </button>
          ))}
        </div>
      )}
      {openPanel === "time" && (
        <div style={panelStyle}>
          {cookTimes.map(opt => (
            <button key={opt.id} style={optStyle(timeFilter === opt.id)}
              onClick={() => { setTimeFilter(timeFilter === opt.id ? null : opt.id); setOpenPanel(null); }}>
              {opt.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Input({ label, value, onChange, type = "text", placeholder, darkMode }) {
  return (
    <div>
      {label && <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 4 }}>{label}</div>}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", boxSizing: "border-box",
          padding: "12px 14px", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          borderRadius: 12, fontSize: 14, fontWeight: 500, fontFamily: "inherit",
          background: darkMode ? "#2A2A2A" : "#fff",
          color: darkMode ? "#fff" : "#1A1A1A", outline: "none",
        }}
      />
    </div>
  );
}

function PhotoUpload({ photo, onPhoto, darkMode }) {
  const fileRef = useRef(null);
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      {photo && (
        <div style={{ width: 80, height: 80, borderRadius: 10, overflow: "hidden" }}>
          <img src={photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
      <div onClick={() => fileRef.current?.click()} style={{
        border: `1.5px dashed ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
        borderRadius: 12, padding: "14px 20px", cursor: "pointer", textAlign: "center",
        color: "#8A8A8A", fontSize: 13, width: "100%", boxSizing: "border-box",
      }}>
        {photo ? "Сменить фото" : "📷 Добавить фото"}
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
    </div>
  );
}

function EmojiInput({ emoji, onEmoji, darkMode, accentColor }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState(emoji || "");
  const commonEmojis = ["🌅","🍱","🌙","🍎","🍳","🥗","🍝","🥩","🍜","🥘","🫕","🍲","🥪","🧆","🫔","🥚","🧀","🥛","🍞","🥐","🧁","🍰","🍮","🍦","🍫","🥜","🍿","🧃","☕","🍵"];
  return (
    <div style={{ position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 10, background: darkMode ? "#3A3A3A" : "#F0F0F0",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
          fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif",
        }}>{emoji || "❓"}</div>
        <button onClick={() => setOpen(o => !o)} style={{
          background: "none", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer",
          color: darkMode ? "#fff" : "#1A1A1A", fontFamily: "inherit",
        }}>Сменить эмодзи</button>
      </div>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 200,
          background: darkMode ? "#2A2A2A" : "#fff",
          border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          borderRadius: 12, padding: 12, boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
          width: 240,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
            {commonEmojis.map(e => (
              <button key={e} onClick={() => { onEmoji(e); setOpen(false); }} style={{
                background: "none", border: "none", cursor: "pointer", fontSize: 20, padding: 4,
                borderRadius: 6, fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif",
              }}>{e}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="или введи эмодзи"
              style={{
                flex: 1, padding: "6px 10px", borderRadius: 8, fontSize: 14,
                border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
                background: darkMode ? "#1A1A1A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
                fontFamily: "inherit", outline: "none",
              }} />
            <button onClick={() => { if (input) { onEmoji(input); setOpen(false); } }} style={{
              background: accentColor, color: getContrastText(accentColor),
              border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 12, fontFamily: "inherit",
            }}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

function DishForm({ dish, mealCategories, foodTypes, cookTimes, onSave, onCancel, darkMode, accentColor }) {
  const [name, setName] = useState(dish?.name || "");
  const [calories, setCalories] = useState(dish?.calories || "");
  const [protein, setProtein] = useState(dish?.protein || "");
  const [fat, setFat] = useState(dish?.fat || "");
  const [carbs, setCarbs] = useState(dish?.carbs || "");
  const [mealCat, setMealCat] = useState(dish?.mealCategory || mealCategories[0]?.id || "");
  const [selFoodTypes, setSelFoodTypes] = useState(dish?.foodTypes || []);
  const [cookTime, setCookTime] = useState(dish?.cookTime || cookTimes[0]?.id || "");
  const [emoji, setEmoji] = useState(dish?.emoji || mealCategories.find(c => c.id === (dish?.mealCategory || mealCategories[0]?.id))?.emoji || "🍽️");
  const [photo, setPhoto] = useState(dish?.photo || null);

  useEffect(() => {
    if (!dish) {
      const cat = mealCategories.find(c => c.id === mealCat);
      if (cat) setEmoji(cat.emoji);
    }
  }, [mealCat]);

  const toggleFoodType = (id) => setSelFoodTypes(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const btnStyle = {
    background: accentColor, color: getContrastText(accentColor),
    border: "none", borderRadius: 12, padding: "13px 16px", fontSize: 15,
    fontWeight: 600, cursor: "pointer", width: "100%", fontFamily: "inherit",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <EmojiInput emoji={emoji} onEmoji={setEmoji} darkMode={darkMode} accentColor={accentColor} />
      </div>
      <PhotoUpload photo={photo} onPhoto={setPhoto} darkMode={darkMode} />
      <Input label="Название *" value={name} onChange={setName} darkMode={darkMode} />
      <Input label="Калории *" value={calories} onChange={setCalories} type="number" darkMode={darkMode} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        <Input label="Белки, г" value={protein} onChange={setProtein} type="number" darkMode={darkMode} />
        <Input label="Жиры, г" value={fat} onChange={setFat} type="number" darkMode={darkMode} />
        <Input label="Углеводы, г" value={carbs} onChange={setCarbs} type="number" darkMode={darkMode} />
      </div>
      <div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>Приём пищи</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {mealCategories.map(c => (
            <button key={c.id} onClick={() => setMealCat(c.id)} style={{
              background: mealCat === c.id ? accentColor : (darkMode ? "#2A2A2A" : "#fff"),
              color: mealCat === c.id ? getContrastText(accentColor) : (darkMode ? "#fff" : "#1A1A1A"),
              border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 20, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>{c.name}</button>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>Тип еды</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {foodTypes.map(t => (
            <button key={t.id} onClick={() => toggleFoodType(t.id)} style={{
              background: selFoodTypes.includes(t.id) ? accentColor : (darkMode ? "#2A2A2A" : "#fff"),
              color: selFoodTypes.includes(t.id) ? getContrastText(accentColor) : (darkMode ? "#fff" : "#1A1A1A"),
              border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 20, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>{t.name}</button>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>Время приготовления</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {cookTimes.map(t => (
            <button key={t.id} onClick={() => setCookTime(t.id)} style={{
              background: cookTime === t.id ? accentColor : (darkMode ? "#2A2A2A" : "#fff"),
              color: cookTime === t.id ? getContrastText(accentColor) : (darkMode ? "#fff" : "#1A1A1A"),
              border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 20, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>{t.name}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onCancel} style={{
          flex: 1, background: "none", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          borderRadius: 12, padding: "13px", fontSize: 15, cursor: "pointer",
          color: darkMode ? "#fff" : "#1A1A1A", fontFamily: "inherit",
        }}>Отмена</button>
        <button onClick={() => {
          if (!name || !calories) return;
          onSave({ id: dish?.id || Date.now().toString(), name, calories: Number(calories), protein: Number(protein) || 0, fat: Number(fat) || 0, carbs: Number(carbs) || 0, mealCategory: mealCat, foodTypes: selFoodTypes, cookTime, emoji, photo });
        }} style={{ ...btnStyle, flex: 2 }}>Сохранить</button>
      </div>
    </div>
  );
}

function ProductForm({ product, productCategories, productTags, onSave, onCancel, darkMode, accentColor }) {
  const [name, setName] = useState(product?.name || "");
  const [brand, setBrand] = useState(product?.brand || "");
  const [category, setCategory] = useState(product?.category || productCategories[0]?.id || "");
  const [calories, setCalories] = useState(product?.calories || "");
  const [protein, setProtein] = useState(product?.protein || "");
  const [fat, setFat] = useState(product?.fat || "");
  const [carbs, setCarbs] = useState(product?.carbs || "");
  const [price, setPrice] = useState(product?.price || "");
  const [shop, setShop] = useState(product?.shop || "");
  const [selTags, setSelTags] = useState(product?.tags || []);
  const [emoji, setEmoji] = useState(product?.emoji || productCategories.find(c => c.id === (product?.category || productCategories[0]?.id))?.emoji || "📦");
  const [photo, setPhoto] = useState(product?.photo || null);

  useEffect(() => {
    if (!product) {
      const cat = productCategories.find(c => c.id === category);
      if (cat) setEmoji(cat.emoji);
    }
  }, [category]);

  const toggleTag = (id) => setSelTags(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const btnStyle = {
    background: accentColor, color: getContrastText(accentColor),
    border: "none", borderRadius: 12, padding: "13px 16px", fontSize: 15,
    fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <EmojiInput emoji={emoji} onEmoji={setEmoji} darkMode={darkMode} accentColor={accentColor} />
      <PhotoUpload photo={photo} onPhoto={setPhoto} darkMode={darkMode} />
      <Input label="Название *" value={name} onChange={setName} darkMode={darkMode} />
      <Input label="Бренд / Марка" value={brand} onChange={setBrand} placeholder="например, ВкусВилл" darkMode={darkMode} />
      <div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>Категория</div>
        <select value={category} onChange={e => setCategory(e.target.value)} style={{
          width: "100%", padding: "12px 14px", borderRadius: 12, fontSize: 14,
          border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          background: darkMode ? "#2A2A2A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
          fontFamily: "inherit", outline: "none",
        }}>
          {productCategories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
        </select>
      </div>
      <Input label="Калории на 100г *" value={calories} onChange={setCalories} type="number" darkMode={darkMode} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        <Input label="Белки, г" value={protein} onChange={setProtein} type="number" darkMode={darkMode} />
        <Input label="Жиры, г" value={fat} onChange={setFat} type="number" darkMode={darkMode} />
        <Input label="Углеводы, г" value={carbs} onChange={setCarbs} type="number" darkMode={darkMode} />
      </div>
      <Input label="Цена" value={price} onChange={setPrice} type="number" placeholder="например, 250" darkMode={darkMode} />
      <Input label="Магазин" value={shop} onChange={setShop} placeholder="например, ВкусВилл, Магнит" darkMode={darkMode} />
      <div>
        <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 6 }}>Теги</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {productTags.map(t => (
            <button key={t.id} onClick={() => toggleTag(t.id)} style={{
              background: selTags.includes(t.id) ? accentColor : (darkMode ? "#2A2A2A" : "#fff"),
              color: selTags.includes(t.id) ? getContrastText(accentColor) : (darkMode ? "#fff" : "#1A1A1A"),
              border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 20, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>{t.name}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onCancel} style={{
          flex: 1, background: "none", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          borderRadius: 12, padding: "13px", fontSize: 15, cursor: "pointer",
          color: darkMode ? "#fff" : "#1A1A1A", fontFamily: "inherit",
        }}>Отмена</button>
        <button onClick={() => {
          if (!name || !calories) return;
          onSave({ id: product?.id || Date.now().toString(), name, brand, category, calories: Number(calories), protein: Number(protein) || 0, fat: Number(fat) || 0, carbs: Number(carbs) || 0, price, shop, tags: selTags, emoji, photo });
        }} style={{ ...btnStyle, flex: 2 }}>Сохранить</button>
      </div>
    </div>
  );
}

function SettingsItem({ item, onEdit, onDelete, showEmoji, showColor, darkMode, accentColor }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const [emoji, setEmoji] = useState(item.emoji || "");
  const [color, setColor] = useState(item.color || "#E8E8E8");

  if (editing) return (
    <div style={{ padding: "10px 0", borderBottom: `1px solid ${darkMode ? "#3A3A3A" : "#F0F0F0"}` }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input value={name} onChange={e => setName(e.target.value)} style={{
          padding: "8px 12px", borderRadius: 8, border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
          fontSize: 14, background: darkMode ? "#1A1A1A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
          fontFamily: "inherit", outline: "none",
        }} />
        {showEmoji && (
          <input value={emoji} onChange={e => setEmoji(e.target.value)} placeholder="Эмодзи" style={{
            padding: "8px 12px", borderRadius: 8, border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
            fontSize: 14, background: darkMode ? "#1A1A1A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
            fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif", outline: "none",
          }} />
        )}
        {showColor && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: "#8A8A8A" }}>Цвет тега:</span>
            <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ width: 32, height: 32, borderRadius: 6, border: "none", cursor: "pointer" }} />
          </div>
        )}
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => { onEdit({ ...item, name, emoji, color }); setEditing(false); }} style={{
            background: accentColor || "#1A1A1A", color: getContrastText(accentColor || "#1A1A1A"), border: "none",
            borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
          }}>Сохранить</button>
          <button onClick={() => setEditing(false)} style={{
            background: "none", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
            borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer",
            color: darkMode ? "#fff" : "#1A1A1A", fontFamily: "inherit",
          }}>Отмена</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      display: "flex", alignItems: "center", padding: "10px 0",
      borderBottom: `1px solid ${darkMode ? "#3A3A3A" : "#F0F0F0"}`,
    }}>
      {showEmoji && <span style={{ fontSize: 18, marginRight: 8, fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif" }}>{item.emoji}</span>}
      {showColor && <div style={{ width: 12, height: 12, borderRadius: "50%", background: item.color, marginRight: 8, flexShrink: 0 }} />}
      <span style={{ flex: 1, fontSize: 14, color: darkMode ? "#fff" : "#1A1A1A" }}>{item.name}</span>
      <button onClick={() => setEditing(true)} style={{ background: "none", border: "none", cursor: "pointer", color: "#8A8A8A", fontSize: 13, marginRight: 8, fontFamily: "inherit" }}>Изменить</button>
      <button onClick={() => onDelete(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: accentColor || "#C95E7E", fontSize: 13, fontFamily: "inherit" }}>Удалить</button>
    </div>
  );
}

function SettingsSection({ title, items, onAdd, onEdit, onDelete, showEmoji, showColor, addLabel, darkMode, accentColor }) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmoji, setNewEmoji] = useState("");
  const [newColor, setNewColor] = useState("#E8E8E8");

  return (
    <div style={{ background: darkMode ? "#2A2A2A" : "#fff", borderRadius: 16, padding: 16, marginBottom: 12 }}>
      <div style={{ fontSize: 16, fontWeight: 700, color: darkMode ? "#fff" : "#1A1A1A", marginBottom: 12 }}>{title}</div>
      {items.map(item => (
        <SettingsItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} showEmoji={showEmoji} showColor={showColor} darkMode={darkMode} accentColor={accentColor} />
      ))}
      {adding ? (
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 8 }}>
          <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Название" style={{
            padding: "8px 12px", borderRadius: 8, border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
            fontSize: 14, background: darkMode ? "#1A1A1A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
            fontFamily: "inherit", outline: "none",
          }} />
          {showEmoji && <input value={newEmoji} onChange={e => setNewEmoji(e.target.value)} placeholder="Эмодзи" style={{
            padding: "8px 12px", borderRadius: 8, border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
            fontSize: 14, background: darkMode ? "#1A1A1A" : "#fff", color: darkMode ? "#fff" : "#1A1A1A",
            fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif", outline: "none",
          }} />}
          {showColor && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, color: "#8A8A8A" }}>Цвет тега:</span>
              <input type="color" value={newColor} onChange={e => setNewColor(e.target.value)} style={{ width: 32, height: 32, borderRadius: 6, border: "none", cursor: "pointer" }} />
            </div>
          )}
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => {
              if (!newName) return;
              onAdd({ id: Date.now().toString(), name: newName, emoji: newEmoji, color: newColor, textColor: "#555" });
              setNewName(""); setNewEmoji(""); setNewColor("#E8E8E8"); setAdding(false);
            }} style={{
              background: accentColor || "#1A1A1A", color: getContrastText(accentColor || "#1A1A1A"), border: "none",
              borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>Добавить</button>
            <button onClick={() => setAdding(false)} style={{
              background: "none", border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 8, padding: "6px 12px", fontSize: 13, cursor: "pointer",
              color: darkMode ? "#fff" : "#1A1A1A", fontFamily: "inherit",
            }}>Отмена</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setAdding(true)} style={{
          marginTop: 10, background: accentColor || "#1A1A1A", color: getContrastText(accentColor || "#1A1A1A"),
          border: "none", borderRadius: 12, padding: "8px 16px", fontSize: 13,
          cursor: "pointer", fontWeight: 600, fontFamily: "inherit",
        }}>{addLabel}</button>
      )}
    </div>
  );
}

export default function MealPlanner() {
  const [darkMode, setDarkMode] = useLocalStorage("mp_dark", false);
  const [accentLight, setAccentLight] = useLocalStorage("mp_accent_light", "#1A1A1A");
  const [accentDark, setAccentDark] = useLocalStorage("mp_accent_dark", "#C95E7E");
  const [tab, setTab] = useState("calc");
  const [showSettings, setShowSettings] = useState(false);
  const [settingsTab, setSettingsTab] = useState("cats");

  const [mealCategories, setMealCategories] = useLocalStorage("mp_mealCats", DEFAULT_MEAL_CATEGORIES);
  const [foodTypes, setFoodTypes] = useLocalStorage("mp_foodTypes", DEFAULT_FOOD_TYPES);
  const [cookTimes, setCookTimes] = useLocalStorage("mp_cookTimes", DEFAULT_COOK_TIMES);
  const [productCategories, setProductCategories] = useLocalStorage("mp_prodCats", DEFAULT_PRODUCT_CATEGORIES);
  const [productTags, setProductTags] = useLocalStorage("mp_prodTags", DEFAULT_PRODUCT_TAGS);
  const [dishes, setDishes] = useLocalStorage("mp_dishes", DEFAULT_DISHES);
  const [products, setProducts] = useLocalStorage("mp_products", DEFAULT_PRODUCTS);

  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [fat, setFat] = useState("");
  const [carbs, setCarbs] = useState("");
  const [showResults, setShowResults] = useState(false);

  const [mealFilter, setMealFilter] = useState(null);
  const [foodTypeFilter, setFoodTypeFilter] = useState(null);
  const [timeFilter, setTimeFilter] = useState(null);
  const [kbjuOnly, setKbjuOnly] = useState(false);

  const [prodCatFilter, setProdCatFilter] = useState(null);
  const [kbjuOnlyProducts, setKbjuOnlyProducts] = useState(false);

  const [showAddDish, setShowAddDish] = useState(false);
  const [editDish, setEditDish] = useState(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [previewDark, setPreviewDark] = useState(false);

  const bg = darkMode ? "#1A1A1A" : "#F0EFED";
  const cardBg = darkMode ? "#2A2A2A" : "#fff";
  const textColor = darkMode ? "#fff" : "#1A1A1A";
  const accentColor = darkMode ? accentDark : accentLight;
  const btnBg = accentColor;
  const accent = accentColor;

  // Auto-detect if accent color is light → use dark text
  const isLightColor = (hex) => {
    try {
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      return (r * 299 + g * 587 + b * 114) / 1000 > 160;
    } catch { return false; }
  };
  const btnTextColor = isLightColor(accentColor) ? "#1C1C1E" : "#F5F5F5";

  const filteredDishes = dishes.filter(d => {
    if (mealFilter && d.mealCategory !== mealFilter) return false;
    if (foodTypeFilter && !(d.foodTypes || []).includes(foodTypeFilter)) return false;
    if (timeFilter && d.cookTime !== timeFilter) return false;
    if (kbjuOnly) {
      const c = Number(calories) || Infinity;
      const p = Number(protein) || Infinity;
      const f = Number(fat) || Infinity;
      const cb = Number(carbs) || Infinity;
      if (d.calories > c || d.protein > p || d.fat > f || d.carbs > cb) return false;
    }
    return true;
  });

  const filteredProducts = products.filter(p => {
    if (prodCatFilter && p.category !== prodCatFilter) return false;
    if (kbjuOnlyProducts) {
      const c = Number(calories) || Infinity;
      const pr = Number(protein) || Infinity;
      const f = Number(fat) || Infinity;
      const cb = Number(carbs) || Infinity;
      if (p.calories > c || p.protein > pr || p.fat > f || p.carbs > cb) return false;
    }
    return true;
  });

  const resultDishes = dishes.filter(d => {
    const c = Number(calories) || Infinity;
    const p = Number(protein) || Infinity;
    const f = Number(fat) || Infinity;
    const cb = Number(carbs) || Infinity;
    return d.calories <= c && d.protein <= p && d.fat <= f && d.carbs <= cb;
  });

  const closeModal = () => { setShowAddDish(false); setEditDish(null); setShowAddProduct(false); setEditProduct(null); setShowSettings(false); };

  const closeBtn = (
    <button onClick={closeModal} style={{
      background: darkMode ? "#2A2A2A" : "#fff",
      border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
      borderRadius: "50%", width: 40, height: 40, cursor: "pointer",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 22, color: "#8A8A8A", flexShrink: 0,
      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    }}>×</button>
  );

  const modal = (title, content) => (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000,
      display: "flex", alignItems: "flex-end", justifyContent: "center",
    }} onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
      <div style={{
        background: darkMode ? "#1A1A1A" : "#F0EFED", borderRadius: "20px 20px 0 0",
        width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", padding: 20,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: textColor }}>{title}</div>
          {closeBtn}
        </div>
        {content}
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'DM Sans', Inter, sans-serif", background: bg, minHeight: "100vh", color: textColor, maxWidth: 480, margin: "0 auto", padding: "20px 20px 40px" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`input::placeholder { color: #BBBBBB; font-weight: 400; }`}</style>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 32, fontWeight: 700, color: textColor, lineHeight: 1.1 }}>Meal Planner</div>
          <div style={{ fontSize: 13, color: "#8A8A8A", marginTop: 2 }}>твой помощник в похудении</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setDarkMode(!darkMode)} style={{
            width: 40, height: 40, borderRadius: "50%", background: cardBg,
            border: "none", cursor: "pointer", fontSize: 18, boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif",
          }}>{darkMode ? "☀️" : "🌙"}</button>
          <button onClick={() => setShowSettings(true)} style={{
            width: 40, height: 40, borderRadius: "50%", background: cardBg,
            border: "none", cursor: "pointer", fontSize: 18, boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif",
          }}>⚙️</button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: darkMode ? "#2A2A2A" : "#FFFFFF", borderRadius: 24, padding: 6,
        display: "flex", marginBottom: 20,
      }}>
        {[["calc","Подсчёт"],["menu","Меню"],["products","Продукты"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            flex: 1, padding: "9px 8px", border: "none", cursor: "pointer",
            borderRadius: 20, fontSize: 14, fontWeight: tab === key ? 600 : 500,
            background: tab === key ? (darkMode ? "#fff" : "#1A1A1A") : "transparent",
            color: tab === key ? (darkMode ? "#1C1C1E" : "#F5F5F5") : "#8A8A8A",
            transition: "all 0.2s", fontFamily: "inherit",
          }}>{label}</button>
        ))}
      </div>

      {/* Tab: Подсчёт */}
      {tab === "calc" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: textColor }}>Подсчёт КБЖУ</div>
            <button
              onClick={() => { setCalories(""); setProtein(""); setFat(""); setCarbs(""); setShowResults(false); }}
              title="Сбросить"
              style={{
                background: darkMode ? "#2A2A2A" : "#fff",
                border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
                borderRadius: "50%", width: 40, height: 40, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, color: "#8A8A8A", flexShrink: 0,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}>↺</button>
          </div>
          <div style={{ background: cardBg, borderRadius: 16, padding: 18, marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#8A8A8A", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 14 }}>Осталось на сегодня</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              {[["Калории",calories,setCalories],["Белки, г",protein,setProtein],["Жиры, г",fat,setFat],["Углеводы, г",carbs,setCarbs]].map(([label,val,setter]) => (
                <div key={label}>
                  <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 4 }}>{label}</div>
                  <input
                    type="number" value={val} onChange={e => setter(e.target.value)}
                    placeholder="0"
                    style={{
                      width: "100%", boxSizing: "border-box", padding: "12px 14px",
                      border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
                      borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "inherit",
                      background: darkMode ? "#2A2A2A" : "#fff", color: textColor, outline: "none",
                      "::placeholder": { color: "#BBBBBB" },
                    }}
                  />
                </div>
              ))}
            </div>
            <button onClick={() => setShowResults(true)} style={{
              width: "100%", background: btnBg, color: btnTextColor, border: "none",
              borderRadius: 12, padding: 15, fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>Посмотреть меню</button>
          </div>
          {showResults && (
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: textColor, marginBottom: 12 }}>Подходящие блюда</div>
              {resultDishes.length === 0
                ? <div style={{ color: "#8A8A8A", textAlign: "center", padding: 20 }}>Нет подходящих блюд</div>
                : resultDishes.map(d => <div key={d.id} style={{ marginBottom: 10 }}><DishCard dish={d} mealCategories={mealCategories} foodTypes={foodTypes} onDelete={() => {}} onClick={() => {}} darkMode={darkMode} /></div>)
              }
            </div>
          )}
        </div>
      )}

      {/* Tab: Меню */}
      {tab === "menu" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: textColor }}>Меню</div>
            <button onClick={() => setShowAddDish(true)} style={{
              background: btnBg, color: btnTextColor, border: "none", borderRadius: 12,
              padding: "9px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>+ Добавить блюдо</button>
          </div>
          <FilterBar
            mealCategories={mealCategories} foodTypes={foodTypes} cookTimes={cookTimes}
            mealFilter={mealFilter} setMealFilter={setMealFilter}
            foodTypeFilter={foodTypeFilter} setFoodTypeFilter={setFoodTypeFilter}
            timeFilter={timeFilter} setTimeFilter={setTimeFilter}
            darkMode={darkMode} accentColor={accentColor}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 14, color: textColor }}>Только подходящие по КБЖУ</span>
            <Toggle checked={kbjuOnly} onChange={setKbjuOnly} darkMode={darkMode} accentColor={accentColor} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filteredDishes.length === 0
              ? <div style={{ color: "#8A8A8A", textAlign: "center", padding: 20 }}>Нет блюд</div>
              : filteredDishes.map(d => (
                <DishCard key={d.id} dish={d} mealCategories={mealCategories} foodTypes={foodTypes}
                  onDelete={id => setDishes(prev => prev.filter(x => x.id !== id))}
                  onClick={() => setEditDish(d)} darkMode={darkMode} />
              ))
            }
          </div>
        </div>
      )}

      {/* Tab: Продукты */}
      {tab === "products" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: textColor }}>Продукты</div>
            <button onClick={() => setShowAddProduct(true)} style={{
              background: btnBg, color: btnTextColor, border: "none", borderRadius: 12,
              padding: "9px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>+ Добавить продукт</button>
          </div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 14 }}>
            <button onClick={() => setProdCatFilter(null)} style={{
              background: !prodCatFilter ? btnBg : (darkMode ? "#2A2A2A" : "#fff"),
              color: !prodCatFilter ? getContrastText(btnBg) : (darkMode ? "#fff" : "#1A1A1A"),
              border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
              borderRadius: 20, padding: "7px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit",
            }}>Все</button>
            {productCategories.map(c => (
              <button key={c.id} onClick={() => setProdCatFilter(c.id === prodCatFilter ? null : c.id)} style={{
                background: prodCatFilter === c.id ? btnBg : (darkMode ? "#2A2A2A" : "#fff"),
                color: prodCatFilter === c.id ? getContrastText(btnBg) : (darkMode ? "#fff" : "#1A1A1A"),
                border: `1px solid ${darkMode ? "#3A3A3A" : "#E8E0DC"}`,
                borderRadius: 20, padding: "7px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit",
              }}>{c.name}</button>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 14, color: textColor }}>Только подходящие по КБЖУ</span>
            <Toggle checked={kbjuOnlyProducts} onChange={setKbjuOnlyProducts} darkMode={darkMode} accentColor={accentColor} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filteredProducts.length === 0
              ? <div style={{ color: "#8A8A8A", textAlign: "center", padding: 20 }}>Нет продуктов</div>
              : filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} productCategories={productCategories} productTags={productTags}
                  onDelete={id => setProducts(prev => prev.filter(x => x.id !== id))}
                  onClick={() => setEditProduct(p)} darkMode={darkMode} />
              ))
            }
          </div>
        </div>
      )}

      {/* Modal: Add/Edit Dish */}
      {(showAddDish || editDish) && modal(
        editDish ? "Редактировать блюдо" : "Добавить блюдо",
        <DishForm
          dish={editDish} mealCategories={mealCategories} foodTypes={foodTypes} cookTimes={cookTimes}
          darkMode={darkMode} accentColor={accentColor}
          onSave={d => {
            if (editDish) setDishes(prev => prev.map(x => x.id === d.id ? d : x));
            else setDishes(prev => [...prev, d]);
            setShowAddDish(false); setEditDish(null);
          }}
          onCancel={() => { setShowAddDish(false); setEditDish(null); }}
        />
      )}

      {/* Modal: Add/Edit Product */}
      {(showAddProduct || editProduct) && modal(
        editProduct ? "Редактировать продукт" : "Добавить продукт",
        <ProductForm
          product={editProduct} productCategories={productCategories} productTags={productTags}
          darkMode={darkMode} accentColor={accentColor}
          onSave={p => {
            if (editProduct) setProducts(prev => prev.map(x => x.id === p.id ? p : x));
            else setProducts(prev => [...prev, p]);
            setShowAddProduct(false); setEditProduct(null);
          }}
          onCancel={() => { setShowAddProduct(false); setEditProduct(null); }}
        />
      )}

      {/* Modal: Settings */}
      {showSettings && modal(
        "Настройки",
        <div>
          {/* Settings tabs */}
          <div style={{
            background: darkMode ? "#2A2A2A" : "#FFFFFF", borderRadius: 20, padding: 5,
            display: "flex", marginBottom: 20,
          }}>
            {[["cats","Категории и теги"],["ui","Интерфейс"]].map(([key, label]) => (
              <button key={key} onClick={() => setSettingsTab(key)} style={{
                flex: 1, padding: "8px", border: "none", cursor: "pointer",
                borderRadius: 16, fontSize: 13, fontWeight: settingsTab === key ? 600 : 500,
                background: settingsTab === key ? (darkMode ? "#fff" : "#1A1A1A") : "transparent",
                color: settingsTab === key ? (darkMode ? "#1C1C1E" : "#F5F5F5") : "#8A8A8A",
                transition: "all 0.2s", fontFamily: "inherit",
              }}>{label}</button>
            ))}
          </div>

          {/* Tab: Категории и теги */}
          {settingsTab === "cats" && <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: textColor, marginBottom: 10 }}>МЕНЮ</div>
            <SettingsSection title="Категории приёма пищи" items={mealCategories} showEmoji showColor
              onAdd={i => setMealCategories(p => [...p, i])}
              onEdit={i => setMealCategories(p => p.map(x => x.id === i.id ? i : x))}
              onDelete={id => setMealCategories(p => p.filter(x => x.id !== id))}
              addLabel="+ Добавить категорию" darkMode={darkMode} accentColor={accentColor} />
            <SettingsSection title="Типы еды" items={foodTypes} showEmoji showColor
              onAdd={i => setFoodTypes(p => [...p, i])}
              onEdit={i => setFoodTypes(p => p.map(x => x.id === i.id ? i : x))}
              onDelete={id => setFoodTypes(p => p.filter(x => x.id !== id))}
              addLabel="+ Добавить тип" darkMode={darkMode} accentColor={accentColor} />
            <SettingsSection title="Время приготовления" items={cookTimes} showEmoji={false} showColor={false}
              onAdd={i => setCookTimes(p => [...p, i])}
              onEdit={i => setCookTimes(p => p.map(x => x.id === i.id ? i : x))}
              onDelete={id => setCookTimes(p => p.filter(x => x.id !== id))}
              addLabel="+ Добавить вариант" darkMode={darkMode} accentColor={accentColor} />
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: textColor, marginBottom: 10, marginTop: 8 }}>ПРОДУКТЫ</div>
            <SettingsSection title="Категории продуктов" items={productCategories} showEmoji showColor
              onAdd={i => setProductCategories(p => [...p, i])}
              onEdit={i => setProductCategories(p => p.map(x => x.id === i.id ? i : x))}
              onDelete={id => setProductCategories(p => p.filter(x => x.id !== id))}
              addLabel="+ Добавить категорию" darkMode={darkMode} accentColor={accentColor} />
            <SettingsSection title="Теги продуктов" items={productTags} showEmoji={false} showColor
              onAdd={i => setProductTags(p => [...p, i])}
              onEdit={i => setProductTags(p => p.map(x => x.id === i.id ? i : x))}
              onDelete={id => setProductTags(p => p.filter(x => x.id !== id))}
              addLabel="+ Добавить тег" darkMode={darkMode} accentColor={accentColor} />

            <button onClick={closeModal} style={{
              width: "100%", background: accentColor, color: btnTextColor, border: "none",
              borderRadius: 12, padding: 14, fontSize: 15, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", marginTop: 4,
            }}>Сохранить</button>
          </div>}

          {/* Tab: Интерфейс */}
          {settingsTab === "ui" && <div>

            {[
              { label: "Светлая тема", sub: "Цвет кнопок и активных элементов", current: accentLight, setCurrent: setAccentLight },
              { label: "Тёмная тема", sub: "Цвет кнопок и активных элементов", current: accentDark, setCurrent: setAccentDark },
            ].map(({ label, sub, current, setCurrent }) => (
              <div key={label} style={{ background: cardBg, borderRadius: 16, padding: 16, marginBottom: 12 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: textColor, marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 12, color: "#8A8A8A", marginBottom: 14 }}>{sub}</div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 14 }}>
                  {[
                    { name: "Розовый", color: "#C95E7E" },
                    { name: "Синий", color: "#4A7FC1" },
                    { name: "Зелёный", color: "#3A9A6A" },
                    { name: "Оранжевый", color: "#E07840" },
                    { name: "Фиолет", color: "#7A5AC9" },
                    { name: "Красный", color: "#C94A4A" },
                    { name: "Бирюзовый", color: "#2A9A9A" },
                    { name: "Индиго", color: "#3D52A0" },
                    { name: "Серый", color: "#6A6A6A" },
                    label === "Тёмная тема" ? { name: "Белый", color: "#FFFFFF" } : { name: "Чёрный", color: "#1A1A1A" },
                  ].map(t => (
                    <button key={t.color} onClick={() => setCurrent(t.color)} style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
                      background: "none", border: "none", cursor: "pointer", padding: 0,
                    }}>
                      <div style={{
                        width: "100%", aspectRatio: "1", borderRadius: "50%", background: t.color,
                        border: current === t.color ? `2px solid #fff` : "2px solid transparent",
                        outline: current === t.color ? `2px solid ${darkMode ? "#888" : "#AAAAAA"}` : "none",
                        outlineOffset: "1px",
                        boxSizing: "border-box",
                      }} />
                      <span style={{ fontSize: 10, color: current === t.color ? textColor : "#8A8A8A", fontFamily: "inherit", fontWeight: current === t.color ? 700 : 400, textAlign: "center" }}>{t.name}</span>
                    </button>
                  ))}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 10, borderTop: `1px solid ${darkMode ? "#3A3A3A" : "#F0F0F0"}` }}>
                  <input type="color" value={current} onChange={e => setCurrent(e.target.value)}
                    style={{ width: 44, height: 44, borderRadius: 10, border: "none", cursor: "pointer", padding: 0, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: textColor }}>Свой цвет</div>
                    <div style={{ fontSize: 11, color: "#8A8A8A" }}>{current}</div>
                  </div>
                </div>
              </div>
            ))}

            {/* Preview with theme toggle in header */}
            {(() => {
              const previewAccent = previewDark ? accentDark : accentLight;
              const previewBg = previewDark ? "#1A1A1A" : "#F0EFED";
              const previewCard = previewDark ? "#2A2A2A" : "#fff";
              const previewText = previewDark ? "#fff" : "#1A1A1A";
              const previewBorder = previewDark ? "#3A3A3A" : "#E8E0DC";
              const previewMuted = previewDark ? "#2A2A2A" : "#fff";
              return (
                <div style={{ background: cardBg, borderRadius: 16, padding: 16, marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: textColor }}>Предпросмотр</div>
                      <div style={{ fontSize: 11, color: "#8A8A8A", marginTop: 2 }}>только пример • не кликабельно</div>
                    </div>
                    <button onClick={() => setPreviewDark(d => !d)} style={{
                      width: 40, height: 40, borderRadius: "50%",
                      background: darkMode ? "#3A3A3A" : "#F0F0F0",
                      border: "none", cursor: "pointer", fontSize: 18,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "Apple Color Emoji, Segoe UI Emoji, sans-serif",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                    }}>{previewDark ? "☀️" : "🌙"}</button>
                  </div>

                  <div style={{
                    border: `2px dashed ${darkMode ? "#4A4A4A" : "#CCCCCC"}`,
                    borderRadius: 14, padding: 14, pointerEvents: "none", userSelect: "none",
                    background: previewBg, display: "flex", flexDirection: "column", gap: 10,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: previewText }}>Меню</span>
                      <div style={{ background: previewAccent, color: getContrastText(previewAccent), borderRadius: 10, padding: "6px 10px", fontSize: 11, fontWeight: 600 }}>+ Добавить блюдо</div>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <div style={{ background: previewAccent, color: getContrastText(previewAccent), borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 600 }}>Все</div>
                      <div style={{ background: previewMuted, color: previewText, border: `1px solid ${previewBorder}`, borderRadius: 20, padding: "4px 10px", fontSize: 11 }}>Приём пищи ▾</div>
                      <div style={{ background: previewMuted, color: previewText, border: `1px solid ${previewBorder}`, borderRadius: 20, padding: "4px 10px", fontSize: 11 }}>Тип еды ▾</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 11, color: previewText }}>Только подходящие по КБЖУ</span>
                      <div style={{ width: 32, height: 20, borderRadius: 10, background: previewAccent, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: 2, boxSizing: "border-box" }}>
                        <div style={{ width: 16, height: 16, borderRadius: "50%", background: getContrastText(previewAccent), opacity: 0.9 }} />
                      </div>
                    </div>
                    <div style={{ background: previewCard, borderRadius: 10, padding: 8, display: "flex", gap: 8, alignItems: "center" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: previewDark ? "#3A3A3A" : "#F0F0F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                        {dishes[0]?.emoji || "🌅"}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: previewText, marginBottom: 2 }}>{dishes[0]?.name || "Овсянка с ягодами"}</div>
                        <div style={{ fontSize: 10, color: "#8A8A8A", marginBottom: 4 }}>280 ккал / Б 10 г / Ж 6 г / У 48 г</div>
                        <div style={{ display: "flex", gap: 4 }}>
                          <span style={{ background: previewAccent + "22", color: previewAccent, borderRadius: 20, padding: "1px 7px", fontSize: 9, fontWeight: 500 }}>Завтрак</span>
                          <span style={{ background: previewAccent + "22", color: previewAccent, borderRadius: 20, padding: "1px 7px", fontSize: 9, fontWeight: 500 }}>Сладкое</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            <button onClick={closeModal} style={{
              width: "100%", background: accentColor, color: btnTextColor, border: "none",
              borderRadius: 12, padding: 14, fontSize: 15, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
            }}>Сохранить</button>

          </div>}
        </div>
      )}
    </div>
  );
}
