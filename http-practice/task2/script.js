// Получаем ссылку на HTML-элемент с id="result", чтобы потом менять его содержимое.
// Этот элемент живет в нашей HTML-странице.
const resultDiv = document.getElementById("result");

// --- Функция для отображения состояния загрузки ---
function showLoading(message = "Загрузка...") {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">${message}</p>`;
}

// --- Функция для отображения ошибок ---
function showError(error, customMessage = "Произошла ошибка") {
    console.error(error); // Выводим техническую ошибку в консоль браузера (F12)
    resultDiv.innerHTML = `
        <div class="text-red-600 font-medium">${customMessage}</div>
        <div class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей.</div>
    `;
}

// ==== 1. GET все посты ====
// Делаем функцию асинхронной (async), чтобы внутри использовать await
async function getAllPosts() {
    // 1. Показываем сообщение о загрузке
    showLoading("Загрузка постов...");

    // 2. Пытаемся выполнить код в блоке try. Если будет ошибка, перейдем в catch.
    try {
        // 3. await - ждем, пока fetch сходит на сервер и принесет ответ
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        // 4. Проверяем, все ли хорошо с ответом (статус 200-299)
        if (!response.ok) {
            // Если статус не хороший (например, 404), выбрасываем ошибку
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }

        // 5. await - ждем, пока тело ответа преобразуется из JSON в JavaScript-объект
        const posts = await response.json();

        // 6. Начинаем формировать HTML-код для вывода
        let html = "<h2 class='text-2xl font-bold mb-4'>Список постов (первые 10):</h2>";

        // Берем первые 10 постов и для каждого создаем кусочек HTML-разметки
        posts.slice(0, 10).forEach(post => {
            html += `
                <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h3 class="text-lg font-semibold mb-2">${post.title}</h3>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        User ID: ${post.userId} | Post ID: ${post.id}
                    </div>
                </div>
            `;
        });

        // 7. Вставляем готовый HTML в наш div
        resultDiv.innerHTML = html;

    } catch (error) {
        // Если что-то пошло не так в try, попадаем сюда
        showError(error, "Не удалось загрузить посты.");
    }
}

// ==== 2. GET один пост (№5) ====
async function getPost5() {
    showLoading("Загрузка поста №5...");
    try {
        // В URL добавляем /5, чтобы запросить конкретный пост
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/5");
        if (!response.ok) throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        const post = await response.json(); // Получаем один объект, не массив

        // Формируем HTML для одного поста
        let html = "<h2 class='text-2xl font-bold mb-4'>Пост №5:</h2>";
        html += `
            <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h3 class="text-lg font-semibold mb-2">${post.title}</h3>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    User ID: ${post.userId} | Post ID: ${post.id}
                </div>
            </div>
        `;
        resultDiv.innerHTML = html;

    } catch (error) {
        showError(error, "Не удалось загрузить пост №5.");
    }
}

// ==== 3. GET комментарии к посту №3 ====
async function getCommentsForPost3() {
    showLoading("Загрузка комментариев...");
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/3/comments");
        if (!response.ok) throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        const comments = await response.json();

        let html = "<h2 class='text-2xl font-bold mb-4'>Комментарии к посту №3:</h2>";
        comments.slice(0, 10).forEach(comment => { // Покажем первые 10
            html += `
                <div class="mb-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <h4 class="font-semibold text-md">${comment.name}</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">${comment.email}</p>
                    <p class="text-gray-700 dark:text-gray-300">${comment.body}</p>
                </div>
            `;
        });
        resultDiv.innerHTML = html;

    } catch (error) {
        showError(error, "Не удалось загрузить комментарии.");
    }
}

// ==== 4. POST создать новый пост ====
async function createPost() {
    showLoading("Создание нового поста...");
    try {
        // Создаем объект с данными для нового поста
        const newPost = {
            title: "Мой пост из браузера",
            body: "Этот пост был создан с помощью функции fetch в JavaScript",
            userId: 1
        };

        // В fetch для POST-запроса нужно передать второй аргумент - объект с настройками
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // Говорим, что это POST-запрос
            headers: {
                "Content-Type": "application/json" // Сообщаем серверу, что отправляем JSON
            },
            body: JSON.stringify(newPost) // Превращаем JavaScript-объект в JSON-строку
        });

        if (!response.ok) throw new Error(`HTTP ошибка! Статус: ${response.status}`);

        const createdPost = await response.json(); // Сервер должен вернуть созданный объект с новым ID

        // Показываем результат
        let html = "<h2 class='text-2xl font-bold mb-4'>Пост успешно создан! (Ответ сервера)</h2>";
        html += `
            <div class="mb-6 p-5 border border-green-500 rounded-lg bg-green-50 dark:bg-green-900/20">
                <h3 class="text-lg font-semibold mb-2">${createdPost.title}</h3>
                <p class="text-gray-700 dark:text-gray-300">${createdPost.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    User ID: ${createdPost.userId} | Новый Post ID: ${createdPost.id}
                </div>
                <p class="text-xs text-green-600 mt-2">* На тестовом API новый пост не сохраняется, но сервер имитирует успешное создание.</p>
            </div>
        `;
        resultDiv.innerHTML = html;

    } catch (error) {
        showError(error, "Не удалось создать пост.");
    }
}