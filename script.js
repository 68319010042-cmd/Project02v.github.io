const provinces = [
  { name: "กรุงเทพมหานคร", lat: 13.7563, lon: 100.5018 },
  { name: "กระบี่", lat: 8.0863, lon: 98.9063 },
  { name: "กาญจนบุรี", lat: 14.0228, lon: 99.5328 },
  { name: "กาฬสินธุ์", lat: 16.4353, lon: 103.5069 },
  { name: "กำแพงเพชร", lat: 16.4828, lon: 99.5228 },
  { name: "ขอนแก่น", lat: 16.4322, lon: 102.8236 },
  { name: "จันทบุรี", lat: 12.6114, lon: 102.1039 },
  { name: "ฉะเชิงเทรา", lat: 13.6904, lon: 101.0780 },
  { name: "ชลบุรี", lat: 13.3611, lon: 100.9847 },
  { name: "ชัยนาท", lat: 15.1852, lon: 100.1251 },
  { name: "ชัยภูมิ", lat: 15.8069, lon: 102.0315 },
  { name: "ชุมพร", lat: 10.4930, lon: 99.1800 },
  { name: "เชียงราย", lat: 19.9072, lon: 99.8325 },
  { name: "เชียงใหม่", lat: 18.7883, lon: 98.9853 },
  { name: "ตรัง", lat: 7.5563, lon: 99.6114 },
  { name: "ตราด", lat: 12.2428, lon: 102.5175 },
  { name: "ตาก", lat: 16.8838, lon: 99.1258 },
  { name: "นครนายก", lat: 14.2069, lon: 101.2130 },
  { name: "นครปฐม", lat: 13.8196, lon: 100.0373 },
  { name: "นครพนม", lat: 17.3994, lon: 104.7694 },
  { name: "นครราชสีมา", lat: 14.9799, lon: 102.0978 },
  { name: "นครศรีธรรมราช", lat: 8.4304, lon: 99.9631 },
  { name: "นครสวรรค์", lat: 15.7025, lon: 100.1372 },
  { name: "นนทบุรี", lat: 13.8621, lon: 100.5144 },
  { name: "นราธิวาส", lat: 6.4255, lon: 101.8253 },
  { name: "น่าน", lat: 18.7838, lon: 100.7782 },
  { name: "บึงกาฬ", lat: 18.3610, lon: 103.6531 },
  { name: "บุรีรัมย์", lat: 14.9930, lon: 103.1029 },
  { name: "ปทุมธานี", lat: 14.0208, lon: 100.5250 },
  { name: "ประจวบคีรีขันธ์", lat: 11.8124, lon: 99.7972 },
  { name: "ปราจีนบุรี", lat: 14.0509, lon: 101.3730 },
  { name: "ปัตตานี", lat: 6.8675, lon: 101.2501 },
  { name: "พระนครศรีอยุธยา", lat: 14.3532, lon: 100.5684 },
  { name: "พะเยา", lat: 19.1661, lon: 99.9018 },
  { name: "พังงา", lat: 8.4501, lon: 98.5255 },
  { name: "พัทลุง", lat: 7.6167, lon: 100.0740 },
  { name: "พิจิตร", lat: 16.4419, lon: 100.3486 },
  { name: "พิษณุโลก", lat: 16.8211, lon: 100.2659 },
  { name: "เพชรบุรี", lat: 13.1069, lon: 99.9447 },
  { name: "เพชรบูรณ์", lat: 16.4190, lon: 101.1561 },
  { name: "แพร่", lat: 18.1446, lon: 100.1403 },
  { name: "ภูเก็ต", lat: 7.8804, lon: 98.3923 },
  { name: "มหาสารคาม", lat: 16.1852, lon: 103.3007 },
  { name: "มุกดาหาร", lat: 16.5453, lon: 104.7236 },
  { name: "แม่ฮ่องสอน", lat: 19.3021, lon: 97.9654 },
  { name: "ยโสธร", lat: 15.7924, lon: 104.1453 },
  { name: "ยะลา", lat: 6.5411, lon: 101.2804 },
  { name: "ร้อยเอ็ด", lat: 16.0538, lon: 103.6520 },
  { name: "ระนอง", lat: 9.9658, lon: 98.6348 },
  { name: "ระยอง", lat: 12.6814, lon: 101.2816 },
  { name: "ราชบุรี", lat: 13.5373, lon: 99.8153 },
  { name: "ลพบุรี", lat: 14.7995, lon: 100.6534 },
  { name: "ลำปาง", lat: 18.2888, lon: 99.4923 },
  { name: "ลำพูน", lat: 18.5745, lon: 99.0087 },
  { name: "เลย", lat: 17.4860, lon: 101.7223 },
  { name: "ศรีสะเกษ", lat: 15.1186, lon: 104.3220 },
  { name: "สกลนคร", lat: 17.1558, lon: 104.1486 },
  { name: "สงขลา", lat: 7.1988, lon: 100.5951 },
  { name: "สตูล", lat: 6.6238, lon: 100.0674 },
  { name: "สมุทรปราการ", lat: 13.5991, lon: 100.5998 },
  { name: "สมุทรสงคราม", lat: 13.4098, lon: 100.0023 },
  { name: "สมุทรสาคร", lat: 13.5475, lon: 100.2744 },
  { name: "สระแก้ว", lat: 13.8141, lon: 102.0712 },
  { name: "สระบุรี", lat: 14.5289, lon: 100.9108 },
  { name: "สิงห์บุรี", lat: 14.8879, lon: 100.3967 },
  { name: "สุโขทัย", lat: 17.0078, lon: 99.8230 },
  { name: "สุพรรณบุรี", lat: 14.4742, lon: 100.1172 },
  { name: "สุราษฎร์ธานี", lat: 9.1382, lon: 99.3217 },
  { name: "สุรินทร์", lat: 14.8818, lon: 103.4936 },
  { name: "หนองคาย", lat: 17.8783, lon: 102.7421 },
  { name: "หนองบัวลำภู", lat: 17.2038, lon: 102.4402 },
  { name: "อ่างทอง", lat: 14.5896, lon: 100.4550 },
  { name: "อำนาจเจริญ", lat: 15.8582, lon: 104.6258 },
  { name: "อุดรธานี", lat: 17.4138, lon: 102.7872 },
  { name: "อุตรดิตถ์", lat: 17.6201, lon: 100.0993 },
  { name: "อุทัยธานี", lat: 15.3833, lon: 100.0247 },
  { name: "อุบลราชธานี", lat: 15.2287, lon: 104.8594 }
];

const selectElement = document.getElementById('provinceSelect');

provinces.forEach((province, index) => {
  const option = document.createElement('option');
  option.value = index;
  option.textContent = province.name;
  selectElement.appendChild(option);
});

selectElement.addEventListener('change', (e) => {
  const index = e.target.value;
  if (index !== "") {
    const selected = provinces[index];
    document.getElementById('latInput').value = selected.lat;
    document.getElementById('lonInput').value = selected.lon;
    getWeatherData(selected.lat, selected.lon, selected.name);
  }
});

async function getWeatherData(lat, lon, locationName = "ตำแหน่งที่ระบุ") {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `<p class="loading">กำลังโหลดข้อมูลสภาพอากาศ...</p>`;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`การดึงข้อมูลผิดพลาด Status: ${response.status}`);
    }

    const data = await response.json();
    displayWeather(data.current_weather, locationName, lat, lon);

  } catch (error) {
    console.error("Fetch Error:", error);
    resultDiv.innerHTML = `<p class="error">❌ เกิดข้อผิดพลาด: ${error.message}</p>`;
  }
}

function displayWeather(weather, locationName, lat, lon) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <h3>📍 ${locationName}</h3>
    <p><small>พิกัด: ${lat}, ${lon}</small></p>
    <p>🌡️ <strong>อุณหภูมิ:</strong> ${weather.temperature} °C</p>
    <p>💨 <strong>ความเร็วลม:</strong> ${weather.windspeed} km/h</p>
    <p>🧭 <strong>ทิศทางลม:</strong> ${weather.winddirection}°</p>
    <p>🕒 <strong>เวลาอัปเดต:</strong> ${weather.time.replace('T', ' ')}</p>
  `;
}

function getCurrentLocation() {
  const resultDiv = document.getElementById('result');
  
  if (!navigator.geolocation) {
    resultDiv.innerHTML = `<p class="error">เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง</p>`;
    return;
  }

  resultDiv.innerHTML = `<p class="loading">กำลังค้นหาตำแหน่งของคุณ...</p>`;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      document.getElementById('latInput').value = lat;
      document.getElementById('lonInput').value = lon;
      getWeatherData(lat, lon, "ตำแหน่งปัจจุบันของคุณ");
    },
    (error) => {
      resultDiv.innerHTML = `<p class="error">❌ ไม่สามารถเข้าถึงตำแหน่งได้: ${error.message}</p>`;
    }
  );
}

function searchByCoords() {
  const lat = document.getElementById('latInput').value;
  const lon = document.getElementById('lonInput').value;

  if (!lat || !lon) {
    alert("กรุณากรอกทั้งค่า Latitude และ Longitude");
    return;
  }

  selectElement.value = "";
  getWeatherData(lat, lon, `พิกัด (${lat}, ${lon})`);
}