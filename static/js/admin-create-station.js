    // Lắng nghe sự kiện thay đổi (change) trên ô chọn manager
    document.getElementById('manager-select').addEventListener('change', function() {
        
        // 1. Lấy nội dung chữ hiển thị (Text) của option đang chọn
        // Ví dụ: "HAN00108250: TRAN MINH NGHIA"
        var selectedText = this.options[this.selectedIndex].text;
        
        // 2. Lấy tham chiếu đến ô nhập City
        var cityInput = document.getElementById('city-input');
        
        // 3. Kiểm tra và gán giá trị (Logic chính)
        if (selectedText.includes("HAN")) {
            cityInput.value = "Hanoi";
        } 
        else if (selectedText.includes("HCM")) {
            cityInput.value = "Ho Chi Minh City";
        } 
        else if (selectedText.includes("DAN")) {
            cityInput.value = "Danang";
        } 
        else {
            cityInput.value = ""; // Xóa trắng nếu không tìm thấy mã
        }
    });

// Danh sách giả lập các ID đã tồn tại để kiểm tra trùng
const existingStationIDs = new Set(); 

function handleGenerateStationID() {
    const domain = "@hellospark.com.vn";
    const cityInput = document.getElementById('city-input'); 
    const stationIdInput = document.getElementById('station-id-input'); 
    const emailInput = document.getElementById('station-email-input'); // Lấy thêm ô Email

    if (cityInput && stationIdInput && emailInput) {
        // 1. Xử lý Mã Thành Phố (Prefix)
        const cityVal = cityInput.value.toUpperCase(); 
        let prefix = "UNK"; 

        if (cityVal.includes("HANOI")) {
            prefix = "HAN";
        } else if (cityVal.includes("HO CHI MINH")) {
            prefix = "HCM";
        } else if (cityVal.includes("DANANG")) {
            prefix = "DAN";
        } else if (cityVal === "") {
            alert("Vui lòng chọn Người quản lý để hệ thống xác định Thành phố trước!");
            return;
        }

        // 2. Tạo 8 số ngẫu nhiên & Kiểm tra trùng lặp
        let uniqueSuffix = "";
        let fullID = "";
        let isDuplicate = true;

        while (isDuplicate) {
            uniqueSuffix = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
            fullID = prefix + uniqueSuffix; 

            if (!existingStationIDs.has(fullID)) {
                isDuplicate = false; 
                existingStationIDs.add(fullID); 
            }
        }

        // 3. Xuất kết quả ra ô ID
        stationIdInput.value = fullID;

        // 4. Xuất kết quả ra ô Email (Chuyển về chữ thường)
        emailInput.value = fullID.toLowerCase() + domain;

        console.log(`Generated: ${fullID} | Email: ${emailInput.value}`);

    } else {
        console.error("System Error: Missing input fields (City, ID or Email input).");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // Khởi tạo tính toán ban đầu
    calculateTotals();
    updateDeleteState();
    
    // Xử lý bật/tắt nút submit
    const checkbox = document.getElementById('confirm-check');
    const btnSubmit = document.getElementById('btn-submit');
    if(checkbox && btnSubmit){
        checkbox.addEventListener('change', function() {
            btnSubmit.disabled = !this.checked;
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    // 1. Cập nhật trạng thái nút xóa ngay khi tải trang
    updateDeleteState();
    
    // 2. Tính toán tổng ban đầu (nếu có dữ liệu sẵn)
    calculateTotals();

    // 3. Xử lý logic checkbox xác nhận để mở khóa nút Submit
    const checkbox = document.getElementById('confirm-check');
    const btnSubmit = document.getElementById('btn-submit');
    
    if (checkbox && btnSubmit) {
        checkbox.addEventListener('change', function() {
            btnSubmit.disabled = !this.checked;
        });
    }
});

// === 1. Hàm kiểm tra và ẩn/hiện nút Xóa ===
function updateDeleteState() {
    const rows = document.querySelectorAll('.charger-row');
    const deleteWrappers = document.querySelectorAll('.delete-btn-wrapper');

    if (rows.length > 1) {
        // Nếu có nhiều hơn 1 dòng -> Hiện nút xóa ở tất cả các dòng
        deleteWrappers.forEach(el => el.classList.remove('d-none'));
    } else {
        // Nếu chỉ còn 1 dòng -> Ẩn nút xóa đi
        deleteWrappers.forEach(el => el.classList.add('d-none'));
    }
}

// === 2. Hàm Thêm dòng mới ===
function addChargerRow() {
    const container = document.getElementById('charger-rows-container');
    
    // Tạo thẻ div mới
    const newRow = document.createElement('div');
    
    // Gán class khớp hoàn toàn với HTML mẫu bạn cung cấp
    newRow.className = 'charger-row mb-3 pb-3 border-bottom'; 
    
    // Nội dung HTML bên trong (Khớp với mẫu, bao gồm cả nút Remove text)
    newRow.innerHTML = `
        <div class="text-end mb-2 delete-btn-wrapper d-none">
                                    <small class="text-secondary me-2 cursor-pointer" onclick="removeRow(this)">Remove</small>
                                 </div>
                                 <div class="row row-cards">
                                    <div class="col-sm-6 col-md-6">
                                       <div class="mb-3">
                                          <label class="form-label">Type of Station</label>
                                          <select class="form-control form-select">
                                             <option value="T30">30kW Charge</option>
                                             <option value="T60">60kW Charge</option>
                                             <option value="T120">120kW Charge</option>
                                             <option value="T180">180kW Charge</option>
                                          </select>
                                       </div>
                                    </div>
                                    <div class="col-sm-6 col-md-6">
                                       <div class="mb-3">
                                          <label class="form-label">Quantity (Chargers)</label>
                                          <input type="input" class="form-control input-chargers" placeholder="Quantity of Chargers" min="0" oninput="calculateTotals()">
                                       </div>
                                    </div>
                                    <div class="col-sm-6 col-md-6">
                                       <div class="mb-3">
                                          <label class="form-label">Quantity (Connectors)</label>
                                          <input type="input" class="form-control input-connectors" placeholder="Quantity of Connectors" min="0" oninput="calculateTotals()">
                                       </div>
                                    </div>
                                    <div class="col-sm-6 col-md-6">
                                       <div class="mb-3">
                                          <label class="form-label">Unit Price (VND/kWh)</label>
                                          <input type="input" class="form-control" placeholder="Unit price in VND/kWh">
                                       </div>
                                    </div>
                                 </div>
    `;
    
    container.appendChild(newRow);
    
    // Gọi hàm cập nhật để hiện nút xóa (vì lúc này số dòng > 1)
    updateDeleteState();
}

// === 3. Hàm Xóa dòng ===
function removeRow(element) {
    // Tìm phần tử cha (dòng chứa nút được nhấn)
    const rowToRemove = element.closest('.charger-row');
    
    if (rowToRemove) {
        rowToRemove.remove();
        
        // Tính lại tổng số liệu sau khi xóa
        calculateTotals();
        
        // Cập nhật lại trạng thái nút xóa (ẩn đi nếu quay về 1 dòng)
        updateDeleteState();
    }
}

// === 4. Hàm tính tổng (Logic cộng dồn) ===
function calculateTotals() {
    let totalChargers = 0;
    let totalConnectors = 0;

    const rows = document.querySelectorAll('.charger-row');

    rows.forEach(row => {
        const chargerInput = row.querySelector('.input-chargers');
        const connectorInput = row.querySelector('.input-connectors');
        
        // Chuyển đổi giá trị input thành số nguyên, nếu lỗi hoặc rỗng thì bằng 0
        const chargers = parseInt(chargerInput.value) || 0;
        const connectors = parseInt(connectorInput.value) || 0;
        
        totalChargers += chargers;
        totalConnectors += connectors; 
    });

    // Hiển thị ra màn hình (Sử dụng toLocaleString để có dấu phẩy ngăn cách hàng nghìn nếu cần)
    const displayChargerEl = document.getElementById('display-total-chargers');
    const displayConnectorEl = document.getElementById('display-total-connectors');
    
    if (displayChargerEl) displayChargerEl.innerText = totalChargers.toLocaleString('en-US');
    if (displayConnectorEl) displayConnectorEl.innerText = totalConnectors.toLocaleString('en-US');
}

// === 5. Hàm Submit (Xử lý dữ liệu) ===
function handleCreateAndRedirect() {
    // Thu thập dữ liệu từ các dòng
    const rows = document.querySelectorAll('.charger-row');
    let configData = [];

    rows.forEach(row => {
        const type = row.querySelector('select').value;
        const chargers = row.querySelector('.input-chargers').value;
        const connectors = row.querySelector('.input-connectors').value;
        // Lấy giá input thứ 4 (Unit Price) - lưu ý thứ tự trong HTML
        const priceInput = row.querySelectorAll('input')[2]; 
        const price = priceInput ? priceInput.value : 0;

        if(chargers > 0 || connectors > 0) {
            configData.push({
                type: type,
                chargers: parseInt(chargers),
                connectors: parseInt(connectors),
                price: parseInt(price)
            });
        }
    });

    console.log("Dữ liệu cấu hình:", configData);
    alert("Configuration saved successfully! Check console for data.");
    // window.location.href = "/dashboard.html";
}

function handleCreateAndRedirect() {
    window.location.href = 'admin-station-management.html';
}