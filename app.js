
 // ==========================================
 // W03: Async JavaScript และ TypeScript
 // ==========================================


// ---------- P1: โหลดข้อมูลจาก JSON ----------
let equipments = [];

const grid = document.querySelector("#card-grid");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const summary = document.querySelector("#summary");

function showMessage(text) {
    const message = document.createElement("p");
    message.className = "message";
    message.textContent = text;
    grid.replaceChildren(message);
}

async function loadEquipments() {
    showMessage("กำลังโหลด...");

    const response = await fetch("data/equipment.json");
    equipments = await response.json();
}


// ---------- P2: สร้างการ์ดอุปกรณ์ ----------
function createCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = "หมวด: " + item.category;

    const status = document.createElement("span");
    status.className = "status " + item.status;
    status.textContent =
        item.status === "available" ? "ว่าง" : "ถูกยืม";

    const button = document.createElement("button");
    button.className = "btn";
    button.textContent =
        item.status === "available" ? "ยืม" : "คืน";

    button.addEventListener("click", function () {
        toggleStatus(item.id);
    });

    card.append(title, category, status, button);

    return card;
}

function render(list) {
    const cards = list.map(createCard);
    grid.replaceChildren(...cards);
}


// ---------- P3: ระบบค้นหา ----------
searchInput.addEventListener("input", applyFilters);


// ---------- P4: กรองหมวดหมู่และนับจำนวน ----------
function fillCategories() {
    const categories = [
        ...new Set(equipments.map(item => item.category))
    ];

    categories.forEach(function (name) {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        categorySelect.append(option);
    });
}

function updateSummary(list) {
    const available = list.filter(
        item => item.status === "available"
    ).length;

    summary.textContent =
        `ว่าง ${available} / ทั้งหมด ${list.length}`;
}

function applyFilters() {
    const keyword = searchInput.value.trim().toLowerCase();
    const selected = categorySelect.value;

    const result = equipments.filter(function (item) {
        const matchName =
            item.name.toLowerCase().includes(keyword);

        const matchCategory =
            selected === "" || item.category === selected;

        return matchName && matchCategory;
    });

    render(result);
    updateSummary(result);
}

categorySelect.addEventListener("change", applyFilters);


// ---------- P5: ระบบยืมและคืน ----------
const STORAGE_KEY = "equipment-status";

function toggleStatus(id) {
    const item = equipments.find(
        equipment => equipment.id === id
    );

    if (!item) return;

    item.status =
        item.status === "available"
            ? "borrowed"
            : "available";

    saveStatus();
    applyFilters();
}


// ---------- บันทึกข้อมูล localStorage ----------
function saveStatus() {
    const data = {};

    equipments.forEach(function (item) {
        data[item.id] = item.status;
    });

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );
}

function loadStatus() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) return;

    try {
        const data = JSON.parse(saved);

        equipments.forEach(function (item) {
            if (
                data[item.id] === "available" ||
                data[item.id] === "borrowed"
            ) {
                item.status = data[item.id];
            }
        });
    } catch (error) {
        console.error("โหลดสถานะไม่สำเร็จ:", error);
    }
}


// ---------- เริ่มทำงาน ----------
async function start() {
    await loadEquipments();

    loadStatus();

    fillCategories();

    applyFilters();
}

start();
