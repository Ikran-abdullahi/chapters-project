/* ============================================================
   MAIN JAVASCRIPT - IKRAN ABDULLAHI
   ============================================================ */

window.onload = showHome;

// --- 1. HOME PAGE ---
function showHome() {
    const content = document.getElementById("content");
    content.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #1e5eff;">Home Page</h2>
            <p style="font-size: 18px;">Welcome to my JavaScript Project.</p>
            <p>This project cover Chapters 7, 8, and 9.</p>
        </div>
    `;
}

// --- 2. ABOUT ME (Qaybtan waxaa lagu daray 3 Link oo Programming ah) ---
function showAbout() {
    document.getElementById("content").innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #1e5eff; margin-bottom: 20px;">About Me</h2>
            
            <img src="image.jpg" alt="Profile" style="
                width: 180px; 
                height: 180px; 
                border-radius: 50%; 
                object-fit: cover; 
                border: 5px solid #1e5eff; 
                box-shadow: 0 8px 15px rgba(0,0,0,0.2);
                transition: transform 0.3s;
                cursor: pointer;" 
                onmouseover="this.style.transform='scale(1.05)'" 
                onmouseout="this.style.transform='scale(1)'">

            <div style="
                text-align: left; 
                max-width: 400px; 
                margin: 25px auto; 
                background: #fff; 
                padding: 20px; 
                border-radius: 15px; 
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                border-left: 8px solid #1e5eff;">
                <p style="margin: 10px 0;"><strong>Name:</strong> Ikran Abdullahi Ibrahim</p>
                <p style="margin: 10px 0;"><strong>ID:</strong> C5240003</p>
                <p style="margin: 10px 0;"><strong>University:</strong> Jamhuuriya</p>
                <p style="margin: 10px 0;"><strong>Faculty:</strong> IT</p>
                <p style="margin: 10px 0;"><strong>Department:</strong> Multimedia</p>
                
                <hr style="border: 0.5px solid #eee; margin: 15px 0;">
                <p style="font-weight: bold; color: #1e5eff; margin-bottom: 10px;">Useful Resources:</p>
                <ul style="list-style: none; padding: 0;">
                    <li style="margin-bottom: 8px;">🔗 <a href="https://developer.mozilla.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">MDN Web Docs</a></li>
                    <li style="margin-bottom: 8px;">🔗 <a href="https://www.freecodecamp.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">FreeCodeCamp</a></li>
                    <li style="margin-bottom: 8px;">🔗 <a href="https://www.geeksforgeeks.org" target="_blank" style="color: #333; text-decoration: none; border-bottom: 1px solid #1e5eff;">GeeksforGeeks</a></li>
                </ul>
            </div>
        </div>
    `;
}

// --- 3. SHOW CHAPTERS NAVIGATION ---
function showChapters() {
    document.getElementById("content").innerHTML = `
        <div style="text-align: center;">
            <h2 style="color: #28a745;">JavaScript Chapters</h2>
            <button class="chapter-btn" onclick="chapter7()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 7 (20 Objects)</button>
            <button class="chapter-btn" onclick="chapter8()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 8 (20 DOM)</button>
            <button class="chapter-btn" onclick="chapter9()" style="background:#28a745; color:white; padding:12px; border:none; border-radius:5px; cursor:pointer; margin:5px;">Chapter 9 (20 Events)</button>
        </div>
        <div id="chapter-display" style="margin-top: 30px;"></div>
    `;
}

/* --- CHAPTER 7: 20 OBJECTS --- */
function chapter7() {
    let output = "<h3>Chapter 7: Objects (20 Examples)</h3><div style='display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:15px;'>";
    for(let i=1; i<=20; i++) {
        let car = { brand: "Car "+i, model: "Model "+(2020+i), price: (15000 + (i*100)) };
        output += `
            <div style="background:#f9f9f9; padding:15px; border-radius:8px; border:1px solid #ddd;">
                <strong>Ex ${i}:</strong><br>
                Brand: ${car.brand}<br>
                Price: $${car.price}
            </div>`;
    }
    output += "</div>";
    document.getElementById("chapter-display").innerHTML = output;
}

/* --- CHAPTER 8: 20 DOM --- */
function chapter8() {
    let output = "<h3>Chapter 8: DOM Manipulation (20 Examples)</h3>";
    for(let i=1; i<=20; i++) {
        output += `
            <div style="background:#fff; padding:10px; margin-bottom:8px; border:1px solid #eee; display:flex; justify-content:space-between; align-items:center;">
                <span id="txt${i}">DOM Example ${i}</span>
                <div>
                    <button onclick="document.getElementById('txt${i}').style.color='orange'">Color</button>
                    <button onclick="document.getElementById('txt${i}').style.fontSize='20px'">Size</button>
                </div>
            </div>`;
    }
    document.getElementById("chapter-display").innerHTML = output;
}

/* --- CHAPTER 9: 20 EVENTS --- */
function chapter9() {
    let output = "<h3>Chapter 9: Events (20 Examples)</h3><div style='display:grid; grid-template-columns: 1fr 1fr; gap:10px;'>";
    const events = ["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "contextmenu", "focus", "blur", "input", "change", "copy", "paste", "keydown", "keyup", "wheel", "drag", "invalid", "scroll", "reset"];
    
    events.forEach((ev, index) => {
        output += `
            <div style="background:#eef2ff; padding:10px; border-radius:5px; border-left:5px solid #1e5eff;">
                <strong>${index+1}. ${ev.toUpperCase()}</strong><br>
                <input type="text" placeholder="Test ${ev}" id="inp${index}" style="width:100%; margin-top:5px;">
                <button id="btn${index}" style="margin-top:5px; width:100%;">Click/Hover Me</button>
            </div>`;
    });
    output += "</div>";
    document.getElementById("chapter-display").innerHTML = output;

    // Isku xirka Events-ka
    events.forEach((ev, index) => {
        let el = document.getElementById(`btn${index}`);
        el.addEventListener(ev, () => {
            el.style.background = "#1e5eff";
            el.style.color = "white";
            console.log(`Event ${ev} triggered!`);
        });
    });
}

// CSS Style-ka Guud oo laga maamulayo JS
const style = document.createElement('style');
style.innerHTML = `
    body { font-family: sans-serif; margin: 0; background: #f4f4f4; }
    header { background: #1e5eff; color: white; padding: 20px; text-align: center; }
    nav button { margin: 5px; padding: 10px 20px; border: none; cursor: pointer; border-radius: 5px; font-weight: bold; }
    main { padding: 30px; max-width: 950px; margin: 20px auto; background: white; border-radius: 10px; min-height: 400px; }
    a:hover { color: #1e5eff !important; opacity: 0.8; }
`;
document.head.appendChild(style);