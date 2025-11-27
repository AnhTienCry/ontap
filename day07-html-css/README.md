# Ngày 7 - HTML + CSS cơ bản & Responsive (02/12/2025)

## 🎯 Mục tiêu ngày hôm nay:
- Hiểu semantic HTML, box model, Flex/Grid, media queries
- Xây dựng layout responsive, hover/focus, animation

## 📚 Lý thuyết (2h)

### 1. Semantic HTML

```html
<!-- Semantic HTML giúp SEO và accessibility tốt hơn -->
<header>
    <nav>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
        </ul>
    </nav>
</header>

<main>
    <article>
        <h1>Article Title</h1>
        <section>
            <h2>Section 1</h2>
            <p>Content...</p>
        </section>
    </article>
    
    <aside>
        <h3>Related Links</h3>
    </aside>
</main>

<footer>
    <p>&copy; 2025 My Website</p>
</footer>
```

### 2. Box Model

```css
/* Box Model: margin -> border -> padding -> content */
.box {
    /* Content size */
    width: 200px;
    height: 100px;
    
    /* Padding - khoảng cách từ content đến border */
    padding: 20px;
    padding: 10px 20px; /* top/bottom left/right */
    padding: 10px 20px 15px 25px; /* top right bottom left */
    
    /* Border */
    border: 1px solid #333;
    border-radius: 8px;
    
    /* Margin - khoảng cách từ border ra ngoài */
    margin: 20px;
    margin: 0 auto; /* Center horizontally */
    
    /* Box sizing */
    box-sizing: border-box; /* width/height bao gồm padding + border */
}
```

### 3. Flexbox

```css
/* Container */
.flex-container {
    display: flex;
    
    /* Main axis direction */
    flex-direction: row; /* row | row-reverse | column | column-reverse */
    
    /* Wrap items */
    flex-wrap: wrap; /* nowrap | wrap | wrap-reverse */
    
    /* Align on main axis */
    justify-content: center; /* flex-start | flex-end | center | space-between | space-around | space-evenly */
    
    /* Align on cross axis */
    align-items: center; /* flex-start | flex-end | center | stretch | baseline */
    
    /* Gap between items */
    gap: 20px;
}

/* Items */
.flex-item {
    flex: 1; /* grow shrink basis */
    flex-grow: 1;
    flex-shrink: 0;
    flex-basis: 200px;
}
```

### 4. CSS Grid

```css
.grid-container {
    display: grid;
    
    /* Define columns */
    grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */
    grid-template-columns: repeat(3, 1fr);
    grid-template-columns: 200px 1fr 200px; /* sidebar - main - sidebar */
    
    /* Define rows */
    grid-template-rows: auto 1fr auto; /* header - main - footer */
    
    /* Gap */
    gap: 20px;
    row-gap: 10px;
    column-gap: 20px;
}

.grid-item {
    grid-column: 1 / 3; /* span from column 1 to 3 */
    grid-row: 1 / 2;
}
```

### 5. Media Queries

```css
/* Mobile first approach */
.container {
    width: 100%;
    padding: 10px;
}

/* Tablet */
@media screen and (min-width: 768px) {
    .container {
        width: 750px;
        margin: 0 auto;
    }
}

/* Desktop */
@media screen and (min-width: 1024px) {
    .container {
        width: 980px;
    }
}

/* Large desktop */
@media screen and (min-width: 1200px) {
    .container {
        width: 1140px;
    }
}
```

### 6. Animation & Transitions

```css
/* Transition - smooth change */
.button {
    background: #3498db;
    transition: background 0.3s ease, transform 0.2s ease;
}

.button:hover {
    background: #2980b9;
    transform: scale(1.05);
}

/* Keyframe animation */
@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-100%);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.animated-element {
    animation: slideIn 0.5s ease-out;
}

/* Animation properties */
.element {
    animation-name: slideIn;
    animation-duration: 1s;
    animation-timing-function: ease-in-out;
    animation-delay: 0.5s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
}
```

---

## 📝 Bài tập (40 bài)

Xem thư mục `exercises/`

## 🛠️ Mini Project

Clone landing page responsive - xem `mini-project/`
