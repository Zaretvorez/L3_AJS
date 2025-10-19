const BASE_URL = "https://jsonplaceholder.typicode.com";

// Функция для запроса данных с колбэком
function fetchDataWithCallback(url, callback) {
    fetch(url)
        .then(response => response.json())
        .then(data => callback(null, data))
        .catch(error => callback(error, null));
}

// Получить и отсортировать /posts по убыванию длины title
function getSortedPosts(callback) {
    fetchDataWithCallback(`${BASE_URL}/posts`, (err, data) => {
        if (err) return callback(err);
        const sorted = data.sort((a, b) => b.title.length - a.title.length);
        callback(null, sorted);
    });
}

// Получить и отсортировать /comments по имени автора
function getSortedComments(callback) {
    fetchDataWithCallback(`${BASE_URL}/comments`, (err, data) => {
        if (err) return callback(err);
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        callback(null, sorted);
    });
}

// Пример вызова:
getSortedPosts((err, posts) => {
    if (err) console.error(err);
    else console.log("🔹 Posts (sorted by title length desc):", posts.slice(0, 3));
});

getSortedComments((err, comments) => {
    if (err) console.error(err);
    else console.log("🔹 Comments (sorted by author name):", comments.slice(0, 3));
});

// Получить /users и оставить только нужные поля
function getFilteredUsers() {
    return fetch(`${BASE_URL}/users`)
        .then(res => res.json())
        .then(data =>
            data.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }))
        );
}

// Получить /todos и отфильтровать только те, где completed = false
function getUncompletedTodos() {
    return fetch(`${BASE_URL}/todos`)
        .then(res => res.json())
        .then(data => data.filter(todo => !todo.completed));
}

// Пример вызова:
getFilteredUsers().then(users => console.log("🔹 Users (filtered):", users.slice(0, 3)));
getUncompletedTodos().then(todos => console.log("🔹 Todos (uncompleted):", todos.slice(0, 3)));

// Общая универсальная функция для получения данных
async function fetchData(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Ошибка при загрузке данных");
    return await res.json();
}

// async версия сортировки /posts
async function getSortedPostsAsync() {
    const data = await fetchData(`${BASE_URL}/posts`);
    return data.sort((a, b) => b.title.length - a.title.length);
}

// async версия сортировки /comments
async function getSortedCommentsAsync() {
    const data = await fetchData(`${BASE_URL}/comments`);
    return data.sort((a, b) => a.name.localeCompare(b.name));
}

// async версия фильтрации /users
async function getFilteredUsersAsync() {
    const data = await fetchData(`${BASE_URL}/users`);
    return data.map(u => ({
        id: u.id,
        name: u.name,
        username: u.username,
        email: u.email,
        phone: u.phone
    }));
}

// async версия фильтрации /todos
async function getUncompletedTodosAsync() {
    const data = await fetchData(`${BASE_URL}/todos`);
    return data.filter(todo => !todo.completed);
}

// Пример вызова async функций
(async () => {
    console.log("===== ASYNC/AWAIT =====");
    console.log("🔹 Posts:", (await getSortedPostsAsync()).slice(0, 3));
    console.log("🔹 Comments:", (await getSortedCommentsAsync()).slice(0, 3));
    console.log("🔹 Users:", (await getFilteredUsersAsync()).slice(0, 3));
    console.log("🔹 Todos:", (await getUncompletedTodosAsync()).slice(0, 3));
})();