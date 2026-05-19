// Випадкова затримка від 0.5 до 2 секунд
function getRandomDelay() {
  return Math.floor(Math.random() * 1500) + 500;
}

// Валідація вхідних даних
function validateCity(city) {
  if (!city || city.trim() === "") {
    throw new Error("Введіть назву міста");
  }

  if (city.length < 2) {
    throw new Error("Назва міста має містити мінімум 2 символи");
  }

  return city.trim();
}

// API 1
function fetchFromAPI1(city) {
  var delay = getRandomDelay();
  var startTime = Date.now();

  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      var endTime = Date.now();

      // Імітація випадкової помилки
      if (Math.random() < 0.2) {
        reject(new Error("API 1 не відповів"));
        return;
      }

      resolve({
        api: "API 1",
        city: city,
        temperature: Math.floor(Math.random() * 25) + 5,
        weather: "Сонячно",
        delay: endTime - startTime
      });
    }, delay);
  });
}

// API 2
function fetchFromAPI2(city) {
  var delay = getRandomDelay();
  var startTime = Date.now();

  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      var endTime = Date.now();

      if (Math.random() < 0.2) {
        reject(new Error("API 2 не відповів"));
        return;
      }

      resolve({
        api: "API 2",
        city: city,
        temperature: Math.floor(Math.random() * 25) + 5,
        weather: "Хмарно",
        delay: endTime - startTime
      });
    }, delay);
  });
}

// API 3
function fetchFromAPI3(city) {
  var delay = getRandomDelay();
  var startTime = Date.now();

  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      var endTime = Date.now();

      if (Math.random() < 0.2) {
        reject(new Error("API 3 не відповів"));
        return;
      }

      resolve({
        api: "API 3",
        city: city,
        temperature: Math.floor(Math.random() * 25) + 5,
        weather: "Дощ",
        delay: endTime - startTime
      });
    }, delay);
  });
}

// Timeout після 3 секунд
function createTimeout() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      reject(new Error("Timeout: API не відповіли за 3 секунди"));
    }, 3000);
  });
}

// Відображення результату
function showResult(data) {
  var resultBlock = document.getElementById("result");

  resultBlock.className = "result success";
  resultBlock.innerHTML =
    "<h2>Найшвидший результат</h2>" +
    "<p><strong>API:</strong> " + data.api + "</p>" +
    "<p><strong>Місто:</strong> " + data.city + "</p>" +
    "<p><strong>Температура:</strong> " + data.temperature + "°C</p>" +
    "<p><strong>Погода:</strong> " + data.weather + "</p>" +
    "<p><strong>Швидкість:</strong> " + data.delay + " мс</p>";
}

// Відображення помилки
function showError(error) {
  var resultBlock = document.getElementById("result");

  resultBlock.className = "result error";
  resultBlock.innerHTML =
    "<h2>Помилка</h2>" +
    "<p>" + error.message + "</p>";
}

// Логування швидкості кожного API
function logApiSpeed(apiPromise, apiName) {
  apiPromise
    .then(function (data) {
      addLog(apiName + " відповів за " + data.delay + " мс");
    })
    .catch(function (error) {
      addLog(apiName + " помилка: " + error.message);
    });
}

// Додати повідомлення в лог
function addLog(message) {
  var logBlock = document.getElementById("log");

  var div = document.createElement("div");
  div.className = "api-speed";
  div.textContent = message;

  logBlock.appendChild(div);
}

// Основна функція
function getWeather() {
  var cityInput = document.getElementById("cityInput");
  var logBlock = document.getElementById("log");
  var resultBlock = document.getElementById("result");

  logBlock.innerHTML = "";
  resultBlock.className = "result";
  resultBlock.innerHTML = "Завантаження...";

  try {
    var city = validateCity(cityInput.value);

    var api1 = fetchFromAPI1(city);
    var api2 = fetchFromAPI2(city);
    var api3 = fetchFromAPI3(city);
    var timeout = createTimeout();

    // Логування кожного API окремо
    logApiSpeed(api1, "API 1");
    logApiSpeed(api2, "API 2");
    logApiSpeed(api3, "API 3");

    // Promise.race бере найшвидший результат
    Promise.race([api1, api2, api3, timeout])
      .then(function (fastestResult) {
        showResult(fastestResult);
      })
      .catch(function (error) {
        showError(error);
      });

  } catch (error) {
    showError(error);
  }
}

// Обробник кнопки
document
  .getElementById("getWeatherBtn")
  .addEventListener("click", getWeather);