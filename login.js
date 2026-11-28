let currentPin = "";
const correctPIN = "1234"; // မှန်ကန်သော PIN နံပါတ်
const dots = document.querySelectorAll('.dot');
const errorMsg = document.getElementById('errorMsg');

// ဂဏန်းခလုတ် နှိပ်လိုက်တဲ့အခါ အလုပ်လုပ်မယ့် Function
function pressKey(num) {
    if (currentPin.length < 4) {
        currentPin += num;
        errorMsg.textContent = ""; // Error စာသားဟောင်း ရှိရင် ဖျောက်မယ်
        updateDots();

        // ဂဏန်း ၄ လုံး ပြည့်သွားတာနဲ့ အလိုအလျောက် စစ်ဆေးမယ်
        if (currentPin.length === 4) {
            setTimeout(checkPin, 200); // စတုတ္ထမြောက် အစက်လေး မြင်ရအောင် 0.2 စက္ကန့် စောင့်ပေးတာပါ
        }
    }
}

// ရိုက်ထားတဲ့ ဂဏန်းအရေအတွက်အတိုင်း အစက်လေးတွေ အရောင်ဖြည့်ပေးခြင်း
function updateDots() {
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

// နောက်ဆုံးဂဏန်း တစ်လုံးချင်း ပြန်ဖျက်ခြင်း (⌫)
function deleteLast() {
    currentPin = currentPin.slice(0, -1);
    errorMsg.textContent = "";
    updateDots();
}

// အားလုံး အစကနေ ပြန်ဖျက်ခြင်း (C)
function clearPin() {
    currentPin = "";
    errorMsg.textContent = "";
    updateDots();
}

// PIN မှန်/မမှန် စစ်ဆေးခြင်း
function checkPin() {
    if (currentPin === correctPIN) {
        // login.js ထဲတွင် PIN မှန်ကန်ပါက သွားမည့်နေရာကို gift.html သို့ ပြောင်းပါ
window.location.href = "gift.html";
    } else {
        // မှားယွင်းပါက Error ပြပြီး ရိုက်ထားတာတွေ ပြန်ဖျက်မည်
        errorMsg.textContent = "PIN နံပါတ် မှားယွင်းနေပါသည်";
        currentPin = "";
        updateDots();
    }
}